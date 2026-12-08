import {access, writeFile} from 'node:fs/promises';
import path from 'node:path';
import {loadFacts} from './product-facts-lib.mjs';

const root = process.cwd();
const build = path.join(root, 'build');
const facts = await loadFacts(root);
const today = new Date().toISOString().slice(0, 10);

const entries = [];
for (const locale of Object.values(facts.locales)) {
  const prefix = locale.path ? `${locale.path}/` : '';
  const localFile = path.join(build, prefix, 'sitemap.xml');
  await access(localFile);
  const loc = new URL(`${prefix}sitemap.xml`, facts.urls.home).href;
  entries.push(`  <sitemap>\n    <loc>${loc}</loc>\n    <lastmod>${today}</lastmod>\n  </sitemap>`);
}

const xml = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...entries,
  '</sitemapindex>',
  '',
].join('\n');

await writeFile(path.join(build, 'sitemap-index.xml'), xml, 'utf8');
console.log(`[sitemap-index] wrote build/sitemap-index.xml (${entries.length} locale sitemaps)`);
