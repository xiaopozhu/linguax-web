import React from 'react';
import Layout from '@theme/Layout';
import Head from '@docusaurus/Head';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import Translate, { translate } from '@docusaurus/Translate';
import ToolPageSchema from '@site/src/components/StructuredData/ToolPageSchema';
import { serializeJsonLd } from '@site/src/utils/pageSchema.mjs';
import MacKeyboardTester from '@site/src/components/MacKeyboardTester';
import { trackDownloadCtaClick } from '@site/src/utils/analytics';
import '@site/src/css/landing.css';
import styles from './tool-page-shared.module.css';

export default function MacKeyboardTestPage() {
  const downloadUrl = useBaseUrl('/download');
  const shortcutsDocUrl = useBaseUrl('/docs/concepts/shortcut-and-hotkeys');
  const buttonToolUrl = useBaseUrl('/tools/mouse-button-test');
  const pollingToolUrl = useBaseUrl('/tools/mouse-polling-rate-test');
  const toolsHubUrl = useBaseUrl('/tools');

  const pageTitle = translate({
    id: 'kbdTool.meta.title',
    message: 'Mac Keyboard & Shortcut Conflict Tester',
    description: 'HTML <title> for Mac keyboard tester page (keep <= 48 chars)',
  });
  const pageDescription = translate({
    id: 'kbdTool.meta.description',
    message:
      'Test every Mac key including Left/Right Command, Option, Control, Shift, and function keys in your browser — and spot macOS shortcut conflicts instantly.',
    description: 'HTML <meta description> for Mac keyboard tester page',
  });

  const FAQ = [
    {
      q: translate({
        id: 'kbdTool.faq.fnKey.q',
        message: 'Why does the Fn (Globe) key not light up in a browser keyboard test?',
      }),
      a: translate({
        id: 'kbdTool.faq.fnKey.a',
        message:
          'macOS handles the hardware Fn / Globe modifier at the OS level and does not forward standalone Fn keydown events into web browsers. Native macOS apps like LinguaX can inject Fn or Left/Right Option cleanly via Modifier Hold on a mouse button.',
      }),
    },
    {
      q: translate({
        id: 'kbdTool.faq.leftRight.q',
        message: 'Can macOS distinguish Left Option from Right Option?',
      }),
      a: translate({
        id: 'kbdTool.faq.leftRight.a',
        message:
          'Yes. As shown in the tester above, browsers report AltLeft vs AltRight and MetaLeft vs MetaRight separately. That lets you dedicate Right Option to Push-to-Talk or shortcuts without affecting Left Option.',
      }),
    },
    {
      q: translate({
        id: 'kbdTool.faq.ctrlSpace.q',
        message: 'Why does Control + Space conflict in VS Code or Terminal on Mac?',
      }),
      a: translate({
        id: 'kbdTool.faq.ctrlSpace.a',
        message:
          'macOS binds Control + Space to switching input sources by default, swallowing it before editors see it. With LinguaX Input Sources, apps like Terminal and VS Code switch to English automatically so you can free Control + Space.',
      }),
    },
  ];

  const STEPS = [
    {
      n: 1,
      title: translate({ id: 'kbdTool.steps.1.title', message: 'Press keys on your Mac keyboard' }),
      body: translate({
        id: 'kbdTool.steps.1.body',
        message: 'Every key turns green once registered so you can spot dead switches or stuck modifiers immediately.',
      }),
    },
    {
      n: 2,
      title: translate({ id: 'kbdTool.steps.2.title', message: 'Check Left vs Right modifiers' }),
      body: translate({
        id: 'kbdTool.steps.2.body',
        message: 'Verify MetaLeft/MetaRight (⌘) and AltLeft/AltRight (⌥) when setting up custom shortcuts or Push-to-Talk.',
      }),
    },
    {
      n: 3,
      title: translate({ id: 'kbdTool.steps.3.title', message: 'Spot macOS shortcut clashes' }),
      body: translate({
        id: 'kbdTool.steps.3.body',
        message: 'Try combinations like ⌃ Space or ⌃ Arrows to see which system shortcuts macOS reserves.',
      }),
    },
  ];

  return (
    <Layout title={pageTitle} description={pageDescription}>
      <ToolPageSchema pagePath="/tools/mac-keyboard-test" name={pageTitle} description={pageDescription} />
      <Head>
        <script type="application/ld+json">
          {serializeJsonLd({
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: FAQ.map(({ q, a }) => ({
              '@type': 'Question',
              name: q,
              acceptedAnswer: { '@type': 'Answer', text: a },
            })),
          })}
        </script>
      </Head>

      <main className={`lx-page ${styles.toolPage}`}>
        <section className={`${styles.toolHero} lx-reveal`}>
          <div className="lx-chip">
            <Translate id="kbdTool.hero.chip" description="Hero chip for Mac keyboard tester">
              Web tool · Mac layout · Shortcut conflict check
            </Translate>
          </div>
          <h1 className={styles.toolTitle}>
            <Translate id="kbdTool.hero.title" description="Hero H1 for Mac keyboard tester">
              Test your Mac keyboard &amp; shortcut combinations
            </Translate>
          </h1>
          <p className={styles.toolSubhead}>
            <Translate id="kbdTool.hero.subhead" description="Hero subtitle for Mac keyboard tester">
              Verify every key, distinguish Left/Right ⌘ ⌥ ⌃ ⇧ modifiers, and detect macOS system shortcut conflicts locally in your browser.
            </Translate>
          </p>

          <div className={styles.widgetSpotlight}>
            <MacKeyboardTester />
          </div>

          <div className={styles.microTrust}>
            <span>
              <Translate id="kbdTool.hero.trust.layout" description="Trust line: Mac layout">
                ⌨️ Mac modifier layout
              </Translate>
            </span>
            <span>·</span>
            <span>
              <Translate id="kbdTool.hero.trust.local" description="Trust line: local">
                🔒 No keystrokes leave your browser
              </Translate>
            </span>
            <span>·</span>
            <span>
              <Translate id="kbdTool.hero.trust.free" description="Trust line: any browser">
                🌐 Works in Safari, Chrome &amp; Firefox
              </Translate>
            </span>
          </div>
        </section>

        <section className={`${styles.stepsSection} lx-reveal`}>
          <div className={styles.stepsHead}>
            <span className="lx-section-label">
              <Translate id="kbdTool.steps.label" description="Steps label">
                How to use
              </Translate>
            </span>
            <h2 className={styles.stepsTitle}>
              <Translate id="kbdTool.steps.title" description="Steps heading">
                Check keys and plan cleaner shortcuts
              </Translate>
            </h2>
          </div>
          <ol className={styles.stepRow}>
            {STEPS.map((s) => (
              <li key={s.n} className={styles.stepItem}>
                <span className={styles.stepNum}>{s.n}</span>
                <div>
                  <div className={styles.stepTitle}>{s.title}</div>
                  <div className={styles.stepBody}>{s.body}</div>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <nav className={styles.relatedTools} aria-label="Related tools">
          <span>
            <Translate id="tools.related.label" description="Prefix label for related tool links">
              Related tools:
            </Translate>
          </span>
          <Link to={buttonToolUrl}>
            <Translate id="tools.nav.buttonTest" description="Link label: Mouse Button Test">
              Mouse Button Test
            </Translate>
          </Link>
          <span>·</span>
          <Link to={pollingToolUrl}>
            <Translate id="tools.nav.pollingTest" description="Link label: Polling Rate Test">
              Polling Rate Test
            </Translate>
          </Link>
          <span>·</span>
          <Link to={toolsHubUrl}>
            <Translate id="tools.nav.allTools" description="Link label: All Tools">
              All Tools
            </Translate>
          </Link>
        </nav>

        <section className="lx-section lx-reveal">
          <div className="lx-section-label">FAQ</div>
          <h2>
            <Translate id="kbdTool.faq.title" description="FAQ heading">
              Frequently asked questions
            </Translate>
          </h2>
          <div className="lx-faq">
            {FAQ.map(({ q, a }) => (
              <React.Fragment key={q}>
                <h3>{q}</h3>
                <p>{a}</p>
              </React.Fragment>
            ))}
          </div>
        </section>

        <section className="lx-section lx-reveal">
          <div className="lx-cta-inline">
            <div className="lx-cta-inline-text">
              <Translate id="kbdTool.cta.headline" description="Bottom CTA headline">
                Turn keys and mouse buttons into one cohesive macOS workflow.
              </Translate>
              <span>
                <Translate id="kbdTool.cta.sub" description="Bottom CTA subtitle">
                  Global shortcuts, direct input-source hotkeys, Apple Shortcuts automation, and Push-to-Talk — LinguaX, 30-day free trial.
                </Translate>
              </span>
            </div>
            <div className="lx-actions">
              <Link
                className="lx-btn lx-btn-primary"
                to={downloadUrl}
                onClick={() =>
                  trackDownloadCtaClick({
                    source: 'keyboard_test_bottom',
                    placement: 'tool_page_bottom',
                  })
                }
              >
                <Translate id="kbdTool.cta.download" description="Bottom CTA download button">
                  Download LinguaX
                </Translate>
              </Link>
              <Link className="lx-btn lx-btn-ghost" to={shortcutsDocUrl}>
                <Translate id="kbdTool.cta.guide" description="Bottom CTA guide link">
                  Keyboard &amp; automation docs
                </Translate>
              </Link>
            </div>
          </div>
        </section>
      </main>
    </Layout>
  );
}
