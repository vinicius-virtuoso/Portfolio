# Redesign do portfólio: "vinicius.os"

Data: 2026-12-11 · Branch: `redesign/vinicius-os`
Mockup aprovado: [2026-12-11-portfolio-redesign-mockup.html](./2026-12-11-portfolio-redesign-mockup.html) (tema **grafite**, o padrão ao abrir).

## 1. Intenção

O Vinicius busca a primeira vaga como dev front-end. O portfólio atual (https://viniciusvirtuoso.vercel.app) funciona, mas tem bugs visíveis e um visual genérico. O objetivo é um site que:

- em **10 segundos** diga a um recrutador quem ele é, a stack, os projetos e onde está o currículo;
- seja **memorável** e mostre capricho de front-end, sem cara de "site feito por IA" (nada de fundo preto com brilho neon, selos pulsando, cards inclinando ou fade-in em toda seção);
- continue editável pelo Hygraph, como hoje.

Público: recrutadores e devs avaliando um candidato júnior, muitas vezes com pressa e às vezes no celular.

## 2. O conceito

O site é um pequeno "sistema operacional", o **vinicius.os**. A home é uma área de trabalho com janelas. Ela **já abre com a janela `README.md` no centro**, e esse README contém tudo o que o recrutador precisa. Explorar (arrastar janelas, abrir pastas) é um bônus, nunca um requisito para achar informação.

## 3. Metas, não-metas e anti-metas

**Metas**
- Home desktop com área de trabalho e README aberto, como no mockup.
- Cada projeto abre uma janela com o próprio README, e também existe como página real em `/projects/[slug]`.
- Layout de celular em tela cheia, sem janelas.
- Corrigir todos os problemas da análise inicial (seção 9).
- Tema único: grafite.

**Não-metas**
- Seletor de tema claro/escuro (o grafite foi escolhido; os tokens de cor ficam em variáveis CSS, então dá para adicionar depois).
- Blog, formulário de contato, CMS novo, i18n.
- Busca de projetos (a página atual `/projects` tem busca; com cerca de 9 projetos, uma lista simples basta).

**Anti-metas (falha mesmo que "funcione")**
- O recrutador precisar arrastar ou clicar em algo para ver nome, stack, projetos ou currículo.
- Animação que atrasa a leitura ou não respeita "reduzir movimento".
- Página de projeto que só existe como janela, sem URL própria que o Google indexe.
- Voltar a parecer um template: preto puro, verde neon, glow, grade quadriculada.

## 4. Abordagens consideradas

| | Abordagem | Trocas |
|---|---|---|
| **1 (escolhida)** | Desktop com README aberto; projetos em janelas que também são páginas; celular vira README em tela cheia | Memorável sem esconder nada. Exige um pequeno sistema de janelas e dois layouts. |
| 2 | Site em estilo README; desktop como "modo secreto" | Simples e seguro, mas a parte divertida fica escondida. |
| 3 | Desktop puro na home; README só nas páginas de projeto | A home exige interação para mostrar conteúdo. Ruim para quem tem pressa. |

Antes, o Vinicius viu seis direções visuais (editorial claro, foto em destaque, tipográfico em cor, grade suíça, área de trabalho e README) e escolheu juntar a **área de trabalho** com o **README**. Entre os temas escuros, escolheu o **grafite**.

## 5. Experiência

### 5.1 Desktop (≥ 900px de largura; o limite exato fica a critério de quem constrói)

**Barra de menu (topo, fixa):** `● vinicius.os` · README · Projetos · Sobre · Contato · à direita, `● buscando vaga` e um relógio real (pt-BR, HH:MM).

**Área de trabalho:** fundo grafite com pontos sutis. Ícones à direita: `projetos`, `curriculo.pdf`, `contato`, `eu.jpg`. Post-it "lembrete: me contratar 🙂" no canto inferior esquerdo.

**Ao abrir:** duas janelas de screenshot aparecem atrás (dois projetos em destaque), depois a janela `README.md` no centro, por cima. A frase de apresentação é digitada.

**Janela README.md**, com lateral de arquivos e conteúdo:
- Lateral: `README.md` (ativo), `projetos/`, `sobre.md`, `curriculo.pdf`; links: github, linkedin, e-mail.
- Conteúdo: caminho `vinicius-virtuoso / README.md`; foto redonda e nome; frase digitada; badges `local Florianópolis`, `status buscando vaga`, `desde 2021`, `stack React · Next · TS`; botões `baixar currículo` (principal), `github` e `linkedin`; seção `## Projetos` com uma tabela (nome, resumo, stack, "abrir →"); o "comando" `$ npx contratar vinicius-virtuoso` que copia o e-mail ao clicar.

**Outras janelas:**
- `projetos/`: grade de miniaturas; clicar abre o projeto.
- `projetos/<slug>/README.md` (projeto): screenshot, título, descrição, `### Stack` em tags, `### Observações` (quando houver), botões `ver online ↗` (desabilitado com "site indisponível" se não houver link) e `código no GitHub`.
- `sobre.md`: o texto pessoal (vem do Hygraph).
- `contato.txt`: e-mail, LinkedIn, GitHub.
- `curriculo.pdf`: ícone e botão "baixar PDF".
- `eu.jpg`: a foto.

**Comportamento das janelas:**
- Arrastar pela barra de título; a janela clicada vem para a frente.
- Bolinha vermelha fecha (o README não fecha). Amarela e verde são decorativas, sem ação.
- Abrir algo que já está aberto traz a janela para a frente com um pequeno "pulso", sem duplicar.
- As janelas não podem sair inteiras da tela (pelo menos ~80px sempre visíveis) nem ficar sob a barra de menu.
- Ao abrir um projeto, a URL muda para `/projects/<slug>` (sem recarregar). Com várias janelas de projeto abertas, a URL acompanha a que está na frente; cada abertura adiciona uma entrada no histórico, e fechar ou voltar no navegador remove uma. Fechando todas, volta para `/`. *(decisão do Claude)*
- Posições não são salvas entre visitas.

### 5.2 Celular e telas estreitas (< 900px)

- Sem área de trabalho, janelas, ícones nem post-it.
- Barra de menu enxuta (`● vinicius.os` e `● buscando vaga`).
- O conteúdo do README em tela cheia; os arquivos da lateral viram uma linha de abas rolável no topo, fixa ao rolar.
- Tocar num projeto navega para `/projects/<slug>` (página normal).
- `sobre`, `contato` e `currículo` viram seções ou links no próprio README, não janelas.

### 5.3 Páginas por URL direta

- `/projects/<slug>`: página do projeto em tela cheia, com o mesmo conteúdo da janela de projeto, link "← todos os projetos", título e meta tags próprios. Essa é a versão que o Google vê. No desktop, quem chega por link direto vê a página, não a área de trabalho.
- `/projects`: a lista completa de projetos no estilo README (a tabela).
- Links antigos `/hero`, `/about`, `/skills` redirecionam para `/` (correção do 404). O caminho antigo do currículo (com espaços) redireciona para o novo.
- **Barra de menu fora da home** (em `/projects`, `/projects/<slug>` e 404): os itens são links para a home com `?abrir=<janela>` (`readme`, `projetos`, `sobre`, `contato`, `cv`). Na home, `?abrir=` abre essa janela ao carregar. Na própria home, o clique é interceptado e abre a janela sem recarregar. No celular, `?abrir=` rola até a seção correspondente do README. *(decisão do Claude)*
- Página 404 no estilo do sistema ("arquivo não encontrado"), com link para a home.

## 6. Visual

**Paleta grafite** (tokens do mockup, em variáveis CSS globais):

| Token | Valor | Uso |
|---|---|---|
| desk | `#161513` | fundo da área de trabalho (pontos `#2a2723`, grade de 18px) |
| paper | `#1f1d1a` | fundo das janelas |
| side | `#1a1816` | lateral do README |
| bar | `#272521` | barra de título das janelas |
| line | `#36332e` | bordas internas |
| edge | `#0a0908` | borda e "sombra sólida" das janelas |
| ink | `#ece6d9` | texto principal |
| muted / faint | `#a39b8a` / `#948c7c` | texto secundário (o `faint` do mockup, `#7d7667`, tinha contraste 3,7:1; foi clareado para 5:1 e passa no AA) *(decisão do Claude)* |
| accent | `#7fd8a8` | botão principal, badges, links de ação (texto sobre ele: `#0d2419`) |
| menubar | `#12110f` | barra de menu |
| note | `#d9c46a` | post-it |

**Tipografia:** IBM Plex Mono (interface, tabelas, rótulos); Inter Tight (nome, títulos de seção, nomes de projeto); Fraunces (só no título de `sobre.md`). Carregadas com `next/font`, não com link do Google Fonts.

**Janelas:** cantos de 9px, borda escura e sombra suave; barra de título com as três bolinhas (vermelha `#e2725b`, amarela `#e8b84a`, verde `#6ab47a`).

**Ícones da área de trabalho:** no mockup são emojis. No site, ícones próprios simples (pasta, documento, envelope, imagem) em SVG, no mesmo estilo; o desenho fica com quem constrói.

## 7. Movimento

Tokens de [transitions.dev](https://transitions.dev): `--ease-smooth-out: cubic-bezier(.22,1,.36,1)` e `--ease-bounce: cubic-bezier(.34,1.36,.64,1)`.

| Momento | Animação |
|---|---|
| Abrir janela | escala 0.94 → 1 e opacidade, 450ms com bounce; as janelas iniciais entram em sequência (~120ms entre elas) |
| Fechar janela | escala → 0.96 e opacidade, 150ms (fechar é mais rápido que abrir) |
| Arrastar | sombra maior enquanto arrasta |
| Frase do README | digitada a ~26ms por letra, com cursor `▍` piscando |
| Botões | sobem no hover e "afundam" 2px no clique (a sombra sólida some) |
| Linhas da tabela | fundo ao passar o mouse; a seta "→" anda 3px |
| Ícones da área de trabalho | sobem 3px com bounce no hover |
| Comando `npx` | o texto troca para "copiado ✓" por ~1,6s |

Nada aparece por causa da rolagem. Com `prefers-reduced-motion: reduce`, todas as transições são desligadas e a frase aparece inteira de uma vez.

## 8. Conteúdo e dados

Continua no **Hygraph**, com as mesmas consultas e modelos de hoje (`modelPersonals`, `modelProjects`, `modelSkills`).

| Lugar | Origem |
|---|---|
| Nome, foto, texto do `sobre.md`, links sociais | `modelPersonals` (`title`, `personalImage`, `description`, `socials`) |
| Frase digitada | `modelPersonals.subtitle` |
| Tabela de projetos da home | `modelProjects` com `emphasis: true`, mais recentes primeiro |
| `/projects` e a pasta `projetos/` | todos os `modelProjects` publicados |
| Janela e página do projeto | `title`, `description`, `projectImage`, `modelSkills`, `githubUrl`, `projectPreview`, `obsProject` |
| Coluna "resumo" da tabela | primeira frase de `description`, cortada em ~40 caracteres |
| Badges | texto fixo no código (Florianópolis, buscando vaga, 2021, React · Next · TS) |
| Currículo | arquivo existente `public/cv/Curriculo Vinicius Virtuoso Front.pdf`, renomeado para `public/cv/curriculo-vinicius-virtuoso.pdf` (sem espaços na URL) |
| E-mail do comando `npx` | `socials.email` (hoje é um `mailto:`; copia o endereço sem o prefixo) |

**Habilidades:** a seção some da home. A stack aparece nos badges e em cada projeto.

**Pendências de conteúdo (do Vinicius, no Hygraph, não bloqueiam o código):** subir as miniaturas que faltam (vários projetos aparecem pretos hoje) e, opcionalmente, preencher `obsProject` com "o que aprendi".

## 9. Correções incluídas

- Menu com links quebrados (`href="about"`) → rotas reais e redirecionamentos (5.3).
- Título letra por letra (`split("")`) → texto inteiro, legível para leitores de tela e o Google.
- `<html lang="en">` → `pt-BR`.
- Meta description com erros → reescrita; `og:title`, `og:description` e `og:url` por página.
- `getStaticPaths` gera só `habits` → gera todos os slugs no build (com `fallback: 'blocking'` para projetos novos).
- Currículo existente, mas sem link no site → botão no README e ícone na área de trabalho.

## 10. Restrições e decisões técnicas

- **Next.js, Pages Router, deploy na Vercel**, como hoje. Atualizar para a versão estável atual do Next (16) com React 19. Ela não obriga o App Router. Como o `next lint` saiu do Next 16, o script de lint passa a chamar o ESLint direto. *(decisão do Claude)*
- **Estilos:** CSS Modules mais um arquivo global com os tokens. Remover o Stitches, que não é mais mantido.
- **Dados:** `fetch` direto no endpoint GraphQL do Hygraph dentro de `getStaticProps`, com ISR (`revalidate` de 24h, como hoje). Remover Apollo e `graphql`.
- **Remover dependências sem uso:** `@stitches/react`, `@apollo/client`, `graphql`, `framer-motion`, `swiper`, `keen-slider`, `react-loading-skeleton`, `file-saver`, `@types/file-saver`. Manter `phosphor-react` só se os ícones vierem dele.
- **Imagens:** `next/image`, com o domínio do Hygraph já liberado em `next.config.js`.
- **Variável de ambiente:** `NEXT_PUBLIC_GRAPH_API_URL` (já existe na Vercel; para rodar localmente, o Vinicius precisa fornecer o `.env`).
- **Acessibilidade:**
  - janelas com `role="dialog"` e `aria-labelledby` no título;
  - botões de fechar com `aria-label`;
  - tudo alcançável por teclado (Tab nos ícones e no menu, Enter abre, Esc fecha a janela em foco);
  - foco visível;
  - contraste AA no grafite;
  - `alt` nas imagens.
- **Desempenho:** o sistema de janelas é JS próprio e pequeno, sem biblioteca. A home não deve carregar imagens de projetos que não aparecem.

## 11. A critério de quem constrói

- Organização de componentes e arquivos.
- Posições iniciais exatas das janelas e como elas se ajustam a telas de 900 a 1440px.
- Desenho dos ícones SVG.
- Implementação do arrastar (Pointer Events, como no mockup, é o recomendado).
- Ponto exato de troca entre desktop e celular.
- Texto da página 404.
