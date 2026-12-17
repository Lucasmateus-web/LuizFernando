# CONS.TREIN — Guia da marca (refinamento da logo original)

> Esta **não** é uma nova identidade. É a logo original reconstruída em vetor, com a mesma composição, proporções e elementos. Originais preservados em `docs/archive/original-logo/` (`logo.png`, `LOGO EM PNG.png`, ícones antigos). Comparação lado a lado: `docs/brand/logo-original-vs-refined.png`.

## 1. Análise do original

| Item | Original (`logo.png`) |
|---|---|
| Formato / resolução | PNG RGBA 938×340 px (letras com ~96 px de altura) — baixa resolução, bordas suavizadas pela ampliação |
| Construção | Letras maiúsculas em sans quadrada e pesada, cantos levemente arredondados; altura de caixa ≈ 96 px |
| "CONS" | Grafite/cinza metálico, degradê vertical (≈ #5b616b → #1b232a). O **"O" é um quadrado vermelho** (≈ #f3201b → #820408) com **cruz vazada** |
| Régua | Pequenas marcas de régua na borda esquerda do "N" |
| Ponto | Quadrado cinza escuro entre CONS e TREIN |
| "TREIN" | Degradê vertical laranja → vermelho (≈ #ff7a0a → #c51a08) |
| Chama | Sobre o "E", com língua interna amarelo-alaranjada |
| Extintor | Corpo vermelho com rótulo amarelo, faixa escura, manômetro laranja, válvula latão, alavanca e mangueira preta com bocal; sobreposto ao "N" final |

## 2. O que foi feito (e o que não foi)

- **Mantido:** nome, ordem e disposição dos elementos, a tipografia quadrada, o "O" vermelho com cruz, a régua, o ponto cinza, grafite em CONS, laranja→vermelho em TREIN, chama sobre o E, extintor sobre o N.
- **Reconstruído em vetor:** os contornos das letras foram extraídos dos pixels da própria logo (`scripts/vectorize-logo.py`: ampliação 8×, suavização, limiar, simplificação) e depois **regularizados** — arestas quase retas viraram retas, topo/base unificados em 161,5/257,5, cantos com raio único (2 un.), alinhamento global. O "S" mantém as curvas naturais.
- **Ajuste pedido pelo cliente:** a letra **"I" foi removida e o extintor ocupa o lugar dela**, com a altura de caixa das letras (TRE + extintor + N). O "N" final deixou de ser encoberto.
- **Redesenhado à mão (para nitidez):** o extintor (corpo, rótulo, faixa, manômetro, válvula, alavanca, mangueira, bocal), o segundo "N" (mesma glifa do primeiro), o "E" (partes ocultas pela chama) e a língua amarela da chama.
- **Cores:** amostradas do original. O grafite foi **levemente clareado** (fim do degradê ≈ #3b424a em vez de #1b232a) porque o original quase sumia sobre fundo preto. Sem sombras, brilhos ou efeitos 3D.
- **Limites honestos:** o extintor é uma reconstrução fiel em proporções e cores, não um decalque pixel a pixel (o original é uma ilustração com sombreado de baixa resolução). As marcas de régua são sutis no original; foram reproduzidas de forma discreta.

## 3. Arquivos (`public/branding/`)

| Arquivo | Uso |
|---|---|
| `logo-primary.svg/.png` | Versão horizontal padrão (com margem de segurança) |
| `logo-dark.svg/.png` | Otimizada para fundo escuro (grafite mais claro) |
| `logo-light.svg/.png` | Para fundo claro (grafite escuro, laranja mais profundo) |
| `logo-compact.svg/.png` | Recorte justo, sem margem — cabeçalho e rodapé do site |
| `logo-mono-white.svg/.png`, `logo-mono-black.svg/.png` | Monocromática; detalhes (rótulo, faixa, cruz, chama interna) vazados por máscara |
| `logo-symbol.svg/.png` | Símbolo independente: o **"O" vermelho com cruz** extraído da logo (não foi inventado símbolo novo) |
| `favicon.svg`, `favicon-16/32/48.png`, `src/app/favicon.ico` | Favicon (símbolo sobre fundo grafite) |
| `apple-touch-icon.png` (180), `icon-192.png`, `icon-512.png` | Ícones de app |
| `social-avatar.svg/.png` (1024²) | Avatar de redes |
| `public/og-image.jpg` (1200×630) | Imagem de compartilhamento: foto real de campo + logo |

Reproduzir: `python3 scripts/vectorize-logo.py && node scripts/build-brand.mjs && node scripts/export-brand-png.mjs`.

## 4. Paleta

| Papel | Cor |
|---|---|
| Grafite (fundo escuro, topo→base) | `#7a828d → #434b54` (versão dark) · `#4a515b → #262c33` (light) |
| Vermelho do "O" | `#f3201b → #920609` (mais próximo da amostra original) |
| Laranja→vermelho TREIN | `#ff8a14 → #f2510b → #c4140f` |
| Amarelo (rótulo/chama interna) | `#f4b92a` / `#ffb84a` |
| Laranja de interface (site) | `#f77f00` |
| Fundos do site | `#06090b`, `#0b1114`, `#0a171c` |

## 5. Tipografia associada

Instrument Sans (variável 400–700) em todo o site: sans moderna e refinada, títulos em caixa normal com espaçamento justo; rótulos pequenos em caixa-alta.

## 6. Área de respeito e tamanho mínimo

- Área de respeito: altura da letra "C" (≈ 96 un.) ao redor de toda a logo; `logo-primary` já inclui 24 un. de margem, use mais espaço quando possível.
- Tamanho mínimo: horizontal ≥ **120 px de largura** na tela / 30 mm impressa (abaixo disso use o símbolo); símbolo ≥ 16 px.
- No site: cabeçalho com 30–50 px de altura (responsivo).

## 7. Uso correto × incorreto

| Correto | Incorreto |
|---|---|
| `logo-dark` sobre preto/grafite; `logo-light` sobre branco; mono em 1 cor quando só há uma tinta | Esticar, girar, inclinar ou alterar as proporções |
| Manter extintor e chama junto ao texto | Remover extintor/chama, trocar a cruz, trocar o "O" por outro símbolo |
| Fundos de contraste alto | Sobre fotos agitadas sem escurecer; sobre laranja/vermelho |
| Usar o símbolo isolado em ícones | Aplicar sombra, brilho, contorno ou efeito 3D |
