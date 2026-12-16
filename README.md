# Ahmad Soliman · Resume website

A fast, static, single-page resume. Vite + Tailwind CSS v4, no JS framework.
The HTML is rendered at build time, so the page ships as plain HTML with
inlined CSS and ~1 KB of JavaScript. Lighthouse: 100 / 100 / 100 / 100.

## Edit content

**Everything you'd want to change is in [`src/content.js`](src/content.js)**:
name, role, stats, profile, jobs, skills, projects, education, languages, links.
Save the file and the dev server reloads.

| To change…            | Edit                                                     |
| --------------------- | -------------------------------------------------------- |
| Text / jobs / skills  | `src/content.js`                                         |
| Your photo            | replace `public/photo.webp` (portrait, 4:5, ~560×700)     |
| The downloadable CV   | replace `public/Ahmad_Soliman_CV_2027.pdf` (keep the name, or update `site.cvPdf`) |
| Colors (light & dark) | CSS variables at the top of `src/style.css`              |
| Layout / markup       | `src/render.js`                                          |
| Domain (SEO, sitemap) | `site.url` in `src/content.js`                           |

## Develop

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # static site in dist/
npm run preview   # serve dist/ locally
```

Requires Node 20+.

## Deploy to Cloudflare Pages

1. Push this repo to GitHub (or GitLab).
2. Cloudflare dashboard → Workers & Pages → Create → Pages → Connect to Git.
3. Build settings: **Framework preset** `None` · **Build command** `npm run build` ·
   **Build output directory** `dist` · env var `NODE_VERSION=22`.
4. Add your custom domain under the project's *Custom domains* tab, then set
   `site.url` in `src/content.js` so the canonical URL, Open Graph tags and
   `sitemap.xml` use it.

`public/_headers` sets long-term caching for hashed assets and basic security headers.
`public/_redirects` holds redirects for files that moved (for example `photo.jpg` → `photo.webp`).

**Redirect www to the main domain.** If `www.` is also attached to the Worker, it serves
an exact copy of the site, which Google reports as duplicates. Add a redirect in the
Cloudflare dashboard (domain → Rules → Redirect Rules → *Redirect from WWW to root*
template), with status 301, so `https://www.ahmadsoliman.site/*` goes to
`https://ahmadsoliman.site/${1}` with the query string kept. This is done in the dashboard
rather than in code because a Worker script that runs first would bypass `_headers` and
`_redirects`.

Any other static host works too: upload the `dist/` folder.

## What's inside

- Build-time rendering from one content file (`vite.config.js` plugin), CSS inlined and key fonts preloaded at build → no render-blocking requests.
- Self-hosted IBM Plex fonts (Latin subset only).
- Light/dark theme following the system, with a manual toggle and a circular reveal (View Transitions API), no flash on load.
- CSS scroll-driven reveal animations and reading-progress bar, with an IntersectionObserver fallback; everything respects `prefers-reduced-motion`.
- Sticky section index with scroll-spy, skip link, semantic landmarks, visible focus styles.
- Print stylesheet: `Ctrl/Cmd + P` gives a clean printable version.
- JSON-LD `Person` schema, meta description, Open Graph, robots.txt.
