export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://viniciusvirtuoso.com";
export const CONTATO_EMAIL = process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "";

// O openGraph de uma página substitui o do layout inteiro, então cada uma precisa repetir a base.
export const OG_BASE = { locale: "pt_BR", siteName: "Vinicius Virtuoso" } as const;

export const LINKS = {
  github: "https://github.com/vinicius-virtuoso",
  linkedin: "https://www.linkedin.com/in/vinicius-virtuoso",
  cv: "/cv/curriculo-vinicius-virtuoso.pdf",
} as const;

export const TECNOLOGIAS = {
  esquerda: ["TypeScript", "NestJS", "PostgreSQL"],
  direita: ["Next.js", "Redis", "Docker"],
} as const;

export const AREAS = [
  { titulo: "Backend", texto: "APIs REST, autenticação, filas e workers.", techs: ["NestJS", "Node.js", "PostgreSQL", "Redis", "BullMQ", "Drizzle", "Prisma"] },
  { titulo: "Frontend", texto: "Interfaces acessíveis em React e Next.js.", techs: ["React", "Next.js", "TypeScript", "Tailwind", "shadcn/ui"] },
  { titulo: "Infra e integrações", texto: "Docker, CI e integração entre sistemas.", techs: ["Docker", "Linux", "Nginx", "GitHub Actions", "n8n", "Power BI API"] },
] as const;
