import {access, readFile, readdir} from 'node:fs/promises';
import path from 'node:path';
import {loadFacts} from './product-facts-lib.mjs';

const root = process.cwd();
const build = path.join(root, 'build');
const facts = await loadFacts(root);
const errors = [];
const pages = new Map();
const decode = (text) => text.replace(/&amp;/g, '&').replace(/&quot;/g, '"');
const attributes = (tag) => Object.fromEntries(
  [...tag.matchAll(/([\w:-]+)="([^"]*)"/g)].map(([, key, value]) => [key.toLowerCase(), decode(value)]),
);

async function walk(directory) {
  const files = [];
  for (const entry of await readdir(directory, {withFileTypes: true})) {
    const file = path.join(directory, entry.name);
    if (entry.isDirectory()) files.push(...await walk(file));
    else if (entry.name.endsWith('.html')) files.push(file);
  }
  return files;
}

for (const file of await walk(build)) {
  const html = await readFile(file, 'utf8');
  const relative = path.relative(build, file).split(path.sep).join('/');
  if (relative.endsWith('404.html')) continue;
  const pathname = `/${relative.replace(/(?:^|\/)index\.html$/, '/').replace(/\.html$/, '')}`.replace(/\/+/g, '/');
  const url = new URL(pathname, facts.urls.home).href;
  const links = [...html.matchAll(/<link\b[^>]*>/g)].map(([tag]) => attributes(tag));
  const meta = [...html.matchAll(/<meta\b[^>]*>/g)].map(([tag]) => attributes(tag));
  const canonical = links.filter((link) => link.rel === 'canonical');
  if (canonical.length !== 1) errors.push(`${relative}: expected one canonical URL`);
  if (!meta.some((item) => item.name === 'description' && item.content?.trim())) {
    errors.push(`${relative}: missing description`);
  }
  const page = {
    relative, canonical: canonical[0]?.href,
    meta,
    alternates: links.filter((link) => link.hreflang),
    noindex: meta.some((item) => item.name === 'robots' && /noindex/.test(item.content)),
    jsonLd: [...html.matchAll(/<script[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)].map(([, body]) => body),
  };
  pages.set(url, page);
}

for (const [url, page] of pages) {
  if (!pages.has(page.canonical)) errors.push(`${page.relative}: canonical target does not exist: ${page.canonical}`);
  if (url === page.canonical && !page.noindex) {
    const firstPage = pages.get(url.replace(/\/page\/\d+$/, ''));
    if (firstPage && firstPage !== page &&
      page.meta.find((item) => item.name === 'description')?.content ===
      firstPage.meta.find((item) => item.name === 'description')?.content) {
      errors.push(`${page.relative}: paginated description must differ from the first page`);
    }
    for (const property of ['og:title', 'og:description', 'og:image', 'og:url', 'og:type']) {
      const tags = page.meta.filter((item) => item.property === property);
      if (tags.length !== 1 || !tags[0].content?.trim()) {
        errors.push(`${page.relative}: expected one nonempty ${property}`);
      }
    }
    const ogUrl = page.meta.find((item) => item.property === 'og:url')?.content;
    if (ogUrl !== page.canonical) errors.push(`${page.relative}: og:url must match canonical`);
    const image = page.meta.find((item) => item.property === 'og:image')?.content;
    if (image) {
      try {
        const imageUrl = new URL(image);
        if (!['https:', 'http:'].includes(imageUrl.protocol)) throw new Error('unsupported image protocol');
        if (imageUrl.origin === new URL(facts.urls.home).origin) {
          await access(path.join(build, decodeURIComponent(imageUrl.pathname)));
        }
      } catch {
        errors.push(`${page.relative}: og:image must be an absolute HTTP(S) URL with an existing local asset`);
      }
    }
  }
  for (const alternate of page.alternates) {
    const target = pages.get(alternate.href);
    if (!target || target.canonical !== alternate.href) {
      errors.push(`${page.relative}: hreflang ${alternate.hreflang} points to a missing/fallback URL: ${alternate.href}`);
    }
    if (target && !target.alternates.some((back) => back.href === page.canonical)) {
      errors.push(`${page.relative}: hreflang does not link back to ${page.canonical}`);
    }
  }
  if (url !== page.canonical && page.noindex) {
    errors.push(`${page.relative}: fallback canonical must not conflict with noindex`);
  }
  if (url !== page.canonical && page.jsonLd.some((raw) => raw.includes(url))) {
    errors.push(`${page.relative}: fallback page JSON-LD must not reference non-canonical URL ${url}`);
  }
}

const robots = await readFile(path.join(build, 'robots.txt'), 'utf8');
const sitemapIndexUrl = new URL('sitemap-index.xml', facts.urls.home).href;
if (!robots.includes(`Sitemap: ${sitemapIndexUrl}`)) errors.push(`robots.txt: missing ${sitemapIndexUrl}`);
const sitemapIndex = await readFile(path.join(build, 'sitemap-index.xml'), 'utf8');
let sitemapEntries = 0;
const sitemapUrls = new Set();
for (const locale of Object.values(facts.locales)) {
  const prefix = locale.path ? `${locale.path}/` : '';
  const sitemapUrl = new URL(`${prefix}sitemap.xml`, facts.urls.home).href;
  if (!robots.includes(`Sitemap: ${sitemapUrl}`)) errors.push(`robots.txt: missing ${sitemapUrl}`);
  if (!sitemapIndex.includes(`<loc>${sitemapUrl}</loc>`)) {
    errors.push(`sitemap-index.xml: missing ${sitemapUrl}`);
  }
  const sitemap = await readFile(path.join(build, prefix, 'sitemap.xml'), 'utf8');
  for (const [, value] of sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)) {
    const url = decode(value);
    const page = pages.get(url);
    sitemapEntries++;
    sitemapUrls.add(url);
    if (!page || page.canonical !== url || page.noindex) {
      errors.push(`${prefix}sitemap.xml: includes missing, noncanonical or noindex URL ${url}`);
    }
  }
}
for (const [url, page] of pages) {
  if (url === page.canonical && !page.noindex && !sitemapUrls.has(url)) {
    errors.push(`${page.relative}: indexable canonical page is missing from sitemaps`);
  }
}
const publicFacts = JSON.parse(await readFile(path.join(build, 'product-facts.json'), 'utf8'));
if (JSON.stringify(publicFacts) !== JSON.stringify(facts)) errors.push('built product-facts.json is stale');
const llms = await readFile(path.join(build, 'llms.txt'), 'utf8');
if (!llms.includes(facts.product.currentRelease.version) || !llms.includes(facts.privacy.aixTransfer)) {
  errors.push('built llms.txt is missing current release/privacy facts');
}

if (errors.length) {
  for (const error of errors) console.error(`[seo] ${error}`);
  process.exitCode = 1;
} else {
  console.log(`[seo] ${pages.size} HTML pages, ${sitemapEntries} sitemap URLs, Open Graph metadata, locale alternates and product artifacts agree`);
}
