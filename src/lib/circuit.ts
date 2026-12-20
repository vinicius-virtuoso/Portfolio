export type Point = { x: number; y: number };

// Caminho ortogonal de `from` até `to`. "h" sai na horizontal, "v" sai na vertical.
export function tracePoints(from: Point, to: Point, axis: "h" | "v" = "h"): Point[] {
  if (axis === "h") {
    if (from.y === to.y) return [from, to];
    const mx = from.x + (to.x - from.x) / 2;
    return [from, { x: mx, y: from.y }, { x: mx, y: to.y }, to];
  }
  if (from.x === to.x) return [from, to];
  const my = from.y + (to.y - from.y) / 2;
  return [from, { x: from.x, y: my }, { x: to.x, y: my }, to];
}

export function pathD(points: Point[]): string {
  return points.map((p, i) => `${i === 0 ? "M" : "L"}${p.x} ${p.y}`).join(" ");
}

// Valores para animar um ponto de luz ao longo da trilha, com velocidade constante.
export function pulseKeyframes(points: Point[]): { x: number[]; y: number[]; times: number[] } {
  const acumulado = [0];
  for (let i = 1; i < points.length; i++) {
    const d = Math.abs(points[i].x - points[i - 1].x) + Math.abs(points[i].y - points[i - 1].y);
    acumulado.push(acumulado[i - 1] + d);
  }
  const total = acumulado[acumulado.length - 1] || 1;
  return { x: points.map((p) => p.x), y: points.map((p) => p.y), times: acumulado.map((a) => a / total) };
}
