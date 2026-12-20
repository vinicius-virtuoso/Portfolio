# Portfólio do Vinicius Virtuoso

Site pessoal de um desenvolvedor Full Stack Júnior: apresentação, projetos com estudo de caso e contato.
Ao vivo em [viniciusvirtuoso.vercel.app](https://viniciusvirtuoso.vercel.app).

## Stack

Next.js 16 (App Router, geração estática), React 19, TypeScript `strict`, Tailwind v4, `motion` (só no hero), `zod` e `next-mdx-remote`. Sem CMS e sem chamadas externas no build.

## Rodando

```bash
pnpm install
pnpm dev          # http://localhost:3000
pnpm lint && pnpm typecheck && pnpm test && pnpm build
```

## Conteúdo

Cada projeto é um arquivo em `content/projetos/<slug>.mdx`. O frontmatter é validado com `zod` em `src/lib/content.ts`: se faltar campo ou o link for inválido, o build falha dizendo qual arquivo e qual campo.

```yaml
titulo: "Nome"
resumo: "Uma frase, até 180 caracteres."
stack: [Next.js 16, NestJS]
ordem: 1                       # posição na lista
destaque: true
status: no-ar                  # no-ar | interno | em-construcao
demo: https://...              # opcional
codigo: https://github.com/... # opcional
```

O slug da página (`/projetos/<slug>`) é o nome do arquivo.

## Variáveis de ambiente

Veja `.env.example`. `NEXT_PUBLIC_CONTACT_EMAIL` é opcional: sem ela, o botão de e-mail não aparece.

## Estrutura

- `src/lib/content.ts`: leitura e validação dos projetos (testada).
- `src/lib/circuit.ts`: geometria do circuito do hero, em código puro (testada).
- `src/components/CircuitHero.tsx`: hero animado. Respeita `prefers-reduced-motion`; a engine de animação carrega depois da primeira pintura.
- `docs/superpowers/`: especificação e plano deste redesign. O design anterior ("vinicius.os") está na tag `vinicius-os-v2`.
