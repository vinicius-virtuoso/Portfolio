# Redesign vinicius.os: plano de implementação

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Objetivo:** Trocar o portfólio atual pelo "vinicius.os": uma área de trabalho com o README aberto no desktop, README em tela cheia no celular e páginas reais por projeto.

**Arquitetura:** Next.js com Pages Router e ISR. Os dados vêm do Hygraph por `fetch` em `getStaticProps`. A lógica pura (dados e janelas) fica em `src/lib/` e é testada com o test runner nativo do Node. A UI usa componentes React com CSS Modules, e os tokens do tema grafite ficam num `globals.css`. O sistema de janelas é JS próprio (Pointer Events), sem biblioteca.

**Stack:** Next 16, React 19, TypeScript, CSS Modules, `next/font/google`, `node --test` (Node 24 roda `.ts` direto).

**Spec:** [docs/superpowers/specs/2026-12-11-portfolio-redesign-design.md](../specs/2026-12-11-portfolio-redesign-design.md). Mockup de referência visual: [2026-12-11-portfolio-redesign-mockup.html](../specs/2026-12-11-portfolio-redesign-mockup.html), no tema grafite. Copie dele medidas, cores e textos.

## Restrições globais

- Pages Router; **não** migrar para o App Router.
- Sem dependências novas além de `next`, `react`, `react-dom` e seus `@types`. Testes com `node --test`, sem framework.
- Remover: `@stitches/react`, `@apollo/client`, `graphql`, `framer-motion`, `swiper`, `keen-slider`, `react-loading-skeleton`, `file-saver`, `@types/file-saver`, `phosphor-react`.
- `<html lang="pt-BR">`. Todo texto visível em português.
- Tema único grafite. Tokens: desk `#161513`, dot `#2a2723`, paper `#1f1d1a`, side `#1a1816`, bar `#272521`, line `#36332e`, edge `#0a0908`, ink `#ece6d9`, muted `#a39b8a`, faint `#948c7c`, accent `#7fd8a8`, on-accent `#0d2419`, accent-d `#4e9f76`, menubar `#12110f`, note `#d9c46a`, rule `#2e2b27`, hover `#2a2824`, cmd `#0f0e0c`, btn `#2a2824`. Bolinhas: `#e2725b`, `#e8b84a`, `#6ab47a`.
- Easings: `--ease-smooth-out: cubic-bezier(.22,1,.36,1)`; `--ease-bounce: cubic-bezier(.34,1.36,.64,1)`.
- Fontes: IBM Plex Mono (interface), Inter Tight (nome e títulos), Fraunces (só no título do `sobre`).
- Ponto de troca desktop/celular: **900px** (`@media (max-width: 899px)` = celular).
- `prefers-reduced-motion: reduce` desliga toda transição e mostra a frase digitada inteira.
- Variável `NEXT_PUBLIC_GRAPH_API_URL`. Sem ela, os dados vêm de fixtures locais (só para desenvolvimento).

## Foco da revisão

1. **Projeto sem `projectImage` ou sem `projectPreview`**: a janela e a página renderizam sem quebrar, com um bloco grafite no lugar da imagem e o botão "site indisponível" desabilitado (Tarefas 4 e 5).
2. **Slug inexistente em `/projects/<slug>`**: retorna 404, não uma tela "Carregando..." eterna nem um erro (Tarefa 5).
3. **`?abrir=` com valor desconhecido** (`/?abrir=xyz`): é ignorado; abre só o README (Tarefa 2).
4. **Janela arrastada e depois a tela diminuída**: as janelas voltam para dentro da área visível ao redimensionar (Tarefas 2 e 6).
5. **`socials.email` sem o prefixo `mailto:`** ou vazio: o comando `npx` copia o texto como está ou fica oculto, sem copiar "undefined" (Tarefas 1 e 4).

---

### Task 1 (Tarefa 1): Camada de dados (Hygraph via `fetch`, com fixtures)

**Arquivos:**
- Criar: `src/lib/content.ts`, `src/lib/fixtures.ts`
- Teste: `src/lib/content.test.ts`
- Modificar: `package.json` (script `"test": "node --test src/"`), `tsconfig.json` (`"allowImportingTsExtensions": true`, `"target": "es2017"`)

