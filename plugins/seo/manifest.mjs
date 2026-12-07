import {readFile} from 'node:fs/promises';
import path from 'node:path';

function body(source) {
  return source.replace(/^---\r?\n[\s\S]*?\r?\n---(?:\r?\n|$)/, '').trim();
}

async function readOptional(file) {
  try {
    return await readFile(file, 'utf8');
  } catch (error) {
    if (error.code === 'ENOENT') return null;
    throw error;
  }
}

export async function buildLocaleManifest({root, allContent, locales, currentLocale, defaultLocale = 'en'}) {
  const routes = {};
  const collections = {};
  const localePrefix = locales[currentLocale].path ? `/${locales[currentLocale].path}` : '';
  const unlocalize = (route) => route.replace(new RegExp(`^${localePrefix}(?=/|$)`), '').replace(/\/+$/, '') || '/';

  const nonDefaultLocales = Object.keys(locales).filter((locale) => locale !== defaultLocale);

  function majorityLocales(itemIds, postLocales) {
    const available = [defaultLocale];
    if (!itemIds.length) return available;
    for (const locale of nonDefaultLocales) {
      let translated = 0;
      for (const itemId of itemIds) {
        if (postLocales.get(itemId)?.has(locale)) translated++;
      }
      // Require strictly more than half of listed entries to be translated so
      // mostly-English blog/tag/author/archive pages consolidate to English.
      if (translated * 2 > itemIds.length) available.push(locale);
    }
    return available;
  }

  async function add(metadata, sourceRoot, localizedRoot) {
    const source = metadata.source.replace(/^@site\//, '');
    const relative = source.startsWith(`${sourceRoot}/`)
      ? source.slice(sourceRoot.length + 1)
      : source.replace(/^i18n\/[^/]+\//, '').slice(localizedRoot.length + 1);
    const original = await readOptional(path.join(root, sourceRoot, relative));
    if (original === null) throw new Error(`SEO source not found: ${sourceRoot}/${relative}`);
    const available = [defaultLocale];
    for (const locale of nonDefaultLocales) {
      const config = locales[locale];
      const translation = await readOptional(path.join(root, 'i18n', config.path, localizedRoot, relative));
      // A copied English file is still fallback content, even if its title differs.
      if (translation !== null && body(translation) !== body(original)) available.push(locale);
    }
    const route = unlocalize(metadata.permalink);
    routes[route] = available;
    return {route, available};
  }

  for (const content of Object.values(allContent['docusaurus-plugin-content-docs'] ?? {})) {
    for (const version of content.loadedVersions ?? []) {
      for (const doc of version.docs) {
        await add(doc, 'docs', 'docusaurus-plugin-content-docs/current');
      }
    }
  }
  for (const [id, content] of Object.entries(allContent['docusaurus-plugin-content-blog'] ?? {})) {
    const isTerms = id === 'terms';
    const collection = isTerms ? '/terms' : '/blog';
    const postLocales = new Map();
    const allPostIds = [];
    for (const post of content.blogPosts ?? []) {
      const {route, available} = await add(
        post.metadata,
        isTerms ? 'terms' : 'blog',
        `docusaurus-plugin-content-blog${isTerms ? '-terms' : ''}`,
      );
      if (post.metadata?.unlisted) continue;
      const postId = post.id ?? route;
      postLocales.set(postId, new Set(available));
      allPostIds.push(postId);
    }
    collections[collection] = majorityLocales(allPostIds, postLocales);
    for (const page of content.blogListPaginated ?? []) {
      routes[unlocalize(page.metadata.permalink)] = majorityLocales(page.items ?? [], postLocales);
    }
    for (const tag of Object.values(content.blogTags ?? {})) {
      for (const page of tag.pages ?? []) {
        routes[unlocalize(page.metadata.permalink)] = majorityLocales(page.items ?? [], postLocales);
      }
    }
    const rawPostsPerPage = content.blogListPaginated?.[0]?.metadata?.postsPerPage;
    const postsPerPage = typeof rawPostsPerPage === 'number' && rawPostsPerPage > 0 ? rawPostsPerPage : null;
    for (const author of Object.values(content.authorsMap ?? {})) {
      if (!author?.page?.permalink) continue;
      const authorPostIds = (content.blogPosts ?? [])
        .filter((post) => !post.metadata?.unlisted && post.metadata?.authors?.some((item) => item.key === author.key))
        .map((post) => post.id ?? unlocalize(post.metadata.permalink));
      const baseRoute = unlocalize(author.page.permalink);
      const pageSize = postsPerPage ?? Math.max(1, authorPostIds.length);
      const pageCount = Math.max(1, Math.ceil(authorPostIds.length / pageSize));
      for (let page = 1; page <= pageCount; page++) {
        const chunk = authorPostIds.slice((page - 1) * pageSize, page * pageSize);
        const route = page === 1 ? baseRoute : `${baseRoute}/authors/${page}`;
        routes[route] = majorityLocales(chunk, postLocales);
      }
    }
  }
  return {defaultLocale, locales, routes, collections};
}
