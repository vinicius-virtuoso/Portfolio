import CircuitHero from "./CircuitHero";
import { getListados } from "@/lib/content";
import { LINKS, TECNOLOGIAS } from "@/lib/site";

export default function Hero() {
  const techs = [...TECNOLOGIAS.esquerda, ...TECNOLOGIAS.direita];
  const noAr = getListados().filter((p) => p.status === "no-ar").length;
  return (
    <section className="mx-auto grid max-w-6xl items-center gap-10 px-5 pb-16 pt-14 md:grid-cols-[1.05fr_1fr] md:px-8 md:pb-24 md:pt-20">
      <div>
        <p className="inline-block rounded bg-accent px-2 py-1 font-mono text-xs font-medium text-accent-ink">Full Stack | Backend</p>
        <h1 className="mt-5 font-mono text-3xl font-medium leading-tight text-balance md:text-4xl lg:text-5xl">Construo sistemas web, do banco de dados à interface.</h1>
        <p className="mt-5 max-w-xl text-base leading-relaxed text-muted md:text-lg">
          Sou Vinicius Virtuoso. Construo APIs, bancos de dados e interfaces em TypeScript e já mantenho um sistema em produção. Procuro minha primeira vaga de desenvolvimento Full Stack, inclusive remota.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="#projetos" className="rounded bg-accent px-5 py-3 font-mono text-sm font-medium text-accent-ink transition-opacity hover:opacity-90">ver projetos</a>
          <a href={LINKS.cv} download className="rounded border border-line px-5 py-3 font-mono text-sm transition-colors hover:border-accent hover:text-accent">baixar currículo</a>
        </div>
        <dl className="mt-10 flex gap-10">
          <div><dt className="sr-only">Projetos públicos no ar</dt><dd className="font-mono"><span className="text-4xl">{noAr}</span><span className="ml-2 text-xs uppercase tracking-wide text-muted">projetos públicos no ar</span></dd></div>
          <div><dt className="sr-only">Sistemas internos em produção</dt><dd className="font-mono"><span className="text-4xl">1</span><span className="ml-2 text-xs uppercase tracking-wide text-muted">sistema em produção</span></dd></div>
        </dl>
      </div>
      <div>
        <CircuitHero />
        <ul className="sr-only" aria-label="Tecnologias principais">
          {techs.map((t) => <li key={t}>{t}</li>)}
        </ul>
      </div>
    </section>
  );
}
