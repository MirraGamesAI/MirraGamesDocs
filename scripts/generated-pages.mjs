// Pages that `sync-sources.mjs` writes into each locale (`src/content/docs/<locale>/<page>.md`).
// They are gitignored, exempt from `lint-content.mjs`, and valid targets for authored links.

/** Single pages, one source file each. */
export const generatedPages = [
  'checklists/mobile',
  'dreams-template/usage',
  'dreams-template/variables',
  'dreams-template/parallax',
];

/** Folders written whole: the source release decides which pages they hold. */
export const generatedFolders = ['checklists/web'];

/** Pages of earlier site versions; every sync deletes them, so a stale copy is never built. */
export const retiredPages = ['checklists/webgl'];

/** True for a page such as `checklists/web/platforms/poki` that the sync script owns. */
export function isGeneratedPage(page) {
  return generatedPages.includes(page) || generatedFolders.some((folder) => page.startsWith(`${folder}/`));
}

/** True for a site path such as `/en/checklists/web/common/` that the sync script fills. */
export function isGeneratedUrl(url) {
  const [, , ...rest] = url.split('/');
  const page = rest.join('/').replace(/\/$/, '');
  return generatedPages.includes(page) || generatedFolders.some((folder) => page === folder || page.startsWith(`${folder}/`));
}
