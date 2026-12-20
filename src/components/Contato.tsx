import { CONTATO_EMAIL, LINKS } from "@/lib/site";
import CopiarEmail from "./CopiarEmail";

export default function Contato() {
  return (
    <section id="contato" aria-labelledby="contato-titulo" className="scroll-mt-20 mx-auto max-w-6xl px-5 py-20 md:px-8">
      <p className="font-mono text-sm text-accent">{"// contato"}</p>
      <h2 id="contato-titulo" className="mt-2 max-w-xl font-mono text-2xl text-balance md:text-4xl">Vamos conversar sobre a próxima vaga?</h2>
      <div className="mt-8 flex flex-wrap gap-3">
        <a href={LINKS.linkedin} className="rounded bg-accent px-5 py-3 font-mono text-sm font-medium text-accent-ink transition-opacity hover:opacity-90">falar no LinkedIn</a>
        <a href={LINKS.github} className="rounded border border-line px-5 py-3 font-mono text-sm transition-colors hover:border-accent hover:text-accent">ver GitHub</a>
        <a href={LINKS.cv} download className="rounded border border-line px-5 py-3 font-mono text-sm transition-colors hover:border-accent hover:text-accent">baixar currículo</a>
        {CONTATO_EMAIL && <CopiarEmail email={CONTATO_EMAIL} />}
      </div>
    </section>
  );
}
