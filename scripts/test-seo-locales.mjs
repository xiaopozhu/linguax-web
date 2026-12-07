import assert from 'node:assert/strict';
import {mkdtemp, mkdir, readFile, writeFile, rm} from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import {test} from 'node:test';
import {fileURLToPath} from 'node:url';

const locales = {
  en: {path: '', language: 'en'},
  'zh-Hans': {path: 'zh-Hans', language: 'zh-CN'},
  ja: {path: 'ja', language: 'ja'},
};

test('only real translations get independent canonicals, hreflang and sitemap entries', async () => {
  const {buildLocaleManifest} = await import('../plugins/seo/manifest.mjs');
  const {getPageSeoPolicy} = await import('../src/utils/seoPolicy.mjs');
  const root = await mkdtemp(path.join(os.tmpdir(), 'linguax-seo-'));
  try {
    const files = {
      'docs/start.md': '---\ntitle: Start\n---\nStart using the app.\n',
      'docs/guide.md': '---\ntitle: Guide\n---\nEnglish instructions.\n',
      'i18n/zh-Hans/docusaurus-plugin-content-docs/current/start.md': '---\ntitle: 开始\n---\n开始使用应用。\n',
      'i18n/ja/docusaurus-plugin-content-docs/current/start.md': '---\ntitle: Start\n---\nStart using the app.\n',
      'blog/post.md': '---\nslug: release\n---\nRelease notes.\n',
    };
    for (const [file, content] of Object.entries(files)) {
      await mkdir(path.dirname(path.join(root, file)), {recursive: true});
      await writeFile(path.join(root, file), content);
    }
    // Use Docusaurus-resolved permalinks rather than guessing from filenames.
    const allContent = {
      'docusaurus-plugin-content-docs': {default: {loadedVersions: [{docs: [
        {source: '@site/docs/start.md', permalink: '/docs/custom-start'},
        {source: '@site/docs/guide.md', permalink: '/docs/guide'},
      ]}]}},
      'docusaurus-plugin-content-blog': {default: {blogPosts: [
        {metadata: {source: '@site/blog/post.md', permalink: '/blog/release'}},
      ]}},
    };
    const manifest = await buildLocaleManifest({root, allContent, locales, currentLocale: 'en'});
    const translated = getPageSeoPolicy(manifest, '/zh-Hans/docs/custom-start', 'https://linguax.app');
    assert.equal(translated.canonicalUrl, 'https://linguax.app/zh-Hans/docs/custom-start');
    assert.deepEqual(translated.alternates.map((x) => x.language), ['en', 'zh-CN', 'x-default']);
    assert.equal(translated.indexable, true);
    const fallback = getPageSeoPolicy(manifest, '/ja/docs/custom-start', 'https://linguax.app');
    assert.equal(fallback.canonicalUrl, 'https://linguax.app/docs/custom-start');
    assert.equal(fallback.contentLanguage, 'en');
    assert.equal(fallback.indexable, false);
    assert.equal(getPageSeoPolicy(manifest, '/zh-Hans/docs/guide', 'https://linguax.app').indexable, false);
    assert.equal(getPageSeoPolicy(manifest, '/ja/blog/release', 'https://linguax.app').indexable, false);
    assert.equal(getPageSeoPolicy(manifest, '/ja/blog/tags/macos', 'https://linguax.app').indexable, false);
    const home = getPageSeoPolicy(manifest, '/ja/', 'https://linguax.app');
    assert.equal(home.canonicalUrl, 'https://linguax.app/ja/');
    assert.equal(home.alternates.length, 4);
  } finally {
    await rm(root, {recursive: true, force: true});
  }
});

test('localized build metadata resolves the same translation availability as English', async () => {
  const {buildLocaleManifest} = await import('../plugins/seo/manifest.mjs');
  const root = await mkdtemp(path.join(os.tmpdir(), 'linguax-seo-'));
  try {
    for (const [file, text] of [
      ['docs/guide.md', 'English guide.'],
      ['i18n/zh-Hans/docusaurus-plugin-content-docs/current/guide.md', '中文指南。'],
    ]) {
      await mkdir(path.dirname(path.join(root, file)), {recursive: true});
      await writeFile(path.join(root, file), text);
    }
    const manifest = await buildLocaleManifest({root, locales, currentLocale: 'zh-Hans', allContent: {
      'docusaurus-plugin-content-docs': {default: {loadedVersions: [{docs: [
        {source: '@site/i18n/zh-Hans/docusaurus-plugin-content-docs/current/guide.md', permalink: '/zh-Hans/docs/guide'},
      ]}]}},
    }});
    assert.deepEqual(manifest.routes['/docs/guide'], ['en', 'zh-Hans']);
  } finally {
    await rm(root, {recursive: true, force: true});
  }
});

