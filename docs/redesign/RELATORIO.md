# Redesign Constrein — relatório

Direção de arte: [DIRECAO-DE-ARTE.md](DIRECAO-DE-ARTE.md). Capturas: `antes/` e `depois/`; comparativo em `comparativo-antes-depois.png`.

## Auditoria (antes)
- **Stack:** Next.js 16 (App Router) + React 19, Tailwind v4 com CSS próprio em `src/styles/`, `next/image`, Lucide, Playwright. Sem biblioteca de animação.
- **Páginas:** uma rota (`/`). Seções: hero, "Treinamentos em Ação" (marquee), Sobre, Projetos (+ modal com galeria), Parceiros, Footer.
- **Cores reais:** fundo `#0b0b0b`, vermelho `#c1121f`, laranja `#f77f00`; a logo usa `#d4141c→#8f0b12`, `#ff5a00/#ff7a00/#ffb20a` e aços `#2b3035/#c9d1d7`.
- **Fonte:** Manrope (única). **Ícones:** Lucide + um SVG inline de chama e glifo do WhatsApp (misturados).
- **Pontos fracos achados:** marquee de cards sem navegação por scroll; menu só com sublinhado; sem dica de rolagem; todos os reveals iguais (subida de 72px); ícones com traços diferentes; favicon era uma imagem com "xadrez" gravado e não correspondia à logo atual; `og-image` sem a logo e sem ser referenciado nos metadados.

## O que mudou
- **Header:** barra flutuante (blur, borda fina), altura reduz no scroll, indicador que desliza até a seção ativa, botão Contato com seta, dropdown de Serviços (8 treinamentos reais, ícone + código + descrição, entrada escalonada, mouse e teclado), hambúrguer que vira X.
- **Menu mobile:** tela cheia, links numerados (01–04) entrando em sequência, CTA, telefone, e-mail, WhatsApp/Instagram/LinkedIn, Esc, fecha ao navegar, trava o scroll do fundo.
- **Scroll:** régua lateral com o extintor da logo (≥1100px) + botão de topo; barra de progresso dentro do header em telas menores; dica "Role para explorar" no hero (≥1100px); reveals por tipo (máscara nas fotos, deslize lateral no Sobre, subida curta nos números, fade nos parceiros); parallax moderado no retrato, nos brilhos de fundo; **storytelling** em Serviços (foto fixa por `position: sticky` + lista que rola; a foto muda por máscara conforme o passo).
- **Serviços:** o marquee virou a seção em scroll (desktop) / cards (celular e tablet). Cada serviço tem ícone Lucide com micro-animação própria (chama oscila, extintor inclina, lupa varre, seta sobe, coração bate, escudo "encaixa", boia gira, prancheta acena).
- **Hovers por função:** ver tabela em DIRECAO-DE-ARTE.md. Em toque (`hover: none`) há estados `:active`.
- **Ícones:** Lucide em todo o site, traço 1.75 por regra global (`:where(svg.lucide)`); a chama inline e o WhatsApp preenchido foram trocados por Lucide (`Flame`, `MessageCircle`).
- **Identidade:** favicon e ícone de app agora vêm da logo (extintor + chama); `icon.svg`, `favicon.png`, `apple-icon.png`, `icon-*-32x32.png` e `og-image.jpg` (com a logo nova) foram regerados; metadados Open Graph adicionados. A logo em si não foi alterada nesta rodada: o contorno claro em "CONS" e o contorno escuro nas letras de fogo a mantêm legível em fundo escuro e claro.
- **Copy:** textos encurtados em Serviços, Sobre e Projetos (traduzidos para EN/ES/ZH). O h1 "Quem treina na prática responde na emergência." foi mantido.
- **Responsividade:** conferido em 320, 360, 390, 430, 480, 768, 1024, 1280, 1440 e 1920 px; sem rolagem horizontal (`overflow-x: clip` no conteúdo por causa dos reveals laterais).
- **Acessibilidade:** Esc/setas no dropdown, `inert` quando fechado, `prefers-reduced-motion` desliga reveals, parallax e animações de ícones, `prefers-reduced-transparency` troca vidro por superfície sólida.

## Skills
Usadas de fato (lidas e aplicadas): `design-taste-frontend` (direção, hierarquia, "sem eyebrow genérico/glow", checagem responsiva), `impeccable` (modos Persuade/Experience, auditoria, craft floor), `unslop` (corte de sinais de template, copy curta), `ui-ux-pro-max` (acessibilidade, toque ≥44px, movimento) e `frontend-design`.
**Não estavam disponíveis neste ambiente** (não foram usadas): `ux-designer`, `canvas-design`, `web-artifacts-builder`, `app-store-screenshots`, `taste-copywriting`, `caveman`, `claude-octopus`/`octo`. Os papéis foram cobertos pelas skills acima; o comparativo de telas foi montado com Playwright + PIL. Não houve divisão em subagentes (os arquivos se sobrepõem muito).

## Bibliotecas
Nenhuma adicionada. Sem GSAP/Motion: CSS transitions, IntersectionObserver, `position: sticky`, `translate`/`clip-path`.

## Testes
`npm run check` (eslint, tsc, arquitetura) e `next build` passam. Playwright: 50 testes (42 anteriores + 8 novos em `tests/e2e/redesign.spec.ts`: dropdown, indicador, régua, dica do hero, storytelling, menu mobile, movimento reduzido, console limpo).

## Limites conhecidos
- TOCCI (403) e Euro Mechanical (host não liberado) não puderam ser abertos; a leitura deles vem do briefing. Gasper, IFD, Flexibel e Q-Industrial foram abertos (o Q-Industrial sem CSS).
- A dica "Role para explorar" e a régua lateral aparecem só em telas ≥1100px (em telas menores colidiriam com o conteúdo do hero e das bordas).
- Serviços no celular são 8 cards empilhados (lista longa, mas nativa).
- Perfis de Lighthouse/Core Web Vitals não foram medidos.
