# Reformulação de UI/UX e identidade visual — "Industrial Editorial"

## Hero com fotografias reais
- 5 fotografias horizontais do material enviado (`public/hero/fotos/`, WebP ≤ 1600 px), uma por especialidade: Bombeiro civil, Brigada de incêndio, NR-33, NR-35 e Resgate em altura (NBR 16.710). Nenhuma imagem vertical é esticada; as demais ficam nos cards e nos projetos.
- Troca automática a cada 10 s (`HERO_INTERVAL_MS`), crossfade de 1,2 s, zoom lento de 5%. Camadas: foto → matte preto → degradê (mais forte onde há texto) → logo, título, descrição e botões. O texto não muda entre as fotos.
- Controles: anterior, próxima, pausar e indicadores com barra de progresso. A rotação para com mouse, foco no teclado, aba oculta e hero fora da tela, e retoma sozinha. `prefers-reduced-motion`: sem troca automática.
- Desempenho: só a foto ativa e as vizinhas são montadas (a seguinte ~700 ms após a primeira pintura); a primeira usa `priority` + `fetchPriority="high"`; `next/image` serve AVIF/WebP em 8 larguras.
- Em telas até 1023 px a foto fica acima e o texto abaixo, sobre fundo sólido, para não cortar rostos nem perder contraste.

## Identidade
- Tokens em `src/styles/tokens.css`: grafite/preto, vermelho institucional `#c1121f`, laranja `#f77f00` só em detalhes, texto off-white. Raios 20/14/16/12 px, escala de espaçamento, `--section-y`, `--content`.
- Manrope nos títulos, Inter no texto e na interface (`scripts/sync-fonts.mjs` copia as duas famílias para `public/fonts/`).
- Sem vidro/desfoque, neon ou sombras pesadas.

## Botões e cabeçalho
- `.btn-primary` (vermelho; hover levanta 2 px, ícone desliza 4 px, 200 ms) e `.btn-secondary` (transparente; hover com fundo branco translúcido e borda mais forte). Hover só em ponteiro fino; `:active` e `:focus-visible` definidos; alvos de 44 px.
- Cabeçalho transparente sobre o hero e grafite sólido depois de rolar ou com o menu aberto.

## Cards de treinamento
Substituem a narrativa fixa com rolagem: 8 cards com foto real, categoria, nome, descrição e "Conhecer detalhes" (WhatsApp com o nome do treinamento). Hover: zoom sutil na foto, elevação de 4 px, seta se move. Sem carrosséis.

## Seleção das fotos (qualidade)
Todas as fotos do ZIP foram medidas (resolução e nitidez) e comparadas por pasta. Hero: a mais nítida e bem enquadrada na horizontal de cada especialidade, recodificada a partir do original em WebP q92 e servida em qualidade 85. Cards: as fotos verticais de 1200×1600 do ZIP (muito melhores que as de 666×1000 usadas antes), cortadas em 1:1 com `object-position` por foto, em `public/treinamentos/cards/`.

## Limitações
- O material tem poucas fotos horizontais boas e resolução máxima de 1600 px; em telas de 1920 px as de 1280 px são ampliadas.
- Nenhum número, certificação, depoimento ou cliente foi inventado.
