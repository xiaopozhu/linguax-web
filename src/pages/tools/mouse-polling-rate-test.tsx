import React from 'react';
import Layout from '@theme/Layout';
import Head from '@docusaurus/Head';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import Translate, { translate } from '@docusaurus/Translate';
import ToolPageSchema from '@site/src/components/StructuredData/ToolPageSchema';
import { serializeJsonLd } from '@site/src/utils/pageSchema.mjs';
import PollingRateTester from '@site/src/components/PollingRateTester';
import { trackDownloadCtaClick } from '@site/src/utils/analytics';
import '@site/src/css/landing.css';
import styles from './tool-page-shared.module.css';

export default function MousePollingRateTestPage() {
  const downloadUrl = useBaseUrl('/download');
  const pairToolUrl = useBaseUrl('/tools/pair-logitech-receiver');
  const scrollToolUrl = useBaseUrl('/tools/mouse-scroll-test');
  const statusToolUrl = useBaseUrl('/tools/logitech-mouse-status');
  const toolsHubUrl = useBaseUrl('/tools');

  const pageTitle = translate({
    id: 'pollingTool.meta.title',
    message: 'Mac Mouse Polling Rate Test (Hz Checker)',
    description: 'HTML <title> for polling rate test page (keep <= 48 chars)',
  });
  const pageDescription = translate({
    id: 'pollingTool.meta.description',
    message:
      'Free mouse Hz test to measure polling rate (Hz) and report interval on macOS in real time. Diagnose Bluetooth mouse lag vs USB receiver smoothness in your browser.',
    description: 'HTML <meta description> for polling rate test page',
  });

  const FAQ = [
    {
      q: translate({
        id: 'pollingTool.faq.bluetooth.q',
        message: 'Why does my Bluetooth mouse lag or stay stuck at 90–133 Hz on macOS?',
      }),
      a: translate({
        id: 'pollingTool.faq.bluetooth.a',
        message:
          'Bluetooth Low Energy connection intervals on macOS typically limit mouse polling to 90–133 Hz. On a 120 Hz ProMotion MacBook or high-refresh monitor, that causes visible cursor lag and stutter. Using a dedicated 2.4 GHz USB receiver (Logi Bolt, Unifying, Lightspeed) or wired USB raises stability and polling rate.',
      }),
    },
    {
      q: translate({
        id: 'pollingTool.faq.safari.q',
        message: 'Why does Safari report lower Hz than Chrome on the same mouse?',
      }),
      a: translate({
        id: 'pollingTool.faq.safari.a',
        message:
          'Browsers throttle pointermove events to the display refresh rate unless they expose coalesced raw events via getCoalescedEvents(). Chrome and Edge expose sub-frame pointer events more accurately, so use Chrome or Edge to measure 500–1000 Hz gaming mice.',
      }),
    },
    {
      q: translate({
        id: 'pollingTool.faq.dpi.q',
        message: 'Is polling rate (Hz) the same as DPI?',
      }),
      a: translate({
        id: 'pollingTool.faq.dpi.a',
        message:
          'No. Polling rate (Hz) is how many times per second the mouse reports position to macOS, while DPI is how sensitive the optical sensor is per inch of movement. You can adjust hardware DPI directly for supported Logitech mice in our WebHID status tool or permanently in LinguaX.',
      }),
    },
  ];

  const STEPS = [
    {
      n: 1,
      title: translate({ id: 'pollingTool.steps.1.title', message: 'Move in steady circles' }),
      body: translate({
        id: 'pollingTool.steps.1.body',
        message: 'Keep moving inside the test pad for 2–3 seconds so the sliding 1-second window stabilizes.',
      }),
    },
    {
      n: 2,
      title: translate({ id: 'pollingTool.steps.2.title', message: 'Compare Bluetooth vs USB' }),
      body: translate({
        id: 'pollingTool.steps.2.body',
        message: 'Save Bluetooth as Run A, switch your mouse to its USB receiver or cable, and save Run B to see the jump.',
      }),
    },
    {
      n: 3,
      title: translate({ id: 'pollingTool.steps.3.title', message: 'Fix pointer & scroll feel' }),
      body: translate({
        id: 'pollingTool.steps.3.body',
        message: 'Pair a USB receiver if Bluetooth lags, then dial in Smooth Scroll and per-device Pointer Speed in LinguaX.',
      }),
    },
  ];

  return (
    <Layout title={pageTitle} description={pageDescription}>
      <ToolPageSchema pagePath="/tools/mouse-polling-rate-test" name={pageTitle} description={pageDescription} />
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
            <Translate id="pollingTool.hero.chip" description="Hero chip for polling rate test">
              Web tool · Real-time Hz · Bluetooth vs USB
            </Translate>
          </div>
          <h1 className={styles.toolTitle}>
            <Translate id="pollingTool.hero.title" description="Hero H1 for polling rate test">
              Measure your Mac mouse polling rate (Hz)
            </Translate>
          </h1>
          <p className={styles.toolSubhead}>
            <Translate id="pollingTool.hero.subhead" description="Hero subtitle for polling rate test">
              See live report rate, peak Hz, and interval jitter — and compare Bluetooth against a USB receiver side by side.
            </Translate>
          </p>

          <div className={styles.widgetSpotlight}>
            <PollingRateTester />
          </div>

          <div className={styles.microTrust}>
            <span>
              <Translate id="pollingTool.hero.trust.coalesced" description="Trust line: coalesced events">
                📈 Coalesced pointer sampling
              </Translate>
            </span>
            <span>·</span>
            <span>
              <Translate id="pollingTool.hero.trust.local" description="Trust line: local">
                🔒 100% client-side
              </Translate>
            </span>
            <span>·</span>
            <span>
              <Translate id="pollingTool.hero.trust.compare" description="Trust line: A/B compare">
                ⚖️ Bluetooth vs USB comparison
              </Translate>
            </span>
          </div>
        </section>

        <section className={`${styles.stepsSection} lx-reveal`}>
          <div className={styles.stepsHead}>
            <span className="lx-section-label">
              <Translate id="pollingTool.steps.label" description="Steps label">
                How to test
              </Translate>
            </span>
            <h2 className={styles.stepsTitle}>
              <Translate id="pollingTool.steps.title" description="Steps heading">
                Check why your cursor feels sluggish on Mac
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
          <Link to={pairToolUrl}>
            <Translate id="tools.nav.logitechPairing" description="Link label: Logitech Pairing">
              Logitech Pairing
            </Translate>
          </Link>
          <span>·</span>
          <Link to={statusToolUrl}>
            <Translate id="tools.nav.logitechStatus" description="Link label: Logitech Battery & DPI">
              Logitech Battery &amp; DPI
            </Translate>
          </Link>
          <span>·</span>
          <Link to={scrollToolUrl}>
            <Translate id="tools.nav.scrollTest" description="Link label: Scroll Test">
              Scroll Test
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
            <Translate id="pollingTool.faq.title" description="FAQ heading">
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
              <Translate id="pollingTool.cta.headline" description="Bottom CTA headline">
                Want smooth scrolling and per-device Pointer Speed on Mac?
              </Translate>
              <span>
                <Translate id="pollingTool.cta.sub" description="Bottom CTA subtitle">
                  Tune Smooth Scroll, hardware DPI, Pointer Speed, and side-button mapping without bulky drivers — LinguaX, 30-day free trial.
                </Translate>
              </span>
            </div>
            <div className="lx-actions">
              <Link
                className="lx-btn lx-btn-primary"
                to={downloadUrl}
                onClick={() =>
                  trackDownloadCtaClick({
                    source: 'polling_test_bottom',
                    placement: 'tool_page_bottom',
                  })
                }
              >
                <Translate id="pollingTool.cta.download" description="Bottom CTA download button">
                  Download LinguaX
                </Translate>
              </Link>
              <Link className="lx-btn lx-btn-ghost" to={pairToolUrl}>
                <Translate id="pollingTool.cta.pair" description="Bottom CTA pair receiver link">
                  Pair Logitech receiver
                </Translate>
              </Link>
            </div>
          </div>
        </section>
      </main>
    </Layout>
  );
}
