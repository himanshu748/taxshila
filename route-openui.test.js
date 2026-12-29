import { test } from "node:test";
import assert from "node:assert/strict";
import { parseRoute, practicePath, browserHref } from "./ui/routes.js";
import { programForExercise } from "./ui/openui.js";
import { presets } from "./math.js";
const route = (path, protocol="https:") => parseRoute(new URL(path, protocol==="file:" ? "file:///Taxshila.html" : "https://example.test/"));
test("real direct routes and inherited hash links map to views",()=>{
  assert.equal(route("/case").page,"/case");
  assert.equal(route("/#lessons").page,"/practice");
  assert.equal(route("/technology").page,"/technology");
  assert.equal(route("/unknown").page,"/");
  assert.deepEqual(route("/practice?role=freelance&lesson=gst"),{page:"/practice",role:"freelance",index:1});
  assert.deepEqual(route("/practice?role=salary"),{page:"/practice",role:"salary",index:2});
  assert.deepEqual(route("/practice?role=unknown&lesson=no"),{page:"/practice",role:null,index:0});
  assert.deepEqual(route("#/practice?role=student&lesson=gst","file:"),{page:"/practice",role:"student",index:1});
  assert.equal(practicePath("student",1),"/practice?role=student&lesson=gst");
  assert.equal(browserHref("/case","file:"),"#/case");
});
test("OpenUI program is typed and restricted to actual components and numeric parameters",()=>{
  assert.equal(programForExercise(presets[0]),"root = TdsLedger(20000, 18000, 2000, 0)");
  assert.equal(programForExercise(presets[1]),"root = GstSplit(1180, 18, 0, 0)");
  assert.equal(programForExercise(presets[2]),"root = TaxBands(900000, 0, 0, 0)");
  assert.equal(programForExercise({...presets[1],kind:"Hack()"}),null);
  assert.equal(programForExercise({...presets[1],a:"100);Other()"}),null);
  assert.equal(programForExercise({...presets[1],b:101}),null);
  assert.equal(programForExercise({...presets[1],c:1}),null);
  assert.equal(programForExercise({...presets[2],a:1200001}),null);
});
