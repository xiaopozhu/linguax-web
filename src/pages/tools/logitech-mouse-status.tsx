import React from 'react';
import Layout from '@theme/Layout';
import Head from '@docusaurus/Head';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import Translate, { translate } from '@docusaurus/Translate';
import ToolPageSchema from '@site/src/components/StructuredData/ToolPageSchema';
import { serializeJsonLd } from '@site/src/utils/pageSchema.mjs';
import LogitechStatusWidget from '@site/src/components/LogitechStatusWidget';
import { trackDownloadCtaClick } from '@site/src/utils/analytics';
import '@site/src/css/landing.css';
import styles from './tool-page-shared.module.css';

export default function LogitechMouseStatusPage() {
  const downloadUrl = useBaseUrl('/download');
  const pairToolUrl = useBaseUrl('/tools/pair-logitech-receiver');
  const compatToolUrl = useBaseUrl('/tools/mouse-compatibility');
  const toolsHubUrl = useBaseUrl('/tools');

  const pageTitle = translate({
    id: 'statusTool.meta.title',
    message: 'Logitech Battery & DPI Check Without Options+',
    description: 'HTML <title> for Logitech WebHID battery & DPI tool (keep <= 48 chars)',
  });
  const pageDescription = translate({
    id: 'statusTool.meta.description',
    message:
      'Check Logitech mouse battery %, adjust hardware DPI, and toggle SmartShift wheel mode directly in Chrome or Edge over WebHID — no Logi Options+ or G HUB needed.',
    description: 'HTML <meta description> for Logitech WebHID battery & DPI tool',
  });

  const FAQ = [
    {
      q: translate({
        id: 'statusTool.faq.models.q',
        message: 'Which Logitech mice work with this battery & DPI tool?',
      }),
      a: translate({
        id: 'statusTool.faq.models.a',
        message:
          'HID++ 2.0 Logitech mice connected over a Logi Bolt, Unifying, or Lightspeed USB receiver, as well as supported wired USB Logitech G mice (such as MX Master 3/3S/4, MX Anywhere 3/3S, Lift, M720, G502, G305). Bluetooth-only mice cannot be accessed via WebHID.',
      }),
    },
    {
      q: translate({
        id: 'statusTool.faq.persist.q',
        message: 'Does changing DPI here stay saved after my mouse sleeps?',
      }),
      a: translate({
        id: 'statusTool.faq.persist.a',
        message:
          'Some Logitech mice reset volatile DPI back to onboard defaults after sleep or receiver reconnect. LinguaX runs as a lightweight native macOS app (~10 MB) and automatically restores your saved DPI on wake.',
      }),
    },
    {
      q: translate({
        id: 'statusTool.faq.privacy.q',
        message: 'Does this tool install drivers or send hardware data to a server?',
      }),
      a: translate({
        id: 'statusTool.faq.privacy.a',
        message:
          'No. All HID++ 2.0 commands run locally between Chrome/Edge and your USB receiver over the browser WebHID API. Nothing is installed and no device data is uploaded.',
      }),
    },
  ];

  const STEPS = [
    {
      n: 1,
      title: translate({ id: 'statusTool.steps.1.title', message: 'Wake your mouse & connect' }),
      body: translate({
        id: 'statusTool.steps.1.body',
        message: 'Move your wireless mouse so it is awake, then click Connect and select your Logitech USB receiver or wired mouse.',
      }),
    },
    {
      n: 2,
      title: translate({ id: 'statusTool.steps.2.title', message: 'Read live battery & DPI' }),
      body: translate({
        id: 'statusTool.steps.2.body',
        message: 'The tool queries HID++ 2.0 battery percentage, current hardware DPI range, and SmartShift scroll wheel mode.',
      }),
    },
    {
      n: 3,
      title: translate({ id: 'statusTool.steps.3.title', message: 'Adjust DPI or switch wheel mode' }),
      body: translate({
        id: 'statusTool.steps.3.body',
        message: 'Drag the DPI slider and click Apply, or switch between Ratchet and Free-Spin instantly without Logi Options+.',
      }),
    },
  ];

  return (
    <Layout title={pageTitle} description={pageDescription}>
      <ToolPageSchema pagePath="/tools/logitech-mouse-status" name={pageTitle} description={pageDescription} />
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
            <Translate id="statusTool.hero.chip" description="Hero chip for Logitech status tool">
              Web tool · Chrome &amp; Edge · WebHID HID++ 2.0
            </Translate>
          </div>
          <h1 className={styles.toolTitle}>
            <Translate id="statusTool.hero.title" description="Hero H1 for Logitech status tool">
              Check Logitech battery, DPI &amp; SmartShift in your browser
            </Translate>
          </h1>
          <p className={styles.toolSubhead}>
            <Translate id="statusTool.hero.subhead" description="Hero subtitle for Logitech status tool">
              Read live battery %, tune hardware DPI, and toggle SmartShift scroll mode — no Logi Options+, G HUB, or account.
            </Translate>
          </p>

          <div className={styles.widgetSpotlight}>
            <LogitechStatusWidget />
          </div>

          <div className={styles.microTrust}>
            <span>
              <Translate id="statusTool.hero.trust.usb" description="Trust line: WebHID local">
                🔒 Runs locally over USB (WebHID)
              </Translate>
            </span>
            <span>·</span>
            <span>
              <Translate id="statusTool.hero.trust.noBloat" description="Trust line: no Options+">
                🪶 No Logi Options+ or G HUB
              </Translate>
            </span>
            <span>·</span>
            <span>
              <Translate id="statusTool.hero.trust.hidpp" description="Trust line: HID++ 2.0">
                ⚙️ Direct HID++ 2.0 readout
              </Translate>
            </span>
          </div>
        </section>

        <section className={`${styles.stepsSection} lx-reveal`}>
          <div className={styles.stepsHead}>
            <span className="lx-section-label">
              <Translate id="statusTool.steps.label" description="Steps label">
                How it works
              </Translate>
            </span>
            <h2 className={styles.stepsTitle}>
              <Translate id="statusTool.steps.title" description="Steps heading">
                Inspect and tune hardware in three clicks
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
          <Link to={compatToolUrl}>
            <Translate id="tools.nav.compatDb" description="Link label: Compatibility Database">
              Compatibility Database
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
            <Translate id="statusTool.faq.title" description="FAQ heading">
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
              <Translate id="statusTool.cta.headline" description="Bottom CTA headline">
                Keep DPI, battery readout, and button mapping synced natively on macOS.
              </Translate>
              <span>
                <Translate id="statusTool.cta.sub" description="Bottom CTA subtitle">
                  LinguaX replaces heavy vendor suites with a ~10 MB native macOS app — 30-day free trial, one-time $9.9.
                </Translate>
              </span>
            </div>
            <div className="lx-actions">
              <Link
                className="lx-btn lx-btn-primary"
                to={downloadUrl}
                onClick={() =>
                  trackDownloadCtaClick({
                    source: 'status_tool_bottom',
                    placement: 'tool_page_bottom',
                  })
                }
              >
                <Translate id="statusTool.cta.download" description="Bottom CTA download button">
                  Download LinguaX
                </Translate>
              </Link>
              <Link className="lx-btn lx-btn-ghost" to={pairToolUrl}>
                <Translate id="statusTool.cta.pair" description="Bottom CTA pair receiver link">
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
