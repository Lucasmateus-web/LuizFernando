# Sistema de design — Dark Industrial Editorial

Arquivo único: `src/styles/globals.css` (CSS puro; Tailwind só para o preflight).

- **Cor:** `--ink #06090b`, `--graphite-900/800/700`, `--petrol-900 #0a171c` (fundos chapados, sem degradê), texto `--text #c5cfd3`, apoio `--muted #8d9ba2`, acento `--orange #f77f00`. Filetes `--line` (12% branco) e `--line-strong` (30%).
- **Tipo:** Instrument Sans variável (400–700), títulos em caixa normal, peso 600, espaçamento −0,03 em. Escala fluida: hero 2,5→4,5 rem; h2 2→3,4 rem; h3 1,2→1,5 rem; corpo 1,0625 rem; rótulos 0,8125 rem com espaçamento 0,16–0,22 em.
- **Espaçamento:** base 4 px; gutter 20→64 px; seção 80→144 px; largura máx. 1280 px.
- **Raios:** 10 (botões/campos) · 12 (imagens) · 16 (painéis/formulário) · 20 (diálogo) · 50% (ícones sociais).
- **Componentes:** `.btn` (`primary`, `line`, `small`), `.link-arrow`, `.eyebrow` (rótulo simples, sem numeração), `.work` (portfólio sem cartão), `.service-row` (índice de serviços), `.field` (formulário), `.footer-*`.
- **Estados:** foco visível laranja 2 px; hover com mudança de cor/preenchimento (sem brilho); `:active` escala 0,97; campos inválidos com borda e mensagem (`aria-invalid` + `aria-describedby`).
- **Movimento:** GSAP/ScrollTrigger/Lenis (`src/shared/motion`), carregados após o primeiro paint; hero com animação CSS; tudo desligado com `prefers-reduced-motion`.

## Redesign Industrial Premium (atual)
- **Cores** (amostradas da logo): vermelhos `--red-700/600/500`, `--ember-500`, `--flame-500`, laranja `--orange` (#f26a1b), âmbar `--amber-400`; grafite `--graphite-950…700`, off-white `--off-white`. Luz ambiente: `--glow-red/ember/orange` e `--shadow-warm`, sempre em baixa intensidade.
- **Tipografia:** Manrope (títulos, 700–800) + DM Sans (texto), variáveis e hospedadas em `public/fonts`.
- **Hero:** fundo grafite com luz difusa vermelho/laranja e grão sutil; fotografia (ou vídeo vertical em proporção nativa) num painel arredondado em destaque, sem escurecimento.
- **Galeria:** grid assimétrico de 12 colunas com 3 proporções planejadas (3:2, 4:3 e um par que acompanha a altura da linha); legendas abaixo da imagem.
- **Empresas:** cartões claros 16:9 de tamanho uniforme com os logotipos originais em cores, carrossel Embla com movimento automático discreto, pausa no hover e setas.
- **3D:** não utilizado. Não há modelo realista de capacete ou extintor no acervo, e as fotografias reais cumprem melhor o papel.
