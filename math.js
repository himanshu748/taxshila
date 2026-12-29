export const examples = [
  "My internship pays ₹20,000. Only ₹18,000 arrived. My statement shows ₹2,000 TDS. Is that my final tax?",
  "My invoice says ₹1,180 including 18% GST. How much was the original price?",
  "My taxable income is ₹9 lakh. Does the 10% slab apply to all of it?",
];
export const presets = [
  { kind: "tds", a: 20000, b: 18000, c: 2000, d: 0 },
  { kind: "gst", a: 1180, b: 18, c: 0, d: 0 },
  { kind: "slabs", a: 900000, b: 0, c: 0, d: 0 },
];
export function compute({ kind, a, b, c, d }) {
  if (kind === "tds") return { result: a - b, delta: a - b - c, credit: c - d };
  if (kind === "gst") {
    const result = Math.round((a * 100 * b) / (100 + b)) / 100;
    return { result, delta: a - result };
  }
  const bands = [
    Math.min(a, 400000),
    Math.max(0, Math.min(400000, a - 400000)),
    Math.max(0, a - 800000),
  ];
  const result = bands[1] * 0.05 + bands[2] * 0.1;
  return { result, bands, delta: result - Math.min(60000, result) };
}

// The learner enters a currency amount in whole rupees or paise. Avoid
// rejecting correct decimal answers because of floating-point subtraction.
export function matchesMoney(answer, expected) {
  if (typeof answer !== "string" || !answer.trim()) return false;
  const number = Number(answer);
  if (!Number.isFinite(number) || !Number.isFinite(expected)) return false;
  return Math.round(number * 100) === Math.round(expected * 100);
}
