import test from "node:test";
import assert from "node:assert/strict";
import { findJobs, getJob, listJobs } from "./jobs.js";

test("lists five jobs", () => {
  const jobs = listJobs();
  assert.equal(jobs.length, 5);
});

test("price filter", () => {
  const jobs = listJobs(0.005);
  assert.ok(jobs.every((j) => j.price_usdc <= 0.005));
  assert.ok(jobs.some((j) => j.franchise_id === "F1"));
  assert.ok(!jobs.some((j) => j.franchise_id === "F5"));
});

test("find pdf need", () => {
  const r = findJobs("extract plain text from PDF for indexing");
  assert.ok(r.candidate_count >= 1);
  assert.equal(r.candidates[0].franchise_id, "F2");
});

test("get F5 contract", () => {
  const j = getJob("F5");
  assert.ok(j);
  assert.equal(j!.price_usdc, 0.1);
  assert.equal(j!.atomic_amount, "100000");
});
