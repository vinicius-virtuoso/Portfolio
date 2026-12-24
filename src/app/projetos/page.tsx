import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProjetoCard from "@/components/ProjetoCard";
import { getListados } from "@/lib/content";
import { OG_BASE } from "@/lib/site";

const titulo = "Projetos";
const descricao = "Todos os projetos de Vinicius Virtuoso, cada um com estudo de caso, decisões técnicas e, quando há, demonstração e código.";

export const metadata: Metadata = {
  title: titulo,
  description: descricao,
  alternates: { canonical: "/projetos" },
  openGraph: { ...OG_BASE, url: "/projetos", title: titulo, description: descricao, type: "website" },
};

export default function ProjetosPage() {
  return (
    <>
      <Header />
      <main id="conteudo" className="mx-auto max-w-6xl px-5 py-14 md:px-8">
        <p className="font-mono text-sm text-accent">{"// projetos"}</p>
        <h1 className="mt-2 font-mono text-3xl md:text-4xl">Todos os projetos</h1>
        <p className="mt-4 max-w-2xl text-muted">Cada um tem estudo de caso: o problema, as decisões técnicas e o que ele prova.</p>
        <h2 className="sr-only">Lista de projetos</h2>
        <ul className="mt-8 grid gap-4 md:grid-cols-2 [&>li]:relative">
          {getListados().map((p) => <ProjetoCard key={p.slug} p={p} />)}
        </ul>
      </main>
      <Footer />
    </>
  );
}
