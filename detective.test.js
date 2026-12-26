import test from "node:test";
import assert from "node:assert/strict";
import { caseFile, checkChoice, stipend } from "./ui/detective.js";

const english = (en) => en;
const hindi = (_, hi) => hi;
test("bank credit, verified TDS and shuttle reconcile exactly once", () => {
  const { records, net, total } = caseFile(english);
  assert.equal(total, stipend.gross);
  assert.deepEqual(
    records.map((record) => record.proof),
    [
      "₹20,000 − ₹18,000 = ₹2,000",
      "₹2,000 − ₹1,500 = ₹500",
      "₹20,000 − ₹1,500 − ₹500 = ₹18,000",
    ],
  );
  const lines = records.at(-1).rows.map(([, amount]) => amount);
  assert.deepEqual(lines, [20000, -1500, -500, 18000]);
  assert.equal(
    lines.slice(0, -1).reduce((sum, value) => sum + value, 0),
    lines.at(-1),
  );
  assert.equal(net, records.at(-1).proof);
});
test("each record has one solution, specific hints, and the same answer in Hindi", () => {
  for (const t of [english, hindi]) {
    const { records } = caseFile(t);
    assert.equal(records.length, 3);
    records.forEach((record, step) => {
      const feedback = record.answers.map((_, i) => checkChoice(record, i));
      assert.deepEqual(
        feedback.map((item) => item.correct),
        [0, 1, 2].map((i) => i === [1, 0, 2][step]),
      );
      assert.equal(new Set(feedback.map((item) => item.message)).size, 3);
      for (const item of feedback)
        assert.match(
          item.message,
          t === english ? /[a-z]/i : /[\u0900-\u097f]/,
        );
      for (const invalid of [null, -1, 3, "0", undefined])
        assert.equal(checkChoice(record, invalid), null);
    });
    assert.equal(records[1].answers[0][0], "₹500");
    assert.equal(records[2].answers[2][0], records[2].rows[2][0]);
  }
});
