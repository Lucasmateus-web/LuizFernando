# CONS.TREIN — Relatório de pesquisa e decisões de design

Data da consulta: **2026-12-17**. Ambiente: container com proxy de rede por lista de hosts liberados. Este documento registra **apenas o que foi realmente acessado**; o que não abriu está marcado como tal. Capturas em `docs/research/screens/`, metadados brutos em `docs/research/raw.json`.

## 1. Fontes consultadas

| Referência | URL | Acesso | Captura | O que foi possível analisar |
|---|---|---|---|---|
| MWDT (indústria, site institucional) | mwdtinc.com | ✅ 200 | `screens/mwdt*.png` | Layout, hierarquia, CTA, fontes (bilo / proxima-nova), uso de canvas three.js |
| MWDT — estudo de caso | kristopherray.com/projects/mwdt | ✅ 200 | `screens/kristopherray*.png` | Texto do estudo de caso: decisões de UX para compradores técnicos |
| Jason Yuan | jasonyuan.design | ✅ 200 | `screens/jasonyuan*.png` | Layout editorial minimalista, tipografia pequena, espaço em branco |
| A1 Gallery | a1.gallery | ✅ 200 | `screens/a1*.png` | Galeria de sites por categoria; padrões dominantes (o que evitar) |
| Arche | arche.directory | ✅ 200 | `screens/arche*.png` | Apenas capa/metadados da galeria |
| Mobbin | mobbin.com | ✅ 200 | `screens/mobbin*.png` | Apenas página pública (a maior parte exige login) |
| Refero | refero.design | ✅ 200 | `screens/refero*.png` | Apenas página pública |
| Q Industrial | q-industrial.com | ⚠️ parcial | `screens/q-industrial*.png` | HTML sem CSS/imagens (CDN bloqueada). Só a arquitetura de informação do menu (Home, Industries, Surfaces, Catalog, Technologies, Services, About, Contact). **Nenhuma análise visual foi feita.** |
| Godly | godly.website | ❌ DNS não resolveu | — | Não analisado |
| Awwwards | awwwards.com | ❌ 502 | — | Não analisado |
| SiteInspire | siteinspire.com | ❌ 429 (verificação anti-bot) | — | Não analisado |
| Dribbble | dribbble.com | ❌ desafio anti-bot (202) | — | Não analisado |
| Behance | behance.net | ❌ 403 | — | Não analisado |

As capturas `awwwards-*`, `siteinspire-*` e `dribbble-*` mostram apenas as telas de erro/verificação recebidas, guardadas como prova do bloqueio.

**Limitações que afetam as conclusões**

- Cinco galerias (Awwwards, SiteInspire, Godly, Dribbble, Behance) **não puderam ser abertas**. Não há, portanto, validação direta de tendências 2025/2026 nessas fontes. As decisões abaixo se apoiam nos sites que abriram (MWDT, Jason Yuan, A1/Arche como amostra do que é comum) e na imagem de referência enviada pelo cliente (footer escuro com marca grande, hero fotográfico, layout editorial metálico).
- Em Arche, Mobbin e Refero só havia conteúdo público de capa; **não afirmo análise aprofundada** delas.
- Scripts e fontes de terceiros (typekit, hotjar etc.) ficaram bloqueados; as fontes citadas vêm de metadados, não de renderização.

## 2. Concorrentes (Recife / treinamento NR, brigada, bombeiro civil, resgate)

A busca web disponível no ambiente é restrita (EUA) e **não retornou empresas concorrentes de Recife**. Resultados úteis foram apenas de contexto regulatório (Lei 11.901/2009 – Bombeiro Civil; NBR 14608; NBR 14276) e exemplos genéricos de sites de segurança industrial (Safety Management & Training, Vivid Learning, Vector Solutions). **Nenhum concorrente foi inventado; não há análise comparativa local.** Recomenda-se que o cliente indique 3–5 concorrentes para uma rodada futura.

