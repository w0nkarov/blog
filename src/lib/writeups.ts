import { getCollection, type CollectionEntry } from 'astro:content';
import { slugify } from './format';

export type Writeup = CollectionEntry<'writeups'>;

/** Published writeups, newest first. Drafts never leave this function. */
export async function getWriteups(): Promise<Writeup[]> {
  const all = await getCollection('writeups', ({ data }) => !data.draft);
  return all.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

/** Categories and tags together, grouped by slug, alphabetical. */
export async function getTags() {
  const tags = new Map<string, { slug: string; label: string; writeups: Writeup[] }>();
  for (const writeup of await getWriteups()) {
    for (const label of [writeup.data.category, ...writeup.data.tags]) {
      const slug = slugify(label);
      const tag = tags.get(slug) ?? { slug, label, writeups: [] };
      if (!tag.writeups.includes(writeup)) tag.writeups.push(writeup);
      tags.set(slug, tag);
    }
  }
  return [...tags.values()].sort((a, b) => a.label.localeCompare(b.label));
}
