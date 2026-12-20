import Link from "next/link";
import Header from "@/components/Header";

export default function NotFound() {
  return (
    <>
      <Header />
      <main id="conteudo" className="mx-auto max-w-3xl px-5 py-24 md:px-8">
        <p className="font-mono text-sm text-accent">{"// 404"}</p>
        <h1 className="mt-2 font-mono text-3xl">Página não encontrada</h1>
        <p className="mt-4 text-muted">O endereço não existe ou mudou.</p>
        <Link href="/" className="mt-6 inline-block rounded border border-line px-5 py-3 font-mono text-sm hover:border-accent hover:text-accent">voltar para o início</Link>
      </main>
    </>
  );
}