test('new Chinese translations keep independent canonicals and reciprocal alternates', async () => {
  const {buildLocaleManifest} = await import('../plugins/seo/manifest.mjs');
  const {getPageSeoPolicy} = await import('../src/utils/seoPolicy.mjs');
  const root = fileURLToPath(new URL('../', import.meta.url));
  const facts = JSON.parse(await readFile(path.join(root, 'data/public-product-facts.json'), 'utf8'));
  // Existing English routes that received their first zh-Hans translation in
  // the December 2026 docs refresh. These must not regress to English fallback.
  const routes = [
    'comparisons/mx-master-3s-mac-setup-without-logi-options',
    'concepts/how-linguax-works',
    'concepts/rules-and-priority',
    'concepts/shortcut-and-hotkeys',
    'input-source/app-and-website-rules',
    'input-source/auto-switch-input-source-app-domain-mac',
    'input-source/auto-switch',
    'input-source/multilingual-workflow',
    'mouse-plus/recipes/disable-mouse-acceleration-mac',
    'mouse-plus/recipes/macos-dictation-mouse-button',
    'mouse-plus/recipes/reverse-scroll-direction-mouse-only-mac',
    'push-to-talk/best-push-to-talk-app-mac',
    'push-to-talk/wispr-flow-superwhisper-hotkey-mac',
    'reference/backup-and-restore',
    'reference/license-activation',
    'reference/privacy-and-security',
    'reference/refunds-and-invoice',
    'reference/trial-vs-lifetime',
  ];
  for (const currentLocale of ['en', 'zh-Hans']) {
    const prefix = currentLocale === 'en' ? '' : '/zh-Hans';
    const manifest = await buildLocaleManifest({
      root, locales: facts.locales, currentLocale,
      allContent: {
        'docusaurus-plugin-content-docs': {default: {loadedVersions: [{docs: routes.map((route) => ({
          source: currentLocale === 'en'
            ? `@site/docs/${route}.md`
            : `@site/i18n/zh-Hans/docusaurus-plugin-content-docs/current/${route}.md`,
          permalink: `${prefix}/docs/${route}`,
        }))}]}},
      },
    });
    for (const route of routes) {
      const englishUrl = new URL(`/docs/${route}`, facts.urls.home).href;
      const chineseUrl = new URL(`/zh-Hans/docs/${route}`, facts.urls.home).href;
      const chinese = getPageSeoPolicy(manifest, `/zh-Hans/docs/${route}`, facts.urls.home);
      const english = getPageSeoPolicy(manifest, `/docs/${route}`, facts.urls.home);
      assert.equal(chinese.canonicalUrl, chineseUrl, route);
      assert.equal(chinese.contentLanguage, 'zh-CN', route);
      assert.equal(chinese.indexable, true, route);
      assert.equal(english.canonicalUrl, englishUrl, route);
      assert(chinese.alternates.some((item) => item.language === 'en' && item.url === englishUrl), route);
      assert(english.alternates.some((item) => item.language === 'zh-CN' && item.url === chineseUrl), route);
      const fallback = getPageSeoPolicy(manifest, `/de/docs/${route}`, facts.urls.home);
      assert.equal(fallback.canonicalUrl, englishUrl, route);
      assert.equal(fallback.indexable, false, route);
      assert(!chinese.alternates.some((item) => item.language === 'de'), route);
    }
  }
});

