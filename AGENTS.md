# AGENTS.md — Digital Rise Africa

## Project Overview

Static business website for Digital Rise Africa, a South African digital services agency. Deployed as a static site on Netlify — no build step, no framework, no bundler.

## Architecture

This is a **pure static site** — not a TanStack Start or React app. The original scaffolding was replaced with vanilla HTML/CSS/JS files served directly from the `public/` directory.

```
public/
├── index.html    # Single-page site (all sections in one file)
├── style.css     # Mobile-first stylesheet with CSS custom properties
└── script.js     # Vanilla JS: nav, scroll, animations, form, counters
```

`netlify.toml` sets `publish = "public"` with no build command, so Netlify serves the static files as-is.

## Key Conventions

### CSS
- **Mobile-first**: all base styles target small screens; `min-width` media queries layer on top
- **CSS custom properties** (`--clr-*`, `--space-*`, `--radius-*`, etc.) defined in `:root` at the top of `style.css` — all theming changes start here
- **BEM-inspired** class naming: `.block__element--modifier` (e.g., `.pricing-card__badge--green`)
- Breakpoints: 640px, 768px, 1024px, 1440px

### JavaScript
- Single IIFE in `script.js`, no modules
- Uses `IntersectionObserver` for scroll reveals and counter animation — no scroll event polling
- Pricing tabs switch panels by toggling `.active` class and the `hidden` attribute
- Contact form validates client-side; submission is currently simulated with a `setTimeout` — replace `simulateSubmit()` with a real `fetch()` to a form handler or Netlify Forms

### HTML
- Semantic elements: `<nav>`, `<section>`, `<article>`, `<footer>`, `<form>`
- ARIA attributes on interactive elements (`aria-label`, `aria-expanded`, `aria-selected`, `role="tablist"` etc.)
- All sections have an `id` matching the nav `href` anchors

## Brand Colours

| Token | Value | Usage |
|-------|-------|-------|
| `--clr-primary` | `#e85d04` | Brand orange — primary CTAs, web dev |
| `--clr-green` | `#16a34a` | Graphic design service accent |
| `--clr-purple` | `#7c3aed` | Mobile app service accent |
| `--clr-bg` | `#0a0a0f` | Page background |
| `--clr-surface` | `#111118` | Card surfaces |

## Contact Details (hardcoded)
- Email: rmandisa11@gmail.com
- Phone: 079 919 8802
- Location: Polokwane Central, Limpopo, South Africa

## Non-Obvious Decisions

- **No build step**: Netlify.toml has no `command` — the site publishes straight from `public/`. Do not add a build command unless switching to a framework.
- **Pricing in both ZAR and USD**: Each price card shows a `price-usd` line with an approximate USD conversion — keep these in sync if updating prices.
- **3D tilt effect** on cards uses CSS `perspective` transforms; it is gated behind `(hover: none)` media query so it never fires on touch devices.
- **Counter animation**: driven by `data-target` attribute on `.stat-number` elements. Change the number there, not in the text content.
- **Mobile menu**: uses `position: fixed` side drawer + overlay. The drawer exits at 768px breakpoint where the inline nav appears.