**Interfaces:**
- Produz (em `src/lib/content.ts`):
  ```ts
  export interface Skill { slug: string; title: string }
  export interface Personal { title: string; subtitle: string; description: string;
    socials: { github: string; linkedIn: string; email: string }; personalImage: { url: string } }
  export interface ProjectSummary { id: string; slug: string; title: string; description: string;
    projectImage: { url: string } | null; modelSkills: Skill[] }
  export interface Project extends ProjectSummary { githubUrl: string | null; projectPreview: string | null; obsProject: string | null }
  export function summarize(description: string, max?: number): string   // max padrão 40
  export function emailFromMailto(value: string | null | undefined): string  // "" quando vazio
  export async function getHome(): Promise<{ personal: Personal; featured: ProjectSummary[]; projects: ProjectSummary[]; details: Project[] }>  // details: todos os projetos completos, para abrir janelas sem novo fetch
  export async function getAllProjects(): Promise<ProjectSummary[]>
  export async function getProject(slug: string): Promise<Project | null>
  export async function getProjectSlugs(): Promise<string[]>
  ```

- [ ] **Passo 1: Escrever os testes que falham** em `src/lib/content.test.ts` (import `./content.ts`, `node:test`, `node:assert/strict`):
  - `summarize("Um projeto fullstack simples para gestão de tarefas.")` → `"Um projeto fullstack simples para gestão…"`
  - `summarize("Galeria e carrinho.")` → `"Galeria e carrinho"`
  - `summarize("Primeira frase. Segunda frase longa.")` → `"Primeira frase"`
  - `summarize("")` → `""`
  - `emailFromMailto("mailto:a@b.dev")` → `"a@b.dev"`; `emailFromMailto("a@b.dev")` → `"a@b.dev"`; `emailFromMailto(undefined)` → `""`
  - Com `NEXT_PUBLIC_GRAPH_API_URL` apagada: `getProject("nao-existe")` → `null`; `getProjectSlugs()` retorna os slugs das fixtures; `getHome().featured.length <= 4`.

- [ ] **Passo 2: Rodar e ver falhar.** `npm test`. Esperado: FAIL com "Cannot find module ./content.ts".

- [ ] **Passo 3: Implementar.**
  - `summarize`: pega a primeira frase (até o primeiro `". "` ou o fim) e tira o ponto final. Se tiver até `max` caracteres, devolve a frase. Senão, corta no último espaço até `max` e acrescenta `…`.
  - Consultas GraphQL: copiar as de `src/pages/index.tsx`, `src/pages/projects/[slug].tsx` e `src/components/ProjectsList/index.tsx`. Acrescentar `modelSkills { slug title }` nos resumos e remover o filtro de busca.
  - Um helper interno `query<T>(gql: string, variables?)` faz `POST` JSON para a URL e lança erro se houver `errors`. Se a variável de ambiente não existir, as funções públicas devem retornar as fixtures. Comentário: `// shortcut: fixtures quando NEXT_PUBLIC_GRAPH_API_URL falta; remover se o .env sempre existir`.
  - `src/lib/fixtures.ts`: 1 `Personal` (textos do site atual) e 5 projetos: Site.set, MyToDoS, Página de produto, Comentários interativos e um **sem `projectImage` e sem `projectPreview`** (cobre o Foco 1). As URLs de imagem são as do mockup.

- [ ] **Passo 4: Rodar e ver passar.** `npm test`. Esperado: todos PASS.

- [ ] **Passo 5: Commit.** `git commit -m "feat: camada de dados com fetch e fixtures"`

---

### Task 2 (Tarefa 2): Lógica das janelas (pura)

**Arquivos:**
- Criar: `src/lib/windows.ts`
- Teste: `src/lib/windows.test.ts`

