# Portfólio v3: refazer do zero

Data: 2026-12-20 · Branch: `redesign/portfolio-v3`
Substitui o conceito "vinicius.os" (spec de 2026-12-11), que fica arquivado em tag.

## 1. Intenção

O Vinicius quer migrar de Assistente de TI para **desenvolvedor Full Stack Júnior**. O portfólio atual conta outra história: se apresenta como "Estudante e Desenvolvedor Web / front-end", lista projetos de curso (Site.set, MyToDoS, e-commerce, comentários) e não mostra Lumen, Stackmap, synapse nem o Portal BI, que são as melhores provas dele. Além disso depende do Hygraph (cota de API, o build já quebrou por 429) e o visual não é o que ele gosta.

O novo site deve, em **10 segundos**, dizer a um recrutador: quem ele é, que busca vaga Full Stack Júnior, a stack, 3 projetos reais com prova (demo, código, testes, CI) e como falar com ele. Público: recrutadores e devs avaliando um júnior, com pressa e muitas vezes no celular.

## 2. Metas, não-metas e anti-metas

**Metas**
- Posicionamento único: Full Stack Júnior (título, SEO, README e GitHub dizem o mesmo).
- Home de uma página, mobile-first, com hero de tecnologias, projetos em destaque, sobre, stack e contato.
- Cada projeto tem página própria em `/projetos/<slug>` (estudo de caso: problema, solução, decisões técnicas, o que provou, links).
- Conteúdo 100% no repositório (MDX + frontmatter validado), sem CMS, sem chamada externa no build.
- Currículo em PDF baixável a um clique.
- CI no repositório (lint, typecheck, testes, build), como nos outros projetos dele.

**Não-metas**
- Foto do Vinicius (decisão dele: só tecnologias).
- Blog/notas, formulário de contato, back-end, i18n, tema claro, busca. (Blog pode vir depois.)
- Depoimentos, prêmios, logos de clientes: ele não tem, e não se inventa.

**Anti-metas (falha mesmo que "funcione")**
- Qualquer número, cliente ou resultado que ele não possa provar. Números só se verificáveis (ex.: projetos no ar, testes, CI).
- Vazar confidencial: o Portal BI aparece como "sistema interno em produção", sem nome da empresa, sem URLs/hosts internos, sem métricas históricas apresentadas como atuais.
- Parecer template de portfólio dev (neon gritante, grade quadriculada, glow em tudo, selos pulsando).
- Animação que atrasa a leitura ou ignora "reduzir movimento".
- Passar a imagem de sênior: ele é júnior com experiência prática.

## 3. Abordagens consideradas

| | Abordagem | Trocas |
|---|---|---|
| **A** | Next.js 16 (App Router) + Tailwind v4, conteúdo em MDX no repo, geração estática, hero em SVG + CSS | Stack dele, o próprio site prova a stack, sem serviço externo. Hero feito à mão. |
| B | Astro + MDX | Mais leve e rápido, mas não mostra Next/React. |
| C | Animações do hero com biblioteca (framer-motion/`motion`) | Mais fácil de fazer animação rica; custa JavaScript no cliente. |

**Escolhida pelo Vinicius: A + C.** Ressalva registrada: a recomendação original era A sem C, pelo peso. Para manter o custo baixo, a biblioteca de animação entra com estas regras:
- usar o pacote `motion` com `LazyMotion` + `domAnimation` (sem o bundle completo);
- `"use client"` só nos componentes animados (hero e pequenos reveals); o resto é Server Component;
- animar apenas `transform` e `opacity`;
- `prefers-reduced-motion` desliga o movimento e mostra o estado final;
- se o JS do hero passar de ~30 KB gzip, reavaliar e cair para SVG + CSS puro (mesmo design).

## 4. Direção visual

Referência enviada pelo Vinicius (portfólio escuro com tipografia mono, acento verde, tecnologias em círculos). Usa-se a **linguagem visual**, não o conteúdo.

