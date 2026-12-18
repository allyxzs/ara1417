import { test } from "node:test";
import assert from "node:assert/strict";
import { demo, forecast, ovalBoundaryLat, plan, probability, requiredKp, verdict, DEMO_NIGHTS } from "../src/aurora.ts";
import { graficoSvg } from "../src/grafico.ts";

test("oval boundary moves equatorward with Kp", () => {
  assert.equal(ovalBoundaryLat(0), 67);
  assert.equal(ovalBoundaryLat(5), 57);
});
test("required Kp for latitude", () => {
  assert.equal(requiredKp(67), 0);
  assert.ok(Math.abs(requiredKp(57) - 5) < 0.001);
});
test("probability rises with Kp", () => {
  const base = DEMO_NIGHTS[0];
  assert.ok(probability({ ...base, kp: 8 }) > probability({ ...base, kp: 2 }));
});
test("clouds and moonlight reduce probability", () => {
  const base = DEMO_NIGHTS[0];
  assert.ok(probability({ ...base, cloud_pct: 90 }) < probability(base));
  assert.ok(probability({ ...base, moon_pct: 100 }) < probability(base));
});
test("no darkness, no aurora", () => {
  assert.equal(probability({ ...DEMO_NIGHTS[0], darkness_hours: 0 }), 0);
});
test("validation rejects bad Kp", () => {
  assert.throws(() => probability({ ...DEMO_NIGHTS[0], kp: 12 }));
});
test("forecast shape and verdict", () => {
  const f = forecast(DEMO_NIGHTS[0]);
  assert.ok((f.probability_pct as number) > 50);
  assert.equal(verdict(80), "excellent chance — go out");
});
test("plan picks best night", () => {
  const p = plan(DEMO_NIGHTS);
  assert.equal(p.best_label, "weekend");
  assert.equal(demo().best_label, "weekend");
});
test("grafico deterministic", () => {
  assert.equal(graficoSvg(), graficoSvg());
  assert.ok(graficoSvg().includes("<svg"));
});
