// Pulls the publishing checklists and the DreamsTemplate guides from the latest GitHub release of each
// public source repository and writes them as generated pages (gitignored, never edited here).
// Runs before `npm run dev` and `npm run build`. Any fetch error exits 1, so a deploy never misses pages.
// Set GITHUB_TOKEN to lift the GitHub API limit of 60 requests per hour.
import { mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join, posix } from 'node:path';
import { fileURLToPath } from 'node:url';
import { generatedPages } from './generated-pages.mjs';

const owner = 'MirraGamesAI';
const locales = ['en', 'ru'];
const docsRoot = fileURLToPath(new URL('../src/content/docs/', import.meta.url));

// One entry per generated page. `files` are paths in the source repository; a locale listed in `optional`
// may be missing upstream, and Starlight then shows the English page with its untranslated notice.
const sources = [
  {
    repository: 'PublishingChecklistWebGL',
    pages: [
      {
        page: 'checklists/webgl',
        order: 1,
        checklist: true,
        files: { en: 'Markdown/publishing-checklist.md', ru: 'Markdown/publishing-checklist-russian.md' },
        description: {
          en: 'Every check a Unity WebGL build must pass before release on web platforms.',
          ru: 'Все проверки, которые сборка Unity WebGL проходит перед релизом на веб-площадках.',
        },
      },
    ],
  },
  {
    repository: 'PublishingChecklistMobile',
    pages: [
      {
        page: 'checklists/mobile',
        order: 2,
        checklist: true,
        files: { en: 'Markdown/publishing-checklist.md', ru: 'Markdown/publishing-checklist-russian.md' },
        description: {
          en: 'Every check a Unity mobile build must pass before release in app stores.',
          ru: 'Все проверки, которые мобильная сборка Unity проходит перед релизом в магазинах приложений.',
        },
      },
    ],
  },
  {
    repository: 'DreamsTemplateWebGL',
    pages: [
      {
        page: 'dreams-template/usage',
        order: 1,
        title: { en: 'Usage guide', ru: 'Руководство' },
        files: { en: 'Documentation/USAGE.md', ru: 'Documentation/USAGE-russian.md' },
        optional: ['ru'],
        description: {
          en: 'Install DreamsTemplate, the loading screen, YouTube Playables, CrazyGames and the page rules.',
          ru: 'Установка DreamsTemplate, экран загрузки, YouTube Playables, CrazyGames и правила страницы.',
        },
      },
      {
        page: 'dreams-template/variables',
        order: 2,
        title: { en: 'Template variables', ru: 'Переменные шаблона' },
        files: { en: 'Documentation/VARIABLES.md', ru: 'Documentation/VARIABLES-russian.md' },
        optional: ['ru'],
        description: {
          en: 'Every DreamsTemplate variable, its default and what it changes.',
          ru: 'Все переменные DreamsTemplate, их значения по умолчанию и что они меняют.',
        },
      },
      {
        page: 'dreams-template/parallax',
        order: 3,
        title: { en: 'Parallax backdrop', ru: 'Параллакс-фон' },
        files: { en: 'Documentation/PARALLAX.md', ru: 'Documentation/PARALLAX-russian.md' },
        optional: ['ru'],
        description: {
          en: 'Add a moving background and foreground behind the DreamsTemplate loading screen.',
          ru: 'Подвижный фон и передний план за экраном загрузки DreamsTemplate.',
        },
      },
    ],
  },
];

// GitHub alert type -> Starlight aside variant.
const asideVariants = { NOTE: 'note', TIP: 'tip', IMPORTANT: 'note', WARNING: 'caution', CAUTION: 'danger' };

const attempts = 3;

// Network failures, timeouts and HTTP 429 or 5xx are retried after 2 and 4 seconds; any other HTTP error fails at once.
async function request(url, { optional = false, api = false } = {}) {
  const headers = { 'User-Agent': 'mirragames-docs-sync' };
  if (api) {
    headers.Accept = 'application/vnd.github+json';
    if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }
  for (let attempt = 1; ; attempt++) {
    let failure;
    try {
      const response = await fetch(url, { headers, signal: AbortSignal.timeout(30_000) });
      if (optional && response.status === 404) return null;
      if (response.ok) return response;
      failure = new Error(`HTTP ${response.status} for ${url}`);
      if (response.status !== 429 && response.status < 500) throw failure;
    } catch (error) {
      if (error === failure) throw error;
      failure = error;
    }
    if (attempt === attempts) throw failure;
    await new Promise((resolve) => setTimeout(resolve, 2_000 * attempt));
  }
}

async function latestRelease(repository) {
  const response = await request(`https://api.github.com/repos/${owner}/${repository}/releases/latest`, { api: true });
  const { tag_name: tag, published_at: published } = await response.json();
  return { tag, published: published.slice(0, 10) };
}

function sitePath(locale, page) {
  return `/${locale}/${page}/`;
}