**Interfaces:**
- Produz:
  ```ts
  export type FixedId = "readme" | "projetos" | "sobre" | "contato" | "cv" | "eu"
  export type WinId = FixedId | `p:${string}` | `s:${string}`   // p: projeto, s: screenshot decorativo
  export interface Win { id: WinId; x: number; y: number; w: number; z: number }
  export interface Desk { wins: Win[]; topZ: number }
  export interface Viewport { w: number; h: number }
  export const MENU_H = 32, KEEP_VISIBLE = 80
  export const emptyDesk: Desk
  export function openWin(d: Desk, id: WinId, x: number, y: number, w: number): Desk  // se já aberta: só focusWin
  export function focusWin(d: Desk, id: WinId): Desk
  export function closeWin(d: Desk, id: WinId): Desk     // "readme" nunca fecha
  export function moveWin(d: Desk, id: WinId, x: number, y: number, vp: Viewport): Desk  // aplica clamp
  export function clampAll(d: Desk, vp: Viewport): Desk
  export function topProject(d: Desk): string | null    // slug da janela "p:" de maior z
  export function parseAbrir(q: unknown): FixedId | null
  ```

- [ ] **Passo 1: Escrever os testes que falham:**
  - Abrir "sobre" duas vezes → `wins.length === 1`, e o z da segunda vez é maior.
  - `closeWin(d, "readme")` não muda nada; `closeWin(d, "sobre")` remove.
  - `moveWin` com vp `{w:1000,h:700}` e janela de `w:400`: x=-1000 → `-320`; x=5000 → `920`; y=0 → `32`; y=5000 → `660`.
  - `clampAll` traz uma janela em x=1200 para dentro de `{w:800,h:600}`, ou seja, x=720 (Foco 4).
  - Com `p:a` aberta e depois `p:b`, `topProject` = `"b"`; focando `p:a`, `topProject` = `"a"`; sem projetos, `null`.
  - `parseAbrir("sobre")` → `"sobre"`; `parseAbrir("xyz")`, `parseAbrir(["sobre"])` e `parseAbrir(undefined)` → `null` (Foco 3).

- [ ] **Passo 2: Rodar e ver falhar.** `npm test`. Esperado: FAIL no import.

- [ ] **Passo 3: Implementar** em `src/lib/windows.ts`. Clamp: `x ∈ [-(w-KEEP_VISIBLE), vp.w-KEEP_VISIBLE]` e `y ∈ [MENU_H, vp.h-40]`. Cada abertura ou foco faz `topZ+1`. Funções puras, sem mutar `d`.

- [ ] **Passo 4: Rodar e ver passar.** `npm test`. Esperado: PASS.

- [ ] **Passo 5: Commit.** `git commit -m "feat: lógica pura do gerenciador de janelas"`

---

### Task 3 (Tarefa 3): Fundação (atualização, limpeza, tema, rotas)

**Arquivos:**
- Modificar: `package.json`, `next.config.js`, `src/pages/_app.tsx`, `src/pages/_document.tsx`, `.eslintrc.json` → `eslint.config.mjs`
- Criar: `src/styles/globals.css`, `src/styles/fonts.ts`
- Mover: `public/cv/Curriculo Vinicius Virtuoso Front.pdf` → `public/cv/curriculo-vinicius-virtuoso.pdf`
- Apagar: `src/components/*` (todos), `src/context/`, `src/services/`, `src/styles/index.ts`, `src/styles/global.ts`, `public/bg-desktop.min.svg`, `public/bg-mobile.min.svg`
- Temporário: `src/pages/index.tsx`, `src/pages/projects/index.tsx` e `src/pages/projects/[slug].tsx` viram stubs que renderizam só um `<h1>` com dados de `getHome` / `getAllProjects` / `getProject`, para o build passar.

**Interfaces:**
- Produz: `src/styles/fonts.ts` exporta `mono`, `sans` e `serif` (`next/font/google`, com `variable: "--font-mono" | "--font-sans" | "--font-serif"`). `globals.css` define os tokens das Restrições globais como `--desk`, `--paper` etc., mais `--ease-smooth-out` e `--ease-bounce`, e o reset.

