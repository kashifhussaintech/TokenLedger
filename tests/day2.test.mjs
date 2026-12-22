import { test } from "node:test";
import assert from "node:assert/strict";
import {
  estimate,
  summary,
  sample,
  models,
  tasks,
  lines,
} from "../lib/engine.ts";
const calc = (x = {}) => estimate({ ...sample, ...x });
const close = (x, y) => assert.ok(Math.abs(x - y) < 1e-6, x + " vs " + y);
test("Groq 120B receives the published half price for overnight traffic", () => {
  const row = calc({ model: 15, batch: 100 });
  assert.equal(row.m.id, 15);
  close(row.total, 7.41);
  close(row.extra, 0);
});
test("commitment uses the replacement model and preserves the batch portion", () => {
  const row = calc({ batch: 50 });
  close(row.total, 14.82 * 0.75);
  close(row.extra, 14.82 * 0.5 * 0.2);
});
test("full cache savings beat batch and commitment on the same traffic", () => {
  const row = calc({
    quality: 3,
    input: 12000,
    output: 0,
    prefix: 100,
    batch: 100,
  });
  assert.ok(row.changes[2] > 0);
  close(row.changes[3], 0);
  close(row.extra, 0);
});
test("never describe a required quality increase as negative savings on the original list", () => {
  const row = calc({ model: 12, quality: 3 });
  assert.ok(row.saved < 0);
  assert.equal(row.m.tiers[0], "3");
  assert.ok(row.committed > row.current);
});
test("retain existing model when two plans tie", () => {
  const row = calc({ model: 6, task: 3, quality: 1 });
  assert.equal(row.m.id, 6);
});
test("Mistral pricing covers all three catalog entries but excludes unverified preview batch rates", () => {
  for (const id of [10, 11, 12]) assert.equal(models[id].batch, true);
  assert.ok(!models[16].batch);
});
test("cache reuse must be feasible after splitting traffic", () => {
  const r = calc({
    quality: 3,
    requests: 10,
    input: 10000,
    prefix: 42,
    batch: 90,
  });
  assert.equal(r.changes[2], 0);
});
test("the same rules hold for every task, provider and quality floor", () => {
  for (const { id } of models)
    for (const task of tasks.keys())
      for (const quality of [1, 2, 3]) {
        const r = calc({
          model: id,
          task,
          quality,
          prefix: 75,
          batch: 40,
          easy: 65,
          input: 9000,
        });
        assert.ok(Number(r.m.tiers[task]) >= quality);
        assert.ok(
          r.total >= 0 && r.committed >= 0 && r.committed <= r.total + 1e-7,
        );
        close(r.current - r.changes.reduce((a, b) => a + b, 0), r.total);
        close(r.total - r.extra, r.committed);
        if (quality === 3) assert.equal(r.routing, 0);
        assert.ok(r.options.some((x) => x.id === r.m.id));
      }
});
test("multiple workloads reconcile including commitment", () => {
  const r = summary([sample, { ...sample, batch: 100 }]);
  close(
    r.commit,
    r.rows.reduce((a, x) => a + x.committed, 0),
  );
});
test("LLM responses outside the allowed ranges are rejected", () => {
  for (const invalid of [
    { model: 999 },
    { input: 0 },
    { batch: 101 },
    { easy: -1 },
    { requests: 0.5 },
    { quality: 4 },
  ])
    assert.throws(() => lines.parse([{ ...sample, ...invalid }]));
});
