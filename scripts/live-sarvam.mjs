// Exercise the real HTTP contracts without exposing credentials or provider output.
import { once } from "node:events";
import { createApp } from "../backend/app.js";
import { sarvam } from "../backend/provider.js";
import { compute, presets } from "../math.js";

const key = process.env.SARVAM_API_KEY?.trim();
if (!key) {
  console.error("SARVAM_API_KEY is unavailable. No calls made.");
  process.exit(1);
}
const focused = process.argv.includes("--text-only");
const romanOnly = process.argv.includes("--roman-only");
let status = 0,
  stop = false,
  passed = 0;
const provider = sarvam(key, {
  maxRequests: 6,
  timeout: 35000,
  send: async (url, opts) => {
    const result = await fetch(url, { ...opts, redirect: "error" });
    status = result.status;
    if ([401, 402, 403, 429].includes(status)) stop = true;
    return result;
  },
});
const server = createApp({ provider }).listen(0, "127.0.0.1");
await once(server, "listening");
async function check(name, path, body, valid) {
  status = 0;
  if (romanOnly && name !== "Hindi transliteration") return;
  if (focused && !["Hindi transliteration", "Sarvam 105B"].includes(name))
    return;
  if (stop || !body) {
    console.log("SKIP | " + name);
    return;
  }
  try {
    const form = body instanceof FormData;
    const r = await fetch(
      "http://127.0.0.1:" + server.address().port + "/api/" + path,
      {
        method: "POST",
        headers: form ? {} : { "Content-Type": "application/json" },
        body: form ? body : JSON.stringify(body),
        signal: AbortSignal.timeout(40000),
      },
    );
    const data = await r.json();
    if (name === "Hindi transliteration" && r.ok) {
      console.log(
        "Latin letters: " +
          (data.text.match(/[a-z]/gi) || []).length +
          ", remaining Devanagari: " +
          (data.text.match(/[\u0900-\u097f]/gu) || []).length,
      );
    }
    if (["unreadable", "unsupported"].includes(data.error))
      console.log("Validation: " + data.error);
    if (!r.ok || !valid(data)) {
      console.log(
        "FAIL | " +
          name +
          " | upstream " +
          status +
          " | app " +
          r.status +
          (r.ok ? " | unexpected result" : ""),
      );
      return;
    }
    console.log("PASS | " + name + " | upstream " + status);
    passed++;
    return data;
  } catch {
    console.log("FAIL | " + name + " | upstream " + status);
  }
}
try {
  await check(
    "Language detection",
    "language",
    { text: "मुझे अपनी पहली तनख्वाह का हिसाब समझना है।" },
    (x) => x.language === "hi-IN",
  );
  await check(
    "Sarvam Translate",
    "explain",
    { kind: "gst", target: "ta-IN" },
    (x) => /[\u0B80-\u0BFF]{2}/u.test(x.text),
  );
  await check(
    "Hindi transliteration",
    "explain",
    { kind: "tds", target: "roman" },
    (x) => /[a-z]{3}/i.test(x.text) && !/[\u0900-\u097f]/u.test(x.text),
  );
  await check(
    "Sarvam 105B",
    "list",
    {
      text: "The invoice total is INR 1180 including GST at 18 percent. What was the base price?",
    },
    (x) =>
      x.kind === "gst" &&
      x.a === 1180 &&
      x.b === 18 &&
      compute(x).delta === 1000,
  );
  const speech = await check(
    "Bulbul",
    "speak",
    { ...presets[1], lang: "en" },
    (x) => Buffer.from(x.audio, "base64").length > 1000,
  );
  let form;
  if (speech) {
    const bytes = Buffer.from(speech.audio, "base64");
    form = new FormData();
    form.append(
      "file",
      new Blob([bytes], { type: "audio/wav" }),
      "exercise.wav",
    );
  }
  await check("Saaras speech round trip", "hear", form, (x) =>
    /base|price|rupees|hundred|thousand|1000|180|जीएसटी/i.test(x.text),
  );
} finally {
  server.close();
  const total = romanOnly ? 1 : focused ? 2 : 6;
  console.log("Live checks passed: " + passed + "/" + total);
  if (passed !== total) process.exitCode = 1;
}
