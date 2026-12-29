import { test } from "node:test";
import assert from "node:assert/strict";
import { compute, matchesMoney } from "./math.js";

test("currency answer comparison accepts a correct rounded GST amount", () => {
  const {delta} = compute({kind:"gst", a:100.01, b:18});
  assert.equal(matchesMoney(delta.toFixed(2), delta), true);
  assert.equal(matchesMoney((delta + 0.01).toFixed(2), delta), false);
});

test("a blank or non-finite currency answer cannot pass a zero result", () => {
  assert.equal(matchesMoney("", 0), false);
  assert.equal(matchesMoney("  ", 0), false);
  assert.equal(matchesMoney("Infinity", 0), false);
  assert.equal(matchesMoney("0", 0), true);
});
