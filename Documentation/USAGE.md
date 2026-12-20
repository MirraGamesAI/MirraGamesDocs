### Editing the site in detail

Every page is a Markdown file written in a small, strict subset, so it reads the same on GitHub and on the site. `npm run lint:content` enforces the rules below, and the Pages workflow runs it on every pull request.

### Pages and languages

1. Each page is a pair: `src/content/docs/en/<path>.md` and `src/content/docs/ru/<path>.md`. Add, move and delete both files together.
2. Both files of a pair have the same `###` headings count and the same code blocks, byte for byte. Code comments stay in English in both.
3. The frontmatter holds `title`, a one-sentence `description` and, inside a sidebar group, `sidebar` with `order`.
4. The folder decides the sidebar: `mirrasdk/`, `mirrasdk-js/`, `dreams-template/`, `checklists/web/` and `checklists/mobile` are the products, and their `start/`, `api/<group>/` and `platforms/` folders are its groups.
5. Each page also serves its Markdown source at its address with `.md` in place of the final slash: `en/mirrasdk/start/update.md`. The Raw button next to the page title opens it.
6. `npm run preview` sends these `.md` files without a charset, so Russian text looks garbled there. `npm run dev` and GitHub Pages send UTF-8.

### Markdown subset

1. Headings: `###` only, the page title comes from the frontmatter.
2. Allowed: paragraphs with inline code, fenced code blocks that name their language, pipe tables, `1.` and `-` lists, and `[label](target)` links.
3. Not allowed: bold, italic, strikethrough, blockquotes, callouts, horizontal rules, raw HTML (except an `<img>` with a `width`), reference links and bare URLs.
4. Characters: printable ASCII and Cyrillic letters. No long dashes, smart quotes, guillemets, arrows, emoji or non-breaking spaces.

### Guide and API pages

1. A section titled `### 1. Title`, `### 2. Title` and so on becomes a numbered step card.
2. A paragraph that starts with `Check:` (Russian `Проверка:`) becomes a green check line. End every step with one.
3. A final `### Important` (Russian `### Важно`) section becomes an amber warning box.
4. API pages open with one sentence of purpose, then `### Quick example`, then a `### Members` table with the columns `Member`, `Type` and `What it does`.
5. On phones every table row becomes a card titled by its first cell, with the other cells under their column names. Put the name of each row, such as the member or setting, in the first column.

### Checklist pages

1. The sync writes `checklists/web/` whole: the hub `index`, `common`, and `platforms/<key>` for each file under `Platforms/` in the release. A platform added or removed there needs no change here.
2. An item `- [ ] A1. Required Rule. [1, 2]`, with the tag in backticks, becomes a row with its id, a tag badge and a link to each numbered entry of the last section, `Sources`. Its `Note:` and `Unity:` sub-lines become notes.
3. A section `### A. Title` gets a letter badge and the count of ticked items, and a final `(If used)` becomes a mark.
4. The tag counts under the `Checked on` line are buttons that show the items of one tag.
5. Ticks live in the browser under `mirragames-docs:checklist:<page path below checklists/>:<item id>`, shared by both languages.
6. The hub cards come from `checklistHub` in the hub frontmatter, and each card shows the ticked count of its checklist.
7. `src/plugins/checklist-markup.mjs` does the markup for pages under `checklists/`; `checklists/mobile` keeps its older single-file format, which the plugin leaves as it is.
8. The retired address `checklists/webgl/` redirects to `checklists/web/`.

### Links

1. A product hub (`<product>/index.md`) links down to its own pages with relative links ending in `/`, such as `start/install/`.
2. Other pages link only to external `https://` addresses. The sidebar and the previous and next buttons carry the rest of the navigation.

### Pulled pages

`npm run sync` writes these pages from the latest GitHub release of their repository, so edit them there:

| Pages | Source |
| --- | --- |
| `checklists/web/`: `index`, `common`, `platforms/<key>` | [PublishingChecklistWeb](https://github.com/MirraGamesAI/PublishingChecklistWeb) |
| `checklists/mobile` | [PublishingChecklistMobile](https://github.com/MirraGamesAI/PublishingChecklistMobile) |
| `dreams-template/usage`, `variables`, `parallax` | [DreamsTemplateWebGL](https://github.com/MirraGamesAI/DreamsTemplateWebGL) |

The generated files are ignored by git and listed in `scripts/generated-pages.mjs`, single pages one by one and `checklists/web` as a whole folder. A failed download fails the build, so the site never deploys with missing pages.

### Adding a product

Create its folder with an `index.md` hub in both languages, then add one entry to the `topics` list in `astro.config.mjs`.
