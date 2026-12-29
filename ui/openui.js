import { exercise } from "../backend/contracts.js";
export const componentNames = { tds: "TdsLedger", gst: "GstSplit", slabs: "TaxBands" };
export function programForExercise(values) {
  const checked = exercise.safeParse(values);
  if (!checked.success) return null;
  const { kind, a, b, c, d } = checked.data;
  return "root = " + componentNames[kind] + "(" + [a, b, c, d].join(", ") + ")";
}
