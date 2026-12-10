// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import { satteri } from '@astrojs/markdown-satteri';
import starlightSidebarTopics from 'starlight-sidebar-topics';
import starlightLlmsTxt from 'starlight-llms-txt';
import starlightLinksValidator from 'starlight-links-validator';
import guideMarkup from './src/plugins/guide-markup.mjs';

const repository = 'https://github.com/MirraGamesAI/MirraGamesDocs';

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
    id: 'checklists',
    label: { en: 'Publishing checklists', ru: 'Чеклисты публикации' },
    link: '/checklists/webgl/',
    icon: 'approve-check',
    items: [{ autogenerate: { directory: 'checklists' } }],
  },
];

export default defineConfig({
  site: 'https://mirragamesai.github.io',
  base: '/MirraGamesDocs',
  trailingSlash: 'always',
  markdown: {
    // Rendered text keeps the source characters (straight quotes, plain hyphens).
    processor: satteri({ hastPlugins: [guideMarkup], features: { smartPunctuation: false } }),
  },
  integrations: [
    starlight({
      title: 'MirraGames Docs',
      description: 'MirraSDK, mirraSDK.js, DreamsTemplate and publishing checklists for web and mobile games.',
      logo: { src: './src/assets/logo.svg' },
      favicon: '/favicon.svg',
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
