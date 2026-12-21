import Link from "next/link";
import { getListados } from "@/lib/content";
import ProjetoCard from "./ProjetoCard";

export default function Projetos() {
  const projetos = getListados().filter((p) => p.destaque);
  return (
    <section id="projetos" aria-labelledby="projetos-titulo" className="scroll-mt-20 mx-auto max-w-6xl px-5 py-16 md:px-8">
      <p className="font-mono text-sm text-accent">{"// projetos"}</p>
      <h2 id="projetos-titulo" className="mt-2 font-mono text-2xl md:text-3xl">Trabalhos que dá para abrir</h2>
      <p className="mt-3 max-w-2xl text-muted">Cada um tem estudo de caso: o problema, as decisões técnicas e o que ele prova.</p>
      <ul className="mt-8 grid gap-4 md:grid-cols-2 [&>li]:relative">
        {projetos.map((p) => <ProjetoCard key={p.slug} p={p} />)}
      </ul>
      <Link href="/projetos" className="mt-8 inline-block font-mono text-sm text-accent hover:underline">ver todos os projetos →</Link>
    </section>
  );
}
