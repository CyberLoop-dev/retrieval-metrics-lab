import test from "node:test";
import assert from "node:assert/strict";
import { evaluate } from "../public/metrics.js";

test("computes ranking metrics for a relevant first result",()=>{
  const result=evaluate({q1:{a:2,b:1}},{q1:["a","x","b"]},2);
  assert.equal(result.rows[0].precision,0.5);
  assert.equal(result.rows[0].recall,0.5);
  assert.equal(result.rows[0].reciprocalRank,1);
  assert.ok(result.rows[0].ndcg>0.7);
});
