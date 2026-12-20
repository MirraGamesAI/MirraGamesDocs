// Checks the hand-written pages under src/content/docs/ against the content rules:
// the plain Markdown subset, clean characters, EN/RU parity and downward-only relative links.
// Prints `path:line: rule` for each problem. Exit code 0 when clean, 1 on problems.
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { dirname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { isGeneratedPage, isGeneratedUrl } from './generated-pages.mjs';

const repository = fileURLToPath(new URL('..', import.meta.url));
const docsRoot = join(repository, 'src', 'content', 'docs');
const locales = ['en', 'ru'];
const [primaryLocale, ...translatedLocales] = locales;

const problems = [];

function report(file, line, rule) {
  problems.push({ file, line, rule });
}

function displayPath(file) {
  return relative(repository, join(docsRoot, file)).split('\\').join('/');
}

// Pages: `en/mirrasdk/start/install.md` -> locale `en`, key `mirrasdk/start/install`, url `/en/mirrasdk/start/install/`.
function describePage(file) {
  const [locale, ...rest] = file.split('/');
  if (!locales.includes(locale)) return { file, locale: null, key: file.replace(/\.mdx?$/, ''), url: null };
  const key = rest.join('/').replace(/\.mdx?$/, '');
  const route = key === 'index' ? '' : key.replace(/\/index$/, '') + '/';
  return { file, locale, key, url: `/${locale}/${route}` };
}

function listFiles(folder, prefix = '') {
  return readdirSync(folder, { withFileTypes: true }).flatMap((entry) => {
    const path = prefix ? `${prefix}/${entry.name}` : entry.name;
    return entry.isDirectory() ? listFiles(join(folder, entry.name), path) : [path];
  });
}

const pages = listFiles(docsRoot)
  .filter((file) => /\.mdx?$/.test(file))
  .map(describePage)
  .filter((page) => !(page.locale && isGeneratedPage(page.key)));

// Generated pages do not exist until the sync has run, so their addresses are accepted by rule.
const knownUrls = new Set(pages.map((page) => page.url).filter(Boolean));

// Characters: printable ASCII plus Cyrillic letters (including Ё and ё).
function isAllowedCharacter(character) {
  const code = character.codePointAt(0);
  return (code >= 0x20 && code <= 0x7e) || (code >= 0x410 && code <= 0x44f) || code === 0x401 || code === 0x451;
}

function stripInlineCode(line) {
  return line.replace(/(`+)(?:(?!\1).)+?\1/g, '');
}

function checkLink(page, line, target, isImage) {
  if (/^[a-z][a-z0-9+.-]*:/i.test(target)) {
    if (!/^(https?|mailto):/i.test(target)) report(page.file, line, `unsupported link scheme: ${target}`);
    return;
  }
  if (target.startsWith('#')) return;
  if (target.startsWith('/')) {
    if (page.locale) report(page.file, line, `absolute link (use a relative link to a page below this one): ${target}`);
    return;
  }
  if (isImage) {
    const imagePath = join(dirname(join(docsRoot, page.file)), target.split(/[?#]/)[0]);
    if (!existsSync(imagePath)) report(page.file, line, `image not found: ${target}`);
    return;
  }
  if (!page.url) return;
  const path = target.split(/[?#]/)[0];
  if (!path.endsWith('/')) report(page.file, line, `page link must end with /: ${target}`);
  const resolved = new URL(path, `https://site${page.url}`).pathname;
  const url = resolved.endsWith('/') ? resolved : `${resolved}/`;
  if (!url.startsWith(page.url) || url === page.url) {
    report(page.file, line, `link must point to a page below this one: ${target}`);
  } else if (!knownUrls.has(url) && !isGeneratedUrl(url)) {
    report(page.file, line, `link target not found: ${target}`);
  }
}

function lintStructure(page, line, text) {
  const { file } = page;
  if (/^ {0,3}#{1,6}(\s|$)/.test(text) && !/^### \S/.test(text)) report(file, line, 'heading must be ### (level 3 only)');
  if (/^ {0,3}=+\s*$/.test(text)) report(file, line, 'setext heading (use ###)');
  if (/^\s*>/.test(text)) report(file, line, 'blockquote or callout (> ...)');
  if (/^\s*:::/.test(text)) report(file, line, 'directive block (:::)');
  if (/^\s*([-*_])(\s*\1){2,}\s*$/.test(text)) report(file, line, 'horizontal rule in body');
  if (/^\s*[*+]\s/.test(text)) report(file, line, 'list marker must be - or 1.');
  if (/^\s*\d+\)\s/.test(text)) report(file, line, 'list marker must be - or 1.');
  if (/^ {0,3}\[[^\]]+\]:\s*\S/.test(text)) report(file, line, 'reference link definition');

  const prose = stripInlineCode(text);
  if (/\*\*|__|~~/.test(prose) || /(^|[^\w*\\])\*[^\s*][^*]*?\*(?!\w)/.test(prose) || /(^|[^\w\\])_[^\s_][^_]*?_(?!\w)/.test(prose)) {
    report(file, line, 'bold, italic or strikethrough markers');
  }
  if (/\]\[[^\]]*\]/.test(prose)) report(file, line, 'reference link');
  if (/<(https?:|mailto:)[^>]*>/i.test(prose)) report(file, line, 'autolink (use [label](url))');
  for (const [tag] of prose.matchAll(/<!--|<\/?[a-z][a-z0-9-]*(\s[^>]*)?\/?>/gi)) {
    if (!/^<img\s[^>]*\bwidth=/i.test(tag)) report(file, line, `raw HTML: ${tag}`);
  }

  for (const [, bang, target] of prose.matchAll(/(!?)\[[^\]]*\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g)) {
    checkLink(page, line, target, bang === '!');
  }
  const outsideLinkTargets = prose.replace(/\]\([^)]*\)/g, ']').replace(/<[^>]*>/g, '');
  if (/https?:\/\/|www\./i.test(outsideLinkTargets)) report(file, line, 'bare URL (use [label](url))');
}

