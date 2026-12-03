# Meu Portfólio 🌐

E aí! Sou o Murillo e esse aqui é meu cantinho na internet. Fiz esse site pra mostrar quem eu sou e o que eu sei fazer como dev.

## O que tem aqui

É um site de uma página só, bem direto ao ponto:

- **Hero** — meu nome e o que eu faço
- **Sobre mim** — minha formação no SENAI
- **Projetos** — 3 projetos que já fiz
- **Interesses** — 4 áreas que curto
- **Skills** — linguagens, ferramentas, essas coisas
- **Contato** — como me achar

## Tech Stack

- **HTML5** — semântico e acessível
- **CSS3** — estilização moderna com:
  - CSS Custom Properties (variáveis)
  - CSS Grid & Flexbox
  - CSS Columns (na seção About)
  - Multiple Backgrounds (no Hero)
  - Border Image (na foto do perfil)
  - rgb() e currentColor
  - @font-face pra fontes locais
  - @media print com @page
  - Animações e transições suaves
  - Responsivo (4 breakpoints)
- **JavaScript (ES6+)** — interações e animações:
  - Navegação ativa com indicador animado
  - Barra de progresso do scroll
  - IntersectionObserver pra animações on-scroll
  - Efeito typewriter no hero
  - Menu hamburger no mobile
  - Botão "voltar ao topo"
  - Efeito parallax
  - Lazy loading fallback

## Estrutura do Projeto

```
portifolio-murillo/
├── css/
│   └── style.css
├── fonts/
│   └── [PREENCHER]        # Colocar aqui: Inter-VariableFont_slnt,wght.woff2, JetBrainsMono-VariableFont_wght.woff2
├── images/
│   ├── profile-photo.jpg
│   ├── senai-logo.webp
│   ├── project-loja.svg
│   ├── project-portfolio.png
│   └── project-analise.png
├── js/
│   └── script.js
├── index.html
├── README.md
└── RESUMO_CORRECOES.md
```

## 15 Correções Obrigatórias que Apliquei

| # | Requisito | Status |
|---|-----------|--------|
| 1 | Renomear `style/styles.css` → `css/style.css` | ✅ |
| 2 | Renomear `assets/` → `images/` | ✅ |
| 3 | Criar pasta `fonts/` | ✅ |
| 4 | Corrigir estrutura HTML do Hero (h1 > spans + p, sem h2 aninhado inválido) | ✅ |
| 5 | Adicionar `@font-face` com fontes locais | ✅ |
| 6 | Aplicar `CSS columns` na seção About | ✅ |
| 7 | Aplicar `border-image` em algum elemento | ✅ |
| 8 | Aplicar `multiple backgrounds` no Hero | ✅ |
| 9 | Usar `rgb()` e `currentColor` | ✅ |
| 10 | Adicionar `@media print` com `@page` | ✅ |
| 11 | Botão `window.print()` | ✅ |
| 12 | Seção "Interesses pessoais" entre Projects e Skills | ✅ |
| 13 | Substituir emojis por estrutura de imagem nos Projects | ✅ |
| 14 | Expandir lista de Skills (4 categorias) | ✅ |
| 15 | Corrigir listener de formulário no script.js | ✅ |

**Extras que implementei:**
- Acessibilidade (WCAG 2.1 AA): skip link, focus-visible, aria-labels, prefers-reduced-motion, prefers-contrast, navegação por teclado
- Responsividade testada em 4 breakpoints: 375px, 768px, 992px, 1440px
- Print styles completos com @page A4

## O que aprendi fazendo isso

Construir esse portfólio me ajudou a evoluir em:

- Deixar coisas bonitas com CSS avançado (gradientes, multiple backgrounds, border-image, CSS columns)
- Fazer coisas funcionarem suavemente com JavaScript (IntersectionObserver, requestAnimationFrame, manipulação de CSS custom properties)
- Fazer funcionar em celulares e computadores (responsivo com 4 breakpoints)
- Usar sistemas de design pra manter consistência (design tokens, spacing scale, shadow scale)
- Acessibilidade web (skip links, ARIA, focus management, reduced motion)
- Preparar pra impressão (@media print, @page)

## Como rodar

Super simples: abre o `index.html` no navegador. Não tem build, não tem `npm install`, nada complicado. Só dar dois cliques ou arrastar pro Chrome/Firefox/Edge.

> **Nota**: O site usa Google Fonts como fallback. Se quiser usar fontes locais, baixa os `.woff2` do Inter e JetBrains Mono e joga na pasta `/fonts/`.

## Coisas que posso adicionar no futuro

- Mais projetos
- Seção de blog
- Modo escuro (já tenho a base nas variáveis CSS)
- Mais animações
- Formulário de contato funcional
- Internacionalização (i18n)

---

**Feito por Murillo** | Estudante de Desenvolvimento de Sistemas no SENAI Americana

[GitHub](https://github.com/MurilloBastos7) • [LinkedIn](https://www.linkedin.com/in/murillo-cena-917877373/) • [Email](mailto:murillobastos727@gmail.com)