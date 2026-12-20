"use client";

import { LazyMotion, m, useReducedMotion } from "motion/react";
import { TECNOLOGIAS } from "@/lib/site";
import { pathD, pulseKeyframes, tracePoints, type Point } from "@/lib/circuit";

type No = { label: string; cx: number; cy: number; trilha: Point[] };

const CHIP_W = 132;
const CHIP_H = 36;

// Desktop: nó central no meio, três tecnologias de cada lado, trilhas ortogonais.
const DESK = { w: 560, h: 380, centro: { x: 280, y: 190, w: 124, h: 42 } };
function nosDesktop(): No[] {
  const ys = [60, 190, 320];
  const saida = [-12, 0, 12];
  const nos: No[] = [];
  TECNOLOGIAS.esquerda.forEach((label, i) => {
    const cx = 80;
    nos.push({ label, cx, cy: ys[i], trilha: tracePoints({ x: DESK.centro.x - DESK.centro.w / 2, y: DESK.centro.y + saida[i] }, { x: cx + CHIP_W / 2, y: ys[i] }) });
  });
  TECNOLOGIAS.direita.forEach((label, i) => {
    const cx = 480;
    nos.push({ label, cx, cy: ys[i], trilha: tracePoints({ x: DESK.centro.x + DESK.centro.w / 2, y: DESK.centro.y + saida[i] }, { x: cx - CHIP_W / 2, y: ys[i] }) });
  });
  return nos;
}

// Mobile: nó central no topo, uma espinha vertical e ramais curtos para cada lado.
const MOB = { w: 320, h: 360, centro: { x: 160, y: 40, w: 124, h: 42 } };
function nosMobile(): No[] {
  const ys = [140, 230, 320];
  const nos: No[] = [];
  const topo = { x: MOB.centro.x, y: MOB.centro.y + MOB.centro.h / 2 };
  TECNOLOGIAS.esquerda.forEach((label, i) => {
    nos.push({ label, cx: 75, cy: ys[i], trilha: [topo, { x: topo.x, y: ys[i] }, { x: 75 + CHIP_W / 2, y: ys[i] }] });
  });
  TECNOLOGIAS.direita.forEach((label, i) => {
    nos.push({ label, cx: 245, cy: ys[i], trilha: [topo, { x: topo.x, y: ys[i] }, { x: 245 - CHIP_W / 2, y: ys[i] }] });
  });
  return nos;
}

const pulso = (i: number) => ({ duration: 2.6, delay: 1.2 + i * 0.45, repeat: Infinity, repeatDelay: 2.4, ease: "linear" as const });

function Circuito({ nos, dim, centro, className }: { nos: No[]; dim: { w: number; h: number }; centro: { x: number; y: number; w: number; h: number }; className: string }) {
  const reduzir = useReducedMotion();
  return (
    <svg viewBox={`0 0 ${dim.w} ${dim.h}`} className={className} aria-hidden="true" focusable="false">
      {nos.map((n, i) => (
        <m.path
          key={`t-${n.label}`}
          d={pathD(n.trilha)}
          fill="none"
          stroke="var(--color-accent)"
          strokeOpacity={0.55}
          strokeWidth={1.5}
          strokeLinejoin="round"
          initial={reduzir ? false : { pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.9, delay: 0.15 * i, ease: "easeOut" }}
        />
      ))}
      {!reduzir &&
        nos.map((n, i) => {
          const k = pulseKeyframes(n.trilha);
          return (
            <m.circle
              key={`p-${n.label}`}
              r={3}
              fill="var(--color-accent)"
              className="glow"
              initial={{ cx: k.x[0], cy: k.y[0], opacity: 0 }}
              animate={{ cx: k.x, cy: k.y, opacity: [0, 1, 1, 0] }}
              transition={{
                cx: { ...pulso(i), times: k.times },
                cy: { ...pulso(i), times: k.times },
                opacity: { ...pulso(i), times: [0, 0.1, 0.9, 1] },
              }}
            />
          );
        })}
      {nos.map((n, i) => (
        <m.g
          key={`n-${n.label}`}
          initial={reduzir ? false : { opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4, delay: 0.5 + 0.1 * i }}
          style={{ transformBox: "fill-box", transformOrigin: "center" }}
        >
          <rect x={n.cx - CHIP_W / 2} y={n.cy - CHIP_H / 2} width={CHIP_W} height={CHIP_H} rx={6} fill="var(--color-surface)" stroke="var(--color-accent)" strokeOpacity={0.6} />
          <text x={n.cx} y={n.cy + 4.5} textAnchor="middle" className="font-mono" fontSize={13} fill="var(--color-fg)">
            {n.label}
          </text>
        </m.g>
      ))}
      <g className="glow">
        <rect x={centro.x - centro.w / 2} y={centro.y - centro.h / 2} width={centro.w} height={centro.h} rx={6} fill="var(--color-accent)" />
        <text x={centro.x} y={centro.y + 4.5} textAnchor="middle" className="font-mono" fontSize={13} fontWeight={600} fill="var(--color-accent-ink)">
          full stack
        </text>
      </g>
    </svg>
  );
}

export default function CircuitHero() {
  return (
    <LazyMotion features={() => import("./motionFeatures").then((mod) => mod.default)}>
      <Circuito nos={nosMobile()} dim={MOB} centro={MOB.centro} className="mx-auto w-full max-w-sm md:hidden" />
      <Circuito nos={nosDesktop()} dim={DESK} centro={DESK.centro} className="hidden w-full md:block" />
    </LazyMotion>
  );
}
