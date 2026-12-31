# Butrint Bytyqi Portfolio

Personal portfolio of Butrint Bytyqi, software engineer working on AI systems, full stack engineering, and cloud infrastructure. Live at [butrintbytyqi.com](https://butrintbytyqi.com).

## Stack

- **React 18** + **Vite**: one main page plus a page for each case study, no router
- **Hand-rolled CSS**: design tokens + plain component stylesheets, no UI framework
- **Resend**: contact form delivery, through a Netlify Function

## Design

White canvas, small quiet type, and a few large rounded objects:

- **Typeface** (self-hosted via [Fontsource](https://fontsource.org), zero external requests): [Schibsted Grotesk](https://fonts.google.com/specimen/Schibsted+Grotesk) throughout, with ink against gray for hierarchy
- **Accent**: International Klein Blue `#002FA7`
- **Motion**: the dot mark in the opening screen (`DotMark.jsx`), the project carousel, and the About text (`Statement.jsx`), and Pika, the guide (`Guide.jsx`). The dot mark stays still for visitors who prefer reduced motion
- **Mouse pointer**: a water drop, set in `src/styles/pointer.css` and drawn by `scripts/pointer.mjs`. Use `cursor: var(--pointer-link)` for things that can be clicked
- **Liquid glass**: add the class `glass` and the ref `glass` from `src/lib/glass.js` to an element that floats over the page. Chromium browsers bend the page behind it, others show frosted glass

Tokens live in `src/styles/tokens.css`; each component has a sibling stylesheet.

## Content

All copy lives in plain data modules under `src/data/` (`profile`, `about`, `experience`, `projects`, `background`, `skills`, `nav`). Updating the site (adding a role or a skill) is a data-only edit; a new project also needs artwork. The numbers in the opening screen are `stats` in `profile.js`. The downloadable CV is `public/ButrintBytyqiCV.pdf`.

Projects live in `src/data/projects.js`. `projects` is the ordered selected work and `earlierProjects` fills the collapsed "Earlier projects" list. Every entry there needs a unique `id` for its link and artwork under the same `id` in `ProjectTile.jsx`. The first three also get a card with a drawing from `ProjectDiagram.jsx`. Each entry needs a title, description, stack, and status. `year`, `live`, `github`, `caseStudy`, and the short detail lines `role`, `challenge`, and `outcome` are optional and only render when they have text, so leave out anything that is not verified.

## Pika, the talking guide

A drop of water that hops from section to section and explains the page out loud, with captions. Browsers only allow sound after a click, so Pika asks first. With sound on, captions are off until the visitor presses CC in the menu bar. With sound off, they always show. Visitors can mute it from the menu bar or hide it, and hiding is remembered.

- `src/data/guide.js`: what Pika says and where it sits. When facts on the page change, check these lines too
- `public/guide/`: one recording per line, made with the open source voice model Kokoro. The file name changes with the recording, and `src/data/guideVoice.json` holds when each word is said. `npm test` fails if a caption and its recording differ
- `scripts/guide-voice.py`: records every line again. Run it after changing any line. Setup is described at the top of the file
- `src/lib/drop.js`: draws the drop with WebGL, by following light through the water. It draws fewer pixels on slow computers
- `src/assets/drop.webp`: a still of that drawing (`seconds: 0`, on the accent blue), shown until WebGL is ready. Save a new one if the look changes

## Case studies

Each case study is its own page at `case-studies/<slug>/`, with its text in `src/data/caseStudies.js`. To add one, copy a folder in `case-studies/`, change its title, description and `data-case-study`, add the page to `vite.config.js`, add the text, and set `caseStudy` on the project.

Entries under `guess` and `missing` are drafts. They show in `npm run dev` and in Netlify deploy previews, where `VITE_SHOW_DRAFTS` is `true`, and never on the published site. Once a guess is confirmed, rename it to `why`.

## Development

```bash
npm install
npm run dev       # dev server
npm run build     # production build → dist/, with every page prerendered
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

The form posts to `/api/contact`, a Netlify Function in `netlify/functions/contact.js` that sends the message through [Resend](https://resend.com) to `email` in `src/data/profile.js`. Replies go to the visitor.

Set these in Netlify under Project configuration → Environment variables, never in the repo, then redeploy:

- `RESEND_API_KEY` (required): a Resend key with sending access only
- `CONTACT_FROM` (optional): a sender on a domain verified in Resend, such as `Portfolio <contact@butrintbytyqi.com>`. Without it, mail comes from `onboarding@resend.dev`, which only delivers to the address that owns the Resend account.

A hidden field and a limit of 5 messages a minute per visitor hold back spam. `npm test` checks the function without sending email. The form needs Netlify, so under `npm run dev` and on the GitHub Pages mirror it shows the direct email address instead of sending.