test('partially translated blogs keep translated posts indexable while consolidating mostly-English listing pages', async () => {
  const {buildLocaleManifest} = await import('../plugins/seo/manifest.mjs');
  const {getPageSeoPolicy} = await import('../src/utils/seoPolicy.mjs');
  const root = await mkdtemp(path.join(os.tmpdir(), 'linguax-seo-blog-'));
  try {
    const files = {
      'blog/post-1.md': '---\nslug: post-1\n---\nEnglish post one.\n',
      'blog/post-2.md': '---\nslug: post-2\n---\nEnglish post two.\n',
      'blog/post-3.md': '---\nslug: post-3\n---\nEnglish post three.\n',
      'i18n/zh-Hans/docusaurus-plugin-content-blog/post-1.md': '---\nslug: post-1\n---\n中文文章一。\n',
    };
    for (const [file, content] of Object.entries(files)) {
      await mkdir(path.dirname(path.join(root, file)), {recursive: true});
      await writeFile(path.join(root, file), content);
    }
    const author = {key: 'deepzz0', page: {permalink: '/blog/authors/deepzz-0'}};
    const allContent = {
      'docusaurus-plugin-content-blog': {
        default: {
          blogPosts: [
            {id: 'post-1', metadata: {source: '@site/blog/post-1.md', permalink: '/blog/post-1', authors: [author]}},
            {id: 'post-2', metadata: {source: '@site/blog/post-2.md', permalink: '/blog/post-2', authors: [author]}},
            {id: 'post-3', metadata: {source: '@site/blog/post-3.md', permalink: '/blog/post-3', authors: [author]}},
          ],
          blogListPaginated: [
            {items: ['post-1', 'post-2'], metadata: {permalink: '/blog', postsPerPage: 2}},
            {items: ['post-3'], metadata: {permalink: '/blog/page/2', postsPerPage: 2}},
          ],
          blogTags: {
            '/blog/tags/beta': {
              pages: [{items: ['post-1'], metadata: {permalink: '/blog/tags/beta'}}],
            },
            '/blog/tags/macos': {
              pages: [
                {items: ['post-1', 'post-2'], metadata: {permalink: '/blog/tags/macos'}},
                {items: ['post-3'], metadata: {permalink: '/blog/tags/macos/page/2'}},
              ],
            },
            '/blog/tags/developers': {
              pages: [{items: ['post-3'], metadata: {permalink: '/blog/tags/developers'}}],
            },
          },
          authorsMap: {deepzz0: author},
        },
      },
    };

    const manifest = await buildLocaleManifest({root, allContent, locales, currentLocale: 'en'});

    // Translated post stays indexable with reciprocal alternates.
    const translatedPost = getPageSeoPolicy(manifest, '/zh-Hans/blog/post-1', 'https://linguax.app');
    assert.equal(translatedPost.indexable, true);
    assert.equal(translatedPost.canonicalUrl, 'https://linguax.app/zh-Hans/blog/post-1');
    assert.deepEqual(translatedPost.alternates.map((item) => item.language), ['en', 'zh-CN', 'x-default']);

    // Tag page whose entries are majority translated (1/1) stays indexable.
    const translatedTag = getPageSeoPolicy(manifest, '/zh-Hans/blog/tags/beta', 'https://linguax.app');
    assert.equal(translatedTag.indexable, true);
    assert.equal(translatedTag.canonicalUrl, 'https://linguax.app/zh-Hans/blog/tags/beta');

    // Mostly-English or untranslated listing/taxonomy/author/archive pages consolidate to English.
    for (const route of [
      '/blog',
      '/blog/page/2',
      '/blog/archive',
      '/blog/tags',
      '/blog/tags/macos',
      '/blog/tags/macos/page/2',
      '/blog/tags/developers',
      '/blog/authors',
      '/blog/authors/deepzz-0',
      '/blog/authors/deepzz-0/authors/2',
    ]) {
      const policy = getPageSeoPolicy(manifest, `/zh-Hans${route}`, 'https://linguax.app');
      assert.equal(policy.indexable, false, route);
      assert.equal(policy.canonicalUrl, `https://linguax.app${route}`, route);
      assert.equal(policy.contentLanguage, 'en', route);
    }

    // Once a strict majority (2/3) of posts are translated, page 1 and collection
    // overview routes become indexable while untranslated page 2 still consolidates.
    await writeFile(
      path.join(root, 'i18n/zh-Hans/docusaurus-plugin-content-blog/post-2.md'),
      '---\nslug: post-2\n---\n中文文章二。\n',
    );
    const majorityManifest = await buildLocaleManifest({root, allContent, locales, currentLocale: 'en'});
    for (const route of ['/blog', '/blog/archive', '/blog/tags', '/blog/tags/macos', '/blog/authors', '/blog/authors/deepzz-0']) {
      const policy = getPageSeoPolicy(majorityManifest, `/zh-Hans${route}`, 'https://linguax.app');
      assert.equal(policy.indexable, true, `majority ${route}`);
      assert.equal(policy.canonicalUrl, `https://linguax.app/zh-Hans${route}`, `majority ${route}`);
    }
    for (const route of ['/blog/page/2', '/blog/tags/macos/page/2', '/blog/tags/developers', '/blog/authors/deepzz-0/authors/2']) {
      const policy = getPageSeoPolicy(majorityManifest, `/zh-Hans${route}`, 'https://linguax.app');
      assert.equal(policy.indexable, false, `untranslated slice ${route}`);
      assert.equal(policy.canonicalUrl, `https://linguax.app${route}`, `untranslated slice ${route}`);
    }
  } finally {
    await rm(root, {recursive: true, force: true});
  }
});
