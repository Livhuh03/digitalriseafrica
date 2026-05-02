# Digital Rise Africa

A premium, production-ready business website for **Digital Rise Africa** — a South African digital services agency specialising in web development, graphic design, and mobile app development.

## Tech Stack

- **HTML5** — semantic markup with full ARIA accessibility
- **CSS3** — custom properties, CSS Grid/Flexbox, responsive breakpoints, animations
- **Vanilla JavaScript** — no frameworks, no dependencies
- **Google Fonts** — Inter & Poppins
- **Netlify** — static hosting with zero-config deployment

## Sections

| Section | Description |
|---------|-------------|
| Hero | Full-viewport animated hero with counter stats |
| Services Overview | Three-column service cards |
| About | Company mission, vision, and values |
| Services (Detail) | In-depth service blocks with features & tech |
| Pricing | Tab-switched pricing tables (ZAR + USD) |
| Contact | Validated contact form + contact details |
| Footer | Links, social icons, copyright |

## Pricing Covered

- **Web Development:** Starter (R5k–15k), Business (R15k–50k), Enterprise (R50k–150k+)
- **Graphic Design:** Logo (R500–5k), Branding (R2k–15k), Social Media (R500–3k)
- **Mobile Apps:** Basic (R50k–150k), Medium (R150k–500k), Enterprise (R500k+)

## Running Locally

Just open `public/index.html` in any browser — no build step required.

```bash
# Option A: open directly
open public/index.html

# Option B: serve with Netlify CLI
netlify dev

# Option C: any static server
npx serve public
```

## File Structure

```
public/
├── index.html    # All page sections in one file
├── style.css     # Full responsive stylesheet (CSS custom props)
└── script.js     # Navigation, scroll, counters, tabs, form validation
```

## Customisation

### Colours
Edit CSS custom properties at the top of `style.css`:
```css
:root {
  --clr-primary: #e85d04;   /* Brand orange */
  --clr-green:   #16a34a;   /* Graphic design accent */
  --clr-purple:  #7c3aed;   /* Mobile app accent */
}
```

### Content
- All copy lives in `public/index.html`
- Search for `rmandisa11@gmail.com` / `0799198802` to update contact info
- Prices are plain text — edit directly in the pricing section

### Fonts
Replace the Google Fonts `<link>` in `<head>` and update `--font-base` / `--font-display` in `style.css`.

## Deploying to Netlify

1. Push this repository to GitHub
2. Connect the repo in the Netlify dashboard
3. Build settings are pre-configured in `netlify.toml` (publish dir: `public`, no build command)
4. Deploy — Netlify serves `public/index.html` automatically

## Contact (pre-configured)

| Field | Value |
|-------|-------|
| Email | rmandisa11@gmail.com |
| Phone | 079 919 8802 |
| Location | Polokwane Central, Limpopo, South Africa |