- [ ] **Passo 1:** `npm uninstall` de todas as dependências listadas nas Restrições; depois `npm install next@latest react@latest react-dom@latest` e `npm install -D @types/react@latest @types/react-dom@latest eslint@latest eslint-config-next@latest`. Scripts: `"lint": "eslint ."`, e manter `test`.
- [ ] **Passo 2:** `_document.tsx` com `lang="pt-BR"`, sem Stitches e sem link do Google Fonts. `_app.tsx` importa `globals.css` e aplica as três classes de fonte no wrapper.
- [ ] **Passo 3:** `next.config.js`: manter `images.remotePatterns`, e acrescentar `redirects()` com `/hero`, `/about` e `/skills` → `/` (permanent) e `/cv/Curriculo%20Vinicius%20Virtuoso%20Front.pdf` → `/cv/curriculo-vinicius-virtuoso.pdf`.
- [ ] **Passo 4: Verificar.** `npm test`, `npm run lint` e `npm run build`. Esperado: tudo sem erro; o build usa as fixtures se não houver `.env`.
- [ ] **Passo 5: Commit.** `git commit -m "chore: Next 16, remove Stitches/Apollo e libs sem uso, tema grafite"`

---

### Task 4 (Tarefa 4): Componente `Readme` (conteúdo principal)

**Arquivos:**
- Criar: `src/components/Readme/Readme.tsx`, `Readme.module.css`, `src/components/Typed/Typed.tsx`, `src/components/Button/Button.module.css`

**Interfaces:**
- Consome: `Personal`, `ProjectSummary`, `summarize`, `emailFromMailto` (Tarefa 1).
- Produz:
  ```ts
  export function Readme(props: { personal: Personal; projects: ProjectSummary[];
    onOpen?: (id: FixedId) => void;            // desktop: abre janelas; ausente no celular e em /projects
    onOpenProject?: (slug: string) => void }): JSX.Element   // ausente → <Link href="/projects/[slug]">
  export function Typed(props: { text: string; speed?: number }): JSX.Element  // speed padrão 26ms
  ```
  `Button.module.css` exporta as classes `btn` e `primary` (sombra sólida que some no `:active`; transição de 100ms).

- [ ] **Passo 1:** Montar o layout da janela README do mockup: lateral de arquivos (`aside`) e `main`. O caminho, a foto, o nome (`h1`), `<Typed text={personal.subtitle} />`, os badges (texto fixo da spec 8), os botões (`baixar currículo` → `/cv/curriculo-vinicius-virtuoso.pdf` com `download`; github e linkedin em `target="_blank" rel="noopener"`), `## Projetos` com tabela (nome, `summarize(description)`, as duas primeiras skills unidas por " · ", "abrir →") e o comando `npx`.
- [ ] **Passo 2:** O comando `npx` usa `navigator.clipboard.writeText(emailFromMailto(socials.email))` e troca o rótulo para "copiado ✓" por 1600ms. **Não renderizar** o comando se o e-mail for `""` (Foco 5).
- [ ] **Passo 3:** No celular (`max-width: 899px`), a lateral vira uma linha de abas rolável, fixa no topo (`top: 32px`). Sem `onOpen`, os itens são âncoras para `#sobre`, `#contato` e `#cv`, então o `Readme` renderiza no fim as seções `sobre` (texto `personal.description`), `contato` e `cv`, visíveis só no celular. Esconder a 3ª coluna da tabela.
- [ ] **Passo 4:** `Typed` digita com `setInterval`, mostra o cursor `▍` piscando via CSS e mostra o texto inteiro de uma vez com `matchMedia("(prefers-reduced-motion: reduce)")`. O texto completo fica num `aria-label` no elemento e a animação em `aria-hidden`.
- [ ] **Passo 5: Verificar.** Usar o `Readme` temporariamente no stub de `index.tsx`, rodar `npm run dev` e abrir em 1280px e em 375px. Esperado: igual ao mockup; o projeto sem imagem aparece na tabela sem erro no console.
- [ ] **Passo 6: Commit.** `git commit -m "feat: componente Readme com frase digitada"`

---

### Task 5 (Tarefa 5): Projeto (`ProjectReadme`), `/projects` e `/projects/[slug]`

**Arquivos:**
- Criar: `src/components/ProjectReadme/ProjectReadme.tsx`, `ProjectReadme.module.css`, `src/components/Seo/Seo.tsx`
- Substituir: `src/pages/projects/[slug].tsx`, `src/pages/projects/index.tsx`
- Criar: `src/pages/404.tsx`

