import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { docsLoader, i18nLoader } from '@astrojs/starlight/loaders';
import { docsSchema, i18nSchema } from '@astrojs/starlight/schema';
import { topicSchema } from 'starlight-sidebar-topics/schema';

/** One card on the home page; `link` is relative to the locale root, such as `mirrasdk/`. */
const product = z.object({
  title: z.string(),
  description: z.string(),
  link: z.string(),
  icon: z.string().optional(),
});

/** One card on a checklist hub page; `link` is relative to the hub, such as `platforms/poki/`. */
const checklistCard = z.object({
  title: z.string(),
  link: z.string(),
  total: z.number(),
  required: z.number(),
  recommended: z.number(),
  practice: z.number(),
});

export const collections = {
  docs: defineCollection({
    loader: docsLoader(),
    schema: docsSchema({
      extend: topicSchema.extend({
        products: z.array(product).optional(),
        checklist: z.boolean().optional(),
        checklistHub: z.object({ common: checklistCard, platforms: z.array(checklistCard) }).optional(),
      }),
    }),
  }),
  i18n: defineCollection({
    loader: i18nLoader(),
    schema: i18nSchema({
      extend: z.object({
        'home.products': z.string().optional(),
        'checklist.progress': z.string().optional(),
        'checklist.reset': z.string().optional(),
        'checklist.resetConfirm': z.string().optional(),
        'checklist.platforms': z.string().optional(),
        'checklist.commonSummary': z.string().optional(),
        'checklist.checks_one': z.string().optional(),
        'checklist.checks_few': z.string().optional(),
        'checklist.checks_many': z.string().optional(),
        'checklist.checks_other': z.string().optional(),
        'checklist.required_one': z.string().optional(),
        'checklist.required_few': z.string().optional(),
        'checklist.required_many': z.string().optional(),
        'checklist.required_other': z.string().optional(),
        'raw.title': z.string().optional(),
      }),
    }),
  }),
};
