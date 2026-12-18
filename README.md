# CONS.TREIN

Site da CONS.TREIN (Luiz Fernando), com a identidade original (preto, vermelho, laranja e a logo com extintor). Direção de arte e relatório do último redesenho: [`docs/redesign/`](docs/redesign/RELATORIO.md). Os projetos usam cards com superfícies sólidas e o cabeçalho inclui um seletor de idiomas. Conteúdo, identidade, fotos, vídeos, carrosséis e ordem das seções foram mantidos.

Os ajustes de layout estão em `src/styles/responsive.css`. As fontes do site, Manrope (títulos) e Inter (textos e interface), são servidas localmente por `src/styles/fonts.css`, com arquivos e licenças em `public/fonts/`.

- Cabeçalho, botões, painéis e modal com os estilos anteriores ao acabamento global.
- Foco visível, alternativa opaca para redução de transparência/maior contraste e redução das animações CSS conforme a preferência do navegador.

- Menu em barra com sublinhado vermelho e barra de progresso de leitura; abaixo de 1024 px abre em tela cheia (links grandes, WhatsApp, telefone e e-mail), fecha com Escape.
- Hero com fotografias reais (`public/hero/fotos/`): troca a cada 10 s com crossfade, setas, indicadores e pausa; para com mouse/foco e não troca sozinho com movimento reduzido. Detalhes em [`docs/redesign/UI-UX-IDENTIDADE.md`](docs/redesign/UI-UX-IDENTIDADE.md).
- Entrada em “portão de quartel”: cerca de 2,8 s, com botão Pular e Esc, uma vez por sessão e omitida com movimento reduzido.
- Cada projeto abre com carrossel de fotos do treinamento (`public/treinamentos/<projeto>/`), miniaturas, setas, teclado e vídeo quando existir; o modal cresce a partir do card clicado.
- Logo redesenhada em SVG (`public/logo.svg`, `public/logo.png`, componente `brand-logo.tsx`): “CONS” em preto com contorno claro, “TRE” e “N” em degradê de fogo e um extintor no lugar do “I”.
- Rodapé com efeito Footer Reveal: o conteúdo fica por cima e o rodapé, fixo atrás (`position: sticky`), é descoberto na rolagem. Ativo só em telas largas quando o rodapé cabe na tela; em celular, tablet e movimento reduzido vira um rodapé comum. Entrada escalonada por IntersectionObserver, sem cálculos durante a rolagem (`footer.tsx`, `use-footer-reveal.ts`, `footer.css`).
- Tipografia: Manrope nos títulos e Inter nos textos, definidas em `globals.css`; tokens de cor, raio e espaço em `tokens.css`.
- Pranchas antes/depois em `docs/artes/`.
- Cards com espaço para seus textos em telas menores.
- Modais limitados à altura da tela, com rolagem interna.
- “Serviços” abre 8 cards de treinamento com foto real (`training-cards.tsx`); o menu tem um dropdown com os mesmos 8 treinamentos.
- Cabeçalho flutuante com indicador deslizante, hambúrguer que vira X e menu mobile numerado (`header.tsx`, `services-menu.tsx`, `site-header.css`).
- Régua de scroll à direita com o extintor da logo (`scroll-rail.tsx`), parallax moderado (`parallax-effects.tsx`) e reveals por tipo de conteúdo (`data-reveal`, em `motion.css`).
- Idiomas PT, EN, ES e chinês simplificado, com seletor no cabeçalho e preferência salva no navegador.
- Projetos com fotos destacadas e textos em fluxo, em uma, duas ou três colunas conforme a tela.
- Animações de entrada ao rolar, respeitando movimento reduzido; controles com cursor pointer e áreas de toque de pelo menos 44 px nos principais botões.

As traduções estão em `src/features/home/data/translations.ts`. A interação e o visual dos projetos estão em `src/styles/interactions.css`, importado pelo layout da aplicação.

## Executar

```sh
npm install
npm run build
npm start
```

Abra `http://localhost:3000`. No PowerShell com restrição de scripts, utilize `npm.cmd`.

## Testar

```sh
npm test -- --fully-parallel --workers=2
```

Os testes reutilizam o servidor ativo ou iniciam a compilação de produção. Para outro endereço, defina `SITE_URL`. Execute `npm run check` para validar lint, tipos e arquitetura.

Os testes verificam navegação, responsividade, encaixe dos cards, menu, modal, idiomas, persistência da preferência, toque e movimento reduzido. Capturas e relatórios ficam em `artifacts/`.

Veja [a documentação da versão atual](docs/liquid-glass.md).

## Histórico

O backup dos fontes imediatamente anteriores ao acabamento de vidro está em `docs/antes-liquid-glass.zip`. Os relatórios da modernização ampla e da restauração em `docs/` são históricos. A compilação da modernização ampla está arquivada em `docs/modernizacao-compilada.zip`. O ZIP original em Downloads permanece intacto.