// Rewrites relative links outside inline code: links to another synced file of the same repository
// become site links, images and other files point at GitHub at the release tag.
function rewriteLinks(text, context) {
  return text
    .split(/(`+[^`]*`+)/)
    .map((segment, index) => {
      if (index % 2 === 1) return segment;
      return segment.replace(/(!?)\[([^\]]*)\]\(([^)\s]+)\)/g, (match, bang, label, target) => {
        if (/^([a-z][a-z0-9+.-]*:|#|\/)/i.test(target)) return match;
        const [path, hash = ''] = target.split(/(?=#)/);
        const sourcePath = posix.normalize(posix.join(posix.dirname(context.file), path));
        if (bang) return `![${label}](https://raw.githubusercontent.com/${owner}/${context.repository}/${context.tag}/${sourcePath})`;
        const linked = context.pages.find((candidate) => candidate.files.en === sourcePath || candidate.files[context.locale] === sourcePath);
        if (!linked) return `[${label}](https://github.com/${owner}/${context.repository}/blob/${context.tag}/${sourcePath}${hash})`;
        const from = sitePath(context.locale, context.page.page);
        const to = sitePath(context.locale, linked.page);
        // A link to the page itself becomes ./ so it stays under the site base.
        const relativeLink = `${posix.relative(from, to) || '.'}/${hash}`;
        const linkLabel = label === posix.basename(path) ? linked.title?.[context.locale] ?? label : label;
        return `[${linkLabel}](${relativeLink})`;
      });
    })
    .join('');
}

function transform(markdown, context) {
  const lines = markdown.replace(/\r\n?/g, '\n').split('\n');
  const output = [];
  let title = context.page.title?.[context.locale];
  let firstHeadingSeen = false;
  let fence = null;
  let aside = false;

  for (const line of lines) {
    const fenceMatch = /^\s*(`{3,}|~{3,})/.exec(line);
    if (fence) {
      output.push(line);
      if (fenceMatch && fenceMatch[1].startsWith(fence)) fence = null;
      continue;
    }
    if (fenceMatch) {
      fence = fenceMatch[1];
      output.push(line);
      continue;
    }

    const heading = /^(#{1,6})\s+(.*?)\s*$/.exec(line);
    if (heading && !firstHeadingSeen) {
      firstHeadingSeen = true;
      const [, level, text] = heading;
      if (level === '#') {
        title ??= text;
        continue;
      }
      if (title && text.toLowerCase() === title.toLowerCase()) continue;
    }

    const alert = /^>\s*\[!(\w+)\]\s*$/.exec(line);
    if (alert && asideVariants[alert[1].toUpperCase()]) {
      aside = true;
      output.push(`:::${asideVariants[alert[1].toUpperCase()]}`);
      continue;
    }
    if (aside) {
      if (/^>/.test(line)) {
        output.push(rewriteLinks(line.replace(/^>\s?/, ''), context));
        continue;
      }
      aside = false;
      output.push(':::');
    }
    output.push(rewriteLinks(line, context));
  }
  if (aside) output.push(':::');
  if (!title) throw new Error(`No title for ${context.repository}/${context.file}`);

  const body = output.join('\n').replace(/^\n+/, '').replace(/\n+$/, '\n');
  const frontmatter = [
    '---',
    `# Generated by scripts/sync-sources.mjs from ${owner}/${context.repository} ${context.tag}. Do not edit.`,
    `title: ${JSON.stringify(title)}`,
    `description: ${JSON.stringify(context.page.description[context.locale])}`,
    'sidebar:',
    `  order: ${context.page.order}`,
    `editUrl: ${JSON.stringify(`https://github.com/${owner}/${context.repository}/blob/${context.tag}/${context.file}`)}`,
    `lastUpdated: ${context.published}`,
    ...(context.page.checklist ? ['checklist: true'] : []),
    '---',
  ];
  return `${frontmatter.join('\n')}\n\n${body}`;
}

async function syncSource(source) {
  const { tag, published } = await latestRelease(source.repository);
  const jobs = source.pages.flatMap((page) =>
    locales.map(async (locale) => {
      const file = page.files[locale];
      const optional = page.optional?.includes(locale) ?? false;
      const response = await request(`https://raw.githubusercontent.com/${owner}/${source.repository}/${tag}/${file}`, { optional });
      if (!response) return null;
      const context = { repository: source.repository, tag, published, file, locale, page, pages: source.pages };
      return { path: `${locale}/${page.page}.md`, content: transform(await response.text(), context) };
    }),
  );
  const written = (await Promise.all(jobs)).filter(Boolean);
  return { repository: source.repository, tag, written };
}

const produced = sources.flatMap((source) => source.pages.map((page) => page.page));
const unlisted = produced.filter((page) => !generatedPages.includes(page));
const unproduced = generatedPages.filter((page) => !produced.includes(page));
if (unlisted.length || unproduced.length) {
  console.error(`sync-sources: generated-pages.mjs is out of step (unlisted: ${unlisted.join(', ') || 'none'}; not produced: ${unproduced.join(', ') || 'none'})`);
  process.exit(1);
}

try {
  const results = await Promise.all(sources.map(syncSource));
  for (const locale of locales) {
    for (const page of generatedPages) rmSync(join(docsRoot, locale, `${page}.md`), { force: true });
  }
  for (const { repository, tag, written } of results) {
    for (const { path, content } of written) {
      const target = join(docsRoot, path);
      mkdirSync(dirname(target), { recursive: true });
      writeFileSync(target, content);
    }
    console.log(`sync-sources: ${repository} ${tag} -> ${written.map(({ path }) => path).join(', ')}`);
  }
} catch (error) {
  const cause = error.cause ? ` (${error.cause.message ?? error.cause})` : '';
  console.error(`sync-sources: ${error.message}${cause}`);
  process.exit(1);
}
