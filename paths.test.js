import { test } from "node:test";
import assert from "node:assert/strict";
import {
  paths,
  getPath,
  pathPreset,
  nextPathLesson,
  sources,
} from "./ui/paths.js";
import { presets, compute } from "./math.js";

test("six unique paths all have bilingual content, documented sources and valid lesson order", () => {
  assert.equal(paths.length, 6);
  assert.equal(new Set(paths.map((p) => p.id)).size, 6);
  for (const p of paths) {
    assert.deepEqual([...p.order].sort(), [0, 1, 2]);
    assert.equal(getPath(p.id), p);
    for (const pair of [
      p.label,
      p.summary,
      p.focus,
      p.question,
      p.explanation,
      ...p.records,
      ...p.options,
    ]) {
      assert.equal(pair.length, 2);
      assert.ok(pair.every((s) => typeof s === "string" && s.length));
      assert.match(pair[1], /[\u0900-\u097f]/);
    }
    assert.ok(p.correct >= 0 && p.correct < p.options.length);
    assert.ok(
      p.refs.length > 0 &&
        p.refs.every((r) => new URL(sources[r]).protocol === "https:"),
    );
  }
});
test("role-specific presets are valid and retain invariant math for all 18 worksheets", () => {
  for (const p of paths)
    for (let i = 0; i < 3; i++) {
      const v = pathPreset(p.id, i, presets);
      assert.equal(v.kind, presets[i].kind);
      assert.ok(
        [v.a, v.b, v.c, v.d].every(
          (a) => Number.isFinite(a) && a >= 0 && a <= 1200000,
        ),
      );
      if (i === 0) {
        assert.ok(v.a >= v.b + v.c);
        assert.equal(compute(v).delta, v.a - v.b - v.c);
      }
      if (i === 1) {
        assert.ok(v.b <= 100);
        assert.ok(Math.abs(compute(v).result + compute(v).delta - v.a) < 0.001);
      }
      if (i === 2) assert.ok(compute(v).result <= 60000);
      v.a = 0;
      assert.notEqual(pathPreset(p.id, i, presets).a, 0);
    }
  assert.deepEqual(pathPreset("unknown", 0, presets), presets[0]);
  assert.notEqual(pathPreset("unknown", 0, presets), presets[0]);
  assert.equal(pathPreset("intern", 9, presets), null);
});
test("personalized navigation starts at the suggested first lesson and cycles through all three", () => {
  assert.equal(getPath("student").order[0], 1);
  assert.equal(getPath("salary").order[0], 2);
  assert.equal(getPath("freelance").order[0], 0);
  for (const p of paths) {
    for (const [i, lesson] of p.order.entries())
      assert.equal(nextPathLesson(p.id, lesson), p.order[(i + 1) % 3]);
  }
  assert.equal(nextPathLesson(null, 2), 0);
});
import { incomeBridges, bridgeResult } from "./ui/paths.js";
test("income bridges separate salary, expense and mixed-source arithmetic without inferring losses", () => {
  assert.equal(bridgeResult("salary", incomeBridges.salary.values), 765000);
  assert.equal(
    bridgeResult("freelance", incomeBridges.freelance.values),
    720000,
  );
  assert.equal(bridgeResult("creator", incomeBridges.creator.values), 480000);
  assert.equal(bridgeResult("mixed", incomeBridges.mixed.values), 920000);
  assert.equal(bridgeResult("mixed", [100, 200, 200]), 100);
  assert.equal(bridgeResult("mixed", [100, 200, 201]), null);
  assert.equal(bridgeResult("salary", [100, 101]), null);
  for (const bad of [
    [-1, 0],
    [10, Infinity],
    [10, NaN],
    [10, "5"],
    [10],
    [10000001, 5],
  ])
    assert.equal(bridgeResult("creator", bad), null);
  assert.equal(bridgeResult("freelance", [100.47, 29.3]), 71.17);
  assert.equal(bridgeResult("student", [10, 5]), null);
});
