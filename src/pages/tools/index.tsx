import React from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import Translate, { translate } from '@docusaurus/Translate';
import ToolPageSchema from '@site/src/components/StructuredData/ToolPageSchema';
import { trackDownloadCtaClick } from '@site/src/utils/analytics';
import '@site/src/css/landing.css';
import styles from './index.module.css';

interface ToolCard {
  to: string;
  badge: string;
  title: string;
  desc: string;
}

export default function ToolsHubPage() {
  const downloadUrl = useBaseUrl('/download');

  const pageTitle = translate({
    id: 'toolsHub.meta.title',
    message: 'Free Mac Mouse, Keyboard & WebHID Tools',
    description: 'HTML <title> for the /tools hub page (keep <= 48 chars)',
  });
  const pageDescription = translate({
    id: 'toolsHub.meta.description',
    message:
      'Free browser tools for macOS: test mouse buttons, double-click bounce, scroll smoothness, polling rate, Mac keyboard shortcuts, and manage Logitech Bolt/Unifying receivers over WebHID.',
    description: 'HTML <meta description> for the /tools hub page',
  });

  const anyBrowser = translate({ id: 'toolsHub.badge.anyBrowser', message: 'Any browser' });
  const webHid = translate({ id: 'toolsHub.badge.webHid', message: 'Chrome / Edge · WebHID' });

  const groups: Array<{ title: string; items: ToolCard[] }> = [
    {
      title: translate({ id: 'toolsHub.group.webhid', message: 'Logitech USB Receiver Tools (WebHID)' }),
      items: [
        {
          to: '/tools/pair-logitech-receiver',
          badge: webHid,
          title: translate({ id: 'tools.nav.logitechPairing', message: 'Logitech Pairing' }),
          desc: translate({
            id: 'toolsHub.card.pair.desc',
            message: 'Pair, list, and unpair Bolt, Unifying, and Lightspeed receivers in Chrome or Edge without Options+.',
          }),
        },
        {
          to: '/tools/logitech-mouse-status',
          badge: webHid,
          title: translate({ id: 'tools.nav.logitechStatus', message: 'Logitech Battery & DPI' }),
          desc: translate({
            id: 'toolsHub.card.status.desc',
            message: 'Read live battery %, adjust hardware DPI, and toggle SmartShift wheel mode directly over WebHID.',
          }),
        },
      ],
    },
    {
      title: translate({ id: 'toolsHub.group.mouse', message: 'Mouse & Keyboard Diagnostics' }),
      items: [
        {
          to: '/tools/mouse-compatibility',
          badge: anyBrowser,
          title: translate({ id: 'tools.nav.compatDb', message: 'Compatibility Database' }),
          desc: translate({
            id: 'toolsHub.card.compat.desc',
            message: 'Look up supported macOS mouse models, extra button slots, and HID++ capabilities.',
          }),
        },
        {
          to: '/tools/mouse-scroll-test',
          badge: anyBrowser,
          title: translate({ id: 'tools.nav.scrollTest', message: 'Scroll Test' }),
          desc: translate({
            id: 'toolsHub.card.scroll.desc',
            message: 'Compare trackpad inertia against mouse wheel steps side by side on one scale.',
          }),
        },
        {
          to: '/tools/mouse-button-test',
          badge: anyBrowser,
          title: translate({ id: 'tools.nav.buttonTest', message: 'Mouse Button Test' }),
          desc: translate({
            id: 'toolsHub.card.button.desc',
            message: 'Test left, right, middle, S1/S2 side buttons, horizontal scroll, and double-click switch chatter.',
          }),
        },
        {
          to: '/tools/mouse-polling-rate-test',
          badge: anyBrowser,
          title: translate({ id: 'tools.nav.pollingTest', message: 'Polling Rate Test' }),
          desc: translate({
            id: 'toolsHub.card.polling.desc',
            message: 'Measure real-time Hz and compare macOS Bluetooth against USB receiver smoothness.',
          }),
        },
        {
          to: '/tools/mac-keyboard-test',
          badge: anyBrowser,
          title: translate({ id: 'tools.nav.kbdTest', message: 'Mac Keyboard Test' }),
          desc: translate({
            id: 'toolsHub.card.kbd.desc',
            message: 'Test Left/Right ⌘ ⌥ ⌃ ⇧ modifiers and detect common macOS shortcut conflicts.',
          }),
        },
      ],
    },
  ];

  return (
    <Layout title={pageTitle} description={pageDescription}>
      <ToolPageSchema pagePath="/tools" name={pageTitle} description={pageDescription} />
      <main className={`lx-page ${styles.hubPage}`}>
        <section className={`${styles.hero} lx-reveal`}>
          <div className="lx-chip">
            <Translate id="toolsHub.hero.chip" description="Chip on /tools hub page">
              Free Web Tools · Zero Install · Runs Locally
            </Translate>
          </div>
          <h1 className={styles.title}>
            <Translate id="toolsHub.hero.title" description="H1 on /tools hub page">
              Browser tools for Mac mice, keyboards &amp; receivers
            </Translate>
          </h1>
          <p className={styles.subhead}>
            <Translate id="toolsHub.hero.subhead" description="Subtitle on /tools hub page">
              Diagnose hardware, check compatibility, and manage Logitech USB receivers locally in your browser — no account or installer required.
            </Translate>
          </p>
        </section>

        {groups.map((g) => (
          <section key={g.title} className={styles.group}>
            <h2 className={styles.groupTitle}>{g.title}</h2>
            <div className={styles.grid}>
              {g.items.map((item) => (
                <Link key={item.to} to={item.to} className={styles.card}>
                  <div>
                    <span className={styles.badge}>{item.badge}</span>
                    <h3 className={styles.cardTitle}>{item.title}</h3>
                    <p className={styles.cardDesc}>{item.desc}</p>
                  </div>
                  <span className={styles.cardCta}>
                    <Translate id="toolsHub.card.open" description="CTA link text on tool hub cards">
                      Open tool →
                    </Translate>
                  </span>
                </Link>
              ))}
            </div>
          </section>
        ))}

        <section className="lx-section lx-reveal">
          <div className="lx-cta-inline">
            <div className="lx-cta-inline-text">
              <Translate id="toolsHub.cta.headline" description="Bottom CTA headline on /tools hub">
                Ready for the native macOS experience?
              </Translate>
              <span>
                <Translate id="toolsHub.cta.sub" description="Bottom CTA subtitle on /tools hub">
                  Smooth scrolling, side-button &amp; gesture mapping, hardware DPI, auto input switching, and Push-to-Talk — LinguaX (~10 MB, 30-day free trial).
                </Translate>
              </span>
            </div>
            <div className="lx-actions">
              <Link
                className="lx-btn lx-btn-primary"
                to={downloadUrl}
                onClick={() =>
                  trackDownloadCtaClick({
                    source: 'tools_hub_bottom',
                    placement: 'tools_hub_bottom',
                  })
                }
              >
                <Translate id="toolsHub.cta.download" description="Download CTA button on /tools hub">
                  Download LinguaX
                </Translate>
              </Link>
            </div>
          </div>
        </section>
      </main>
    </Layout>
  );
}
