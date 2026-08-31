# ahmed-portfolio

Portfolio of **Ahmed Ramadan** — Web Developer & Designer.

**Live:** https://ahmed-ramadan.vercel.app

A single-page site built as static HTML. No framework, no runtime dependencies,
no client-side rendering — the markup ships complete and the JavaScript only
adds motion on top of a page that already reads without it.

Which is the argument the site is making. It would be a poor advertisement for
hand-built websites if this one needed 180 kB of framework to show a sentence.

---

## Layout

```
src/
  data.mjs      all copy and project data — the only file to edit for content
  render.mjs    renders data.mjs into the HTML document
  styles.css    design tokens, layout, components
  app.js        clock, reveals, wipes, counters, parallax, rebuild canvas
static/         assets copied verbatim to the site root (fonts, icons, og card)
scripts/
  og.mjs        regenerates the social card and icons (needs a browser)
  check.mjs     verification harness — runs a real browser over the build
build.mjs       reads src/ + static/, writes dist/
```

## Commands

```bash
npm run build   # write dist/
npm run dev     # build, serve on :3000, rebuild on change
npm run check   # drive a browser over dist/ and assert 45 invariants
npm run og      # regenerate og.png and the raster icons
```

`npm run check` drives Chromium over the built site and verifies heading order,
alt text, `rel="noopener"`, that every referenced asset exists, that no viewport
from 320 px up scrolls horizontally, that the clock and the hero canvas actually
run, that the mobile menu opens, traps focus and unlocks the page, and that the
page still reads with JavaScript disabled and with `prefers-reduced-motion` set.
It exits non-zero on failure, so it works in CI.

`npm run og` is the one command that needs a browser. Its output is committed to
`static/`, so neither Vercel nor CI ever has to install one.

## The hero canvas

The drawing in the hero is the job itself: one business's page, drawn twice and
split down a seam. Right of the seam is the site they arrived with — a header a
degree off true, copy running past the edge, an image that never loaded, cards
that do not share a baseline. Left of it is the same page rebuilt. The seam
follows the pointer, so the visitor performs the comparison instead of reading a
claim about it; clicking ships the whole thing. The readout under it interpolates
LCP, CLS and a performance score between the two states.

It is drawn in a 2D canvas at runtime — no image, no library — and it idles to a
slow sweep when nobody is pointing at it, stops entirely off-screen or in a
background tab, and renders one static frame under `prefers-reduced-motion`.

## Editing content

Everything is in `src/data.mjs` — headline, projects, services, brands, method,
about, stack, contact. Add an entry to the `work` array and it renders with the
row layout, hover choreography and stat panel already wired.

To change the signal colour, edit `--ac` and `--ac-ink` in `src/styles.css`.
`--ac-ink` is the same hue darkened to hold 4.5:1 against the bone background;
the two are meant to move together.

## Deployment

Vercel builds with `node build.mjs` and serves `dist/`. `vercel.json` sets
immutable caching for fonts and images, revalidation for the HTML shell, a
strict `Content-Security-Policy` (no inline script, no third-party origins),
HSTS, and `/whatsapp` + `/work` shortcuts.

## Fonts

Space Grotesk and Azeret Mono are self-hosted from `static/fonts/` as
unicode-range subsets, preloaded for the latin subset. No Google Fonts request
is made, which removes a third-party round trip and keeps the CSP closed.
Both are licensed under the SIL Open Font License 1.1.
