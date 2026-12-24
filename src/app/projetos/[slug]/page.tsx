import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { getProjeto, getProjetos, STATUS_LABEL } from "@/lib/content";
import { OG_BASE } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return getProjetos().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = getProjeto((await params).slug);
  if (!p) return {};
  const title = p.subtitulo ? `${p.titulo}: ${p.subtitulo}` : p.titulo;
  const url = `/projetos/${p.slug}`;
  return { title, description: p.resumo, alternates: { canonical: url }, openGraph: { ...OG_BASE, url, title, description: p.resumo, type: "article" } };
}

const mdx = {
  h2: (props: React.ComponentProps<"h2">) => <h2 className="mb-3 mt-10 font-mono text-xl text-accent" {...props} />,
  p: (props: React.ComponentProps<"p">) => <p className="mb-4 leading-relaxed text-muted" {...props} />,
  ul: (props: React.ComponentProps<"ul">) => <ul className="mb-4 list-disc space-y-2 pl-5 leading-relaxed text-muted marker:text-accent" {...props} />,
  strong: (props: React.ComponentProps<"strong">) => <strong className="font-medium text-fg" {...props} />,
  code: (props: React.ComponentProps<"code">) => <code className="rounded bg-surface-2 px-1.5 py-0.5 font-mono text-[0.9em] text-fg" {...props} />,
};

export default async function ProjetoPage({ params }: { params: Promise<{ slug: string }> }) {
  const p = getProjeto((await params).slug);
  if (!p) notFound();
  return (
    <>
      <Header />
      <main id="conteudo" className="mx-auto max-w-3xl px-5 py-14 md:px-8">
        <Link href="/projetos" className="font-mono text-sm text-muted hover:text-accent">← todos os projetos</Link>
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <h1 className="font-mono text-3xl md:text-4xl">{p.titulo}</h1>
          <span className="rounded border border-line px-2 py-0.5 font-mono text-xs text-muted">{STATUS_LABEL[p.status]}</span>
        </div>
        <p className="mt-4 text-lg leading-relaxed text-muted">{p.resumo}</p>
        <p className="mt-5 font-mono text-xs leading-6 text-muted">{p.stack.join(" · ")}</p>
        {(p.demo || p.codigo) && (
          <div className="mt-6 flex flex-wrap gap-3">
            {p.demo && <a href={p.demo} className="rounded bg-accent px-5 py-3 font-mono text-sm font-medium text-accent-ink transition-opacity hover:opacity-90">ver demonstração ↗</a>}
            {p.codigo && <a href={p.codigo} className="rounded border border-line px-5 py-3 font-mono text-sm transition-colors hover:border-accent hover:text-accent">código no GitHub ↗</a>}
          </div>
        )}
        {p.telas.length > 0 && (
          <div className="mt-8 space-y-6">
            {p.telas.map((t, i) => (
              <figure key={t.src}>
                <Image loading={i === 0 ? "eager" : "lazy"} src={t.src} alt={t.alt} width={t.largura} height={t.altura} sizes="(min-width: 768px) 704px, 100vw" className="h-auto w-full rounded-lg border border-line" />
                <figcaption className="mt-2 text-sm text-muted">{t.alt}</figcaption>
              </figure>
            ))}
          </div>
        )}
        <article className="mt-6 border-t border-line pt-2">
          <MDXRemote source={p.corpo} components={mdx} />
        </article>
      </main>
      <Footer />
    </>
  );
}
