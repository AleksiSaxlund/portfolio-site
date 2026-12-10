# Portfolio website

Personal portfolio site: short intro, projects (AI + security),
blog posts and contact info. Site content is in English.

## Tech
- Plain HTML, CSS and minimal vanilla JavaScript where needed
- No frameworks, no build step, no npm dependencies
- Deployed via GitHub Pages directly from the `main` branch

## Commands
- Local preview: `python3 -m http.server 8000`, then open http://localhost:8000

## Structure
- `index.html` – landing page: intro and featured projects
- `projects/` – one HTML page per project
- `blog/` – blog posts, one HTML file per post
- `css/style.css` – all styles in a single file
- `assets/` – images and CV PDF

## Conventions
- Semantic HTML (`header`, `main`, `article`, `footer`) and working keyboard navigation
- Always include `alt` text on images
- Mobile first: check that pages work on narrow screens
- Colors and fonts as CSS variables in the `:root` block
- Create new project or blog pages by copying an existing page's structure to keep the layout consistent
- When adding a new page, also link it from the landing page and the navigation

## Security and privacy
- No external tracking scripts, analytics or embeds
- No inline scripts (`onclick` etc.); keep JS in separate files
- Host fonts and libraries locally, no CDNs
- Use `rel="noopener noreferrer"` on external links
- Do not add an email address or phone number to the site unless explicitly asked

## Notes
- Keep the site lightweight: no large images, compress images before adding them
- Ask before changing the overall look or color scheme of the site