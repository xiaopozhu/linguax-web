import React, { useCallback, useState } from 'react';
import Translate, { translate } from '@docusaurus/Translate';
import Layout from '@theme/Layout';
import Head from '@docusaurus/Head';
import useBaseUrl from '@docusaurus/useBaseUrl';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import { useDownload } from '@site/src/hooks/useDownload';
import { resolveDownloadSource, trackAppDownload } from '@site/src/utils/analytics';
import StructuredData from '@site/src/components/StructuredData';
import FaqSchema from '@site/src/components/StructuredData/FaqSchema';
import FlowCrossScreenDemo from '@site/src/components/BetaDemos/FlowCrossScreenDemo';
import '@site/src/css/landing.css';
import styles from './beta.module.css';

function formatBytes(bytes?: number): string | null {
  if (!bytes || bytes <= 0) {
    return null;
  }
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function formatDate(raw?: string): string | null {
  if (!raw) {
    return null;
  }
  const parsed = new Date(raw);
  if (Number.isNaN(parsed.getTime())) {
    return null;
  }
  return parsed.toISOString().slice(0, 10);
}

export default function BetaPage(): React.JSX.Element {
  const { siteConfig, i18n } = useDocusaurusContext();
  const isZhLocale = i18n.currentLocale.toLowerCase().startsWith('zh');
  const downloadUrl = useBaseUrl('/download');
  const changelogUrl = useBaseUrl('/docs/reference/changelog');
  const previousVersionsUrl = useBaseUrl('/docs/reference/previous-versions');
  const flowMacScreenshotUrl = useBaseUrl('/img/beta-flow-macos.webp');
  const winMouseScreenshotUrl = useBaseUrl(isZhLocale ? '/img/beta-win-mouse-zh.webp' : '/img/beta-win-mouse-en.webp');
  const winFlowScreenshotUrl = useBaseUrl(isZhLocale ? '/img/beta-win-flow-zh.webp' : '/img/beta-win-flow-en.webp');
  const pageUrl = `${siteConfig.url}${useBaseUrl('/beta')}`;
  const ogImageUrl = `${siteConfig.url}/img/linguax-mouse.png`;

  const [winPreviewTab, setWinPreviewTab] = useState<'mouse' | 'flow'>('mouse');

  const pageTitle = translate({
    id: 'beta.meta.title',
    message: 'LinguaX Beta – Flow, Razer & Windows',
    description: 'Beta overview page SEO title (keep concise under 48 chars before site suffix)',
  });
  const pageDescription = translate({
    id: 'beta.meta.description',
    message: 'Preview LinguaX 6200 Beta for macOS and LinguaX for Windows: cross-device Flow mouse and clipboard sharing, Razer Basilisk V3 Pro controls, and one-click mouse host switching.',
    description: 'Beta overview page SEO description',
  });

  const { loading, error, releaseInfo, betaReleaseInfo, handleDownload } = useDownload();
  const betaEnabled = Boolean(siteConfig.customFields?.macOSBetaDownloadEnabled);
  const betaDownloadUrl = betaReleaseInfo?.downloadUrl;
  const betaVersion = betaReleaseInfo?.version;
  const betaSize = formatBytes(betaReleaseInfo?.fileSizeBytes);
  const betaDate = formatDate(betaReleaseInfo?.releaseDate);
  const hasActiveMacBeta = betaEnabled && Boolean(betaDownloadUrl);

  const windowsStoreUrl =
    typeof siteConfig.customFields?.windowsMicrosoftStoreUrl === 'string'
      ? siteConfig.customFields.windowsMicrosoftStoreUrl.trim()
      : '';

  const handleMacBetaDownloadClick = useCallback(() => {
    trackAppDownload({
      channel: 'beta',
      trigger: 'manual_button',
      source: resolveDownloadSource() || 'beta_page',
      version: betaVersion,
      fileUrl: betaDownloadUrl,
    });
  }, [betaDownloadUrl, betaVersion]);

  const handleMacStableFallbackClick = useCallback(async () => {
    const downloaded = await handleDownload();
    if (downloaded) {
      trackAppDownload({
        channel: 'stable',
        trigger: 'manual_button',
        source: resolveDownloadSource() || 'beta_page',
        version: releaseInfo?.version,
        fileUrl: releaseInfo?.downloadUrl,
      });
    }
  }, [handleDownload, releaseInfo]);

  const faqs = [
    {
      q: translate({
        id: 'beta.faq.q1',
        message: 'Does my existing LinguaX license work with Beta and Windows?',
      }),
      a: translate({
        id: 'beta.faq.a1',
        message: 'Yes. Existing LinguaX licenses and the 30-day free trial work on both macOS Beta builds and LinguaX for Windows. Your Lifetime license covers up to 3 devices across Mac and Windows.',
      }),
    },
    {
      q: translate({
        id: 'beta.faq.q2',
        message: 'How do I join or leave the macOS Beta channel?',
      }),
      a: translate({
        id: 'beta.faq.a2',
        message: 'Download the Beta build and replace LinguaX.app in /Applications — you will receive beta updates automatically via Sparkle. When the beta cycle graduates to a higher Stable build, LinguaX upgrades you back to Stable automatically. You can also roll back anytime from Previous Versions.',
      }),
    },
    {
      q: translate({
        id: 'beta.faq.q3',
        message: 'Will switching to Beta reset my mouse rules or macOS permissions?',
      }),
      a: translate({
        id: 'beta.faq.a3',
        message: 'No. Your rules live outside the app bundle, and every release is signed with the same Developer ID so macOS usually keeps Accessibility and Input Monitoring grants intact. We still recommend saving a quick Mouse → Export backup before trying a major beta.',
      }),
    },
    {
      q: translate({
        id: 'beta.faq.q4',
        message: 'Is Flow traffic sent to the cloud?',
      }),
      a: translate({
        id: 'beta.faq.a4',
        message: 'No. LinguaX Flow runs directly over your local network (LAN) with 6-digit numeric pairing confirmation and TLS 1.3 + AES-256-GCM encryption. Cursor movement, keystrokes, clipboard, and files stay strictly between your paired machines.',
      }),
    },
  ];

  return (
    <Layout title={pageTitle} description={pageDescription}>
      <StructuredData type="product" pagePath="/beta" pageName="Beta" />
      <FaqSchema faqs={faqs} />
      <Head>
        <link rel="canonical" href={pageUrl} />
        <meta
          name="keywords"
          content={translate({
            id: 'beta.meta.keywords',
            message: 'LinguaX Beta, LinguaX 6200, LinguaX Flow, Mac Windows shared mouse keyboard, LinguaX for Windows, Razer Basilisk V3 Pro macOS, switch mouse host Mac',
          })}
        />
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={pageDescription} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={pageUrl} />
        <meta property="og:image" content={ogImageUrl} />
        <meta name="twitter:title" content={pageTitle} />
        <meta name="twitter:description" content={pageDescription} />
        <meta name="twitter:image" content={ogImageUrl} />
      </Head>

      <main className="lx-page">
        {/* Hero & Dual-Platform Download */}
        <section className={styles.heroWrap}>
          <div className={styles.heroChipRow}>
            <span className={styles.betaPill}>
              <span className="lx-beta-chip-badge">Beta</span>
              <Translate id="beta.hero.eyebrow" description="Beta preview eyebrow label">
                macOS 6200 Series + Windows Companion
              </Translate>
            </span>
          </div>

          <h1 className={styles.heroTitle}>
            <Translate id="beta.hero.title.line1" description="Beta hero title line 1">
              One mouse across Mac &amp; Windows.
            </Translate>
            <span className={styles.heroAccent}>
              <Translate id="beta.hero.title.line2" description="Beta hero title line 2">
                Preview LinguaX Beta.
              </Translate>
            </span>
          </h1>

          <p className={styles.heroLead}>
            <Translate id="beta.hero.subtitle" description="Beta hero subtitle">
              Try upcoming LinguaX features early: cross-device Flow cursor &amp; clipboard sharing, our new native Windows app, Razer Basilisk V3 Pro hardware support, and one-click mouse host switching.
            </Translate>
          </p>

          <div className={styles.downloadGrid}>
            {/* macOS Beta Card */}
            <div className={`${styles.platformCard} ${styles.platformCardPrimary}`}>
              <div>
                <div className={styles.platformHeader}>
                  <div className={styles.platformTitleGroup}>
                    <span className={styles.platformIcon} aria-hidden="true">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.96 6.32c.68-.83 1.14-1.98 1.01-3.12-.98.04-2.16.65-2.86 1.48-.63.72-1.18 1.89-1.03 3.01 1.09.08 2.2-.55 2.88-1.37z" />
                      </svg>
                    </span>
                    <div>
                      <h2 className={styles.platformName}>
                        <Translate id="beta.download.mac.title" description="macOS Beta card title">
                          LinguaX for macOS (Beta)
                        </Translate>
                      </h2>
                      <p className={styles.platformReq}>
                        <Translate id="beta.download.mac.req" description="macOS Beta system requirements">
                          macOS 13+ · Apple Silicon &amp; Intel · Signed &amp; Notarized
                        </Translate>
                      </p>
                    </div>
                  </div>
                  <span className={`${styles.statusBadge} ${hasActiveMacBeta ? styles.statusLive : styles.statusSoon}`}>
                    {hasActiveMacBeta ? (
                      betaVersion ? `v${betaVersion}` : (
                        <Translate id="beta.download.mac.statusLive" description="Active beta badge">Live Beta</Translate>
                      )
                    ) : (
                      <Translate id="beta.download.mac.statusGraduated" description="No newer beta badge">Synced to Stable</Translate>
                    )}
                  </span>
                </div>

                <p className={styles.platformMeta} style={{ marginTop: 12 }}>
                  {loading ? (
                    <Translate id="beta.download.mac.loading" description="Checking latest beta feed">
                      Checking the latest signed Beta release from Sparkle feed…
                    </Translate>
                  ) : hasActiveMacBeta ? (
                    <Translate
                      id="beta.download.mac.metaActive"
                      description="Active beta metadata text"
                      values={{
                        details: [betaDate, betaSize].filter(Boolean).join(' · ') || 'Direct .zip',
                      }}
                    >
                      {'Latest pre-release ({details}). Automatically receives Beta updates and graduates cleanly to Stable.'}
                    </Translate>
                  ) : (
                    <Translate
                      id="beta.download.mac.metaIdle"
                      description="Idle beta metadata text when beta graduated or before 6200 publishes"
                      values={{
                        stableVersion: releaseInfo?.version ? `v${releaseInfo.version}` : 'Stable',
                      }}
                    >
                      {'No newer macOS Beta is currently ahead of Stable ({stableVersion}). Once 6200 Beta is published to the feed, the direct download activates here automatically.'}
                    </Translate>
                  )}
                </p>
              </div>

              <div className={styles.platformActions}>
                {hasActiveMacBeta && betaDownloadUrl ? (
                  <a
                    className="lx-btn lx-btn-primary"
                    href={betaDownloadUrl}
                    download
                    onClick={handleMacBetaDownloadClick}
                  >
                    <Translate id="beta.download.mac.ctaBeta" description="Download macOS Beta button">
                      Download macOS Beta
                    </Translate>
                  </a>
                ) : (
                  <button
                    className="lx-btn lx-btn-primary"
                    type="button"
                    onClick={handleMacStableFallbackClick}
                    disabled={loading}
                  >
                    <Translate id="beta.download.mac.ctaStable" description="Download latest stable fallback button">
                      Download Latest Stable
                    </Translate>
                  </button>
                )}
                <a className="lx-btn lx-btn-ghost" href={changelogUrl}>
                  <Translate id="beta.download.mac.changelog" description="View changelog button">
                    Changelog
                  </Translate>
                </a>
              </div>
              {error ? <p className="lx-inline-error" style={{ margin: 0 }}>{error}</p> : null}
            </div>

            {/* Windows Microsoft Store Card */}
            <div className={styles.platformCard}>
              <div>
                <div className={styles.platformHeader}>
                  <div className={styles.platformTitleGroup}>
                    <span className={styles.platformIcon} aria-hidden="true">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M2 3.5L10.8 2.3V11.3H2V3.5ZM12 2.1L22 0.7V11.3H12V2.1ZM2 12.5H10.8V21.5L2 20.3V12.5ZM12 12.5H22V23.1L12 21.7V12.5Z" />
                      </svg>
                    </span>
                    <div>
                      <h2 className={styles.platformName}>
                        <Translate id="beta.download.win.title" description="Windows card title">
                          LinguaX for Windows
                        </Translate>
                      </h2>
                      <p className={styles.platformReq}>
                        <Translate id="beta.download.win.req" description="Windows system requirements">
                          Windows 10 (22H2+) / Windows 11 · Microsoft Store (MSIX)
                        </Translate>
                      </p>
                    </div>
                  </div>
                  <span className={`${styles.statusBadge} ${windowsStoreUrl ? styles.statusLive : styles.statusSoon}`}>
                    {windowsStoreUrl ? (
                      <Translate id="beta.download.win.statusLive" description="Windows store live badge">
                        Microsoft Store
                      </Translate>
                    ) : (
                      <Translate id="beta.download.win.statusSoon" description="Windows store coming soon badge">
                        Coming Soon
                      </Translate>
                    )}
                  </span>
                </div>

                <p className={styles.platformMeta} style={{ marginTop: 12 }}>
                  {windowsStoreUrl ? (
                    <Translate id="beta.download.win.metaLive" description="Windows store live description">
                      Install directly from Microsoft Store with automatic updates. Pair with macOS 6200 Beta for Mac ↔ Windows Flow and 120Hz smooth scrolling.
                    </Translate>
                  ) : (
                    <Translate id="beta.download.win.metaSoon" description="Windows store placeholder description">
                      Native Windows 10/11 client with 120Hz smooth scrolling, native peripheral controls, and Mac ↔ Windows Flow. Publishing on Microsoft Store soon — this button will go live once Store review completes.
                    </Translate>
                  )}
                </p>
              </div>

              <div className={styles.platformActions}>
                {windowsStoreUrl ? (
                  <a
                    className={`lx-btn lx-btn-primary ${styles.storeLiveBtn}`}
                    href={windowsStoreUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Translate id="beta.download.win.ctaLive" description="Open Microsoft Store CTA">
                      Get on Microsoft Store ↗
                    </Translate>
                  </a>
                ) : (
                  <span className={styles.storePlaceholderBtn} aria-disabled="true">
                    <Translate id="beta.download.win.ctaSoon" description="Microsoft Store coming soon placeholder">
                      Microsoft Store · Publishing Soon
                    </Translate>
                  </span>
                )}
              </div>
            </div>
          </div>

          <div className={styles.heroSubLinks}>
            <a href={downloadUrl}>
              <Translate id="beta.hero.linkStable" description="Back to stable download link">
                Prefer Stable release? Go to /download
              </Translate>
            </a>
            <span aria-hidden="true">·</span>
            <a href={previousVersionsUrl}>
              <Translate id="beta.hero.linkArchive" description="Link to previous versions and downgrade guide">
                Previous versions &amp; rollback guide
              </Translate>
            </a>
          </div>
        </section>

        {/* Feature 1: LinguaX Flow */}
        <section className={styles.section}>
          <div className={styles.sectionHeader}>
            <span className={styles.sectionEyebrow}>
              <Translate id="beta.flow.eyebrow" description="Flow section eyebrow">
                Flagship in 6200
              </Translate>
            </span>
            <h2 className={styles.sectionTitle}>
              <Translate id="beta.flow.title" description="Flow section title">
                LinguaX Flow: Seamless Mac ↔ Windows Control
              </Translate>
            </h2>
            <p className={styles.sectionDesc}>
              <Translate id="beta.flow.desc" description="Flow section subtitle">
                Move your cursor past the edge of one screen to control up to 4 Mac and Windows computers with one keyboard and mouse — plus instant clipboard and file sharing over LAN.
              </Translate>
            </p>
          </div>

          <div className={styles.featureBand}>
            <div className={styles.featureCopy}>
              <h3>
                <Translate id="beta.flow.cardTitle" description="Flow feature heading">
                  Edge crossing, encrypted LAN speed, zero cloud relay
                </Translate>
              </h3>
              <p>
                <Translate id="beta.flow.cardDesc" description="Flow feature description">
                  Arrange your screens in any direction around your Mac, pair in one click with a 6-digit confirmation code, and copy-paste text, images, or files right across operating systems.
                </Translate>
              </p>
              <ul className={styles.bulletList}>
                <li>
                  <Translate id="beta.flow.bullet1" description="Flow bullet 1">
                    4-device spatial drag-and-drop canvas (Top / Bottom / Left / Right) with live RTT latency readout
                  </Translate>
                </li>
                <li>
                  <Translate id="beta.flow.bullet2" description="Flow bullet 2">
                    Zero-typing 6-digit pairing over LAN, secured by TLS 1.3 + AES-256-GCM UDP fast-path
                  </Translate>
                </li>
                <li>
                  <Translate id="beta.flow.bullet3" description="Flow bullet 3">
                    Real-time text &amp; image clipboard sync, plus on-demand LAN file streaming on paste
                  </Translate>
                </li>
                <li>
                  <Translate id="beta.flow.bullet4" description="Flow bullet 4">
                    Smart Command ↔ Ctrl mapping between Mac and Windows, with instant local takeover and ⌃⌥⇧Esc emergency return
                  </Translate>
                </li>
              </ul>
            </div>

            <div className={styles.mediaStack}>
              <FlowCrossScreenDemo />
              <figure className={styles.screenshotFrame} style={{ margin: 0 }}>
                <img
                  className={styles.screenshotImg}
                  src={flowMacScreenshotUrl}
                  alt={translate({
                    id: 'beta.flow.macShotAlt',
                    message: 'LinguaX 6200 Beta on macOS showing Flow connected to a Windows PC at 8.4ms latency',
                  })}
                  loading="lazy"
                />
                <figcaption className={styles.screenshotCaption}>
                  <span>
                    <Translate id="beta.flow.macShotCaption" description="macOS Flow real screenshot caption">
                      Real macOS 6200 screenshot — live Mac ↔ Windows Flow connection
                    </Translate>
                  </span>
                </figcaption>
              </figure>
            </div>
          </div>
        </section>

        {/* Feature 2: LinguaX for Windows */}
        <section className={styles.section}>
          <div className={`${styles.featureBand} ${styles.featureBandReverse}`}>
            <div>
              <div className={styles.previewTabs} role="tablist" aria-label="Windows preview views">
                <button
                  type="button"
                  role="tab"
                  aria-selected={winPreviewTab === 'mouse'}
                  className={`${styles.previewTab} ${winPreviewTab === 'mouse' ? styles.previewTabActive : ''}`}
                  onClick={() => setWinPreviewTab('mouse')}
                >
                  <Translate id="beta.win.tabMouse" description="Windows Mouse+ preview tab">
                    Mouse+ &amp; Gestures
                  </Translate>
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={winPreviewTab === 'flow'}
                  className={`${styles.previewTab} ${winPreviewTab === 'flow' ? styles.previewTabActive : ''}`}
                  onClick={() => setWinPreviewTab('flow')}
                >
                  <Translate id="beta.win.tabFlow" description="Windows Flow preview tab">
                    Flow Cross-Screen
                  </Translate>
                </button>
              </div>
              <figure className={styles.screenshotFrame} style={{ margin: 0 }}>
                <img
                  className={styles.screenshotImg}
                  src={winPreviewTab === 'mouse' ? winMouseScreenshotUrl : winFlowScreenshotUrl}
                  alt={
                    winPreviewTab === 'mouse'
                      ? translate({
                          id: 'beta.win.mouseShotAlt',
                          message: 'LinguaX for Windows showing MX Master 3S button mapping, DPI, and 120Hz smooth scrolling',
                        })
                      : translate({
                          id: 'beta.win.flowShotAlt',
                          message: 'LinguaX for Windows Flow view paired with macOS over encrypted TLS 1.3 LAN link',
                        })
                  }
                  loading="lazy"
                />
                <figcaption className={styles.screenshotCaption}>
                  <span>
                    {winPreviewTab === 'mouse' ? (
                      <Translate id="beta.win.mouseShotCaption" description="Windows Mouse+ screenshot caption">
                        LinguaX for Windows — 1:1 desktop design with macOS
                      </Translate>
                    ) : (
                      <Translate id="beta.win.flowShotCaption" description="Windows Flow screenshot caption">
                        LinguaX for Windows — Flow paired directly with macOS
                      </Translate>
                    )}
                  </span>
                </figcaption>
              </figure>
            </div>

            <div className={styles.featureCopy}>
              <span className={styles.sectionEyebrow}>
                <Translate id="beta.win.eyebrow" description="Windows section eyebrow">
                  New Platform
                </Translate>
              </span>
              <h3>
                <Translate id="beta.win.title" description="Windows section heading">
                  LinguaX for Windows (10 / 11)
                </Translate>
              </h3>
              <p>
                <Translate id="beta.win.desc" description="Windows section description">
                  Built natively in C++20 and WinUI for low-latency input on Windows 10 (22H2+) and Windows 11, keeping the exact same clean layout and muscle memory you use on Mac.
                </Translate>
              </p>
              <ul className={styles.bulletList}>
                <li>
                  <Translate id="beta.win.bullet1" description="Windows bullet 1">
                    120Hz native smooth scrolling with automatic passthrough in fullscreen videos and games
                  </Translate>
                </li>
                <li>
                  <Translate id="beta.win.bullet2" description="Windows bullet 2">
                    Per-app mouse button remapping, 4-way directional drags, gesture tester, and on-screen action HUD
                  </Translate>
                </li>
                <li>
                  <Translate id="beta.win.bullet3" description="Windows bullet 3">
                    Battery, DPI, and extra-button controls for compatible wireless and wired mice (including MX Master 4 &amp; G-series)
                  </Translate>
                </li>
                <li>
                  <Translate id="beta.win.bullet4" description="Windows bullet 4">
                    Distributes via Microsoft Store (MSIX) and shares your LinguaX license ecosystem
                  </Translate>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* Feature 3 & 4: Razer & Multi-Host Switching */}
        <section className={styles.section}>
          <div className={styles.sectionHeader}>
            <span className={styles.sectionEyebrow}>
              <Translate id="beta.hardware.eyebrow" description="Hardware upgrades eyebrow">
                Hardware Upgrades
              </Translate>
            </span>
            <h2 className={styles.sectionTitle}>
              <Translate id="beta.hardware.title" description="Hardware upgrades title">
                Native Razer Controls &amp; Multi-Host Switching
              </Translate>
            </h2>
          </div>

          <div className={styles.hardwareGrid}>
            {/* Razer Card */}
            <div className={styles.hardwareCard}>
              <div className={styles.hardwareVisual} aria-hidden="true">
                <div className={styles.hwTopRow}>
                  <span className={styles.hwModelName}>Razer Basilisk V3 Pro</span>
                  <span className={styles.hwBatteryPill}>84% · USB / 2.4G / BLE</span>
                </div>
                <div className={styles.dpiTrackWrap}>
                  <div className={styles.dpiLabelRow}>
                    <span>DPI (100 – 30,000)</span>
                    <span>1,600 DPI</span>
                  </div>
                  <div className={styles.dpiTrack}>
                    <div className={styles.dpiFill} />
                  </div>
                </div>
                <div className={styles.hwChips}>
                  <span className={styles.hwChip}>
                    <Translate id="beta.razer.chipClutch" description="Razer thumb clutch chip">Thumb Clutch</Translate>
                  </span>
                  <span className={styles.hwChip}>
                    <Translate id="beta.razer.chipDpi" description="Razer DPI keys chip">DPI Up / Down</Translate>
                  </span>
                  <span className={styles.hwChip}>
                    <Translate id="beta.razer.chipScroll" description="Razer scroll mode chip">Scroll Mode</Translate>
                  </span>
                  <span className={styles.hwChip}>
                    <Translate id="beta.razer.chipNoSynapse" description="No Synapse needed chip">No Synapse Needed</Translate>
                  </span>
                </div>
              </div>

              <div className={styles.featureCopy}>
                <h3>
                  <Translate id="beta.razer.title" description="Razer card title">
                    Razer Mouse Support (Basilisk V3 Pro)
                  </Translate>
                </h3>
                <p>
                  <Translate id="beta.razer.desc" description="Razer card description">
                    Control supported Razer hardware directly on macOS without installing Razer Synapse. Starting with Razer Basilisk V3 Pro over wired USB, 2.4G wireless receiver, and Bluetooth LE.
                  </Translate>
                </p>
                <ul className={styles.bulletList}>
                  <li>
                    <Translate id="beta.razer.bullet1" description="Razer bullet 1">
                      Live battery &amp; charging telemetry plus real-time DPI control (100–30,000, step 50)
                    </Translate>
                  </li>
                  <li>
                    <Translate id="beta.razer.bullet2" description="Razer bullet 2">
                      Capture and remap extra USB/2.4G buttons including the multi-function thumb paddle, DPI keys, and scroll-mode toggle
                    </Translate>
                  </li>
                </ul>
              </div>
            </div>

            {/* Multi-Host Switching Card */}
            <div className={styles.hardwareCard}>
              <div className={styles.hardwareVisual} aria-hidden="true">
                <div className={styles.hwTopRow}>
                  <span className={styles.hwModelName}>
                    <Translate id="beta.hostswitch.visualTitle" description="Multi-host switching visual card title">
                      Multi-Host Switching
                    </Translate>
                  </span>
                  <span className={styles.hwBatteryPill}>
                    <Translate id="beta.hostswitch.visualBadge" description="Event-driven BLE badge">
                      Event-Driven BLE
                    </Translate>
                  </span>
                </div>
                <div className={styles.hostSlots}>
                  <div className={`${styles.hostSlot} ${styles.hostSlotActive}`}>
                    <span className={styles.hostNumber}>1</span>
                    <span className={styles.hostLabel}>MacBook</span>
                    <span className={styles.hostSub}>
                      <Translate id="beta.hostswitch.slotActive" description="Active host slot label">Active</Translate>
                    </span>
                  </div>
                  <div className={styles.hostSlot}>
                    <span className={styles.hostNumber}>2</span>
                    <span className={styles.hostLabel}>Windows PC</span>
                    <span className={styles.hostSub}>
                      <Translate id="beta.hostswitch.slotAction" description="One-click action host slot label">1-Click Action</Translate>
                    </span>
                  </div>
                  <div className={styles.hostSlot}>
                    <span className={styles.hostNumber}>3</span>
                    <span className={styles.hostLabel}>iPad / Desk</span>
                    <span className={styles.hostSub}>
                      <Translate id="beta.hostswitch.slotReady" description="Ready host slot label">Ready</Translate>
                    </span>
                  </div>
                </div>
              </div>

              <div className={styles.featureCopy}>
                <h3>
                  <Translate id="beta.hostswitch.title" description="Multi-host switching card title">
                    One-Click Host Switching &amp; Faster BLE Wake
                  </Translate>
                </h3>
                <p>
                  <Translate id="beta.hostswitch.desc" description="Multi-host switching card description">
                    Switch paired wireless hosts on compatible multi-device mice straight from a button or gesture — no more flipping your mouse upside down — paired with an event-driven Bluetooth engine.
                  </Translate>
                </p>
                <ul className={styles.bulletList}>
                  <li>
                    <Translate id="beta.hostswitch.bullet1" description="Host switching bullet 1">
                      Bind host-channel switching directly to any button click, hold, or directional drag on supported multi-host mice
                    </Translate>
                  </li>
                  <li>
                    <Translate id="beta.hostswitch.bullet2" description="Host switching bullet 2">
                      Event-driven CoreBluetooth capability probing for faster, more reliable DPI &amp; wheel recovery after Mac wake
                    </Translate>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* 6100 vs 6200 Comparison */}
        <section className={styles.section}>
          <div className={styles.sectionHeader}>
            <span className={styles.sectionEyebrow}>
              <Translate id="beta.compare.eyebrow" description="Comparison section eyebrow">
                What Changed
              </Translate>
            </span>
            <h2 className={styles.sectionTitle}>
              <Translate id="beta.compare.title" description="Comparison section title">
                6100 Stable vs 6200 Beta + Windows
              </Translate>
            </h2>
          </div>

          <div className={styles.compareWrap}>
            <table className={styles.compareTable}>
              <thead>
                <tr>
                  <th>
                    <Translate id="beta.compare.colFeature" description="Comparison table column 1">
                      Capability
                    </Translate>
                  </th>
                  <th>
                    <Translate id="beta.compare.col6100" description="Comparison table column 2">
                      6100 (Stable)
                    </Translate>
                  </th>
                  <th className={styles.compareHighlightCol}>
                    <Translate id="beta.compare.col6200" description="Comparison table column 3">
                      6200 Beta + Windows
                    </Translate>
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className={styles.compareFeatureCell}>
                    <Translate id="beta.compare.rowFlow" description="Flow comparison row label">
                      Cross-Device Flow
                    </Translate>
                  </td>
                  <td>
                    <Translate id="beta.compare.rowFlow6100" description="Flow in 6100">
                      Single Mac only
                    </Translate>
                  </td>
                  <td className={styles.compareHighlightCol}>
                    <span className={styles.compareTagNew}>New</span>
                    <Translate id="beta.compare.rowFlow6200" description="Flow in 6200">
                      Mac ↔ Mac &amp; Mac ↔ Windows (up to 4 screens), edge switching, clipboard &amp; file streaming over encrypted LAN
                    </Translate>
                  </td>
                </tr>
                <tr>
                  <td className={styles.compareFeatureCell}>
                    <Translate id="beta.compare.rowWin" description="Windows comparison row label">
                      Windows Client
                    </Translate>
                  </td>
                  <td>
                    <Translate id="beta.compare.rowWin6100" description="Windows in 6100">
                      macOS only
                    </Translate>
                  </td>
                  <td className={styles.compareHighlightCol}>
                    <span className={styles.compareTagNew}>New</span>
                    <Translate id="beta.compare.rowWin6200" description="Windows in 6200">
                      Native Windows 10 (22H2+) / 11 app via Microsoft Store with 120Hz smooth scroll, Mouse+, device telemetry, and Flow
                    </Translate>
                  </td>
                </tr>
                <tr>
                  <td className={styles.compareFeatureCell}>
                    <Translate id="beta.compare.rowRazer" description="Razer comparison row label">
                      Razer Hardware
                    </Translate>
                  </td>
                  <td>
                    <Translate id="beta.compare.rowRazer6100" description="Razer in 6100">
                      Generic mouse controls only
                    </Translate>
                  </td>
                  <td className={styles.compareHighlightCol}>
                    <span className={styles.compareTagNew}>New</span>
                    <Translate id="beta.compare.rowRazer6200" description="Razer in 6200">
                      Basilisk V3 Pro battery, live DPI (100–30,000), and USB/2.4G special button remapping without Synapse
                    </Translate>
                  </td>
                </tr>
                <tr>
                  <td className={styles.compareFeatureCell}>
                    <Translate id="beta.compare.rowHostSwitch" description="Multi-host switching comparison row label">
                      Multi-Host Switching &amp; BLE
                    </Translate>
                  </td>
                  <td>
                    <Translate id="beta.compare.rowHostSwitch6100" description="Host switching in 6100">
                      DPI, wheel &amp; gesture support; no host-switch action
                    </Translate>
                  </td>
                  <td className={styles.compareHighlightCol}>
                    <span className={styles.compareTagNew}>New</span>
                    <Translate id="beta.compare.rowHostSwitch6200" description="Host switching in 6200">
                      Bind wireless host switching to any button/gesture + event-driven BLE probing &amp; wake DPI recovery
                    </Translate>
                  </td>
                </tr>
                <tr>
                  <td className={styles.compareFeatureCell}>
                    <Translate id="beta.compare.rowCore" description="Core features comparison row label">
                      Mouse+, Shortcuts, Input &amp; AIx
                    </Translate>
                  </td>
                  <td>
                    <Translate id="beta.compare.rowCore6100" description="Core features in 6100">
                      Full macOS suite included
                    </Translate>
                  </td>
                  <td className={styles.compareHighlightCol}>
                    <Translate id="beta.compare.rowCore6200" description="Core features in 6200">
                      Everything in 6100 included and compatible with your existing rules &amp; license
                    </Translate>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* Safe Testing & Feedback */}
        <section className={styles.section}>
          <div className={styles.sectionHeader}>
            <span className={styles.sectionEyebrow}>
              <Translate id="beta.guide.eyebrow" description="Beta workflow eyebrow">
                How Beta Works
              </Translate>
            </span>
            <h2 className={styles.sectionTitle}>
              <Translate id="beta.guide.title" description="Beta workflow title">
                Safe to Try, Effortless to Roll Back
              </Translate>
            </h2>
          </div>

          <div className={styles.stepsGrid}>
            <div className={styles.stepCard}>
              <span className={styles.stepIndex}>1</span>
              <h3>
                <Translate id="beta.guide.step1Title" description="Beta step 1 title">
                  Back up &amp; replace app
                </Translate>
              </h3>
              <p>
                <Translate id="beta.guide.step1Desc" description="Beta step 1 description">
                  Save a quick Mouse → Export backup, quit LinguaX, and drag the Beta LinguaX.app into /Applications. Your license and permissions stay intact.
                </Translate>
              </p>
            </div>
            <div className={styles.stepCard}>
              <span className={styles.stepIndex}>2</span>
              <h3>
                <Translate id="beta.guide.step2Title" description="Beta step 2 title">
                  Auto-graduate to Stable
                </Translate>
              </h3>
              <p>
                <Translate id="beta.guide.step2Desc" description="Beta step 2 description">
                  While on Beta, Sparkle keeps you up to date with new preview builds. Once the final Stable release ships, you automatically upgrade back to Stable.
                </Translate>
              </p>
            </div>
            <div className={styles.stepCard}>
              <span className={styles.stepIndex}>3</span>
              <h3>
                <Translate id="beta.guide.step3Title" description="Beta step 3 title">
                  1-minute rollback anytime
                </Translate>
              </h3>
              <p>
                <Translate id="beta.guide.step3Desc" description="Beta step 3 description">
                  Hit a rough edge? Download any signed Stable build from Previous Versions and replace the app without losing settings.
                </Translate>{' '}
                <a href={previousVersionsUrl}>
                  <Translate id="beta.guide.step3Link" description="Link to previous versions">
                    Rollback guide →
                  </Translate>
                </a>
              </p>
            </div>
          </div>

          <div className={styles.feedbackBanner}>
            <div className={styles.feedbackText}>
              <h3>
                <Translate id="beta.feedback.title" description="Beta feedback reward title">
                  Spotted a bug? Earn a 1-year license.
                </Translate>
              </h3>
              <p>
                <Translate id="beta.feedback.desc" description="Beta feedback instructions">
                  Open General → Support → Diagnostics Center to export a diagnostic bundle and email it to hello@linguax.app. I read every report personally, and accepted bug fixes earn a 1-year LinguaX license.
                </Translate>
              </p>
            </div>
            <a className="lx-btn lx-btn-primary" href="mailto:hello@linguax.app?subject=LinguaX%20Beta%20Feedback">
              <Translate id="beta.feedback.cta" description="Email beta feedback button">
                Send Beta Feedback
              </Translate>
            </a>
          </div>
        </section>

        {/* FAQ */}
        <section className={styles.section}>
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>
              <Translate id="beta.faq.title" description="Beta FAQ section heading">
                Beta FAQ
              </Translate>
            </h2>
          </div>

          <div className={styles.faqList}>
            {faqs.map((item) => (
              <details key={item.q} className={styles.faqItem}>
                <summary>{item.q}</summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>
        </section>
      </main>
    </Layout>
  );
}
