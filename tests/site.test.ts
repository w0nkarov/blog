// Prüft den fertigen Build in dist/. Hängt nicht an bestimmten Posts.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

const dist = new URL('../dist/', import.meta.url).pathname;
const posts = new URL('../src/content/writeups/', import.meta.url).pathname;
const base = (process.env.BASE_PATH || '').replace(/\/$/, '');
const files = readdirSync(dist, { recursive: true }).map(String);
const pages = files.filter((f) => f.endsWith('.html'));
const read = (f: string) => readFileSync(join(dist, f), 'utf8');

const writeups = readdirSync(posts).filter((f) => f.endsWith('.md')).map((f) => {
  const front = readFileSync(join(posts, f), 'utf8').split(/^---$/m)[1];
  return {
    slug: f.replace(/\.md$/, ''),
    title: front.match(/^title:\s*"?(.*?)"?\s*$/m)![1],
    draft: /^draft:\s*true/m.test(front),
  };
});

test('fixed pages exist', () => {
  for (const f of ['index.html', 'writeups/index.html', 'projects/index.html', 'tags/index.html', '404.html', 'rss.xml'])
    assert.ok(files.includes(f), f);
});

test('published writeups have a page, drafts appear nowhere', () => {
  for (const w of writeups) {
    assert.equal(files.includes(`writeups/${w.slug}/index.html`), !w.draft, w.slug);
    if (w.draft)
      for (const f of [...pages, 'rss.xml']) assert.ok(!read(f).includes(w.title), `${w.slug} in ${f}`);
  }
});

test('every internal link and asset resolves', () => {
  for (const f of pages) {
    const html = read(f);
    for (const [, target] of html.matchAll(/(?:href|src)="(\/[^"#]*)/g)) {
      assert.ok(target.startsWith(base + '/'), `${target} in ${f} ignores the base path`);
      const path = decodeURI(target.slice(base.length + 1));
      assert.ok(existsSync(join(dist, path.endsWith('/') || !path ? path + 'index.html' : path)), `${target} in ${f}`);
    }
    for (const [, id] of html.matchAll(/href="#([^"]+)"/g))
      assert.ok(html.includes(`id="${decodeURIComponent(id)}"`), `#${id} in ${f}`);
  }
});

test('nothing loads from other servers', () => {
  for (const f of pages)
    assert.doesNotMatch(read(f), /<(?:script|img|iframe)[^>]*\ssrc="(?:https?:)?\/\/|<link[^>]*rel="(?:stylesheet|preload|preconnect)"[^>]*href="(?:https?:)?\/\//, f);
  for (const f of files.filter((f) => /\.(css|html)$/.test(f)))
    assert.doesNotMatch(read(f), /url\(["']?(?:https?:)?\/\//, f);
});

test('every link preview image exists', () => {
  for (const f of pages) {
    const image = read(f).match(/property="og:image" content="([^"]+)"/)![1];
    const path = decodeURI(new URL(image).pathname);
    assert.ok(path.startsWith(base + '/') && existsSync(join(dist, path.slice(base.length + 1))), `${image} in ${f}`);
  }
});

test('every page carries its own styles', () => {
  for (const f of pages) {
    assert.match(read(f), /<style>/, f);
    assert.doesNotMatch(read(f), /<link[^>]*rel="stylesheet"/, f);
  }
});
