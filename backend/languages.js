import { finishRoman } from "./roman.js";
import { z } from "zod";
import { question } from "./contracts.js";
import { lesson } from "../ui/lesson.js";
import { presets } from "../math.js";
import { ServiceError } from "./provider.js";
const langs = [
  "hi-IN",
  "bn-IN",
  "ta-IN",
  "te-IN",
  "mr-IN",
  "gu-IN",
  "kn-IN",
  "ml-IN",
  "pa-IN",
  "od-IN",
];
export function addLanguageRoutes(app, call) {
  app.post("/api/language", async (req, res) => {
    const input = question.parse(req.body?.text);
    const { language_code } = await call("text-lid", { input });
    res.json({
      language: langs.includes(language_code)
        ? language_code
        : language_code === "en-IN"
          ? "en-IN"
          : null,
    });
  });
  app.post("/api/explain", async (req, res) => {
    const { kind, target } = z
      .object({
        kind: z.enum(["tds", "gst", "slabs"]),
        target: z.enum([...langs, "roman"]),
      })
      .parse(req.body);
    const roman = target === "roman";
    // Only send curated explanations, never learner-entered amounts, for translation.
    const input = lesson(
      presets.find((p) => p.kind === kind),
      (en, hi) => (roman ? hi : en),
    ).why;
    const result = roman
      ? await call("transliterate", {
          input: input.replace(/[।॥]/gu, ". ").replace(/\s+/g, " ").trim(),
          source_language_code: "hi-IN",
          target_language_code: "en-IN",
        })
      : await call("translate", {
          input,
          source_language_code: "en-IN",
          target_language_code: target,
          model: "sarvam-translate:v1",
        });
    const text = roman ? result.transliterated_text : result.translated_text;
    if (typeof text !== "string" || !text.trim())
      throw new ServiceError("unsupported", 422);
    const display = roman ? finishRoman(text) : text;
    if (!display) throw new ServiceError("unsupported", 422);
    res.json({ text: display });
  });
}
