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
│   │   ├── github-stats.js
│   │   ├── hero-typing.js
│   │   ├── navbar.js
│   │   ├── projects-rail.js
│   │   └── scroll-to-top.js
│   └── data/                   # all editable content
│       ├── about.js
│       ├── contact.js
│       ├── github.js
│       ├── navigation.js
│       ├── projects.js
│       └── site.js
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
│   │   └── scroll-top.html
│   ├── components/             # reusable markup builders
│   │   ├── about-tabs.js
│   │   ├── contact-links.js
│   │   ├── github-stats.js
│   │   ├── navigation.js
│   │   ├── project-card.js
│   │   ├── section-heading.js
│   │   └── socials.js
│   └── lib/
│       ├── experience.js       # "N+ years" calculation from dated roles
│       └── html.js             # HTML escaping helpers
└── styles/
    ├── index.scss              # stylesheet entry point
    ├── index.css               # GENERATED — committed for GitHub Pages
    ├── abstracts/
    │   ├── _tokens.scss        # runtime :root design tokens (glass, colour, type)
    │   ├── _variables.scss     # compile-time tokens (breakpoints, font stacks)
    │   └── _mixins.scss        # shared mixins (buttons, headings, media queries)
    ├── base/
    │   ├── _glass.scss         # shared .glass surface + fallbacks
    │   └── _typography.scss
    └── components/
        ├── _about.scss
        ├── _contact.scss
        ├── _footer.scss
        ├── _github.scss
        ├── _hero.scss
        ├── _navbar.scss
        ├── _projects.scss
        └── _scroll-top.scss
```

## Editing content

All page content lives in `scripts/data/`:

- Add or change a project → `scripts/data/projects.js`
- Change navigation links → `scripts/data/navigation.js`
- Change About tabs → `scripts/data/about.js`
- Change roles or dates → `scripts/data/about.js` (`experienceRoles`)
- Change contact links → `scripts/data/contact.js`
- Change resume URL, typed strings, social links → `scripts/data/site.js`

The projects section, About tabs, navbar, footer and contact links are generated
from this data, so there is no duplicated markup to keep in sync.

### Experience timeline

`experienceRoles` in `scripts/data/about.js` is a flat list of roles, newest
first. Each role needs `company`, `role`, `startDate`, `endDate` (ISO year-month
such as `"2024-07"`; leave it `null` for the current role), `location`, `bullets`
and optionally `url` + `logo` for the company link and badge (`logo` points at a
file in `img/companies/`). The renderer groups roles LinkedIn-style: a newer role
joins the previous company block only when it starts within one month of the
older role ending. A role at another company in between (leaving and rejoining)
or a gap of two or more months keeps a separate company record. Company blocks
show the total tenure, while each role shows its own dates and duration.

### Skills and education

`aboutTabs` also holds the Skills and Education panels. A Skills item is
`{ title, icon, skills }`, where `icon` is the Font Awesome class for the card
header and every skill is `{ name, file }` (an SVG in `img/techStack-Icons/`) or
`{ name, fa }` (a Font Awesome class) when no brand mark exists. An Education
item is `{ period, title, institution, detail }`.

The hero's "N+ years" figure is calculated from the same list at build time and
floored to the nearest half year.

## Restyling the site

Start with `styles/abstracts/_tokens.scss`. It is the runtime CSS custom
property API for the Liquid Glass system: surfaces, blur, hairline borders,
specular highlights, text colours, radii and transitions. Compile-time values
such as breakpoints and font stacks live in `_variables.scss`.

Glass surfaces are defined once in `styles/base/_glass.scss`. Components opt in
with `class="glass"` and override only padding, radius and tint. The theme is a
daylight garden palette: warm paper light, sage and moss, milk-white panels and
charcoal ink. The fixed backdrop is `img/garden-bg.webp`, a full-colour Japanese
garden photograph of a bamboo fountain and mossy stones. It stays sharp behind
the page and is softened only by the glass panels and a light daylight wash, so
the garden remains visible.

Browsers without `backdrop-filter` and users who request reduced transparency
get solid paper surfaces, so contrast never depends on the page behind a panel.

The hero portrait is `img/hero-avatar-cutout.webp`, a transparent cut-out of the
illustrated avatar from the reference design. It sits directly on the glass with
no circular frame. The navbar uses a circular headshot cropped from `img/navbar-logo-img.JPG` and
saved as `img/navbar-avatar.png` beside the wordmark. No personal photographs are
used in the hero or About section.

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
  are unavailable or rate-limited, the affected card switches to a quiet
  "currently unavailable" label instead of showing a broken image. Two of the
  three stats cards currently return HTTP 402 from the upstream service.
- Accessibility: the page has a `main` landmark, semantic heading order, a
  keyboard-operable ARIA tablist, visible focus rings and reduced-motion /
  reduced-transparency fallbacks.
- The navbar compacts in both width and height while scrolling down and returns
  to full size on scroll-up or when tapped. The projects gallery is a horizontal
  rail with previous/next buttons that advance one card at a time.

## Contact

- Email: [gangulygaurav166@gmail.com](mailto:gangulygaurav166@gmail.com)
- LinkedIn: [Gaurav Ganguly](https://www.linkedin.com/in/gaurav-ganguly-bb7ba9246/)
- GitHub: [gaurav000001](https://github.com/gaurav000001)
