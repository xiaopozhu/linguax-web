import { themes as prismThemes } from 'prism-react-renderer';
import type { Config, PluginConfig } from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';
import path from 'path';
import createSeoIntegration from './plugins/seo';

const seo = createSeoIntegration();

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

const addAliasPlugin: PluginConfig = () => ({
  name: 'add-alias-plugin',
  configureWebpack: (config, isServer) => ({
    resolve: {
      alias: {
        '@scss': path.resolve(__dirname, './src/css'),
      },
    },
    devServer: isServer ? undefined : {
      proxy: {
        '/app-api': {
          target: 'http://localhost:9000',
          changeOrigin: true,
          secure: false,
          logLevel: 'debug',
        },
      },
    },
  }),
});

const config: Config = {
  title: 'LinguaX',
  tagline: 'Your third-party mouse, finally at home on macOS',
  favicon: 'favicon.ico',

  // Future flags, see https://docusaurus.io/docs/api/docusaurus-config#future
  future: {
    v4: true, // Improve compatibility with the upcoming Docusaurus v4
  },

  // Set the production url of your site here
  url: 'https://linguax.app',
  // Set the /<baseUrl>/ pathname under which your site is served
  // For GitHub pages deployment, it is often '/<projectName>/'
  baseUrl: '/',
  trailingSlash: false,

  // GitHub pages deployment config.
  // If you aren't using GitHub pages, you don't need these.
  organizationName: 'xiaopozhu', // Usually your GitHub org/user name.
  projectName: 'linguax-web', // Usually your repo name.

  // 设为 throw 而非 warn:断链在 CI 里必须让构建失败,否则只会滚过日志无人发现。
  // (曾因 fallback locale 下 ./sibling.md 相对链接解析不出路由而只能设 warn,
  //  那批链接已在 commit 81feb2f 改为绝对路径,现在可以收紧。)
  // 两个都要设 —— onBrokenLinks 管路由级断链,onBrokenMarkdownLinks 管 ./xxx.md
  // 这类相对链接解析不出路由的情况,后者尤其容易在非默认 locale 下出问题。
  onBrokenLinks: 'throw',
  onBrokenMarkdownLinks: 'throw',

  markdown: {
    mermaid: true,
  },
  themes: ['@docusaurus/theme-mermaid'],

  // 首页 3 个演示 mp4 走 st.linguax.app 独立子域，提前握 DNS + TLS，
  // 视频懒加载触发时省一次 RTT。
  headTags: [
    {
      tagName: 'link',
      attributes: { rel: 'preconnect', href: 'https://st.linguax.app' },
    },
    {
      tagName: 'link',
      attributes: { rel: 'dns-prefetch', href: 'https://st.linguax.app' },
    },
  ],

  // 全局变量配置
  customFields: {
    stripePriceId: process.env.NODE_ENV === 'development'
      ? 'price_1S8bg3GdWkwYJsQd76Ml0J84:payment'
      : 'price_1S8bHeGdWkwYJsQdAT9XjkTs:payment',
    // Web 配对工具 kill switch（spec §5.5）：置 PAIRING_TOOL_ENABLED=false 可 24h 内下线工具
    // UI，同时保留 SEO 页面。默认开启。
    pairingToolEnabled: process.env.PAIRING_TOOL_ENABLED !== 'false',
    // 有公开测试版本时默认开启；可通过 MACOS_BETA_DOWNLOAD_ENABLED=false 紧急关闭。
    macOSBetaDownloadEnabled: process.env.MACOS_BETA_DOWNLOAD_ENABLED !== 'false',
    // Windows Microsoft Store 正式链接（Store ID: 9N2CNN3HBH56），可通过环境变量覆盖或置空。
    windowsMicrosoftStoreUrl: process.env.WINDOWS_MICROSOFT_STORE_URL ?? 'https://apps.microsoft.com/detail/9N2CNN3HBH56',
  },

  // Even if you don't use internationalization, you can use this field to set
  // useful metadata like html lang. For example, if your site is Chinese, you
  // may want to replace "en" with "zh-Hans".
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'zh-Hans', 'zh-Hant', 'ja', 'ko', 'de', 'fr', 'ru', 'id'],
    localeConfigs: {
      en: {
        label: 'English',
        direction: 'ltr',
        htmlLang: 'en',
      },
      'zh-Hans': {
        label: '简体中文',
        direction: 'ltr',
        htmlLang: 'zh-CN',
      },
      'zh-Hant': {
        label: '繁體中文',
        direction: 'ltr',
        htmlLang: 'zh-TW',
      },
      ja: {
        label: '日本語',
        direction: 'ltr',
        htmlLang: 'ja',
      },
      ko: {
        label: '한국어',
        direction: 'ltr',
        htmlLang: 'ko',
      },
      de: {
        label: 'Deutsch',
        direction: 'ltr',
        htmlLang: 'de',
      },
      fr: {
        label: 'Français',
        direction: 'ltr',
        htmlLang: 'fr',
      },
      ru: {
        label: 'Русский',
        direction: 'ltr',
        htmlLang: 'ru',
      },
      id: {
        label: 'Bahasa Indonesia',
        direction: 'ltr',
        htmlLang: 'id',
      },
    },
  },

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
          // Please change this to your repo.
          // Remove this to remove the "edit this page" links.
          editUrl:
            'https://github.com/xiaopozhu/linguax-web/tree/master',
          // superpowers/ 存放 spec/plan/ledger 等流程文档,不发布到站点
          exclude: ['superpowers/**'],
        },
        blog: {
          showReadingTime: true,
          feedOptions: {
            type: ['rss', 'atom'],
            xslt: true,
          },
          // Please change this to your repo.
          // Remove this to remove the "edit this page" links.
          editUrl:
            'https://github.com/xiaopozhu/linguax-web/tree/master/blog',
          // Useful options to enforce blogging best practices
          onInlineTags: 'warn',
          onInlineAuthors: 'warn',
          onUntruncatedBlogPosts: 'warn',
        },
        sitemap: {
          createSitemapItems: seo.createSitemapItems,
        },
        gtag: {
          trackingID: 'G-XDTD6V15V1',
          anonymizeIP: true,
        },
        theme: {
          customCss: './src/css/custom.scss',
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    // Replace with your project's social card
    image: 'img/linguax-mouse.png',
    // docs 侧边栏：切换类目时自动收起兄弟类目，任意时刻只展开当前所在的
    docs: {
      sidebar: {
        autoCollapseCategories: true,
      },
    },
    metadata: [
      {
        name: "keywords",
        content: "LinguaX, macOS mouse enhancement, smooth scrolling macOS, map mouse side buttons Mac, app-specific mouse behavior, Logitech Options+ alternative, auto switch input source macOS, domain input switching Mac, macOS productivity utility",
      },
      // twitter:card 由 theme-classic 依 themeConfig.image 自动注入 summary_large_image，
      // 这里只补 twitter:site 把分享卡片挂到官方账号下。
      { name: "twitter:site", content: "@deepzz02" },
      // 网站验证 meta 标签
      {
        name: "yandex-verification",
        content: "17e4754dbd9893bc",
      },
    ],
    navbar: {
      title: 'LinguaX',
      logo: {
        alt: 'LinguaX Logo',
        src: 'img/linguax.svg',
      },
      items: [
        {
          type: 'dropdown',
          label: 'Docs',
          position: 'left',
          items: [
            { to: '/docs/getting-started/installation', label: 'Get Started' },
            { to: '/docs/mouse-plus/overview', label: 'Configure Your Mouse' },
            { to: '/docs/concepts/shortcut-and-hotkeys', label: 'Keyboard & Automation' },
            { to: '/docs/input-source/auto-switch', label: 'Automate Input Switching' },
            { to: '/docs/aix/overview', label: 'Use AIx Text Actions' },
            { to: '/docs/mouse-plus/device-compatibility', label: 'Compatible Models' },
            { to: '/docs/push-to-talk/push-to-talk-voice-typing-mac', label: 'Set Up Push-to-Talk' },
            { to: '/docs/intro', label: 'All Docs' },
          ],
        },
        {
          type: 'dropdown',
          label: 'Tools',
          position: 'left',
          // 排序按「罗技 WebHID 旗舰工具 → 鼠标兼容与诊断 → 键盘与输入法 → 总览」
          items: [
            { to: '/tools/pair-logitech-receiver', label: 'Logitech Pairing' },
            { to: '/tools/logitech-mouse-status', label: 'Logitech Battery & DPI' },
            { to: '/tools/mouse-compatibility', label: 'Compatibility Database' },
            { to: '/tools/mouse-scroll-test', label: 'Scroll Test' },
            { to: '/tools/mouse-button-test', label: 'Mouse Button Test' },
            { to: '/tools/mouse-polling-rate-test', label: 'Polling Rate Test' },
            { to: '/tools/mac-keyboard-test', label: 'Mac Keyboard Test' },
            { to: '/tools', label: 'All Tools', activeBaseRegex: '^/(?:[a-zA-Z-]+/)?tools/?$' },
          ],
        },
        { to: '/blog', label: 'Blog', position: 'left' },
        { to: '/pricing', label: 'Pricing', position: 'left' },
        { to: '/download', label: 'Download Free', position: 'right', className: 'navbar__item--download' },
        // {
        //   href: 'https://github.com/xiaopozhu/linguax-web',
        //   label: 'GitHub',
        //   position: 'right',
        // },
        {
          type: "localeDropdown",
          position: "right",
        },
      ],
    },
    footer: {
      logo: {
        alt: "Ermulin Studio",
        src: "/img/ermulin-dark.svg",
      },
      style: 'dark',
      links: [
        {
          label: "Terms of Service",
          href: "/terms/service-agreement/",
        },
        {
          label: "AIx Service Addendum",
          href: "/terms/aix-service-addendum/",
        },
        {
          label: "Privacy Policy",
          href: "/terms/privacy-policy/",
        },
        {
          label: "Buy via Gumroad",
          href: "https://qijing.gumroad.com/l/linguax?wanted=true",
        },
        {
          label: "Affiliate Program",
          href: "https://qijing.gumroad.com/affiliates",
        },
        {
          label: "twitter",
          href: "https://x.com/deepzz02",
          "aria-label": "X (Twitter)",
          "data-footer-group": "contact",
        },
        {
          label: "mastodon",
          href: "https://mastodon.social/@deepzz",
          rel: "me",
          "aria-label": "Mastodon",
          "data-footer-group": "contact",
        },
        {
          label: "bluesky",
          href: "https://bsky.app/profile/linguax.app",
          "aria-label": "Bluesky",
          "data-footer-group": "contact",
        },
        {
          label: "github",
          href: "https://github.com/xiaopozhu",
          "aria-label": "GitHub",
          "data-footer-group": "contact",
        },
        {
          label: "email",
          href: "mailto: hello@linguax.app",
          "aria-label": "Email",
          "data-footer-group": "contact",
        },
      ],
      copyright: `Designed by Ermulin Studio.`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
    },
  } satisfies Preset.ThemeConfig,
  plugins: [
    addAliasPlugin,
    seo.plugin,
    'docusaurus-plugin-sass',
    [
      '@docusaurus/plugin-content-blog',
      {
        id: 'terms',
        routeBasePath: 'terms',
        path: './terms',
        blogSidebarCount: 0,
        showReadingTime: false,
        feedOptions: {
          type: null,
        },
      },
    ],
  ],
};

export default config;
