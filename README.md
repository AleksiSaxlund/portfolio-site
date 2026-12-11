# Aleksi Saxlund – portfolio

Source for [aleksisaxlund.com](https://aleksisaxlund.com), my personal
portfolio.

## Structure

```
index.html                   Home page: about, education, projects, contact
projects/<name>/index.html   One folder per project page
_templates/project.html      Template for new project pages (not published)
404.html                     Shown for addresses that don't exist
css/style.css                All styles, with light and dark themes
js/                          Small scripts for the top bar; the site works without them
assets/                      Favicon and self-hosted fonts
CNAME                        Custom domain for GitHub Pages
```

## Development

Plain HTML, CSS and a little vanilla JavaScript: no frameworks, build step or
dependencies.

- **Preview locally:** `python3 -m http.server 8000`, then open
  http://localhost:8000
- **Add a project:** copy `_templates/project.html` to
  `projects/<name>/index.html`, fill it in, and link it from the Projects
  section in `index.html`
- **Deploy:** push to `main`, and GitHub Pages publishes the site

## How it was built

I built this site with [Claude Code](https://claude.com/claude-code) on
purpose, to practise working with an AI coding assistant on a real project.
I set the direction: the content, the design, the structure and which
suggestions to keep. I also tested the changes along the way, while Claude
Code wrote most of the code. `CLAUDE.md` holds the project instructions it
works from.

## License

The code (HTML structure, CSS and JavaScript) is under the [MIT License](LICENSE).
The written content and personal information are © Aleksi Saxlund, all rights
reserved. The fonts, Newsreader and IBM Plex Mono, are under the SIL Open Font
License (see `assets/fonts/`).
