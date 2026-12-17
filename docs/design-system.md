# Sistema de design — Dark Industrial Editorial

Arquivo único: `src/styles/globals.css` (CSS puro; Tailwind só para o preflight).

- **Cor:** `--ink #06090b`, `--graphite-900/800/700`, `--petrol-900 #0a171c` (fundos chapados, sem degradê), texto `--text #c5cfd3`, apoio `--muted #8d9ba2`, acento `--orange #f77f00`. Filetes `--line` (12% branco) e `--line-strong` (30%).
- **Tipo:** Barlow Condensed 600/700 (display, caixa-alta) e Barlow 400–600. Escala fluida: hero 2,6→4,75 rem; h2 2,1→3,5 rem; h3 1,35→1,75 rem; corpo 1,0625 rem; rótulos 0,8125 rem com espaçamento 0,16–0,22 em.
- **Espaçamento:** base 4 px; gutter 20→64 px; seção 80→144 px; largura máx. 1280 px.
- **Raios:** 10 (botões/campos) · 12 (imagens) · 16 (painéis/formulário) · 20 (diálogo) · 50% (ícones sociais).
- **Componentes:** `.btn` (`primary`, `line`, `small`), `.link-arrow`, `.eyebrow` (índice + filete), `.frame` (colchetes laranja de canto), `.work` (portfólio sem cartão), `.service-row` (índice de serviços), `.field` (formulário), `.footer-*`.
- **Estados:** foco visível laranja 2 px; hover com mudança de cor/preenchimento (sem brilho); `:active` escala 0,97; campos inválidos com borda e mensagem (`aria-invalid` + `aria-describedby`).
- **Movimento:** GSAP/ScrollTrigger/Lenis (`src/shared/motion`), carregados após o primeiro paint; hero com animação CSS; tudo desligado com `prefers-reduced-motion`.
