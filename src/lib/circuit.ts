export type Point = { x: number; y: number };

// Caminho ortogonal (só segmentos horizontais e verticais) de `from` até `to`, saindo na horizontal.
export function tracePoints(from: Point, to: Point): Point[] {
  if (from.y === to.y) return [from, to];
  const mx = from.x + (to.x - from.x) / 2;
  return [from, { x: mx, y: from.y }, { x: mx, y: to.y }, to];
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
