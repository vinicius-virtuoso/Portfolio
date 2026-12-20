# Portfólio v3 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans (executado nativamente numa sessão só, por pedido do Vinicius).

**Goal:** Recriar o portfólio como site estático Full Stack Júnior, grafite com acento verde, hero de tecnologias em circuito, conteúdo em MDX no repo.

**Architecture:** Next.js 16 App Router, Server Components por padrão; só o hero e o botão de copiar e-mail são client. Conteúdo em `content/projetos/*.mdx` lido em build com `gray-matter`, validado por `zod`, renderizado com `next-mdx-remote/rsc`. Geometria do circuito é código puro e testado.

**Tech Stack:** Next 16, React 19, TypeScript strict, Tailwind v4, `motion` (LazyMotion), `zod`, `gray-matter`, `next-mdx-remote`, `node --test`, pnpm.

**Spec:** `docs/superpowers/specs/2026-12-20-portfolio-v3-design.md`

## Global Constraints

- Português; sem números, clientes ou resultados não verificáveis; Portal BI sem nome da empresa, URL ou métricas.
- Acento verde único; neon (glow) só em nós ativos e hover/foco.
- `prefers-reduced-motion` desliga todo movimento; só `transform`/`opacity` animados.
- Sem chamada externa em build além de fontes do `next/font`.
- E-mail só aparece se `NEXT_PUBLIC_CONTACT_EMAIL` estiver definido (decisão do Vinicius pendente).

## Review Focus

- Frontmatter inválido ou slug duplicado derruba o build com mensagem clara.
- Slug inexistente em `/projetos/<slug>` responde 404.
- Projeto sem `demo` ou `codigo` não renderiza botão quebrado.
- Mobile 360px sem scroll horizontal; foco por teclado sempre visível.
- JS do hero acima de ~30 KB gzip: cair para CSS puro.

---

### Task 1: Base e limpeza
**Files:** remover `src/pages`, `src/components`, `src/lib`, `src/styles`, `package-lock.json`; criar `src/app/layout.tsx`, `src/app/globals.css`, `postcss.config.mjs`; modificar `package.json`, `next.config.js`, `.env.example`, `.gitignore`.
- Produces: tokens Tailwind (`bg`, `surface`, `line`, `fg`, `muted`, `accent`), fontes via `next/font` (mono + sans).
- Verificar: `pnpm build` passa com página vazia.

### Task 2: Conteúdo
**Files:** `src/lib/content.ts`, `src/lib/content.test.ts`, `content/projetos/{lumen,stackmap,portal-bi,synapse}.mdx`.
- Produces: `type Projeto`, `getProjetos(dir?: string): Projeto[]` (ordenados por `ordem`), `getProjeto(slug, dir?): Projeto | undefined`; lança erro em frontmatter inválido ou slug duplicado.
- Testes: ordenação, campo faltando falha, slug duplicado falha, todos os MDX reais válidos.

### Task 3: Circuito (lógica)
**Files:** `src/lib/circuit.ts`, `src/lib/circuit.test.ts`.
- Produces: `tracePoints(from, to): Point[]` (ortogonal), `pathD(points): string`, `pulseKeyframes(points): { x: number[]; y: number[]; times: number[] }`.
- Testes: pontos ortogonais, `times` começam em 0, terminam em 1, crescentes.

### Task 4: Hero
**Files:** `src/components/CircuitHero.tsx` (client), `src/components/Hero.tsx`.
- Consumes: Task 3. SVG desktop e vertical mobile; lista `sr-only` das tecnologias; estático com reduced motion.

### Task 5: Seções e páginas
**Files:** `Header`, `Areas`, `Sobre`, `Projetos`, `Contato`, `CopiarEmail` (client), `Footer`, `src/app/page.tsx`, `src/app/projetos/[slug]/page.tsx`, `not-found.tsx`.

### Task 6: SEO, A11y, CI, README
**Files:** `sitemap.ts`, `robots.ts`, metadata por página, `.github/workflows/ci.yml`, `README.md`.

### Task 7: Verificação e push
`pnpm lint && pnpm typecheck && pnpm test && pnpm build`; conferir no navegador (desktop e 360px); push da branch.
