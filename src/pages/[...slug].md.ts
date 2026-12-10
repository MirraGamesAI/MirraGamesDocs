// Every docs page as its Markdown source, served next to the page: `en/mirrasdk/platforms/rustore/`
// has `en/mirrasdk/platforms/rustore.md`. The file goes out exactly as written, frontmatter included,
// like GitHub's Raw view. The Raw button in `src/components/PageTitle.astro` links here.
import { readFile } from 'node:fs/promises';
import type { APIRoute, GetStaticPaths } from 'astro';
import { getCollection, type CollectionEntry } from 'astro:content';

type Props = { entry: CollectionEntry<'docs'> };

export const getStaticPaths = (async () => {
  const entries = await getCollection('docs', (entry) => entry.id !== '404');
  return entries.map((entry) => ({ params: { slug: entry.id }, props: { entry } }));
}) satisfies GetStaticPaths;

export const GET: APIRoute<Props> = async ({ props }) => {
  const { filePath, id } = props.entry;
  if (!filePath) throw new Error(`Docs page ${id} has no source file.`);
  // The content loader gives paths relative to the project root, where every build runs.
  const source = await readFile(filePath, 'utf8');
  return new Response(source, { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
};