- **Base:** grafite (não preto puro). Tokens em variáveis CSS: fundo `~#1b1c1f`, superfície `~#232427`, borda sutil, texto claro com contraste ≥ 4,5:1.
- **Acento:** um único verde (verde menta/neon). *Decisão do builder, a confirmar:* o Vinicius citou "verde ou roxo"; a referência é verde, então verde é o padrão. Roxo fica como variável de tema trocável (só tokens).
- **Neon:** ele gosta de neon. Aplicação contida: brilho suave (glow) só nos nós ativos do circuito e em hover/foco; nunca em blocos de texto.
- **Tipografia:** monoespaçada para títulos e rótulos (JetBrains Mono via `next/font`), sans legível para parágrafos longos.
- **Hero de tecnologias:** o nome e a frase à esquerda; à direita, tecnologias como chips/logos em círculo escuro ligados por trilhas de circuito a um nó central "full stack". Tecnologias: TypeScript, NestJS, Next.js, PostgreSQL, Redis, Docker (ajustável). Trilhas desenhadas em SVG; pulso de luz percorrendo as trilhas (animação), cada nó com rótulo acessível.
- **Mobile:** o circuito vira coluna vertical simplificada; nada de scroll horizontal.

## 5. Estrutura da página

1. **Barra superior:** nome, âncoras (Projetos, Sobre, Contato), GitHub, LinkedIn, botão de e-mail.
2. **Hero:** selo "Full Stack Júnior", frase principal (a escrever com o Vinicius; rascunho: "Backend que aguenta, interface que não quebra."), subtítulo curto, botões `ver projetos` e `baixar currículo`, 2 a 3 números verificáveis, circuito de tecnologias.
3. **Áreas:** cards Backend, Frontend, Infra e integrações, cada um com 1 linha e as tecnologias reais.
4. **Sobre:** texto curto em primeira pessoa (Assistente de TI no setor automotivo que constrói sistemas internos; busca a primeira vaga de desenvolvimento).
5. **Projetos em destaque:** Lumen, Stackmap, Portal BI (interno, sem confidencial); synapse entra se estiver público ou como "em construção" sem link. Cada card: nome, 1 linha, stack, links (demo, código, estudo de caso).
6. **Contato / convite final:** e-mail copiável, LinkedIn, GitHub.
7. **Rodapé:** ano, links.

## 6. Conteúdo e dados

- Fonte: `content/projetos/*.mdx` com frontmatter (`titulo`, `resumo`, `stack[]`, `destaque`, `ordem`, `links`, `capa`), validado com `zod` em tempo de build; build falha se faltar campo.
- Páginas `/projetos/[slug]` geradas com `generateStaticParams`, metadados e Open Graph por projeto.
- Capturas de tela dos projetos em `public/projetos/` (otimizadas com `next/image`).
- **Fatos que o Vinicius precisa confirmar antes do texto final:** números do hero, frase principal, se o synapse é público, o que pode ser dito do Portal BI, e-mail de contato. O builder nunca inventa estes dados.

## 7. Restrições técnicas

- Next.js 16, React 19, TypeScript `strict`, Tailwind v4, `motion` (regras na seção 3), `zod`.
- MDX via `@next/mdx` (ou equivalente de menor custo), sem dependência de serviço externo no build.
- Deploy: Vercel, mantendo `viniciusvirtuoso.vercel.app`.
- Acessibilidade: WCAG 2.2 AA (foco visível, contraste, teclado, `prefers-reduced-motion`, `alt`/rótulos nos ícones, landmarks). Meta: Lighthouse ≥ 95 em Acessibilidade, Boas práticas e SEO; ≥ 90 em Desempenho no mobile.
- SEO: `metadata` por página, `sitemap`, `robots`, Open Graph.
- Testes: lógica pura (validação de conteúdo, ordenação de projetos) com `node --test`, como hoje; CI no GitHub Actions: `lint`, `typecheck`, `test`, `build`.
- Sem cookies, sem analytics de terceiros no início.

## 8. Migração

1. Tag `vinicius-os-v2` em `main` para guardar o design antigo.
2. Trabalho na branch `redesign/portfolio-v3`, PR para `main` (com CI verde antes do merge).
3. Remover: Pages Router, Hygraph (`src/lib/content.ts`, fixtures, `NEXT_PUBLIC_GRAPH_API_URL`), sistema de janelas e os componentes antigos. Manter: `public/cv/curriculo-vinicius-virtuoso.pdf` (atualizar o PDF com o Vinicius).
4. Remover a variável do Hygraph do painel da Vercel e deixar o README descrevendo o fluxo novo.

## 9. Modo de trabalho

Passo a passo (padrão do Vinicius): cada etapa explica o objetivo, lista os arquivos, mostra código e comandos e diz como validar. Ele implementa junto e aprende.

## 10. Em aberto (a decidir durante o plano)

- Logos das tecnologias: ícones SVG próprios (simple-icons) vs. desenhar chips só com texto (decisão do builder: começar com texto + ícone simple-icons quando a licença permitir).
- Ordem exata das seções e textos finais.
- Se o PDF do currículo é atualizado antes do lançamento.
