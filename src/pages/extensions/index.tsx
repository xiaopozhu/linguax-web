import React, { useMemo, useState } from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import { translate } from '@docusaurus/Translate';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import { POPX_CATALOG } from '@site/src/data/popxExtensions';
import type { PopXCatalogCategory } from '@site/src/types/popxExtension';
import ExtensionCard from '@site/src/components/PopX/ExtensionCard';
import '@site/src/css/landing.css';
import styles from '@site/src/components/PopX/popx.module.css';

type FilterValue = 'all' | PopXCatalogCategory;

export default function PopXExtensionsPage(): React.JSX.Element {
  const { i18n } = useDocusaurusContext();
  const isZh = i18n.currentLocale.toLowerCase().startsWith('zh');

  const [category, setCategory] = useState<FilterValue>('all');
  const [query, setQuery] = useState('');

  const pageTitle = translate({
    id: 'popx.extensions.meta.title',
    message: 'PopX Extensions for LinguaX',
    description: 'HTML <title> for /extensions page (keep <= 45 chars)',
  });
  const pageDescription = translate({
    id: 'popx.extensions.meta.description',
    message:
      'Download ready-made .linguaxext extensions for LinguaX PopX or create your own URL, AIx prompt, JavaScript, Shell, and Shortcut actions.',
    description: 'HTML <meta description> for /extensions page',
  });

  const categories: Array<{ id: FilterValue; label: string }> = [
    { id: 'all', label: isZh ? '全部' : 'All' },
    { id: 'search', label: isZh ? '搜索与网页' : 'Search & Web' },
    { id: 'aix', label: isZh ? 'AIx 提示词' : 'AIx Prompts' },
    { id: 'dev', label: isZh ? '文本与开发' : 'Text & Dev' },
    { id: 'productivity', label: isZh ? '效率与集成' : 'Productivity' },
  ];

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return POPX_CATALOG.filter((item) => {
      if (category !== 'all' && item.category !== category) return false;
      if (!q) return true;
      const haystack = [
        item.pkg.title,
        item.pkg.detail,
        item.titleZh,
        item.detailZh,
        item.pkg.kind,
        ...item.tags,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [category, query]);

  return (
    <Layout title={pageTitle} description={pageDescription}>
      <main className={`lx-page ${styles.page}`}>
        <div className={styles.container}>
          <section className={styles.hero}>
            <div className="lx-chip">
              {isZh ? 'PopX 扩展 · .linguaxext 双击安装' : 'PopX Extensions · Double-Click to Install'}
            </div>
            <h1 className={styles.heroTitle}>
              {isZh ? 'PopX 扩展' : 'PopX Extensions'}
            </h1>
            <p className={styles.heroSubhead}>
              {isZh
                ? '下载 .linguaxext 文件，双击即可安装到 LinguaX。也可以基于任一扩展一键二改，或制作自己的划词动作。'
                : 'Download a .linguaxext package and double-click it to install in LinguaX. Customize any extension or create your own in seconds.'}
            </p>
            <div className={styles.heroActions}>
              <Link to="/extensions/create" className={styles.btnPrimary}>
                {isZh ? '+ 制作扩展' : '+ Create Extension'}
              </Link>
              <a href="#how-to-install" className={styles.btnSecondary}>
                {isZh ? '如何安装' : 'How to Install'}
              </a>
            </div>
          </section>

          <section aria-label="Filter extensions" className={styles.filterBar}>
            <div className={styles.filterPills}>
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  className={`${styles.pill} ${category === cat.id ? styles.pillActive : ''}`}
                  onClick={() => setCategory(cat.id)}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            <input
              type="search"
              className={styles.searchInput}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={isZh ? '搜索扩展名称或关键词…' : 'Search extensions…'}
              aria-label={isZh ? '搜索扩展' : 'Search extensions'}
            />
          </section>

          {filtered.length === 0 ? (
            <div className={styles.emptyState}>
              <p style={{ margin: '0 0 12px' }}>
                {isZh ? '没有找到匹配的扩展。' : 'No extensions match your filter.'}
              </p>
              <Link to="/extensions/create" className={`${styles.btnSecondary} ${styles.btnSmall}`}>
                {isZh ? '自己制作一个 .linguaxext' : 'Create a custom .linguaxext'}
              </Link>
            </div>
          ) : (
            <section className={styles.grid}>
              {filtered.map((item) => (
                <ExtensionCard key={item.slug} item={item} isZh={isZh} />
              ))}
            </section>
          )}

          <section id="how-to-install" className={styles.installGuide}>
            <h2 className={styles.installGuideTitle}>
              {isZh ? '3 步安装 .linguaxext 扩展' : 'Install a .linguaxext in 3 Steps'}
            </h2>
            <div className={styles.installSteps}>
              <div className={styles.installStep}>
                <span className={styles.stepNum}>1</span>
                <div>
                  <div className={styles.stepTitle}>
                    {isZh ? '下载扩展包' : 'Download the package'}
                  </div>
                  <div className={styles.stepDesc}>
                    {isZh
                      ? '在上方目录下载现成扩展，或在制作页导出你的专属 .linguaxext 文件。'
                      : 'Pick a ready-made extension above or export your own .linguaxext from the builder.'}
                  </div>
                </div>
              </div>

              <div className={styles.installStep}>
                <span className={styles.stepNum}>2</span>
                <div>
                  <div className={styles.stepTitle}>
                    {isZh ? '双击文件确认安装' : 'Double-click to install'}
                  </div>
                  <div className={styles.stepDesc}>
                    {isZh
                      ? '双击 .linguaxext 会自动唤起 LinguaX；脚本类扩展会先展示源码预览供你核验。'
                      : 'Double-clicking opens LinguaX with a confirmation dialog (and a code preview for scripts).'}
                  </div>
                </div>
              </div>

              <div className={styles.installStep}>
                <span className={styles.stepNum}>3</span>
                <div>
                  <div className={styles.stepTitle}>
                    {isZh ? '在 App 内随时调整配置' : 'Configure options in LinguaX'}
                  </div>
                  <div className={styles.stepDesc}>
                    {isZh
                      ? '扩展声明的目标语言、接口地址或 API Key 可直接在右侧详情面板修改，密钥仅存于本机钥匙串。'
                      : 'Edit declared options (languages, endpoints, or Keychain secrets) anytime inside PopX settings.'}
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      </main>
    </Layout>
  );
}
