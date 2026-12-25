import test from "node:test";
import assert from "node:assert/strict";
import { demoQuota } from "./backend/quota.js";
import { createApp } from "./backend/app.js";
test("shared markers limit concurrent processes and survive restarts", async () => {
  const paths = new Set();
  const store = {
    read: async () => ({ blobs: [...paths].map((pathname) => ({ pathname })) }),
    write: async (path, body, options) => {
      assert.deepEqual(options, {
        access: "private",
        addRandomSuffix: false,
        allowOverwrite: false,
      });
      if (paths.has(path)) throw Error("conflict");
      paths.add(path);
    },
  };
  for (let i = 0; i < 24; i++) {
    const results = await Promise.allSettled([
      demoQuota(store).reserve(),
      demoQuota(store).reserve(),
    ]);
    assert.equal(results.filter((r) => r.status === "fulfilled").length, 1);
  }
  assert.equal(await demoQuota(store).available(), false);
  await assert.rejects(demoQuota(store).reserve(), { status: 429 });
});
test("storage failure blocks provider calls and leaves status offline", async (t) => {
  let called = false;
  const quota = demoQuota({
    read: async () => {
      throw Error("offline");
    },
  });
  const server = createApp({
    provider: async () => {
      called = true;
    },
    quota,
    hosted: true,
  }).listen(0, "127.0.0.1");
  await new Promise((resolve) => server.once("listening", resolve));
  t.after(() => server.close());
  const base = "http://127.0.0.1:" + server.address().port + "/api/";
  assert.deepEqual(await (await fetch(base + "status")).json(), {
    live: false,
  });
  const result = await fetch(base + "language", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ text: "Hello" }),
  });
  assert.equal(result.status, 429);
  assert.equal(called, false);
});
