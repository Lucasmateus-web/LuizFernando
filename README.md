# CONS.TREIN

Site da CONS.TREIN, de Luiz Fernando, bombeiro civil e instrutor de segurança em Recife.

É um site estático, em HTML, CSS e JavaScript, sem etapa de build. As bibliotecas (Three.js 0.160 e GSAP 3.12) e a fonte Outfit vêm de CDN.

## Arquivos

| Arquivo | Conteúdo |
|---|---|
| `index.html` | Estrutura e textos fixos |
| `estilo.css` | Visual e responsividade |
| `site.js` | Treinamentos, projetos, parceiros, formulário e animações de rolagem |
| `cena.js` | Cena 3D: logo, extintor, fogo simulado e equipamentos |
| `fotos/` | Fotos, com uma pasta por treinamento |
| `logos/` | Logos das empresas do carrossel |

## Rodar no computador

O site precisa de um servidor local. Abrir o `index.html` direto do disco não carrega a cena 3D.

```sh
npx serve .
```

## Mudar o conteúdo

- **Fotos de um treinamento:** salve na pasta dele com o próximo número (`fotos/nr33/16.webp`) e aumente a quantidade em `GALERIA`, no `site.js`.
- **Empresas do carrossel:** salve o logo em `logos/` e acrescente uma linha em `PARC`, no `site.js`.
- **WhatsApp do formulário:** `TELEFONE`, no `site.js`.

## Versão anterior

O site antigo, em Next.js, está na branch `backup/site-anterior`.
