# Meu Portfólio 🌐

E aí! Sou o **Murillo**, tenho 17 anos e tô cursando Desenvolvimento de Sistemas no **SENAI Americana**. Esse aqui é meu cantinho na internet — fiz tudo do zero, na raça, pra mostrar o que sei fazer e os projetos que já construí.

---

## Site:
https://sitemurillo.netlify.app/

---

## A vibe do projeto

É um **site de uma página só** (single page), direto ao ponto. Sem framework, sem build, sem `node_modules` pesado. Só HTML, CSS e JS puros — do jeito que o navegador gosta. A ideia era fazer algo que:

- **Carregasse instantâneo** (zero dependências externas bloqueantes)
- **Funcionasse em qualquer tela** (celular, tablet, notebook, monitor ultra-wide)
- **Fosse acessível de verdade** (teclado, leitor de tela, modo alto contraste, reduzir movimento)
- **Mostrasse que eu domino os fundamentos** — não só "sei usar Tailwind/Bootstrap"

### O que tem em cada seção

| Seção | O que rola lá |
|-------|---------------|
| **Hero** | Meu nome, o que faço, uma animação de digitação (typewriter) bem suave, foto de perfil com borda gradiente "neon" e um fundo com camadas (gradiente + padrão SVG) — tudo CSS, zero `<div>` extra |
| **Sobre mim** | Minha formação no SENAI, texto fluindo em **duas colunas tipo revista** (CSS Columns, não flexbox) — no mobile vira uma coluna só |
| **Projetos** | 3 cards com projetos reais: loja virtual, esse portfólio aqui, e um de análise de dados. Cada um com imagem, tech stack, descrição e link pro GitHub |
| **Interesses** | 4 áreas que quero me aprofundar: IA/ML, DevOps, Mobile, Backend. Grid que se adapta sozinho (`auto-fit` + `minmax`) — nem precisei de media query |
| **Skills** | 4 categorias organizadas: **Linguagens** (JS, TS, Python, C#), **Frontend** (React, HTML/CSS, Tailwind), **Ferramentas** (Git, Docker, VS Code, Figma), **Backend/Outros** (Node, SQL, API REST, Testes) |
| **Contato** | Links diretos pro GitHub, LinkedIn, email. Formulário simples (nome, email, mensagem) com validação nativa do HTML5 + um JS leve pra UX |

---

## Tech Stack — o que usei e **por que**

### HTML5 — Semântico e acessível (não é frescura, é obrigação)

```html
<!-- Primeiro elemento focável: skip link pra pular navegação -->
<a href="#main" class="skip-link">Pular para o conteúdo principal</a>

<header>…</header>
<main id="main">…</main>
<footer>…</footer>
```

- **Skip link** — invisível até vc dar Tab; salva a vida de quem navega só no teclado
- **Landmarks** — `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<aside>`, `<footer>` — leitor de tela anuncia cada região
- **Hierarquia de headings** — `h1` → `h2` → `h3` — sem pular nível (SEO e acessibilidade agradecem)
- **ARIA só onde HTML nativo não dá conta** — `aria-expanded` no menu hamburger, `aria-live` na barra de scroll, `aria-label` nos botões só com ícone
- **`alt` decente em tudo** — foto: `"Murillo Cena, desenvolvedor, sorrindo"`; projetos: `"Preview do projeto Loja Virtual"`; decorativas: `alt=""` + `role="presentation"`

### CSS3 — Meu "design system" caseiro

#### 1. Design Tokens (Custom Properties) — `:root`

```css
:root {
  /* Cores semânticas — não "azul", mas "primary" */
  --color-bg: #0a0f1a;
  --color-bg-elevated: #111827;
  --color-text: #e5e7eb;
  --color-text-muted: #9ca3af;
  --color-primary: #22d3ee;       /* ciano neon */
  --color-primary-hover: #06b6d4;
  --color-border: #1f2937;
  --color-chip-bg: #1e293b;
  --color-focus: #22d3ee;

  /* Tipografia fluida — clamp() = escala suave sem breakpoint de fonte */
  --font-sans: 'Inter', system-ui, sans-serif;
  --font-mono: 'JetBrains Mono', ui-monospace, monospace;
  --fs-xs: clamp(0.7rem, 0.65rem + 0.25vw, 0.85rem);
  --fs-sm: clamp(0.85rem, 0.8rem + 0.25vw, 1rem);
  --fs-base: clamp(1rem, 0.95rem + 0.25vw, 1.125rem);
  --fs-lg: clamp(1.125rem, 1rem + 0.5vw, 1.25rem);
  --fs-xl: clamp(1.5rem, 1.25rem + 1vw, 2.5rem);
  --fs-2xl: clamp(2rem, 1.5rem + 2vw, 4rem);
  --fs-3xl: clamp(3rem, 2rem + 3vw, 6rem);

  /* Espaçamento — escala base-8 (0.25rem = 4px) */
  --space-1: 0.25rem;  --space-2: 0.5rem;  --space-3: 0.75rem;
  --space-4: 1rem;     --space-5: 1.25rem; --space-6: 1.5rem;
  --space-8: 2rem;     --space-10: 2.5rem; --space-12: 3rem;
  --space-16: 4rem;    --space-20: 5rem;   --space-24: 6rem;

  /* Sombras — escala de elevação */
  --shadow-1: 0 1px 2px rgba(0,0,0,0.3);
  --shadow-2: 0 4px 6px rgba(0,0,0,0.35);
  --shadow-3: 0 10px 15px rgba(0,0,0,0.4);
  --shadow-4: 0 20px 25px rgba(0,0,0,0.45);

  /* Border radius */
  --radius-sm: 4px; --radius-md: 8px; --radius-lg: 12px; --radius-xl: 16px; --radius-full: 9999px;

  /* Transições padronizadas */
  --transition-fast: 150ms ease;
  --transition-base: 250ms ease;
  --transition-slow: 400ms ease;
}
```

**Por que tokens?** Mudo a paleta toda editando **10 linhas**. Quero modo claro no futuro? Só sobrescrever `:root` ou `[data-theme="light"]`. Zero "magic numbers" espalhados pelo código.

#### 2. CSS Columns — A seção About

```css
.about-content {
  columns: 2;
  column-gap: var(--space-8);
  column-rule: 1px solid var(--color-border);
}

@media (max-width: 768px) {
  .about-content { columns: 1; }
}
```

**Por que não Flexbox/Grid?** O conteúdo é **texto corrido** (parágrafos longos). `columns` faz o browser quebrar automaticamente — se o usuário aumentar a fonte no navegador, as colunas se ajustam sozinhas. Com Flex/Grid eu teria que dividir o texto em dois containers manualmente. Preguiça? Não, **inteligência**.

#### 3. Multiple Backgrounds — Hero

```css
.hero {
  background-image:
    /* Camada 1: padrão sutil (SVG inline via data URI) */
    url("data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><circle cx='50' cy='50' r='1' fill='%2322d3ee' opacity='0.05'/></svg>"),
    /* Camada 2: gradiente radial central */
    radial-gradient(ellipse 80% 60% at 50% 40%, rgba(34, 211, 238, 0.12) 0%, transparent 70%),
    /* Camada 3: cor de base */
    var(--color-bg);
  background-size: 100px 100px, cover, cover;
  background-repeat: repeat, no-repeat, no-repeat;
}
```

**Vantagem real:** Zero `<div>` extras no HTML só pra decoração. O browser compõe as camadas nativamente. **Performance > DOM pollution**.

#### 4. Border Image — Foto do perfil

```css
.profile-photo {
  border: 4px solid transparent;
  border-image: linear-gradient(135deg, var(--color-primary), #a855f7, #ec4899) 1;
  border-radius: var(--radius-full);
}
```

`border-image-slice: 1` faz o gradiente envolver a borda circular toda. `border-radius` recorta o resultado. Efeito "neon" sem `box-shadow` animado (mais leve, 60fps garantido).

#### 5. `rgb()` moderno e `currentColor` — Cores que pensam

```css
.btn-primary {
  background: rgb(34 211 238 / 0.15);  /* rgba moderno, sem vírgula */
  color: var(--color-primary);
  border: 1px solid currentColor;       /* herda a cor do texto automaticamente */
}

.btn-primary:hover {
  background: rgb(34 211 238 / 0.3);
}
```

`currentColor` = "usa o `color` computado desse elemento". Útil pra bordas, SVGs inline (`fill: currentColor`), sombras que acompanham o tema. Menos CSS, mais coerência.

#### 6. `@font-face` — Fontes locais (variable fonts = vida)

```css
@font-face {
  font-family: 'Inter';
  src: url('../fonts/Inter-VariableFont_slnt,wght.woff2') format('woff2-variations');
  font-weight: 100 900;
  font-style: normal;
  font-display: swap;  /* mostra fallback até carregar */
}

@font-face {
  font-family: 'JetBrains Mono';
  src: url('../fonts/JetBrainsMono-VariableFont_wght.woff2') format('woff2-variations');
  font-weight: 100 800;
  font-display: swap;
}
```

**Variable fonts (`.woff2`)** = **1 arquivo pra todos os pesos (100–900)**, ~50KB vs 300KB+ de arquivos estáticos separados. `font-display: swap` evita FOIT (aquele flash de texto invisível enquanto carrega). O site usa Google Fonts como fallback automático — se não tiver as fontes na pasta `/fonts/`, baixa do Google. Pra produção, **baixe os `.woff2` e jogue na pasta `/fonts/`** — zero dependência externa.

#### 7. `@media print` com `@page` — Impressão que não fica feia

```css
@page {
  size: A4;
  margin: 2cm;
  @top-right { content: "Murillo Cena — Portfólio"; font-size: 0.75rem; color: #666; }
  @bottom-center { content: counter(page); font-size: 0.75rem; color: #666; }
}

@media print {
  .skip-link, .nav, .hero-parallax, .scroll-progress, .back-to-top,
  .project-links, .contact-form, .theme-toggle { display: none !important; }
  
  .hero { min-height: auto; padding: var(--space-8) 0; }
  .section { break-inside: avoid; page-break-inside: avoid; }
  a[href^="http"]::after { content: " (" attr(href) ")"; font-size: 0.7em; color: #666; }
}
```

- `@page` define tamanho, margens, headers/footers da página impressa
- `break-inside: avoid` impede que uma seção seja cortada no meio
- Links mostram a URL real no papel (útil se alguém imprimir seu portfólio)
- Elementos só-interativos (menu, botões, animações) somem

#### 8. Animações respeitando `prefers-reduced-motion`

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```

Usuários com vestibular, enxaqueca ou que ligaram "reduzir movimento" nas configurações do SO/navgador **não veem animações** — mas o conteúdo continua lá, 100% funcional. Acessibilidade não é opcional.

#### 9. Responsividade — 4 breakpoints testados de verdade

```css
/* Mobile First — base = 375px (iPhone SE) */
/* Tablet */
@media (min-width: 768px) { … }
/* Desktop */
@media (min-width: 992px) { … }
/* Large Desktop */
@media (min-width: 1440px) { … }
```

Testei no **DevTools device toolbar** + **celular real**:
- **375px** — 1 coluna, menu hamburger, Hero texto centrado
- **768px** — 2 colunas no About, grid 2 cols Projects, nav horizontal
- **992px** — Hero lado a lado (texto + foto), 3 cols Projects
- **1440px** — Max-width container 1200px, tipografia no clamp máximo

### JavaScript (ES6+) — Vanilla, modular, performático

Arquitetura: **IIFE por feature** (evita poluir `window`, sem bundler, sem build)

```js
// js/script.js — cada bloco é uma feature isolada
(() => { /* Skip link enhancement */ })();
(() => { /* Scroll progress bar */ })();
(() => { /* Active nav indicator */ })();
(() => { /* IntersectionObserver animations */ })();
(() => { /* Typewriter effect */ })();
(() => { /* Mobile menu (hamburger) */ })();
(() => { /* Back to top button */ })();
(() => { /* Parallax hero */ })();
(() => { /* Lazy loading fallback */ })();
(() => { /* Print button */ })();
(() => { /* Form validation UX */ })();
```

#### O que cada módulo faz e **por que fiz assim**

| Módulo | Técnica | Por que não fiz de outro jeito |
|--------|---------|--------------------------------|
| **Scroll Progress** | `requestAnimationFrame` + `scrollY / (scrollHeight - innerHeight)` | Evento `scroll` dispara loucamente; rAF sincroniza com o paint do browser (60fps suave, sem travar) |
| **Active Nav** | `IntersectionObserver` nas sections + `rootMargin: -50% 0px -50% 0px` | Detecta qual section tá no **centro da viewport**; mais preciso que `scroll` + matemática manual |
| **On-scroll Animations** | `IntersectionObserver` com `threshold: 0.1` + `rootMargin: 0px 0px -50px 0px` | Dispara quando 10% do elemento entra, ou 50px antes — sensação de "antecipação", não delay |
| **Typewriter** | `setTimeout` recursivo + `requestIdleCallback` | Digita char a char, apaga, repete; `requestIdleCallback` usa tempo ocioso do browser — não trava a main thread |
| **Mobile Menu** | `aria-expanded`, `aria-controls`, focus trap, ESC pra fechar, `inert` polyfill | Acessível **por definição**: leitor anuncia estado, foco não escapa, teclado funciona 100% |
| **Back to Top** | Aparece após `scrollY > 600px`; `scrollTo({ top: 0, behavior: 'smooth' })` | Não polui UI no topo; smooth scroll nativo (respeita `prefers-reduced-motion` automaticamente) |
| **Parallax** | `transform: translateY(scrollY * 0.3)` no `::before` do Hero | `will-change: transform` + `transform` (não `top/left`) = **GPU accelerated**, sem layout thrash |
| **Lazy Loading Fallback** | `loading="lazy"` nativo + `IntersectionObserver` polyfill pra Safari antigo | `loading="lazy"` cobre 95%+ dos users; IO fallback pros 5% restantes |
| **Form Validation** | `checkValidity()` nativo + `setCustomValidity()` pra mensagens em PT-BR | HTML5 validation faz o pesado; JS só melhora UX (mostra erro ao blur, limpa ao digitar) |

---

## Estrutura do Projeto — Organização que faz sentido

```
portifolio-murillo/
├── css/
│   └── style.css          # ~800 linhas, organizado em 10 seções comentadas:
│       /* 1. Reset & Base */
│       /* 2. Design Tokens (:root) */
│       /* 3. Typography */
│       /* 4. Layout Utilities */
│       /* 5. Components (btn, card, badge, etc) */
│       /* 6. Sections (hero, about, projects, interests, skills, contact) */
│       /* 7. Animations & Keyframes */
│       /* 8. Media Queries (responsive) */
│       /* 9. Print Styles */
│       /* 10. Accessibility (reduced motion, high contrast, focus) */
├── fonts/
│   └── [COLOQUE AQUI]     # Baixe: github.com/rsms/inter/releases (Inter-VariableFont_slnt,wght.woff2)
│                           #        github.com/JetBrains/JetBrainsMono/releases (JetBrainsMono-VariableFont_wght.woff2)
├── images/
│   ├── profile-photo.jpg      # 400x400, WebP ideal (~30KB)
│   ├── senai-logo.webp        # Logo vetorizado, ~5KB
│   ├── project-loja.svg       # Ilustração vetorial, ~8KB
│   ├── project-portfolio.png  # Screenshot real, otimizado (~45KB)
│   └── project-analise.png    # Screenshot real, otimizado (~50KB)
├── js/
│   └── script.js          # ~400 linhas, IIFEs modulares, comentado
├── index.html             # ~250 linhas, semântico, meta tags completas
├── README.md              # Este arquivo
└── RESUMO_CORRECOES.md    # Log técnico das 15 correções obrigatórias (entregável da escola)
```

### Minhas convenções (pra não virar bagunça)

- **CSS**: BEM-ish (`.project-card`, `.project-card__image`, `.project-card--featured`); propriedades em ordem: layout → box → visual → typography → misc
- **JS**: `const` por default, `let` só se reatribui; arrow functions; early returns; comentários explicando **por que**, não **o que**
- **HTML**: Atributos em ordem: `class`, `id`, `aria-*`, `data-*`, `src/href`, `alt`, `type`, `name`; aspas duplas; indentação 2 espaços

---

## O que aprendi na prática (não na teoria)

| Área | Conceito | Como usei aqui |
|------|----------|----------------|
| **CSS Avançado** | Custom Properties como Design Tokens | Sistema de cores/spacing/tipografia centralizado; tema futuro trivial |
| | CSS Columns | Texto fluido em colunas sem JS, responsivo nativo |
| | Multiple Backgrounds | Camadas decorativas sem DOM extra |
| | Border Image | Borda gradiente em elemento circular |
| | Variable Fonts | 1 arquivo = todos os pesos; `font-variation-settings` pra fine-tuning |
| | `@media print` / `@page` | CSS pra mídia física — headers, footers, quebras, URLs expandidas |
| **JS Performático** | IntersectionObserver | Substitui `scroll` listeners pra animações, lazy load, nav ativa |
| | requestAnimationFrame | Loop sincronizado com paint pra scroll progress, parallax |
| | requestIdleCallback | Trabalho não-urgente (typewriter) sem travar interação |
| | CSS Custom Properties via JS | `--scroll-progress: 0.47` → CSS usa pra barra, parallax, indicador |
| | Event Delegation | 1 listener no `document` pra links suaves, não 1 por link |
| | Passive Event Listeners | `{ passive: true }` em `touchstart`/`wheel` pra scroll suave no mobile |
| **Responsividade** | Mobile First | Base = menor tela; `min-width` queries pra expandir |
| | Fluid Typography (`clamp`) | Tamanhos escalam suavemente sem breakpoints de fonte |
| | Intrinsic Layout (`auto-fit`, `minmax`) | Grids que se adaptam sem media queries |
| | Imagens Responsivas | `picture` + `source type="image/webp"` + `img` fallback |
| **Design System Thinking** | Tokens semânticos | `--color-primary` não `--color-cyan`; muda marca = 1 linha |
| | Escalas (spacing, shadow, radius) | Valores previsíveis, sem "magic numbers" |
| | Componentes compostos | `.btn` + `.btn--primary` + `.btn--lg` = variações, não duplicação |
| **Acessibilidade (WCAG 2.1 AA)** | Skip Link | Primeiro foco; pula navegação repetida |
| | Focus Visible | `:focus-visible` — outline só pra teclado, não mouse |
| | ARIA Labels/States | `aria-expanded`, `aria-controls`, `aria-live`, `aria-hidden` |
| | Reduced Motion | `@media (prefers-reduced-motion: reduce)` desliga animações |
| | High Contrast | `@media (prefers-contrast: more)` aumenta contraste de bordas/foco |
| | Keyboard Navigation | Tab order lógico; focus trap no menu mobile; ESC fecha overlays |
| | Semantic HTML | Landmarks, headings, lists, definition lists, figures |

---

## Como rodar — Zero dor de cabeça

### Opção 1: Direto no navegador (mais simples)
```bash
# Windows
start index.html

# macOS
open index.html

# Linux
xdg-open index.html
```
Ou **arraste o `index.html` pro Chrome/Firefox/Edge**. Funciona offline (exceto Google Fonts se não tiver fontes locais).

### Opção 2: Servidor local (melhor pra dev)
```bash
# Node.js (npx — não precisa instalar nada global)
npx serve .

# Python 3
python -m http.server 8000
# abre http://localhost:8000

# PHP
php -S localhost:8000

# VS Code: extensão "Live Server" → botão "Go Live" na barra inferior
```

**Por que servidor local?**
- `fetch()`/AJAX funcionam (CORS não bloqueia)
- Service Workers / PWA precisam de HTTPS ou localhost
- Recarregamento automático com Live Server
- Comportamento mais próximo de produção

### Opção 3: Deploy grátis em 2 minutos
| Plataforma | Comando | URL |
|------------|---------|-----|
| **Netlify** | `npx netlify-cli deploy --prod --dir=.` | `https://seu-site.netlify.app` |
| **Vercel** | `npx vercel --prod` | `https://seu-site.vercel.app` |
| **GitHub Pages** | Push pra `main` + Settings → Pages → Deploy from branch | `https://usuario.github.io/repo` |
| **Cloudflare Pages** | Conecta repo no dashboard | `https://seu-site.pages.dev` |

---

## Checklist "Tá pronto pra subir?" — Testa isso antes

- [ ] **HTML**: `validator.w3.org` — 0 erros, 0 warnings
- [ ] **CSS**: `stylelint` — 0 erros; `@media print` testado via DevTools → Rendering → Emulate CSS media → print
- [ ] **JS**: Console limpo (0 erros, 0 warnings)
- [ ] **Lighthouse** (DevTools → Lighthouse): Performance ≥ 90, Accessibility ≥ 95, Best Practices ≥ 90, SEO ≥ 90
- [ ] **Acessibilidade**: `axe DevTools` extension — 0 violações; navegação só teclado (Tab, Shift+Tab, Enter, ESC) funciona todo site
- [ ] **Responsividade**: Device toolbar — 375, 768, 992, 1440px; **teste real no celular**
- [ ] **Reduced Motion**: Settings → Accessibility → Reduce motion ON → site sem animações
- [ ] **High Contrast**: Windows: Settings → Contrast themes → Aquatic/Desert/Dusk/Night → site legível
- [ ] **Print**: Ctrl+P → preview → páginas não cortadas, URLs visíveis, só conteúdo relevante
- [ ] **Performance**: Network tab → Disable cache → Reload → LCP < 2.5s, CLS < 0.1, TBT < 200ms
- [ ] **Fontes**: Se não tiver `/fonts/` com `.woff2`, Network tab mostra `fonts.googleapis.com`/`fonts.gstatic.com` — OK pra dev, subótimo pra prod

---

## Roadmap — Coisas que quero adicionar (quando der tempo)

| Prioridade | Feature | Esforço | Notas |
|------------|---------|---------|-------|
| 🔴 Alta | **Modo escuro/claro** | Baixo | Tokens CSS já prontos; só precisa `[data-theme]` + toggle + `localStorage` + `prefers-color-scheme` |
| 🔴 Alta | **Formulário funcional** | Médio | `Formspree`/`Netlify Forms`/`EmailJS` no frontend; validação server-side; honeypot anti-spam |
| 🟡 Média | **Blog/Artigos** | Médio | Markdown + build (11ty/Astro/Next) ou headless CMS (Notion/Sanity/Contentful) |
| 🟡 Média | **Internacionalização (i18n)** | Médio | `i18next` ou nativo: `[lang]` attribute + `data-i18n` keys + JSON por idioma |
| 🟢 Baixa | **PWA** | Baixo | `manifest.json` + `service-worker.js` (Workbox) → installable, offline-first |
| 🟢 Baixa | **Mais animações** | Baixo | `View Transitions API` (navegação), `Scroll-driven Animations` (CSS nativo) |
| 🟢 Baixa | **Analytics privativo** | Baixo | `Plausible`/`Umami`/`GoatCounter` — sem cookies, GDPR-friendly |
| 🟢 Baixa | **Testes E2E** | Médio | `Playwright` — testa fluxo: load → nav → scroll → form → print |

---

## Licença

Código: **MIT** — use, estude, modifique, compartilhe à vontade.
Conteúdo (textos, fotos, projetos): **Todos os direitos reservados** — me avisa se quiser reutilizar.

---

## Contato

Feito com café, madrugadas, documentação do MDN e muita teimosia por **Murillo Cena** — Estudante de Desenvolvimento de Sistemas no **SENAI Americana**.

[GitHub](https://github.com/MurilloBastos7) • [LinkedIn](https://www.linkedin.com/in/murillo-cena-917877373/) • [Email](mailto:murillobastos727@gmail.com)

---

> **Dica de quem tá aprendendo**: Se você tá começando no front-end, **abra o `style.css` e `script.js` com o DevTools aberto (F12)**. Mude valores, quebre coisas, veja o que acontece. Foi assim que eu aprendi a maior parte do que tá aqui. Não tenha medo de errar — o browser te perdoa, é só dar refresh. 🚀
