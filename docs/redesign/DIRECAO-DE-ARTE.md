# Constrein — direção de arte (redesign)

## O que a marca já tem (e fica)
- Base preta `#0b0b0b`, vermelho `#c1121f` (logo: `#d4141c` → `#8f0b12`), laranja `#f77f00` (logo: `#ff5a00`/`#ff7a00`/`#ffb20a`), branco, grafite/cinza aço (`#2b3035`, `#c9d1d7`).
- Logo: CONS preto com contorno aço, O com cruz, TRE + N em degradê de fogo, **extintor no lugar do I**, chama sobre o E, mangueira sobre o N.
- Faixa de sinalização vermelha tracejada no fim do hero, chama como cursor, fotos reais de treinamento.

## Conceito: "Placa de campo"
Um site que parece a sinalização de uma área industrial bem gerida: fundo escuro, linhas finas, **plaquetas** com o código da norma (NR-20, NR-33…), numeração técnica e um único acento quente por vez. O movimento serve para orientar (onde estou, o que vem depois), nunca para enfeitar.

### O que foi tirado de cada referência (padrões, não cópia)
| Referência | Padrão aproveitado |
|---|---|
| Q-Industrial | menu com personalidade, contraste alto, cor usada com controle |
| Gasper Ingeniería | foto industrial escura como protagonista, soluções técnicas apresentadas com calma |
| TOCCI | hierarquia editorial: títulos grandes e densos, rótulos pequenos, numeração |
| Flexibel | menu compacto, botões de alto contraste |
| IFD | narrativa conduzida pelo scroll com área *sticky* |
| Euro Mechanical | divisões técnicas apresentadas como lista estruturada |

> Observação: depois de liberado o acesso, abri Gasper, IFD, Flexibel (Design Nominees) e Q-Industrial (este veio sem CSS/imagens, só a estrutura: menu numerado 00–07). TOCCI respondeu 403 e Euro Mechanical não estava liberado; para esses dois a leitura vem dos padrões descritos no briefing. Conferência: o Gasper confirma a hierarquia foto escura + título denso + CTA sólido com seta + sublinhado no item ativo; o IFD confirma o botão de topo fixo e a narrativa guiada pelo scroll; o Q-Industrial confirma a numeração do menu.

## Sistema
- **Tipografia:** só Manrope — 400 texto, 500 descrição, 600 navegação/botões, 700 títulos, 800 chamadas.
- **Raios:** cards 20–24, botões 12–14, dropdown 18, imagens 14–20, campos 12.
- **Superfícies:** grafite `#141414`/`#1a1a1a`, borda `rgba(255,255,255,.08–.14)`, sombra curta.
- **Ícones:** Lucide, traço 1.75, 20px (24px em destaque). Nada de emoji.
- **Movimento:** só `transform`/`opacity`/`clip-path`; 150–260 ms em hover, 500–800 ms em entradas; `prefers-reduced-motion` desliga tudo.

## Assinaturas do projeto
1. **Régua de scroll com extintor** — linha fina à direita; o extintor da logo desce junto com a leitura; clicar nele volta ao topo.
2. **Serviços em *sticky*** — lista numerada à esquerda e foto grande à direita; a foto muda conforme o scroll.
3. **Plaquetas NR** — códigos das normas como etiquetas estampadas.
4. **Header flutuante** com indicador que desliza até a seção ativa.

## Hover por função
| Elemento | Comportamento |
|---|---|
| Logo | chama do extintor "acende" um pouco (brilho + leve subida) |
| Links do menu | sublinhado que cresce da esquerda + indicador deslizante |
| Botão de contato | sobe 2px, seta anda para a direita, brilho no topo, afunda no clique |
| Cards de serviço | borda ganha o laranja, ícone com animação própria, leve subida |
| Cards de projeto | zoom discreto na foto, véu, título desloca, seta vira |
| Redes sociais | ícone sobe, linha inferior cresce, cor de marca |
| Logos de clientes | opacidade sobe, sem mexer na proporção |
| Voltar ao topo | seta sobe, anel preenche |
