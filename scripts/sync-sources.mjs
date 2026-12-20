// Pulls the publishing checklists and the DreamsTemplate guides from the latest GitHub release of each
// public source repository and writes them as generated pages (gitignored, never edited here).
// Runs before `npm run dev` and `npm run build`. Any fetch error exits 1, so a deploy never misses pages.
// Set GITHUB_TOKEN to lift the GitHub API limit of 60 requests per hour.
import { mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join, posix } from 'node:path';
import { fileURLToPath } from 'node:url';
import { generatedFolders, generatedPages, retiredPages } from './generated-pages.mjs';

const owner = 'MirraGamesAI';
const locales = ['en', 'ru'];
const docsRoot = fileURLToPath(new URL('../src/content/docs/', import.meta.url));

// One entry per generated page. `files` are paths in the source repository; a locale listed in `optional`
// may be missing upstream, and Starlight then shows the English page with its untranslated notice.
const sources = [
  {
    repository: 'PublishingChecklistMobile',
    pages: [
      {
        page: 'checklists/mobile',
        order: 1,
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

// A checklist set fills one whole folder: the common checklist, one page per platform file of the release,
// and a hub that lists them. A platform added or removed upstream needs no change here.
// `directories` hold `common.md` and `Platforms/<key>.md` in the source repository.
const checklistSets = [
  {
    repository: 'PublishingChecklistWeb',
    folder: 'checklists/web',
    directories: { en: 'Checklists/English', ru: 'Checklists/Russian' },
  },
];

// Wording of the source checklists that the sync reads, and the text of the hub page it writes.
const checklistText = {
  en: {
    tags: { Required: 'required', Recommended: 'recommended', Practice: 'practice' },
    platformName: /^(.+) Checklist$/,
    pageTitle: (title) => title.replace(/ Checklist$/, ' checklist'),
    checkedOn: /^Checked on \d{4}-\d{2}-\d{2}\.$/,
    version: (tag) => `Version ${tag}.`,
    commonMention: ['the common checklist', 'the [common checklist](../../common/)'],
    hubTitle: 'Web publishing checklists',
    hubLabel: 'Overview',
    hubDescription: (platforms) =>
      `One common checklist and ${platforms} platform checklists for a Unity WebGL game. Go through the common one once, then the one of each platform the game goes to.`,
    hubBody: ({ tag, repository, releases }) => [
      '### How to read',
      '',
      '| Tag | Meaning |',
      '| --- | --- |',
      '| `Required` | An official source states it as mandatory, forbidden, or a rejection reason. |',
      '| `Recommended` | An official source advises it or calls it optional. |',
      '| `Practice` | No official source states it; kept from publishing experience. |',
      '',
      '1. A number after a rule opens the entry in Sources that states it.',
      '2. A section marked `If used` applies only when the game has that feature.',
      '3. The buttons above the first section show the checks of one tag at a time.',
      '4. Ticks are saved in this browser, separately for each checklist.',
      '',
      '### Source',
      '',
      `These pages show version ${tag} of [PublishingChecklistWeb](${repository}). Its [latest release](${releases}) has every checklist as a PDF file.`,
    ],
  },
  ru: {
    tags: { 'Обязательно': 'required', 'Рекомендуется': 'recommended', 'Практика': 'practice' },
    platformName: /^Чек-лист (.+)$/,
    pageTitle: (title) => title,
    checkedOn: /^Проверено \d{4}-\d{2}-\d{2}\.$/,
    version: (tag) => `Версия ${tag}.`,
    commonMention: ['с общим чек-листом', 'с [общим чек-листом](../../common/)'],
    hubTitle: 'Чек-листы публикации в вебе',
    hubLabel: 'Обзор',
    hubDescription: (platforms) =>
      `Общий чек-лист и чек-листы ${platforms} площадок для игры на Unity WebGL. Пройдите общий один раз, затем чек-лист каждой площадки, на которую выходит игра.`,
    hubBody: ({ tag, repository, releases }) => [
      '### Как читать',
      '',
      '| Метка | Значение |',
      '| --- | --- |',
      '| `Обязательно` | Официальный источник называет это обязательным, запрещенным или причиной отказа. |',
      '| `Рекомендуется` | Официальный источник советует это или называет необязательным. |',
      '| `Практика` | В официальных источниках этого нет; правило из опыта публикаций. |',
      '',
      '1. Число после правила открывает запись в разделе "Источники", где это правило записано.',
      '2. Раздел с пометкой `Если есть` относится только к играм с такой возможностью.',
      '3. Кнопки над первым разделом оставляют проверки только с одной меткой.',
      '4. Отметки сохраняются в этом браузере, отдельно для каждого чек-листа.',
      '',
      '### Источник',
      '',
      `Эти страницы показывают версию ${tag} репозитория [PublishingChecklistWeb](${repository}). В его [последнем релизе](${releases}) каждый чек-лист есть в виде PDF-файла.`,
    ],
  },
};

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

/** The path of every file in the repository at the tag. */
async function releaseFiles(repository, tag) {
  const response = await request(`https://api.github.com/repos/${owner}/${repository}/git/trees/${encodeURIComponent(tag)}?recursive=1`, { api: true });
  const { tree, truncated } = await response.json();
  if (truncated) throw new Error(`File list of ${repository} ${tag} is cut short by GitHub`);
  return tree.filter((entry) => entry.type === 'blob').map((entry) => entry.path);
}

/** Splits one source checklist into its title, platform name, lead paragraph, body and item counts by tag. */
function readChecklist(markdown, file, locale) {
  const text = checklistText[locale];
  const lines = markdown.replace(/\r\n?/g, '\n').split('\n');
  const titleIndex = lines.findIndex((line) => line.trim() !== '');
  const title = /^### (.+?)\s*$/.exec(lines[titleIndex] ?? '')?.[1];
  if (!title) throw new Error(`No ### title on the first line of ${file}`);
  const body = lines.slice(titleIndex + 1);
  while (body[0]?.trim() === '') body.shift();
  const lead = body[0] ?? '';
  if (!lead || /^(#|-|\d+\.)/.test(lead)) throw new Error(`No lead paragraph in ${file}`);

  const counts = { required: 0, recommended: 0, practice: 0 };
  for (const line of body) {
    const item = /^- \[ \] [A-Z]+\d+\. `([^`]+)` /.exec(line);
    if (!item) continue;
    const tag = text.tags[item[1]];
    if (!tag) throw new Error(`Unknown tag ${item[1]} in ${file}`);
    counts[tag]++;
  }
  const total = counts.required + counts.recommended + counts.practice;
  if (total === 0) throw new Error(`No checklist items in ${file}`);
  return { title, name: text.platformName.exec(title)?.[1] ?? title, lead, body, counts, total };
}

function checklistPage(checklist, context) {
  const text = checklistText[context.locale];
  const [mention, link] = text.commonMention;
  const body = checklist.body.map((line, index) => {
    if (index === 0 && context.platform) return line.replace(mention, link);
    if (text.checkedOn.test(line)) return `${line} ${text.version(context.tag)}`;
    return rewriteLinks(line, context);
  });
  const description = checklist.lead.split(/(?<=\.)\s/)[0];
  const frontmatter = [
    '---',
    `# Generated by scripts/sync-sources.mjs from ${owner}/${context.repository} ${context.tag}. Do not edit.`,
    `title: ${JSON.stringify(text.pageTitle(checklist.title))}`,
    `description: ${JSON.stringify(description)}`,
    'sidebar:',
    ...(context.platform ? [`  label: ${JSON.stringify(checklist.name)}`] : []),
    `  order: ${context.order}`,
    `editUrl: ${JSON.stringify(`https://github.com/${owner}/${context.repository}/blob/${context.tag}/${context.file}`)}`,
    `lastUpdated: ${context.published}`,
    'checklist: true',
    '---',
  ];
  return `${frontmatter.join('\n')}\n\n${body.join('\n').replace(/\n+$/, '')}\n`;
}

function hubCard(title, link, checklist) {
  const { required, recommended, practice } = checklist.counts;
  return `{ title: ${JSON.stringify(title)}, link: ${JSON.stringify(link)}, total: ${checklist.total}, required: ${required}, recommended: ${recommended}, practice: ${practice} }`;
}

function hubPage(common, platforms, context) {
  const text = checklistText[context.locale];
  const repository = `https://github.com/${owner}/${context.repository}`;
  const frontmatter = [
    '---',
    `# Generated by scripts/sync-sources.mjs from ${owner}/${context.repository} ${context.tag}. Do not edit.`,
    `title: ${JSON.stringify(text.hubTitle)}`,
    `description: ${JSON.stringify(text.hubDescription(platforms.length))}`,
    'sidebar:',
    `  label: ${JSON.stringify(text.hubLabel)}`,
    '  order: 0',
    'editUrl: false',
    `lastUpdated: ${context.published}`,
    'checklistHub:',
    `  common: ${hubCard(text.pageTitle(common.title), 'common/', common)}`,
    '  platforms:',
    ...platforms.map(({ key, checklist }) => `    - ${hubCard(checklist.name, `platforms/${key}/`, checklist)}`),
    '---',
  ];
  const body = text.hubBody({ tag: context.tag, repository, releases: `${repository}/releases/latest` });
  return `${frontmatter.join('\n')}\n\n${body.join('\n')}\n`;
}

async function syncChecklistSet(set) {
  const { repository, folder, directories } = set;
  const { tag, published } = await latestRelease(repository);
  const files = await releaseFiles(repository, tag);

  // The English folder decides the pages; the other languages must hold the same files.
  const [primary, ...translated] = locales;
  const keysOf = (locale) => {
    const prefix = `${directories[locale]}/Platforms/`;
    return files.filter((file) => file.startsWith(prefix) && /^[a-z0-9]+(-[a-z0-9]+)*\.md$/.test(file.slice(prefix.length))).map((file) => file.slice(prefix.length, -3));
  };
  const keys = keysOf(primary);
  if (keys.length === 0) throw new Error(`No platform checklists under ${directories[primary]}/Platforms in ${repository} ${tag}`);
  for (const locale of [primary, ...translated]) {
    const theirs = keysOf(locale);
    const missing = keys.filter((key) => !theirs.includes(key));
    const extra = theirs.filter((key) => !keys.includes(key));
    const hasCommon = files.includes(`${directories[locale]}/common.md`);
    if (missing.length || extra.length || !hasCommon) {
      throw new Error(`${repository} ${tag}: ${directories[locale]} is out of step (missing: ${missing.join(', ') || 'none'}; extra: ${extra.join(', ') || 'none'}; common.md: ${hasCommon ? 'found' : 'missing'})`);
    }
  }

  const read = async (locale, file) => {
    const response = await request(`https://raw.githubusercontent.com/${owner}/${repository}/${tag}/${file}`);
    return readChecklist(await response.text(), file, locale);
  };
  const written = [];
  for (const locale of locales) {
    const context = { repository, tag, published, locale, pages: [], page: { page: folder } };
    const commonFile = `${directories[locale]}/common.md`;
    const [common, ...platformChecklists] = await Promise.all([
      read(locale, commonFile),
      ...keys.map((key) => read(locale, `${directories[locale]}/Platforms/${key}.md`)),
    ]);
    // Sorted by name with one fixed collation, so both languages list the platforms in the same order.
    const platforms = keys
      .map((key, index) => ({ key, checklist: platformChecklists[index] }))
      .sort((a, b) => a.checklist.name.localeCompare(b.checklist.name, 'en', { sensitivity: 'base' }) || a.key.localeCompare(b.key, 'en'));

    written.push({ path: `${locale}/${folder}/index.md`, content: hubPage(common, platforms, context) });
    written.push({
      path: `${locale}/${folder}/common.md`,
      content: checklistPage(common, { ...context, file: commonFile, order: 1, platform: false }),
    });
    platforms.forEach(({ key, checklist }, index) => {
      const file = `${directories[locale]}/Platforms/${key}.md`;
      written.push({
        path: `${locale}/${folder}/platforms/${key}.md`,
        content: checklistPage(checklist, { ...context, file, order: index + 1, platform: true }),
      });
    });
  }
  return { repository, tag, written };
}

const produced = sources.flatMap((source) => source.pages.map((page) => page.page));
const unlisted = produced.filter((page) => !generatedPages.includes(page));
const unproduced = generatedPages.filter((page) => !produced.includes(page));
const producedFolders = checklistSets.map((set) => set.folder);
const unlistedFolders = producedFolders.filter((folder) => !generatedFolders.includes(folder));
const unproducedFolders = generatedFolders.filter((folder) => !producedFolders.includes(folder));
if (unlisted.length || unproduced.length || unlistedFolders.length || unproducedFolders.length) {
  const list = (items) => items.join(', ') || 'none';
  console.error(`sync-sources: generated-pages.mjs is out of step (unlisted: ${list([...unlisted, ...unlistedFolders])}; not produced: ${list([...unproduced, ...unproducedFolders])})`);
  process.exit(1);
}

try {
  const results = await Promise.all([...sources.map(syncSource), ...checklistSets.map(syncChecklistSet)]);
  for (const locale of locales) {
    for (const page of [...generatedPages, ...retiredPages]) rmSync(join(docsRoot, locale, `${page}.md`), { force: true });
    for (const folder of generatedFolders) rmSync(join(docsRoot, locale, folder), { recursive: true, force: true });
  }
  for (const { repository, tag, written } of results) {
    for (const { path, content } of written) {
      const target = join(docsRoot, path);
      mkdirSync(dirname(target), { recursive: true });
      writeFileSync(target, content);
    }
    const listed = written.length > 8 ? `${written.length} pages under ${[...new Set(written.map(({ path }) => path.split('/').slice(0, 3).join('/')))].join(', ')}` : written.map(({ path }) => path).join(', ');
    console.log(`sync-sources: ${repository} ${tag} -> ${listed}`);
  }
} catch (error) {
  const cause = error.cause ? ` (${error.cause.message ?? error.cause})` : '';
  console.error(`sync-sources: ${error.message}${cause}`);
  process.exit(1);
}
