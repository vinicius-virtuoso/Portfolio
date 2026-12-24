import { imagemOg, OG_SIZE } from "@/lib/og";

export const size = OG_SIZE;
export const contentType = "image/png";
export const alt = "Vinicius Virtuoso, Desenvolvedor Full Stack | Backend";

export default function Image() {
  return imagemOg("Construo sistemas web, do banco de dados à interface.", "APIs, bancos de dados e interfaces em TypeScript, NestJS e Next.js.");
}
