# Gaurav Ganguly — Portfolio

<a href="https://gaurav000001.github.io/" target="_blank">🚀 Live portfolio 🚀</a>

A static portfolio site deployed with GitHub Pages. The source is split into
small, reusable components and design tokens so the page is easy to maintain
and restyle.

## Project structure

```text
.
├── index.html                  # GENERATED — committed for GitHub Pages
├── Resume/
├── img/
├── scripts/
│   ├── index.js                # GENERATED bundle — committed for GitHub Pages
│   ├── main.js                 # browser entry point (source)
│   ├── build.js                # builds index.html from src/
│   ├── build-js.js             # bundles scripts/main.js with esbuild
│   ├── modules/                # small browser behaviours
│   │   ├── about-tabs.js
│   │   ├── hero-typing.js
│   │   ├── navbar.js
│   │   └── scroll-to-top.js
│   └── data/                   # all editable content
│       ├── about.js
│       ├── contact.js
│       ├── github.js
│       ├── navigation.js
│       ├── projects.js
│       ├── site.js
│       └── skills.js
├── src/
│   ├── index.html              # page shell + include/token layout
│   ├── partials/               # one file per page section
│   │   ├── about.html
│   │   ├── contact.html
│   │   ├── footer.html
│   │   ├── github.html
│   │   ├── head.html
│   │   ├── hero.html
│   │   ├── navbar.html
│   │   ├── projects.html
│   │   ├── scripts.html
│   │   ├── scroll-top.html
│   │   └── skills.html
│   ├── components/             # reusable markup builders
│   │   ├── about-tabs.js
│   │   ├── contact-links.js
│   │   ├── github-stats.js
│   │   ├── navigation.js
│   │   ├── project-card.js
│   │   ├── section-heading.js
│   │   ├── skills.js
│   │   └── socials.js
│   └── lib/
│       └── html.js             # HTML escaping helpers
└── styles/
    ├── index.scss              # stylesheet entry point
    ├── index.css               # GENERATED — committed for GitHub Pages
    ├── abstracts/
    │   ├── _variables.scss     # design tokens (colours, fonts, shadows, …)
    │   └── _mixins.scss        # shared mixins (buttons, headings, media queries)
    ├── base/
    │   └── _typography.scss
    └── components/
        ├── _about.scss
        ├── _contact.scss
        ├── _footer.scss
        ├── _github.scss
        ├── _hero.scss
        ├── _navbar.scss
        ├── _projects.scss
        ├── _scroll-top.scss
        └── _skills.scss
```

## Editing content

All page content lives in `scripts/data/`:

- Add or change a project → `scripts/data/projects.js`
- Change navigation/footer links → `scripts/data/navigation.js`
- Change About tabs → `scripts/data/about.js`
- Change technical skills → `scripts/data/skills.js`
- Change contact links → `scripts/data/contact.js`
- Change resume URL, typed strings, social links → `scripts/data/site.js`

The projects section, skill grid, About tabs, navbar, footer and contact links
are generated from this data, so there is no duplicated markup to keep in sync.

## Restyling the site

Start with `styles/abstracts/_variables.scss`. Brand colours, surfaces,
typography, border radii, shadows and breakpoints are all tokens there. Most
visual refreshes should only need that file.

For section-level layout changes, edit the matching partial in
`styles/components/`. Shared button, card and heading treatments are in
`styles/abstracts/_mixins.scss`.

Markup changes live in `src/partials/` (page sections) or `src/components/`
(repeated pieces such as project cards and skill icons).

## Build

Requires Node.js 18+.

```bash
npm install
npm run build
```

`npm run build` does three things:

1. compiles `styles/index.scss` → `styles/index.css` (with a source map)
2. bundles `scripts/main.js` → `scripts/index.js`
3. renders `src/index.html` + `src/partials/` + `scripts/data/` → `index.html`

The generated `index.html`, `styles/index.css` and `scripts/index.js` are
committed, so GitHub Pages keeps serving the site without running a build.

For development, run the watchers in separate terminals:

```bash
npm run watch:css
npm run watch:js
npm run watch:html
```

> **Do not edit generated files directly:** `index.html`, `styles/index.css`,
> `scripts/index.js`. Edit the source files and rebuild instead.

## Notes

- The page still works when `index.html` is opened directly from disk: the
  browser script is bundled as a classic IIFE rather than an ES module.
- The GitHub statistics images come from external services. If those services
  are unavailable, the image `alt` text is shown instead.
- The navigation and footer are both rendered from the same link list, so they
  cannot drift apart.

## Contact

- Email: [gangulygaurav166@gmail.com](mailto:gangulygaurav166@gmail.com)
- LinkedIn: [Gaurav Ganguly](https://www.linkedin.com/in/gaurav-ganguly-bb7ba9246/)
- GitHub: [gaurav000001](https://github.com/gaurav000001)