**Interfaces:**
- Consome: `Project`, `getProject`, `getProjectSlugs`, `getAllProjects`, `getHome` (Tarefa 1); `Readme` (Tarefa 4); `Button.module.css`.
- Produz:
  ```ts
  export function ProjectReadme(props: { project: Project }): JSX.Element
  export function Seo(props: { title: string; description: string; path: string; image?: string }): JSX.Element
  ```

- [ ] **Passo 1:** `ProjectReadme` mostra a imagem (`next/image`, 16:8, `object-position: top`) ou, se `projectImage` for `null`, um bloco `var(--side)` com o texto "sem imagem" em `--faint`. Depois o título, a descrição, `### Stack` com as tags, `### Observações` (só se `obsProject` existir) e os botões: `ver online ↗` se houver `projectPreview`, senão um botão desabilitado "site indisponível"; `código no GitHub` se houver `githubUrl` (Foco 1).
- [ ] **Passo 2:** `[slug].tsx`: `getStaticPaths` devolve todos os slugs com `fallback: "blocking"`. `getStaticProps` devolve `{ notFound: true }` quando `getProject` for `null` (Foco 2) e usa `revalidate: 86400`. A página tem um menubar simples (pode ser um placeholder até a Tarefa 6), o link "← todos os projetos" e o `ProjectReadme` centralizado (máx. 760px).
- [ ] **Passo 3:** `/projects` lista todos os projetos com a mesma tabela (extrair a tabela do `Readme` para um componente `ProjectTable` em `src/components/Readme/ProjectTable.tsx` e reusar).
- [ ] **Passo 4:** `Seo` renderiza `next/head` com `title` = `"{title} | Vinicius Virtuoso"`, a description, `og:title`, `og:description`, `og:image` (padrão `/cover-1.png`, absoluto em `https://viniciusvirtuoso.vercel.app`) e `og:url`. Description da home: "Vinicius Virtuoso, desenvolvedor front-end em Florianópolis. Projetos com React, Next.js e TypeScript."
- [ ] **Passo 5:** `404.tsx` no estilo do sistema: uma janela "erro.txt" com o texto "arquivo não encontrado" e um link para a home.
- [ ] **Passo 6: Verificar.** `npm run build && npm start`. Abrir `/projects/site-set` (ou o slug real), `/projects/nao-existe` (esperado: a 404 do sistema), o projeto sem imagem e `/about` (esperado: redireciona para `/`).
- [ ] **Passo 7: Commit.** `git commit -m "feat: páginas de projeto, lista, 404 e SEO"`

---

### Task 6 (Tarefa 6): Área de trabalho (desktop)

**Arquivos:**
- Criar: `src/components/Desktop/Desktop.tsx`, `Desktop.module.css`, `src/components/Window/Window.tsx`, `Window.module.css`, `src/components/Menubar/Menubar.tsx`, `Menubar.module.css`, `src/components/DesktopIcons/DesktopIcons.tsx`, `src/components/icons.tsx` (SVGs de pasta, documento, envelope e imagem)
- Substituir: `src/pages/index.tsx`

**Interfaces:**
- Consome: tudo da Tarefa 2; `Readme` e `ProjectReadme`; `getHome` (inclui `details: Project[]`).
- Produz:
  ```ts
  export function Window(props: { win: Win; title: string; closable: boolean; vp: Viewport;
    onFocus: () => void; onClose: () => void; onMove: (x: number, y: number) => void;
    children: React.ReactNode }): JSX.Element
  export function Menubar(props: { onOpen?: (id: FixedId) => void }): JSX.Element  // sem onOpen: links "/?abrir=<id>"
  export function Desktop(props: { personal: Personal; projects: ProjectSummary[]; details: Project[] }): JSX.Element
  ```