function lintPage(page) {
  const lines = readFileSync(join(docsRoot, page.file), 'utf8').split('\n');
  const summary = { headings: 0, codeBlocks: [] };

  if (page.file.endsWith('.mdx')) report(page.file, 1, 'MDX file (use .md)');

  lines.forEach((text, index) => {
    const character = [...text].find((candidate) => !isAllowedCharacter(candidate));
    if (character) {
      const code = character.codePointAt(0).toString(16).toUpperCase().padStart(4, '0');
      report(page.file, index + 1, `character U+${code} outside printable ASCII and Cyrillic letters`);
    }
  });

  let index = 0;
  const end = lines[0] === '---' ? lines.indexOf('---', 1) : -1;
  if (end > 0) {
    const frontmatter = lines.slice(1, end);
    for (const field of ['title', 'description']) {
      if (!frontmatter.some((text) => text.startsWith(`${field}:`))) report(page.file, 1, `frontmatter has no ${field}`);
    }
    frontmatter.forEach((text, offset) => {
      const link = /^\s*-?\s*link:\s*['"]?([^'"\s]+)/.exec(text);
      if (link) checkLink(page, offset + 2, link[1], false);
    });
    index = end + 1;
  } else {
    report(page.file, 1, 'no closed frontmatter (title, description)');
  }

  let fence = null;
  for (; index < lines.length; index++) {
    const text = lines[index];
    const line = index + 1;
    const fenceMatch = /^\s*(`{3,}|~{3,})(.*)$/.exec(text);
    if (fence) {
      if (fenceMatch && fenceMatch[1].startsWith(fence) && fenceMatch[2].trim() === '') {
        fence = null;
      } else {
        summary.codeBlocks.at(-1).lines.push(text);
      }
      continue;
    }
    if (fenceMatch) {
      if (fenceMatch[1].startsWith('~')) report(page.file, line, 'code fence must use backticks');
      if (fenceMatch[2].trim() === '') report(page.file, line, 'code fence needs a language');
      fence = fenceMatch[1];
      summary.codeBlocks.push({ line, lines: [fenceMatch[2].trim()] });
      continue;
    }
    if (/^### \S/.test(text)) summary.headings++;
    lintStructure(page, line, text);
  }
  if (fence) report(page.file, lines.length, 'code fence is never closed');
  return summary;
}

const summaries = new Map(pages.map((page) => [page.file, lintPage(page)]));

// Parity: every page exists in each locale with the same ### headings and identical code blocks.
const keysByLocale = new Map(
  locales.map((locale) => [locale, new Map(pages.filter((page) => page.locale === locale).map((page) => [page.key, page]))]),
);
const primaryPages = keysByLocale.get(primaryLocale);
for (const locale of translatedLocales) {
  const translatedPages = keysByLocale.get(locale);
  for (const [key, page] of primaryPages) {
    if (!translatedPages.has(key)) report(page.file, 1, `missing ${locale} twin: ${displayPath(page.file.replace(primaryLocale, locale))}`);
  }
  for (const [key, page] of translatedPages) {
    const original = primaryPages.get(key);
    if (!original) {
      report(page.file, 1, `missing ${primaryLocale} twin: ${displayPath(page.file.replace(locale, primaryLocale))}`);
      continue;
    }
    const ours = summaries.get(page.file);
    const theirs = summaries.get(original.file);
    if (ours.headings !== theirs.headings) {
      report(page.file, 1, `${ours.headings} ### headings, ${primaryLocale} twin has ${theirs.headings}`);
    }
    if (ours.codeBlocks.length !== theirs.codeBlocks.length) {
      report(page.file, 1, `${ours.codeBlocks.length} code blocks, ${primaryLocale} twin has ${theirs.codeBlocks.length}`);
      continue;
    }
    ours.codeBlocks.forEach((block, position) => {
      if (block.lines.join('\n') !== theirs.codeBlocks[position].lines.join('\n')) {
        report(page.file, block.line, `code block differs from ${primaryLocale} twin (line ${theirs.codeBlocks[position].line})`);
      }
    });
  }
}

problems.sort((a, b) => a.file.localeCompare(b.file) || a.line - b.line);
for (const { file, line, rule } of problems) console.log(`${displayPath(file)}:${line}: ${rule}`);
console.log(`lint-content: ${pages.length} pages, ${problems.length} problems`);
process.exit(problems.length > 0 ? 1 : 0);
