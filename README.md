<div align="center">

# Vinicius Virtuoso

**Portfólio de um desenvolvedor Full Stack | Backend.**

Apresentação, projetos com estudo de caso e contato, num site estático feito à mão.

[![CI](https://github.com/vinicius-virtuoso/Portfolio/actions/workflows/ci.yml/badge.svg)](https://github.com/vinicius-virtuoso/Portfolio/actions/workflows/ci.yml)
![Next.js 16](https://img.shields.io/badge/Next.js-16-000000?logo=nextdotjs&logoColor=white)
![React 19](https://img.shields.io/badge/React-19-149ECA?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178C6?logo=typescript&logoColor=white)
![Tailwind v4](https://img.shields.io/badge/Tailwind-v4-06B6D4?logo=tailwindcss&logoColor=white)

**[Ver no ar: viniciusvirtuoso.com](https://viniciusvirtuoso.com)**

![Página inicial: apresentação e circuito de tecnologias](docs/screenshots/home.jpg)

</div>

## O que é

Meu site pessoal. A página inicial apresenta quem eu sou, o que busco (a primeira vaga de desenvolvimento Full Stack) e a stack, com um hero em que as tecnologias viram um circuito animado. Cada projeto tem uma página própria com **estudo de caso**: o problema, o que foi construído, as decisões técnicas, o que o projeto prova e os limites.

![Seção de projetos](docs/screenshots/projetos.jpg)

## Decisões

- **Sem CMS.** O conteúdo vive no repositório, em arquivos MDX. Não há serviço externo no build, então não há limite de API nem build quebrado por causa dele (o site anterior dependia do Hygraph e já falhou por isso).
- **Conteúdo validado.** O frontmatter de cada projeto é conferido com `zod` na hora do build. Campo faltando ou link inválido derruba o build dizendo qual arquivo e qual campo.
- **Geometria do circuito em código puro e testado.** As trilhas e o ponto de luz saem de funções sem React (`src/lib/circuit.ts`), cobertas por testes.
- **Animação sob demanda.** O `motion` carrega depois da primeira pintura (`LazyMotion`), anima só `transform` e `opacity`, e com `prefers-reduced-motion` o hero fica estático.
- **Acessibilidade.** Link "Pular para o conteúdo", foco sempre visível, landmarks, o circuito é decorativo (`aria-hidden`) e a lista de tecnologias existe em texto para leitores de tela.
- **Nada confidencial no código.** O sistema interno da empresa aparece sem nome, sem endereço e sem métricas. O e-mail de contato entra por variável de ambiente, porque o repositório é público.

## Stack

Next.js 16 (App Router, geração estática) · React 19 · TypeScript `strict` · Tailwind v4 · `motion` · `zod` · `gray-matter` · `next-mdx-remote` · `node --test` · pnpm · GitHub Actions · Vercel

## Rodando na sua máquina

Requisitos: Node 24+ e pnpm 10.

```bash
pnpm install
pnpm dev          # http://localhost:3000
```

Para conferir o que o CI confere:

```bash
pnpm lint && pnpm typecheck && pnpm test && pnpm build
```

## Conteúdo

Cada projeto é um arquivo em `content/projetos/<slug>.mdx`, e o nome do arquivo vira o endereço (`/projetos/<slug>`).

```yaml
---
titulo: "Nome"
subtitulo: "o que é"             # opcional, completa o título da aba
resumo: "Uma frase, até 180 caracteres."
stack: [Next.js 16, NestJS]
ordem: 1                         # posição na lista
destaque: true                   # aparece também na home
listado: true                    # false tira da home e de /projetos
status: no-ar                    # no-ar | interno | em-construcao
demo: https://...                # opcional
codigo: https://github.com/...   # opcional
telas:                           # opcional, imagens em public/
  - { src: /projetos/nome/inicio.jpg, alt: "Página inicial", largura: 1024, altura: 768 }
---

## O problema
...
```

O corpo é Markdown comum, escrito como estudo de caso. O esquema completo está em [`src/lib/content.ts`](src/lib/content.ts).

## Variáveis de ambiente

Veja [`.env.example`](.env.example).

| Variável | Para quê | Obrigatória |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | Endereço público, usado no `canonical`, no `sitemap` e no Open Graph. O padrão é `https://viniciusvirtuoso.com`. | Não |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Mostra o botão "copiar e-mail" na seção de contato. Sem ela, o botão não aparece. | Não |

Variáveis `NEXT_PUBLIC_` são embutidas no código na hora do build: depois de mudar uma, é preciso gerar um deploy novo.

## Estrutura

```
content/projetos/    estudos de caso em MDX
public/cv/           currículo em PDF
src/app/             páginas, layout, sitemap, robots e ícones
src/components/      Hero, CircuitHero, seções e cards
src/lib/content.ts   leitura e validação dos projetos (testada)
src/lib/circuit.ts   geometria do circuito do hero (testada)
src/lib/site.ts      links, áreas e tecnologias do site
docs/                especificação, plano e capturas de tela
```

## Testes e CI

`pnpm test` roda os testes unitários com o runner nativo do Node (`node --test`): leitura e validação dos projetos, e a geometria do circuito. O workflow [`ci.yml`](.github/workflows/ci.yml) roda lint, typecheck, testes e build a cada pull request e a cada push na `main`.

## Deploy

Vercel, a partir da `main`, com os domínios `viniciusvirtuoso.com`, `lumen.viniciusvirtuoso.com` e `stackmap.viniciusvirtuoso.com` (estes dois pertencem a outros projetos). O DNS é gerenciado no painel onde o domínio foi comprado, com CNAME para a Vercel e sem proxy.

## Limites

- O circuito do hero só aparece com JavaScript ativo. O restante da página funciona sem ele.
- O portfólio mostra um sistema interno sem poder abrir o código ou a tela, por confidencialidade.

## Histórico e documentos

- Especificação do redesign: [`docs/superpowers/specs/2026-12-20-portfolio-v3-design.md`](docs/superpowers/specs/2026-12-20-portfolio-v3-design.md)
- Plano de implementação: [`docs/superpowers/plans/2026-12-20-portfolio-v3.md`](docs/superpowers/plans/2026-12-20-portfolio-v3.md)
- O design anterior ("vinicius.os", com janelas arrastáveis e Hygraph) está na tag [`vinicius-os-v2`](https://github.com/vinicius-virtuoso/Portfolio/tree/vinicius-os-v2).

## Contato

[LinkedIn](https://www.linkedin.com/in/vinicius-virtuoso) · [GitHub](https://github.com/vinicius-virtuoso)
