import { z } from "zod";
const money = z.number().min(0).max(1200000).multipleOf(0.01);
export const exercise = z.discriminatedUnion("kind", [
  z.object({ kind: z.literal("tds"), a: money, b: money, c: money, d: money }),
  z.object({
    kind: z.literal("gst"),
    a: money,
    b: z.number().min(0).max(100).multipleOf(0.01),
    c: z.literal(0),
    d: z.literal(0),
  }),
  z.object({
    kind: z.literal("slabs"),
    a: money,
    b: z.literal(0),
    c: z.literal(0),
    d: z.literal(0),
  }),
]);
export const question = z
  .string()
  .trim()
  .min(1)
  .max(600)
  .refine(
    (s) =>
      !/(?:[a-z]{5}\d{4}[a-z]|\d{4}[ -]?\d{4}[ -]?\d{4}|\S+@\S+|\b\d{10}\b)/i.test(
        s,
      ),
  );
export const language = z.enum(["hi", "en"]);
