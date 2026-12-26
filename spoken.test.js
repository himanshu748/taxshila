import test from "node:test";
import assert from "node:assert/strict";
import { spokenAmount } from "./ui/spoken.js";
test("spoken practice answers in Hindi and English", () => {
  for (const [text, result] of [
    ["₹1,000.", 1000],
    ["५०० रुपये।", 500],
    ["one thousand two hundred rupees", 1200],
    ["पाँच सौ पचास", 550],
    ["एक लाख दस हज़ार", 110000],
    ["two lakh thirty thousand", 230000],
    ["fifty thousand", 50000],
    ["3,20,000", 320000],
    ["zero", 0],
  ])
    assert.equal(spokenAmount(text), result, text);
});
test("multiple or malformed amounts require a manual answer", () => {
  for (const t of [
    "five or six",
    "100 500",
    "-500",
    "1,2",
    "₹5.65",
    "",
    "zero five",
    "five thousand thousand",
    "1200001",
    "₹500 and ₹800",
  ])
    assert.equal(spokenAmount(t), null, t);
});
