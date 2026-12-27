# Butrint Bytyqi Portfolio

Personal portfolio of Butrint Bytyqi, software engineer working on AI systems, full stack engineering, and cloud infrastructure. Live at [butrintbytyqi.com](https://butrintbytyqi.com).

## Stack

- **React 18** + **Vite**: one main page plus a page for each case study, no router
- **Hand-rolled CSS**: design tokens + plain component stylesheets, no UI framework
- **framer-motion**: the sliding nav underline indicator
- **EmailJS**: contact form delivery

## Design

Editorial / Swiss-inspired system:

- **Typefaces** (self-hosted via [Fontsource](https://fontsource.org), zero external requests): [Instrument Serif](https://fonts.google.com/specimen/Instrument+Serif) for display, [Schibsted Grotesk](https://fonts.google.com/specimen/Schibsted+Grotesk) for body, [IBM Plex Mono](https://fonts.google.com/specimen/IBM+Plex+Mono) for meta labels
- **Accent**: International Klein Blue `#002FA7` on warm off-white paper
- Numbered sections, hairline rules, asymmetric 12-column grid

Tokens live in `src/styles/tokens.css`; each component has a sibling stylesheet.

## Content

All copy lives in plain data modules under `src/data/` (`profile`, `about`, `experience`, `projects`, `background`, `skills`, `nav`). Updating the site (adding a role, a project, a skill) is a data-only edit; no component changes needed. The downloadable CV is `public/ButrintBytyqiCV.pdf`.

Projects live in `src/data/projects.js`. `projects` is the ordered selected work and `earlierProjects` fills the collapsed "Earlier projects" list. The first three entries of `projects` are also linked from the opening screen, and each entry there needs a unique `id` for its link. Each entry needs a title, description, stack, and status. `year`, `live`, `github`, `caseStudy`, and the short detail lines `role`, `challenge`, and `outcome` are optional and only render when they have text, so leave out anything that is not verified.

## Case studies

Each case study is its own page at `case-studies/<slug>/`, with its text in `src/data/caseStudies.js`. To add one, copy a folder in `case-studies/`, change its title, description and `data-case-study`, add the page to `vite.config.js`, add the text, and set `caseStudy` on the project.

Entries under `guess` and `missing` are drafts. They show in `npm run dev` and in Netlify deploy previews, where `VITE_SHOW_DRAFTS` is `true`, and never on the published site. Once a guess is confirmed, rename it to `why`.

## Development

```bash
npm install
npm run dev       # dev server
npm run build     # production build → dist/, with the page prerendered into index.html
npm run preview   # serve the build locally
```

## Deployment

- **Netlify** (main host): builds from the repo, publish directory `dist`
- **GitHub Pages** (mirror): `.github/workflows/deploy.yml` builds on push to `main` and deploys `dist/` to the `gh-pages` branch

`vite.config.js` uses `base: './'` so the same build works at both a domain root and a project path.

## Sharing and search

`index.html` holds the canonical link, sharing tags, and structured data. Their address comes from `site` in `src/data/profile.js`. Update the structured data there when your job or studies change.

The preview image is `public/og-image.png` (1200 × 630). To change it, edit `scripts/og-image.html` and take a 1200 × 630 screenshot of it in a browser after `npm install`.

## Contact form

The form sends via EmailJS using its public browser credentials in `src/lib/email.js`. To limit abuse, restrict the public key to allowed origins in the EmailJS dashboard (Account → Security → Allowed origins) and keep an eye on the monthly quota. A honeypot field filters naive bots client-side.
