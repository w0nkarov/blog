import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { site } from '../config';
import { url } from '../lib/url';
import { getWriteups } from '../lib/writeups';

export async function GET(context: APIContext) {
  return rss({
    title: site.handle,
    description: site.description,
    site: new URL(url('/'), context.site),
    items: (await getWriteups()).map(({ id, data }) => ({
      title: data.title,
      description: data.description,
      pubDate: data.date,
      link: url(`/writeups/${id}/`),
    })),
  });
}
