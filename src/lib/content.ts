import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { z } from "zod";

export const projetoSchema = z.object({
  titulo: z.string().min(1),
  /** completa o <title>: "Tombo: biblioteca escolar..." */
  subtitulo: z.string().min(1).optional(),
  telas: z.array(z.object({ src: z.string().startsWith("/"), alt: z.string().min(1), largura: z.number().int(), altura: z.number().int() })).default([]),
  resumo: z.string().min(1).max(180),
  stack: z.array(z.string().min(1)).min(1),
  ordem: z.number().int(),
  destaque: z.boolean().default(false),
  /** false tira da home e de /projetos; a página do projeto continua no ar. */
  listado: z.boolean().default(true),
  status: z.enum(["no-ar", "interno", "em-construcao"]),
  demo: z.url().optional(),
  codigo: z.url().optional(),
});

export type Projeto = z.infer<typeof projetoSchema> & { slug: string; corpo: string };

export const STATUS_LABEL = {
  "no-ar": "no ar",
  interno: "em produção (interno)",
  "em-construcao": "em construção",
} as const;

const DEFAULT_DIR = path.join(process.cwd(), "content", "projetos");

export function getProjetos(dir: string = DEFAULT_DIR): Projeto[] {
  const arquivos = fs.readdirSync(dir).filter((f) => f.endsWith(".mdx"));
  const projetos = arquivos.map((arquivo): Projeto => {
    const { data, content } = matter(fs.readFileSync(path.join(dir, arquivo), "utf8"));
    const resultado = projetoSchema.safeParse(data);
    if (!resultado.success) {
      const campos = resultado.error.issues.map((i) => `${i.path.join(".") || "frontmatter"}: ${i.message}`).join("; ");
      throw new Error(`Projeto inválido em ${arquivo}: ${campos}`);
    }
    return { ...resultado.data, slug: arquivo.replace(/\.mdx$/, ""), corpo: content };
  });
  return projetos.sort((a, b) => a.ordem - b.ordem);
}

export function getListados(dir?: string): Projeto[] {
  return getProjetos(dir).filter((p) => p.listado);
}

export function getProjeto(slug: string, dir?: string): Projeto | undefined {
  return getProjetos(dir).find((p) => p.slug === slug);
}
