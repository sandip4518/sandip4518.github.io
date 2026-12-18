# Sandip Yedage — Portfolio Website

Personal portfolio website for **Sandip Yedage** (B.Tech Computer Science graduate seeking Data Analyst, Python Developer, and Software Developer roles), built with plain HTML, CSS, and vanilla JavaScript and hosted as a static site.

## Overview

The site showcases Sandip Yedage's background, experience, technical skills, certifications, featured projects, and contact options in a single-page responsive layout.

## Features

- **Responsive single-page layout** with fixed glassmorphic header, mobile navigation drawer (with `aria-expanded`, `Escape`, and outside-click closing), and smooth anchor scrolling (`scroll-padding-top` offset for the fixed header)
- **Interactive hero role switcher** toggling between *Data Analyst*, *Python Developer*, and *Software Developer* summaries
- **Scroll-triggered reveal animations** via `IntersectionObserver` with graceful fallback and `prefers-reduced-motion` support
- **Sections** for Home, About, Experience, Skills (pill groups), Certifications, Projects (with live demo and GitHub source links), and Contact
- **Async contact form** integrated with Formspree, complete with loading state, error handling, and accessible toast notifications (`role="status"`, `aria-live="polite"`)

## Technologies Used

- **HTML5** (`index.html`)
- **CSS3** (`styles.css`) — custom properties, Flexbox, CSS Grid, responsive breakpoints
- **Vanilla JavaScript** (`script.js`) — role switcher, navigation drawer, `IntersectionObserver` scroll reveal, async `fetch` form submission
- **Font Awesome 6.7.2** (via CDN) & **Google Fonts** (`DM Sans`, `Space Grotesk`, `JetBrains Mono`)

## File Structure

- `index.html` — main portfolio page and semantic sections
- `styles.css` — design tokens, layout, components, animations, and responsive rules
- `script.js` — interactive UI behavior and contact form submission
- `src/` — local images (profile photo, certification badges, project screenshots) and resume PDF (`src/sandip_yedage_resume.pdf`)
- `package.json` & `.nvmrc` — project metadata and Node.js `24.x` engine specification
- `BUG_REPORT.md` — record of audited bugs, root causes, fixes, and verification results
- `.vscode/settings.json` — Live Server port configuration (`5502`)

## Getting Started

1. Clone or download this repository.
2. Open `index.html` directly in a browser, or run a local static server:

Using Python 3:

```bash
python -m http.server 8000
```

Using Node.js:

```bash
npx http-server -p 8000
```

Then visit `http://localhost:8000` (or use VS Code Live Server on port `5502`).

## Styling Tokens

Key CSS custom properties defined in `styles.css`:

```css
:root {
  --void: #030304;
  --surface: #0F1115;
  --surface2: #141720;
  --fg: #FFFFFF;
  --muted: #94A3B8;
  --border: rgba(255, 255, 255, 0.08);
  --border-hover: rgba(247, 147, 26, 0.45);
  --orange: #F7931A;
  --burnt: #EA580C;
  --gold: #FFD600;
}
```

## Verification

Syntax check for JavaScript (Node.js 24+):

```bash
node --check script.js
```

## Deployment

Hosted as a static site via GitHub Pages (`sandip4518.github.io`) and compatible with any static host (Netlify, Vercel, Cloudflare Pages, S3).
