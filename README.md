### About MirraGamesDocs

Documentation site for MirraSDK, mirraSDK.js, DreamsTemplate and the MirraGames publishing checklists, in English and Russian.

The site lives at [mirragamesai.github.io/MirraGamesDocs](https://mirragamesai.github.io/MirraGamesDocs/). It is built with Astro Starlight from plain Markdown and deployed to GitHub Pages on every change to `main` and twice a day.

### Features

1. English and Russian for every page
2. Unity SDK, JS SDK and template guides
3. Checklists synced from their releases
4. Checklist progress saved in the browser
5. Step cards from plain Markdown
6. Full-text search, llms.txt, sitemap
7. Raw Markdown of every page
8. Readable on phones from 320 px
9. Linter for style and language parity

### Requirements

1. Node.js 22 or newer, with npm
2. Network access to the GitHub API during builds

### How to use

Run the site locally with live reload:

```bash
npm ci
npm run dev
```

`npm run build` writes the static site to `dist/`, and `npm run lint:content` checks the authored pages. Both `dev` and `build` first download the latest releases of the checklists and DreamsTemplate guides; set `GITHUB_TOKEN` to lift the GitHub API limit of 60 requests per hour.

Pages are Markdown files in `src/content/docs/en/` and `src/content/docs/ru/`, one file per language at the same path. Checklists and DreamsTemplate guides are pulled from their own repositories, so change them there.

Detailed about usage - see [USAGE.md](Documentation/USAGE.md). Detailed about continuous integration - see [CI.md](Documentation/CI.md).
