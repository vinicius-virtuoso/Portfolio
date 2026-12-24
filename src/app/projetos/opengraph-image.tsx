import { imagemOg, OG_SIZE } from "@/lib/og";

export const size = OG_SIZE;
export const contentType = "image/png";
export const alt = "Projetos de Vinicius Virtuoso";

export default function Image() {
  return imagemOg("Projetos", "Estudos de caso: o problema, as decisões técnicas e o que cada um prova.");
}