- [ ] **Passo 1: `Window`.** Usar `role="dialog"`, `aria-labelledby` no título, a barra de título como alça de arrasto (Pointer Events com `setPointerCapture`, como no mockup) e as três bolinhas: só a vermelha é `<button aria-label="Fechar">` e só aparece se `closable`; as outras são decorativas (`aria-hidden`). Esc fecha a janela em foco. Animações de abrir (450ms bounce, escala .94→1) e fechar (150ms; o `onClose` real roda depois da animação) e a sombra maior durante o arrasto. Todas desligadas com reduced motion.
- [ ] **Passo 2: `Menubar`.** `● vinicius.os`, README, Projetos, Sobre e Contato, `● buscando vaga` e um relógio `toLocaleTimeString("pt-BR", {hour:"2-digit", minute:"2-digit"})` atualizado a cada 30s (renderizado só no cliente, para não dar erro de hidratação). Com `onOpen`, os itens são botões; sem ele, links `/?abrir=<id>`. No celular, esconder os itens e o relógio. Usar o `Menubar` também nas páginas da Tarefa 5, no lugar do placeholder.
- [ ] **Passo 3: `Desktop`.** Estado `useReducer` sobre as funções da Tarefa 2, a área pontilhada, os `DesktopIcons` (projetos, curriculo.pdf, contato, eu.jpg; botões focáveis por Tab) e o post-it.
  - **Abertura:** `s:<slug>` do 1º e do 3º projeto em destaque, depois `readme` centralizado (largura 820, altura `min(600, vh-90)`), com ~120ms entre cada um.
  - **Conteúdo das janelas fixas:** `sobre`, `contato`, `cv` e `eu` como no mockup.
  - **`projetos`:** grade de miniaturas (`next/image`, 400px); quando faltar imagem, usar o mesmo bloco "sem imagem" do `ProjectReadme`.
  - **Redimensionar a janela do navegador:** `clampAll` (Foco 4).
- [ ] **Passo 4: Sincronizar com a URL.**
  - **Ao montar:** `parseAbrir(router.query.abrir)` abre essa janela depois do README.
  - **Abrir projeto:** `history.pushState({ win: "p:<slug>" }, "", "/projects/<slug>")`.
  - **Fechar um projeto:** `history.back()` se o estado atual for dessa janela; senão, `replaceState` para o próximo `topProject`, ou para `/` quando não sobrar nenhum.
  - **`popstate`:** fechar a janela de projeto do topo.
- [ ] **Passo 5: Celular.** `index.tsx` renderiza `<Desktop>` dentro de um wrapper que só aparece em `min-width: 900px`, e `<Readme>` (sem `onOpen`) dentro de outro que só aparece abaixo disso. Usar CSS, não `matchMedia` no render, para evitar flash na hidratação. No celular, `?abrir=sobre` rola até `#sobre`.
- [ ] **Passo 6: Verificar no navegador** (`npm run dev`), em 1440×900, 1024×768 e 375×812:
  - abrir, arrastar, fechar e o Esc;
  - Tab chega nos ícones e no menu;
  - abrir dois projetos e usar "voltar" duas vezes;
  - `/?abrir=contato` e `/?abrir=xyz`;
  - diminuir a janela com uma janela arrastada para a borda;
  - reduced motion no DevTools (Rendering → prefers-reduced-motion).

  Esperado: tudo como na spec 5 e 7.
- [ ] **Passo 7: Commit.** `git commit -m "feat: área de trabalho com janelas, menu e sincronia de URL"`

---

### Task 7 (Tarefa 7): Verificação final

- [ ] **Passo 1:** `npm test && npm run lint && npm run build`. Esperado: tudo sem erro e sem warning de hidratação no `npm start`.
- [ ] **Passo 2:** Lighthouse (DevTools) na home e numa página de projeto, em modo mobile. Esperado: Acessibilidade ≥ 95 e SEO ≥ 95. Anotar o Desempenho.
- [ ] **Passo 3:** Conferir os itens da spec 9 um a um: `/about` redireciona, o título é texto inteiro, `lang="pt-BR"`, meta description nova, todos os slugs gerados no build e o currículo baixa.
- [ ] **Passo 4:** Atualizar o `README.md` do repositório: como rodar, `npm test` e a variável `NEXT_PUBLIC_GRAPH_API_URL` (e que, sem ela, o site usa as fixtures). Commit: `docs: README do projeto`.
