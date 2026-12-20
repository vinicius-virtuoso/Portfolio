import Link from "next/link";
import { STATUS_LABEL, type Projeto } from "@/lib/content";

export default function ProjetoCard({ p }: { p: Projeto }) {
  return (
    <li className="flex flex-col rounded-lg border border-line bg-surface p-6 transition-colors hover:border-accent/60">
      <div className="flex items-start justify-between gap-3">
        <h3 className="font-mono text-xl">
          <Link href={`/projetos/${p.slug}`} className="after:absolute after:inset-0 hover:text-accent">{p.titulo}</Link>
        </h3>
        <span className="shrink-0 rounded border border-line px-2 py-0.5 font-mono text-xs text-muted">{STATUS_LABEL[p.status]}</span>
      </div>
      <p className="mt-3 text-sm leading-relaxed text-muted">{p.resumo}</p>
      <p className="mt-5 font-mono text-xs leading-6 text-muted">{p.stack.join(" · ")}</p>
      <p className="mt-5 font-mono text-sm text-accent">ler o estudo de caso →</p>
    </li>
  );
}
