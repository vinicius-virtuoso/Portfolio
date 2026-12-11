# vinicius.os

Portfólio de Vinicius Virtuoso, desenvolvedor front-end. No computador, é uma área de trabalho com janelas arrastáveis: o README abre sozinho e cada projeto abre na própria janela (com URL real em `/projects/<slug>`). No celular, o README ocupa a tela inteira.

## Rodando

```bash
npm install
npm run dev     # http://localhost:3000
npm test        # testes de src/lib (node --test)
npm run lint
npm run build
```

## Conteúdo (Hygraph)

Os dados vêm do Hygraph pela variável `NEXT_PUBLIC_GRAPH_API_URL` (crie um `.env.local` com ela). Sem a variável, o site usa as fixtures de `src/lib/fixtures.ts`, o que basta para desenvolver.

As páginas usam ISR (revalida a cada 24h), e projetos novos são gerados na primeira visita.

## Estrutura

- `src/lib/content.ts`: busca e formata o conteúdo.
- `src/lib/windows.ts`: lógica pura do gerenciador de janelas (testada).
- `src/components/Desktop`: área de trabalho, janelas e sincronia com a URL (`?abrir=sobre`, `/projects/<slug>`).
- `src/components/Readme`: o README (janela no desktop, página inteira no celular).
