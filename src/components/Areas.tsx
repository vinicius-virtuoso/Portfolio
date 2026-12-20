import { AREAS } from "@/lib/site";

export default function Areas() {
  return (
    <section aria-labelledby="areas" className="mx-auto max-w-6xl px-5 py-16 md:px-8">
      <h2 id="areas" className="sr-only">Áreas de atuação</h2>
      <ul className="grid gap-4 md:grid-cols-3">
        {AREAS.map((a) => (
          <li key={a.titulo} className="rounded-lg border border-line bg-surface p-6 transition-colors hover:border-accent/60">
            <h3 className="font-mono text-lg text-accent">{a.titulo}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">{a.texto}</p>
            <p className="mt-5 font-mono text-xs leading-6 text-muted">{a.techs.join(" · ")}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