Padrão observável nos exemplos genéricos de segurança do trabalho: catálogos de cursos em grade de cartões idênticos, fotos de banco de imagens, azul/amarelo corporativos, CTA "Fale conosco" sem especificação. O CONS.TREIN tem fotos reais de campo — é o principal diferencial e passou a ser o protagonista visual.

## 3. Achados por referência (adaptável × não copiar)

- **MWDT** — *Adaptável:* contraste de peso dentro de um mesmo título (linha leve + linha em negrito), foto que domina o espaço, hierarquia de CTA (um botão forte + link secundário), rótulo de seção com filete. *Não copiar:* seções brancas, centralização, canvas 3D.
- **Estudo de caso MWDT (Kristopher Ray)** — Compradores técnicos "punem a enrolação": especificação e clareza vencem texto de marketing. *Decisão:* subtítulos curtos e factuais por treinamento; **indicadores numéricos sem fonte removidos**.
- **Jason Yuan** — Restrição, tipografia pequena, muito espaço. *Decisão:* rótulos de seção discretos (índice laranja + filete), poucos pesos de fonte, sem decoração gratuita. *Não copiar:* o minimalismo extremo, inadequado a um serviço comercial.
- **A1 Gallery / Arche (amostra)** — Mostram o que se repete: cartões arredondados idênticos, gradientes SaaS, glassmorfismo. *Decisão:* evitar cartões uniformes, brilho laranja, vidro e gradientes aleatórios.
- **Imagens do cliente (mood, não cópia):** footer escuro com marca grande e microinterações nas redes; hero fotográfico com título em caixa-alta e traço de acento curto; estrutura editorial com filetes e colchetes de canto. *Aplicado como:* marca grande em marca-d'água animada no rodapé, círculos de redes com microinteração, hero fotográfico, traço laranja curto, colchetes de canto laranja nas fotos principais. Duas fotos de bombeiros enviadas (licença desconhecida) **não foram usadas**.

## 4. Decisões de direção de arte — "Dark Industrial Editorial"

| Decisão | Motivo |
|---|---|
| Tipografia: **Barlow Condensed** (títulos, caixa-alta) + **Barlow** (texto) — uma única superfamília, auto-hospedada, só os pesos usados (5 arquivos woff2, latin) | Referência direta à sinalização de segurança/NR (condensada, robusta); combina com as letras quadradas da logo; legível em português; sem custo de requisição externa |
| Títulos moderados (máx. 4,75 rem), uppercase, sem texto gigante | Brief: evitar "template de IA" |
| Raios restritos: 10 (controles) / 12 (imagens) / 16 (painéis) / 20 (diálogo) | Cantos arredondados moderados; sem pills em todo lugar |
| Estrutura aberta: filetes de 1 px, índices numerados, colchetes de canto laranja | Substitui a grade de cartões idênticos |
| Serviços como índice editorial + palco de imagem fixo (desktop) / acordeão com foto (mobile) | Cada treinamento ganha destaque sem cartões repetidos; imagens carregam sob demanda |
| Portfólio em grade assimétrica 12 colunas, proporções variadas, legendas com categoria | Brief: grid assimétrico, fotos reais |
| Sem brilho laranja, sem vidro (apenas desfoque leve no header ao rolar), sem gradientes decorativos | Brief |
| Formulário de contato real (WhatsApp/e-mail, sem backend) | Brief: contato funcional |
| Movimento: GSAP + ScrollTrigger + Lenis, carregados sob demanda; respeita `prefers-reduced-motion` | Brief; desempenho |
| 3D descartado | Sem ganho de comunicação para o serviço; custo de desempenho |

## 5. Validação de tendência (honesta)

Não foi possível confirmar tendências 2025/2026 nas galerias bloqueadas. O que se pode afirmar com base nas fontes abertas: hero fotográfico em tela cheia, tipografia condensada em caixa-alta, rótulos numerados com filete, marcas grandes em rodapés e hierarquia de CTA clara são padrões recorrentes nos sites consultados (MWDT, A1, Arche) e na imagem de referência do cliente. Nenhum elemento foi copiado literalmente.
