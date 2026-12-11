# Portfolio website

Personal portfolio site: short intro, about, education, projects
(AI + security) and contact info. Site content is in English.
No blog for now.

## Tech
- Plain HTML, CSS and minimal vanilla JavaScript where needed
- No frameworks, no build step, no npm dependencies
- Deployed via GitHub Pages directly from the `main` branch

## Commands
- Local preview: `python3 -m http.server 8000`, then open http://localhost:8000

## Structure
- `index.html` – landing page, sections in order: intro, about, education,
  projects, contact (nav links on the home page are `#about`, `#education`,
  `#projects`, `#contact`, and "Home" links to `#top`, the `<body>` id, so it
  scrolls instead of reloading; from project pages they are `../../#about` etc.)
- `projects/<name>/index.html` – one folder per project, so URLs are clean
  (`/projects/<name>/`)
- `_templates/project.html` – project page template; not published, because
  GitHub Pages (Jekyll) skips folders starting with `_`
- `404.html` – served by GitHub Pages for missing paths; uses root paths
  (`/css/...`, `/#about`) instead of relative ones, update them if the site
  moves off the domain root
- `css/style.css` – all styles in a single file
- `js/header.js` – shrinks the sticky top bar when scrolled, and makes in-page
  `#links` scroll and move focus without adding `#...` to the address (loaded
  with `defer` on every page)
- `js/nav.js` – highlights the nav link of the section on screen and removes a
  leftover `#section` from the address after arriving (home page only); the
  site works without either script
- `assets/` – images, favicon and CV PDF
- `assets/fonts/` – self-hosted Newsreader and IBM Plex Mono (Latin subset, OFL licenses included)

## Conventions
- Semantic HTML (`header`, `main`, `article`, `footer`) and working keyboard navigation
- Always include `alt` text on images
- Mobile first: check that pages work on narrow screens
- Colors and fonts as CSS variables in the `:root` block; dark theme overrides
  them in a `prefers-color-scheme: dark` block, so update both palettes together
- Keep text colors at WCAG AA contrast (≥ 4.5:1) in both themes
- Deployed at https://aleksisaxlund.com (custom domain via `CNAME`), served
  from the domain root
- Use relative links everywhere except `404.html`, so pages work locally and
  wherever the site is served
- Link to folders, not file names: `./`, `../../`, `projects/<name>/` (never
  `index.html` or `.html`), so addresses stay clean
- Create new project pages by copying `_templates/project.html` to
  `projects/<name>/index.html` to keep the layout consistent
- When adding a new page, also link it from the landing page and the navigation

## Security and privacy
- No external tracking scripts, analytics or embeds
- No inline scripts (`onclick` etc.); keep JS in separate files
- Host fonts and libraries locally, no CDNs
- Use `rel="noopener noreferrer"` on external links
- Do not add an email address or phone number to the site unless explicitly asked

## Notes
- Keep the site lightweight: no large images, compress images before adding them
- Design is editorial: serif type, warm paper background, hairline rules, one
  vermilion accent; no cards, shadows, gradients or icon decorations
- Ask before changing the overall look or color scheme of the site
- Don't add a `.nojekyll` file: it would make GitHub Pages publish `_templates/`