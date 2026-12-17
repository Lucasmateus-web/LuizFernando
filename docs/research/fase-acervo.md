# Fase Acervo: pesquisa de referências e decisões de direção

## O que foi realmente verificado (tentativa de acesso, desta sessão)
| Site | Resultado | Observação |
|---|---|---|
| a1.gallery | HTTP 200 | acessível, mas catálogo dinâmico; técnica de cada site não inspecionada |
| godly.website | HTTP 301 | redirecionamento, conteúdo não analisado |
| dribbble.com | HTTP 202 | resposta sem conteúdo útil (desafio anti-bot) |
| behance.net | HTTP 400 | recusado |
| siteinspire.com | HTTP 429 | limite de requisições |
| awwwards.com | bloqueado pelo proxy | host fora da lista permitida |
| landing.love, tympanus.net (Codrops) | bloqueados pelo proxy | host fora da lista permitida |

Não foi possível abrir, testar e capturar tela dos sites premiados. Por isso **não há** tabela de efeitos "confirmados" por inspeção: qualquer técnica atribuída a sites específicos seria hipótese. A pesquisa anterior (`research-report.md`) segue sendo a base.

## Direção de arte aplicada (Dark Industrial Editorial)
- Hero que alterna fotos reais e vídeos reais, com transição por cortina (clip-path) e deriva lenta de câmera; sem filtros, sem dessaturação, sem color grading. O escuro é só composição de interface.
- Vídeos verticais (todos os do acervo) mostrados em moldura com proporção nativa, nunca esticados.
- Cards de treinamento com foto de capa e diálogo com carrossel automático de fotos do próprio treinamento.

## Bibliotecas
Mantidas: GSAP (ScrollTrigger, SplitText), Lenis, Embla. Não adicionadas: Three.js (não traz valor para fotos reais), React Bits e Motion Primitives (duplicariam o motor existente).

## Testes
Playwright (20 testes: hero, vídeo mudo/playsInline/poster, pausa, sem filtro CSS, sem erros de console, uso único das fotos, imagens carregando), tsc, lint, arquitetura e build.

## Segunda tentativa de pesquisa (QA final)
Hosts testados de novo: gsap.com, greensock.com, web.archive.org, developer.mozilla.org e os repositórios do GitHub de React Bits, Motion Primitives e Lenis. Todos foram recusados pela rede da sessão (403). Nenhum site premiado foi aberto, então **nenhuma animação de site de terceiros foi vista ou testada**. As escolhas técnicas se apoiam apenas na documentação distribuída nos pacotes instalados (GSAP, Lenis, Embla) e no comportamento medido no próprio site.

## Direção 2026 aplicada (conceitos, sem cópia)
Bento grid (projetos), card physical (cards com sombra suave e elevação no hover), glassmorphism moderado (navbar, controles do hero, rodapé do hero, menu de idioma), cinematic UI (hero em painel arredondado com clip-path), kinetic typography (título por linhas e frases rotativas com fade e translateY), microinterações (botões, sublinhado animado, ícones sociais).
