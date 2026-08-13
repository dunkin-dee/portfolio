## Project conventions

- **Access tiers are derived, never stored.** `src`/`live`/`doc` come from
  `repoUrl`, `liveUrl`, and whether the Markdown body is non-empty. See
  `src/lib/projects.ts`. Do not add a frontmatter field that duplicates them.
- **Detail pages exist only for entries with a body.** `getStaticPaths` filters
  on it. A stub page is worse than no page.
- **The homepage groups by discipline, never by date.** Order and wording of the
  groups live in `DISCIPLINES` in `src/lib/projects.ts`. Year is a spec field,
  not a structure. An empty discipline does not render — a heading over nothing
  advertises the gap.
- **Colors come from tokens in `src/styles/global.css`.** No hex values in
  component styles. The palette is monochrome on a warmed-down white; `--signal`
  is the reserved ribbon red and marks meaning, never decorates.
- **The typewriter face is for headings only.** `--face-display` (Cutive Mono)
  belongs on `.plate` / `.plate-tight` headings. Set at reading size it stops
  being a texture and becomes a costume.
- **One shadow on the page.** The struck-ink offset is the signature; nothing
  else gets a `text-shadow` or a `box-shadow`.
- Personal details belong in `src/site.ts`, not in templates.

## Development

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

## Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)
