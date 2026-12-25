import { test } from "node:test";
import assert from "node:assert/strict";
import { compute, presets } from "./math.js";
test("mock Sarvam integration and invalid output rejection", async () => {
  let server;
  const original = global.fetch;
  try {
    let data = presets[0];
    global.fetch = async (u, opt) => {
      assert.equal(opt.headers["api-subscription-key"], "fake");
      if (u.endsWith("speech-to-text")) {
        assert.equal(opt.body.get("model"), "saaras:v4");
        return Response.json({ transcript: "test" });
      }
      if (u.endsWith("text-to-speech")) {
        assert.equal(JSON.parse(opt.body).model, "bulbul:v3");
        return Response.json({ audios: ["test"] });
      }
      assert.equal(JSON.parse(opt.body).model, "sarvam-105b");
      assert.ok(u.endsWith("/v2/chat/completions"));
      assert.equal(JSON.parse(opt.body).reasoning_effort, "none");
      assert.equal(JSON.parse(opt.body).response_format.type, "json_object");
      return Response.json({
        choices: [{ message: { content: JSON.stringify(data) } }],
      });
    };
    server = createApp({ key: "fake" }).listen(0, "127.0.0.1");
    await new Promise((r) => server.once("listening", r));
    const url = "http://127.0.0.1:" + server.address().port + "/api/";
    const post = (path, v) =>
      original(url + path, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(v),
      });
    assert.deepEqual(await (await post("list", { text: "test" })).json(), data);
    assert.equal((await (await post("speak", data)).json()).audio, "test");
    const form = new FormData();
    form.append(
      "file",
      new Blob(["test"], { type: "audio/webm" }),
      "test.webm",
    );
    assert.equal(
      (
        await (
          await original(url + "hear", { method: "POST", body: form })
        ).json()
      ).text,
      "test",
    );
    data = { kind: "unsupported" };
    assert.equal((await post("list", { text: "test" })).status, 422);
  } finally {
    global.fetch = original;
    server.close();
  }
});
test("payment gap versus credit", () =>
  assert.deepEqual(compute(presets[0]), {
    result: 2000,
    delta: 0,
    credit: 2000,
  }));
test("unexplained amount stays separate", () =>
  assert.equal(compute({ ...presets[0], c: 500 }).delta, 1500));
test("annual liability can exceed TDS", () =>
  assert.equal(compute({ ...presets[0], d: 2500 }).credit, -500));
test("GST included once", () =>
  assert.deepEqual(compute(presets[1]), { result: 180, delta: 1000 }));
test("zero GST", () =>
  assert.equal(compute({ ...presets[1], b: 0 }).result, 0));
test("tax bands and rebate", () => {
  for (const [a, tax] of [
    [0, 0],
    [400000, 0],
    [800000, 20000],
    [900000, 30000],
    [1200000, 60000],
  ]) {
    const r = compute({ ...presets[2], a });
    assert.equal(r.result, tax);
    assert.equal(r.delta, 0);
  }
});
import { createApp } from "./backend/app.js";
import { sarvam } from "./backend/provider.js";
async function api(opts, run) {
  const server = createApp(opts).listen(0, "127.0.0.1");
  await new Promise((r) => server.once("listening", r));
  const url = "http://127.0.0.1:" + server.address().port + "/api/";
  try {
    await run((route, input) =>
      fetch(url + route, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(input),
      }),
    );
  } finally {
    server.close();
  }
}
test("practice mode makes no API requests", () =>
  api({}, async (post) => {
    assert.equal((await post("list", { text: "example" })).status, 503);
  }));
test("language tools use lesson copy and allowlisted targets", () =>
  api(
    {
      provider: async (path, v) => {
        if (path === "text-lid") return { language_code: "ta-IN" };
        if (path === "translate") {
          assert.equal(v.target_language_code, "ta-IN");
          assert.match(v.input, /TDS/);
          return { translated_text: "மொழிபெயர்ப்பு" };
        }
        if (path === "transliterate") {
          assert.equal(v.source_language_code, "hi-IN");
          return { transliterated_text: "mera kar।" };
        }
        throw Error();
      },
    },
    async (post) => {
      assert.equal(
        (await (await post("language", { text: "தமிழ்" })).json()).language,
        "ta-IN",
      );
      assert.equal(
        (await (await post("explain", { kind: "tds", target: "ta-IN" })).json())
          .text,
        "மொழிபெயர்ப்பு",
      );
      assert.equal(
        (await (await post("explain", { kind: "gst", target: "roman" })).json())
          .text,
        "mera kar.",
      );
      assert.equal(
        (await post("explain", { kind: "gst", target: "unsupported" })).status,
        400,
      );
    },
  ));
test("sensitive input and invalid slabs rejected before provider", () =>
  api(
    {
      provider: () => {
        throw Error();
      },
    },
    async (post) => {
      assert.equal(
        (await post("list", { text: "my id is ABCDE1234F" })).status,
        400,
      );
      assert.equal(
        (await post("speak", { ...presets[2], a: 1200001 })).status,
        400,
      );
    },
  ));
test("provider errors never echo vendor details", () =>
  api(
    {
      provider: async () => {
        throw Error("internal stuff");
      },
    },
    async (post) => {
      const r = await post("list", { text: "practice" });
      assert.equal(r.status, 502);
      assert.deepEqual(await r.json(), { error: "provider" });
    },
  ));
test("process budget stops repeated external calls", async () => {
  const call = sarvam("fake", {
    maxRequests: 1,
    send: async () => Response.json({}),
  });
  await call("translate", {});
  await assert.rejects(call("translate", {}), { status: 429 });
});
test("rate limits before provider", () =>
  api(
    { provider: async () => ({ language_code: "hi-IN" }), limit: 1 },
    async (post) => {
      await post("language", { text: "hello" });
      assert.equal((await post("language", { text: "again" })).status, 429);
    },
  ));
import { finishRoman } from "./backend/roman.js";
test("only repair untranslated fragments of known lessons", () => {
  assert.equal(
    finishRoman("bhugtan के samay २६AS देखें।"),
    "bhugtan ke samay 26AS dekhen.",
  );
  assert.equal(
    finishRoman("tax form एएस par dekhen"),
    "tax form ēēsa par dekhen",
  );
  assert.equal(finishRoman("TDS के समय"), null);
  assert.equal(finishRoman("bhugtan अज्ञात"), null);
});
