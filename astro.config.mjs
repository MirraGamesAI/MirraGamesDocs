// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import { satteri } from '@astrojs/markdown-satteri';
import starlightSidebarTopics from 'starlight-sidebar-topics';
import starlightLlmsTxt from 'starlight-llms-txt';
import starlightLinksValidator from 'starlight-links-validator';
import guideMarkup from './src/plugins/guide-markup.mjs';
import checklistMarkup from './src/plugins/checklist-markup.mjs';

const repository = 'https://github.com/MirraGamesAI/MirraGamesDocs';
const base = '/MirraGamesDocs';

/** Builds a sidebar group whose pages come from one content folder. */
function group(label, russianLabel, directory) {
  return { label, translations: { ru: russianLabel }, items: [{ autogenerate: { directory } }] };
}

/** API groups shared by the Unity and JavaScript SDKs, one folder each. */
function apiGroups(topic) {
  return [
    group('Monetization', 'Монетизация', `${topic}/api/monetization`),
    group('Player and progress', 'Игрок и прогресс', `${topic}/api/progress`),
    group('Game lifecycle', 'Жизненный цикл игры', `${topic}/api/lifecycle`),
    group('Environment', 'Окружение', `${topic}/api/environment`),
    group('Analytics and experiments', 'Аналитика и эксперименты', `${topic}/api/insights`),
  ];
}

const topics = [
  {
    id: 'mirrasdk',
    label: { en: 'MirraSDK for Unity', ru: 'MirraSDK для Unity' },
    link: '/mirrasdk/',
    icon: 'seti:c-sharp',
    items: [
      'mirrasdk',
      group('Getting started', 'Начало работы', 'mirrasdk/start'),
      { label: 'API', items: apiGroups('mirrasdk') },
      group('Platforms', 'Платформы', 'mirrasdk/platforms'),
    ],
  },
  {
    id: 'mirrasdk-js',
    label: 'mirraSDK.js',
    link: '/mirrasdk-js/',
    icon: 'seti:javascript',
    items: [
      'mirrasdk-js',
      group('Getting started', 'Начало работы', 'mirrasdk-js/start'),
      { label: 'API', items: apiGroups('mirrasdk-js') },
    ],
  },
  {
    id: 'dreams-template',
    label: 'DreamsTemplate',
    link: '/dreams-template/',
    icon: 'seti:html',
    items: [{ autogenerate: { directory: 'dreams-template' } }],
  },
  {
    id: 'checklists-web',
    label: { en: 'Web publishing checklists', ru: 'Чек-листы публикации в вебе' },
    link: '/checklists/web/',
    icon: 'laptop',
    items: ['checklists/web', 'checklists/web/common', group('Platforms', 'Площадки', 'checklists/web/platforms')],
  },
  {
    id: 'checklists-mobile',
    label: { en: 'Mobile publishing checklist', ru: 'Чек-лист мобильной публикации' },
    link: '/checklists/mobile/',
    icon: 'mobile-android',
    items: ['checklists/mobile'],
  },
];

/** Addresses of earlier site versions, kept alive for links from outside. */
const redirects = Object.fromEntries(
  ['en', 'ru'].map((locale) => [`/${locale}/checklists/webgl/`, `${base}/${locale}/checklists/web/`]),
);

export default defineConfig({
  site: 'https://mirragamesai.github.io',
  base,
  trailingSlash: 'always',
  redirects,
  markdown: {
    // Rendered text keeps the source characters (straight quotes, plain hyphens).
    processor: satteri({ hastPlugins: [guideMarkup, checklistMarkup], features: { smartPunctuation: false } }),
  },
  integrations: [
    starlight({
      title: 'MirraGames Docs',
      description: 'MirraSDK, mirraSDK.js, DreamsTemplate and publishing checklists for web and mobile games.',
      logo: { src: './src/assets/logo.png' },
      favicon: '/favicon.png',
      head: [{ tag: 'link', attrs: { rel: 'apple-touch-icon', href: `${base}/apple-touch-icon.png` } }],
      defaultLocale: 'en',
      locales: {
        en: { label: 'English', lang: 'en' },
        ru: { label: 'Русский', lang: 'ru' },
      },
      social: [{ icon: 'github', label: 'GitHub', href: repository }],
      editLink: { baseUrl: `${repository}/edit/main/` },
      lastUpdated: true,
      customCss: ['@fontsource-variable/inter', './src/styles/theme.css'],
      components: {
        Header: './src/components/Header.astro',
        MarkdownContent: './src/components/MarkdownContent.astro',
        Hero: './src/components/Hero.astro',
        PageTitle: './src/components/PageTitle.astro',
      },
      plugins: [
        starlightSidebarTopics(topics),
        starlightLlmsTxt({
          projectName: 'MirraGames Docs',
          description:
            'MirraSDK 5.2.10+ for Unity, the standalone mirraSDK.js for HTML5 games, the DreamsTemplate WebGL template and the publishing checklists for web portals and mobile stores.',
        }),
        // Authored pages link downward with relative paths; scripts/lint-content.mjs validates those.
        starlightLinksValidator({ errorOnRelativeLinks: false }),
      ],
    }),
  ],
});
