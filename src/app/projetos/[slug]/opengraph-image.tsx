import { imagemOg, OG_SIZE } from "@/lib/og";
import { getProjeto, getProjetos } from "@/lib/content";

export const size = OG_SIZE;
export const contentType = "image/png";
export const alt = "Estudo de caso de um projeto de Vinicius Virtuoso";

export function generateStaticParams() {
  return getProjetos().map((p) => ({ slug: p.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const p = getProjeto((await params).slug)!;
  return imagemOg(p.titulo, p.resumo);
}
