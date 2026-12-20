import { test } from "node:test";
import assert from "node:assert/strict";
import { tracePoints, pathD, pulseKeyframes } from "./circuit.ts";

const ortogonal = (pts: { x: number; y: number }[]) =>
  pts.every((p, i) => i === 0 || p.x === pts[i - 1].x || p.y === pts[i - 1].y);

test("trilha horizontal reta quando as alturas são iguais", () => {
  assert.equal(tracePoints({ x: 0, y: 5 }, { x: 10, y: 5 }).length, 2);
});

test("trilhas nos dois eixos só têm segmentos ortogonais e terminam no destino", () => {
  for (const axis of ["h", "v"] as const) {
    const pts = tracePoints({ x: 0, y: 0 }, { x: 40, y: 30 }, axis);
    assert.ok(ortogonal(pts));
    assert.deepEqual(pts[pts.length - 1], { x: 40, y: 30 });
  }
});

test("pathD gera M e L", () => {
  assert.equal(pathD([{ x: 1, y: 2 }, { x: 3, y: 2 }]), "M1 2 L3 2");
});

test("pulseKeyframes: times de 0 a 1, crescentes, mesmo tamanho dos pontos", () => {
  const pts = tracePoints({ x: 0, y: 0 }, { x: 40, y: 30 });
  const k = pulseKeyframes(pts);
  assert.equal(k.times[0], 0);
  assert.equal(k.times[k.times.length - 1], 1);
  assert.ok(k.times.every((t, i) => i === 0 || t >= k.times[i - 1]));
  assert.equal(k.x.length, pts.length);
});

test("pulseKeyframes não divide por zero com pontos repetidos", () => {
  const k = pulseKeyframes([{ x: 1, y: 1 }, { x: 1, y: 1 }]);
  assert.ok(k.times.every((t) => Number.isFinite(t)));
});
