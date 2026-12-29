import { addLanguageRoutes } from "./languages.js";
import express from "express";
import { resolve } from "node:path";
import multer from "multer";
import { rateLimit } from "express-rate-limit";
import { z } from "zod";
import { compute } from "../math.js";
import { exercise, question, language } from "./contracts.js";
import { sarvam, ServiceError } from "./provider.js";
export function createApp({
  key,
  provider,
  limit = 20,
  quota,
  hosted = false,
} = {}) {
  const app = express();
  const invoke = provider || sarvam(key, hosted ? { maxParallel: 2 } : {});
  const call = async (...args) => {
    if (quota) await quota.reserve();
    return invoke(...args);
  };
  if (hosted) app.set("trust proxy", 1);
  app.disable("x-powered-by");
  app.use((req, res, next) => {
    res.set({
      "X-Content-Type-Options": "nosniff",
      "Referrer-Policy": "no-referrer",
      "Permissions-Policy": "microphone=(self)",
      "Content-Security-Policy":
        "default-src 'self'; style-src 'self' 'unsafe-inline'; font-src 'self' data:; img-src 'self' data:; media-src 'self' data: blob:; frame-ancestors 'none'; object-src 'none'; base-uri 'none'",
    });
    next();
  });
  if (!hosted) {
    app.use(express.static("dist"));
    // Genuine direct-link SPA views, never intercept API requests.
    app.get(["/case", "/paths", "/practice", "/studio", "/technology"], (req,res) => {
      if (req.path.endsWith("/")) return res.redirect(308, req.path.replace(/\/+$/,"") + (req.originalUrl.includes("?") ? "?" + req.originalUrl.split("?").slice(1).join("?") : ""));
      res.sendFile(resolve("dist/index.html"));
    });
  }
  app.use("/api", (req, res, next) => {
    res.set("Cache-Control", "no-store");
    if (req.get("sec-fetch-site") === "cross-site")
      return res.status(403).json({ error: "origin" });
    next();
  });
  app.get("/api/status", async (req, res) =>
    res.json({
      live: Boolean(key || provider) && (!quota || (await quota.available())),
    }),
  );
  app.use(
    "/api",
    rateLimit({
      windowMs: 60000,
      limit,
      standardHeaders: true,
      legacyHeaders: false,
      message: { error: "capacity" },
    }),
    (req, res, next) =>
      key || provider ? next() : res.status(503).json({ error: "offline" }),
    express.json({ limit: "12kb" }),
  );
  app.post(
    "/api/hear",
    multer({ limits: { fileSize: 3000000, files: 1, fields: 0 } }).single(
      "file",
    ),
    async (req, res) => {
      const f = req.file;
      if (!f || !/^audio\/(webm|mp4|wav|ogg)$/.test(f.mimetype))
        return res.status(400).json({ error: "audio" });
      const data = new FormData();
      data.append(
        "file",
        new Blob([f.buffer], { type: f.mimetype }),
        "list." + f.mimetype.split("/")[1],
      );
      data.append("model", "saaras:v4");
      data.append("mode", "transcribe");
      const { transcript } = await call("speech-to-text", data);
      res.json({ text: question.parse(transcript) });
    },
  );
  addLanguageRoutes(app, call);
  app.post("/api/list", async (req, res) => {
    const text = question.parse(req.body?.text);
    const output = await call("v2/chat/completions", {
      model: "sarvam-105b",
      max_tokens: 512,
      reasoning_effort: "none",
      response_format: { type: "json_object" },
      temperature: 0.1,
      messages: [
        {
          role: "system",
          content:
            'Extract a fictional learning exercise from user text in English or Hindi. Output only JSON with exactly five keys kind,a,b,c,d. Set kind to the string tds, gst or slabs. Use JSON numbers for a,b,c,d. Example for a total of 105 including five percent GST: {"kind":"gst","a":105,"b":5,"c":0,"d":0}. tds: a gross payment, b bank deposit, c explicitly verified TDS, d assumed annual liability before TDS credit. gst: a GST-inclusive invoice total, b stated percent rate. slabs: a annual taxable ordinary income up to INR 1200000. Set unused fields to zero. Use zero as practice assumption for unspecified annual liability. Do not infer TDS from a difference. Require gross, net and explicit TDS for tds; require both fields for gst. For missing essential facts, unsupported scenarios or requests for advice return {}. Never infer a cause or give advice.',
        },
        { role: "user", content: text },
      ],
    });
    let parsed;
    try {
      parsed = JSON.parse(
        output.choices[0].message.content.replace(/\x60{3}(json)?/g, ""),
      );
    } catch {
      throw new ServiceError("unreadable", 422);
    }
    const x = exercise.safeParse(parsed);
    if (!x.success) throw new ServiceError("unsupported", 422);
    res.json(x.data);
  });
  app.post("/api/speak", async (req, res) => {
    const x = exercise.parse(req.body),
      hi = language.parse(req.body.lang ?? "en") === "hi";
    const { result, delta } = compute(x);
    const n = (v) => Number(v.toFixed(2));
    const lines = {
      tds: hi
        ? "भुगतान में अंतर " +
          n(result) +
          " रुपये है। TDS के बाद अंतर " +
          n(delta) +
          " रुपये है। अंतिम कर सालाना हिसाब पर निर्भर है।"
        : "Payment gap, " +
          n(result) +
          " rupees. After verified TDS, the gap is " +
          n(delta) +
          " rupees. Annual tax is a separate calculation.",
      gst: hi
        ? "जी एस टी " + n(result) + " रुपये है। मूल कीमत " + n(delta) + " रुपये है।"
        : "GST is " +
          n(result) +
          " rupees. The base price is " +
          n(delta) +
          " rupees.",
      slabs: hi
        ? "रिबेट से पहले कर " + n(result) + " रुपये है। उदाहरण में रिबेट के बाद कर शून्य है।"
        : "Tax before rebate is " +
          n(result) +
          " rupees. In this example the rebate reduces it to zero.",
    };
    const { audios } = await call("text-to-speech", {
      model: "bulbul:v3",
      speaker: "shubh",
      target_language_code: hi ? "hi-IN" : "en-IN",
      text: lines[x.kind],
    });
    res.json({ audio: z.string().min(1).parse(audios[0]) });
  });

  app.use((err, req, res, next) => {
    if (err instanceof ServiceError)
      return res.status(err.status).json({ error: err.message });
    if (err.type === "entity.too.large" || err instanceof multer.MulterError)
      return res.status(413).json({ error: "size" });
    if (err instanceof z.ZodError || err.type === "entity.parse.failed")
      return res.status(400).json({ error: "input" });
    res.status(502).json({ error: "provider" });
  });
  return app;
}
