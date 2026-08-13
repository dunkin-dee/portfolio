# dmitrydube.online

Portfolio site. Astro, static output, deployed on Cloudflare Pages.

```
npm run dev      # http://localhost:4321
npm run build    # -> dist/
npm run preview  # serve dist/ locally
```

## Adding a project

Drop a Markdown file in `src/content/projects/`. The filename becomes the URL
slug. Frontmatter is validated at build time by the schema in
`src/content.config.ts` — a typo fails the build rather than shipping quietly.

```yaml
---
title: Thing I Built
summary: One line, present tense, what it does — not what it is built with.
year: 2026
role: Sole engineer
status: live          # live | in development | archived | internal
stack: ['Go', 'PostgreSQL']
repoUrl: https://github.com/you/thing    # omit if source is private
liveUrl: https://thing.example.com       # omit if nothing is running
metrics:                                 # optional, max 4
  - label: Requests / day
    value: '1.4M'
featured: true                           # expands it on the homepage
---

Everything below the frontmatter is the writeup.
```

### Access tiers

The `[ src · live · doc ]` notation next to every project is **derived, never
stored**:

| Segment | Lights up when |
| --- | --- |
| `src` | `repoUrl` is set |
| `live` | `liveUrl` is set |
| `doc` | the file has a body below the frontmatter |

So a project with no body gets no detail page and a struck-through `doc` — its
manifest row links straight to the repo or live site instead. Nothing to keep in
sync: make a repo public, add `repoUrl`, and the notation updates itself.

### Writing up work you can't show

Set `confidential` and the page explains the gap instead of leaving a hole:

```yaml
confidential:
  context: Payments company, under contract
  note: >-
    Source stays private. The figures shown are the ones the client cleared
    for publication.
```

`note` renders verbatim, so state the actual constraint. A specific reason reads
as professional; a vague badge reads as evasive.

The sample entry in `settlement-ledger.md` follows a structure that works for
NDA'd work: **the problem** (with the constraint that shaped it) → **what I
built** (decisions, not a feature list) → **tradeoffs** → **what I'd do
differently**. Specific numbers and named tradeoffs are what make a writeup
credible when nobody can read the code.

## Deploying to Cloudflare Pages

One-time setup, roughly ten minutes.

**1. Push to GitHub.**

```
git init && git add -A && git commit -m "Initial commit"
gh repo create portfolio --private --source=. --push
```

**2. Connect Cloudflare.** Cloudflare dashboard → Workers & Pages → Create →
Pages → Connect to Git. Pick the repo, then:

| Setting | Value |
| --- | --- |
| Framework preset | Astro |
| Build command | `npm run build` |
| Build output directory | `dist` |

Node version comes from `.node-version`. Every push to `main` deploys; every
other branch gets its own preview URL.

**3. Point the domain at it.** In Namecheap → Domain List → Manage → Nameservers,
switch to **Custom DNS** and enter the two nameservers Cloudflare gives you when
you add `dmitrydube.online` as a site. The domain stays registered at Namecheap —
only DNS moves. Propagation is usually minutes, occasionally a few hours.

Then in Pages → your project → Custom domains, add `dmitrydube.online` and
`www.dmitrydube.online`. Certificates are issued automatically.

**4. Update the URL.** `site` in `astro.config.mjs` and the sitemap line in
`public/robots.txt` both hardcode the domain. They drive canonical URLs, so they
need to be right before search engines index anything.

## Editing your details

`src/site.ts` holds your name, role, blurb, email, and social links. Templates
read from it, so change it in one place.

## Design system

Tokens live at the top of `src/styles/global.css` — six colors, three faces, one
type scale. Light and dark are the same tokens with different values, following
the system preference; there is no toggle.

- **Archivo** — headings and metric values, set tight
- **Newsreader** — body prose, because the writeups are the point
- **JetBrains Mono** — labels, specs, the access notation

Fonts are self-hosted and subsetted by Astro's font pipeline. No external
requests at runtime.

The annotation red (`--signal`) marks things: active state, closed-source notes,
the primary link on a page. It is not a decorative accent — if you find yourself
adding it for looks, use `--rule-strong` instead.
