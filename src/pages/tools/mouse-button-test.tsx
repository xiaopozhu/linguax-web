import React from 'react';
import Layout from '@theme/Layout';
import Head from '@docusaurus/Head';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import Translate, { translate } from '@docusaurus/Translate';
import ToolPageSchema from '@site/src/components/StructuredData/ToolPageSchema';
import { serializeJsonLd } from '@site/src/utils/pageSchema.mjs';
import MouseButtonTester from '@site/src/components/MouseButtonTester';
import { trackDownloadCtaClick } from '@site/src/utils/analytics';
import '@site/src/css/landing.css';
import styles from './tool-page-shared.module.css';

export default function MouseButtonTestPage() {
  const downloadUrl = useBaseUrl('/download');
  const mappingDocUrl = useBaseUrl('/docs/mouse-plus/fundamentals/button-mapping');
  const scrollToolUrl = useBaseUrl('/tools/mouse-scroll-test');
  const pollingToolUrl = useBaseUrl('/tools/mouse-polling-rate-test');
  const toolsHubUrl = useBaseUrl('/tools');

  const pageTitle = translate({
    id: 'buttonTool.meta.title',
    message: 'Mac Mouse Button & Double-Click Tester',
    description: 'HTML <title> for the mouse button test tool page (keep <= 48 chars)',
  });
  const pageDescription = translate({
    id: 'buttonTool.meta.description',
    message:
      'Test mouse side buttons (S1/S2), middle click, horizontal scroll, and double-click switch chatter on macOS directly in your browser. Works in Safari, Chrome, and Firefox.',
    description: 'HTML <meta description> for the mouse button test tool page',
  });

  const FAQ = [
    {
      q: translate({
        id: 'buttonTool.faq.sideNotWorking.q',
        message: 'Why do my mouse side buttons work here but not in Finder or macOS?',
      }),
      a: translate({
        id: 'buttonTool.faq.sideNotWorking.a',
        message:
          'Browsers listen for Back/Forward (button 3 and button 4), but macOS itself does not bind side buttons to system actions like Mission Control, Spaces, or Finder navigation. LinguaX intercepts side buttons natively on macOS and maps click, double-click, long press, or Modifier Hold per app.',
      }),
    },
    {
      q: translate({
        id: 'buttonTool.faq.doubleClick.q',
        message: 'How does the double-click chatter test work?',
      }),
      a: translate({
        id: 'buttonTool.faq.doubleClick.a',
        message:
          'A healthy human single click rarely repeats faster than 80 ms. When a worn microswitch bounces, two mousedown events arrive within 10–70 ms. Click slowly 20 times inside the pad: any bounce count above 0 indicates hardware switch chatter.',
      }),
    },
    {
      q: translate({
        id: 'buttonTool.faq.thumbButton.q',
        message: 'Why does the Logitech MX Master thumb gesture button not appear in the browser?',
      }),
      a: translate({
        id: 'buttonTool.faq.thumbButton.a',
        message:
          'Logitech MX Master thumb buttons and G-series extra keys (G7/G8/G9) send vendor HID++ reports rather than standard browser mouse button indices. Browsers only expose buttons 0–4; LinguaX reads those extra buttons natively on macOS without Logi Options+.',
      }),
    },
    {
      q: translate({
        id: 'buttonTool.faq.browser.q',
        message: 'Does this mouse button test work in Safari and Firefox?',
      }),
      a: translate({
        id: 'buttonTool.faq.browser.a',
        message:
          'Yes. It uses standard DOM mouse and wheel events, so no WebHID permission or install is required and nothing leaves your device.',
      }),
    },
  ];

  const STEPS = [
    {
      n: 1,
      title: translate({ id: 'buttonTool.steps.1.title', message: 'Click inside the test pad' }),
      body: translate({
        id: 'buttonTool.steps.1.body',
        message: 'Press left, right, middle, and thumb side buttons (S1/S2). Browser Back/Forward navigation is paused inside the pad.',
      }),
    },
    {
      n: 2,
      title: translate({ id: 'buttonTool.steps.2.title', message: 'Check for double-click bounce' }),
      body: translate({
        id: 'buttonTool.steps.2.body',
        message: 'Click slowly 15–20 times. Any gap under 80 ms is flagged as microswitch chatter.',
      }),
    },
    {
      n: 3,
      title: translate({ id: 'buttonTool.steps.3.title', message: 'Map working buttons on macOS' }),
      body: translate({
        id: 'buttonTool.steps.3.body',
        message: 'If your side buttons fire here, use LinguaX to bind them to Mission Control, Spaces, shortcuts, or Push-to-Talk.',
      }),
    },
  ];

  return (
    <Layout title={pageTitle} description={pageDescription}>
      <ToolPageSchema pagePath="/tools/mouse-button-test" name={pageTitle} description={pageDescription} />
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
            <Translate id="buttonTool.hero.chip" description="Hero chip tag for mouse button tester">
              Web tool · Any browser · Side buttons &amp; bounce
            </Translate>
          </div>
          <h1 className={styles.toolTitle}>
            <Translate id="buttonTool.hero.title" description="Hero H1 for mouse button test page">
              Test your mouse buttons and double-click health
            </Translate>
          </h1>
          <p className={styles.toolSubhead}>
            <Translate id="buttonTool.hero.subhead" description="Hero subtitle for mouse button test page">
              Verify left, right, middle, side buttons (S1/S2), horizontal scroll, and switch bounce right in your browser.
            </Translate>
          </p>

          <div className={styles.widgetSpotlight}>
            <MouseButtonTester />
          </div>

          <div className={styles.microTrust}>
            <span>
              <Translate id="buttonTool.hero.trust.browser" description="Trust line: all browsers">
                🌐 Safari, Chrome &amp; Firefox
              </Translate>
            </span>
            <span>·</span>
            <span>
              <Translate id="buttonTool.hero.trust.local" description="Trust line: runs locally">
                🔒 Runs 100% locally in your browser
              </Translate>
            </span>
            <span>·</span>
            <span>
              <Translate id="buttonTool.hero.trust.free" description="Trust line: no install">
                ⚡ No install required
              </Translate>
            </span>
          </div>
        </section>

        <section className={`${styles.stepsSection} lx-reveal`}>
          <div className={styles.stepsHead}>
            <span className="lx-section-label">
              <Translate id="buttonTool.steps.label" description="Steps label">
                How to diagnose
              </Translate>
            </span>
            <h2 className={styles.stepsTitle}>
              <Translate id="buttonTool.steps.title" description="Steps heading">
                Separate hardware faults from macOS limitations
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
          <Link to={scrollToolUrl}>
            <Translate id="tools.nav.scrollTest" description="Link label: Scroll Test">
              Scroll Test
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
            <Translate id="buttonTool.faq.title" description="FAQ heading">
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
              <Translate id="buttonTool.cta.headline" description="Bottom CTA headline">
                Buttons work. Now make them useful on macOS.
              </Translate>
              <span>
                <Translate id="buttonTool.cta.sub" description="Bottom CTA subtitle">
                  Map S1/S2, middle click, thumb buttons, and gestures globally or per app — LinguaX, ~10 MB native, 30-day free trial.
                </Translate>
              </span>
            </div>
            <div className="lx-actions">
              <Link
                className="lx-btn lx-btn-primary"
                to={downloadUrl}
                onClick={() =>
                  trackDownloadCtaClick({
                    source: 'button_test_bottom',
                    placement: 'tool_page_bottom',
                  })
                }
              >
                <Translate id="buttonTool.cta.download" description="Bottom CTA download button">
                  Download LinguaX
                </Translate>
              </Link>
              <Link className="lx-btn lx-btn-ghost" to={mappingDocUrl}>
                <Translate id="buttonTool.cta.guide" description="Bottom CTA guide link">
                  Button mapping guide
                </Translate>
              </Link>
            </div>
          </div>
        </section>
      </main>
    </Layout>
  );
}
