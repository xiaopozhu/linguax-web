import type { ReactNode } from 'react';
import Translate, { translate } from '@docusaurus/Translate';
import Layout from '@theme/Layout';
import ThemedImage from '@theme/ThemedImage';
import Head from '@docusaurus/Head';
import useBaseUrl from '@docusaurus/useBaseUrl';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import { useDownload } from '@site/src/hooks/useDownload';
import { trackDownloadCtaClick } from '@site/src/utils/analytics';
import StructuredData from '@site/src/components/StructuredData';
import LazyVideo from '@site/src/components/LazyVideo';
import '@site/src/css/landing.css';

export default function Home(): ReactNode {
  const { siteConfig, i18n } = useDocusaurusContext();
  const isZhLocale = i18n.currentLocale.startsWith('zh');
  const pricingUrl = useBaseUrl('/pricing');
  const downloadUrl = useBaseUrl('/download');
  const betaPageUrl = useBaseUrl('/beta');
  const windowsStoreUrl =
    typeof siteConfig.customFields?.windowsMicrosoftStoreUrl === 'string'
      ? siteConfig.customFields.windowsMicrosoftStoreUrl.trim()
      : '';
  const winMouseImageUrl = useBaseUrl(isZhLocale ? '/img/beta-win-mouse-zh.webp' : '/img/beta-win-mouse-en.webp');
  const winFlowImageUrl = useBaseUrl(isZhLocale ? '/img/beta-win-flow-zh.webp' : '/img/beta-win-flow-en.webp');
  const betaPreviewImageUrl = useBaseUrl('/img/linguax-mouse.png');
  const betaPreviewDarkImageUrl = useBaseUrl('/img/linguax-mouse-dark.png');
  const pushToTalkGuideUrl = useBaseUrl('/docs/push-to-talk/push-to-talk-voice-typing-mac');
  const smoothScrollGuideUrl = useBaseUrl('/docs/mouse-plus/recipes/fix-choppy-mouse-scrolling-macos');
  const sideButtonGuideUrl = useBaseUrl('/docs/mouse-plus/recipes/map-mouse-side-buttons-macos');
  const logiAlternativeGuideUrl = useBaseUrl('/docs/comparisons/logi-options-plus-alternative-macos');
  const inputAutomationGuideUrl = useBaseUrl('/docs/input-source/auto-switch-input-source-app-domain-mac');
  const pageUrl = `${siteConfig.url}${useBaseUrl('/')}`;
  const pageTitle = translate({
    id: 'landing.home.meta.title',
    message: 'LinguaX: Mac Mouse Enhancement & Input Automation',
    description: 'Home page title'
  });
  const pageDescription = translate({
    id: 'landing.home.meta.description',
    message: 'Smooth scrolling, side-button mapping, push-to-talk, and auto input switching for any mouse on macOS — no Logi Options+. 30-day free trial, $9.9 lifetime.',
    description: 'Home page description'
  });
  const { betaReleaseInfo } = useDownload();
  const betaEnabled = Boolean(siteConfig.customFields?.macOSBetaDownloadEnabled);
  const hasLiveBeta = Boolean(betaEnabled && betaReleaseInfo?.downloadUrl);
  const testimonials = [
    {
      name: 'Ethan L.',
      quote: translate({
        id: 'landing.home.testimonials.quote1',
        message: 'Using an MX Master 3S. Smooth scrolling was the main reason I tried it, but the per-app button mappings made me keep it.',
        description: 'First testimonial quote'
      })
    },
    {
      name: 'Claire W.',
      quote: translate({
        id: 'landing.home.testimonials.quote2',
        message: 'Set my side button to push-to-talk. Took a minute to configure and now I use it every day.',
        description: 'Second testimonial quote'
      })
    },
    {
      name: 'Jason Chen',
      quote: translate({
        id: 'landing.home.testimonials.quote3',
        message: 'Finally stopped manually switching input sources between my editor and WeChat. Small thing, huge difference.',
        description: 'Third testimonial quote'
      })
    },
    {
      name: 'Mika T.',
      quote: translate({
        id: 'landing.home.testimonials.quote4',
        message: 'I only needed smoother scrolling with my cheap Bluetooth mouse. This does the job without much setup.',
        description: 'Fourth testimonial quote'
      })
    },
    {
      name: 'Alex R.',
      quote: translate({
        id: 'landing.home.testimonials.quote5',
        message: 'Having different side-button actions in Finder and my browser is really useful. The settings took a little exploring.',
        description: 'Fifth testimonial quote'
      })
    },
    {
      name: 'Nora Lin',
      quote: translate({
        id: 'landing.home.testimonials.quote6',
        message: 'Tried it for the mouse features, stayed for the automatic language switching. Pretty handy when working in two languages.',
        description: 'Sixth testimonial quote'
      })
    }
  ];

  return (
    <Layout
      title={pageTitle}
      description={pageDescription}
    >
      <StructuredData type="website" pagePath="/" pageName="Home" />
      <Head>
        <link rel="canonical" href={pageUrl} />
        <meta
          name="keywords"
          content={translate({
            id: 'landing.home.meta.keywords',
            message: 'LinguaX, macOS mouse enhancement, smooth scrolling macOS, mouse gesture mapping, mouse side button remap Mac, push to talk mac, push to talk voice typing, app-specific mouse behavior, input source automation, domain input switching'
          })}
        />
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={pageDescription} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={pageUrl} />
        <meta property="og:image" content={`${siteConfig.url}/img/linguax-mouse.png`} />
        <meta name="twitter:title" content={pageTitle} />
        <meta name="twitter:description" content={pageDescription} />
        <meta name="twitter:image" content={`${siteConfig.url}/img/linguax-mouse.png`} />
      </Head>
      <main className="lx-page">
        <section className="lx-hero lx-home-hero lx-reveal">
          <div className="lx-hero-copy">
            <div className="lx-chip">
              <Translate id="landing.home.hero.chip" description="Home hero chip">macOS 13+ · Windows 10/11 (Microsoft Store) · Native app</Translate>
            </div>
            <h1>
              <Translate id="landing.home.hero.title.line1" description="Home hero title line1">Your third-party mouse.</Translate>
              <br />
              <span className="highlight">
                <Translate id="landing.home.hero.title.line2" description="Home hero title line2">Finally at home on macOS.</Translate>
              </span>
            </h1>
            <p>
              <Translate id="landing.home.hero.description" description="Home hero description">
                LinguaX is a native utility for macOS and Windows — smooth scrolling, button and gesture mapping, encrypted LAN Mac ↔ Windows Flow, push-to-talk voice input, and automatic input-source switching.
              </Translate>
            </p>
            <div className="lx-actions">
              <a
                className="lx-btn lx-btn-primary lx-btn-platform"
                href={downloadUrl}
                onClick={() => trackDownloadCtaClick({ source: 'home_hero', placement: 'home_hero' })}
              >
                <svg className="lx-btn-icon lx-btn-icon-apple" width="15" height="15" viewBox="3.5 2.2 17 18.2" fill="currentColor" aria-hidden="true">
                  <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.96 6.32c.68-.83 1.14-1.98 1.01-3.12-.98.04-2.16.65-2.86 1.48-.63.72-1.18 1.89-1.03 3.01 1.09.08 2.2-.55 2.88-1.37z" />
                </svg>
                <Translate id="landing.home.cta.download" description="Home download cta">Download for macOS</Translate>
              </a>
              {windowsStoreUrl ? (
                <a
                  className="lx-btn lx-btn-ghost lx-btn-win"
                  href={windowsStoreUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackDownloadCtaClick({ source: 'home_hero_windows', placement: 'home_hero_windows' })}
                >
                  <svg className="lx-btn-icon" width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M2 3.5L10.8 2.3V11.3H2V3.5ZM12 2.1L22 0.7V11.3H12V2.1ZM2 12.5H10.8V21.5L2 20.3V12.5ZM12 12.5H22V23.1L12 21.7V12.5Z" />
                  </svg>
                  <Translate id="landing.home.cta.windows" description="Home Windows Microsoft Store CTA">
                    Windows Store ↗
                  </Translate>
                </a>
              ) : null}
              {betaEnabled ? (
                <a
                  className="lx-btn lx-btn-ghost lx-btn-beta"
                  href={betaPageUrl}
                  data-beta-live={hasLiveBeta ? 'true' : 'false'}
                  onClick={() => trackDownloadCtaClick({ source: 'home_hero_beta', placement: 'home_hero_beta' })}
                >
                  <Translate id="landing.home.cta.beta" description="Home beta preview button next to primary download">
                    Try Flow &amp; Win
                  </Translate>
                  <span className="lx-beta-chip-badge">Beta</span>
                </a>
              ) : null}
            </div>
            <div className="lx-note">
              <div className="lx-home-trial-note">
                <Translate id="landing.home.note.trial" description="Home free trial reassurance">30-day free trial · No account or credit card required</Translate>
              </div>
              <div className="lx-home-price-note">
                <Translate id="landing.home.note" description="Home note">$9.9 one-time purchase after trial · 3 devices across Mac &amp; Windows · No subscription</Translate>
              </div>
            </div>
          </div>
          <div className="lx-hero-media">
            <ThemedImage
              width={992}
              height={696}
              className="lx-hero-beta-preview"
              alt={translate({
                id: 'landing.home.hero.betaPreview.alt',
                message: 'LinguaX window with mouse gestures, button actions, and scrolling controls',
                description: 'Alt text for the LinguaX beta window preview',
              })}
              sources={{
                light: betaPreviewImageUrl,
                dark: betaPreviewDarkImageUrl,
              }}
            />
          </div>
          <div className="lx-hero-details">
            <div className="lx-feature-pills">
              <span className="lx-pill lx-pill-active">
                🖱 <Translate id="landing.home.pills.mouse" description="Home pill mouse">Mouse+ Enhancement</Translate>
              </span>
              <span className="lx-pill lx-pill-active">
                🔀 <Translate id="landing.home.pills.flow" description="Home pill Mac and Windows Flow">Mac ↔ Windows Flow</Translate>
              </span>
              <span className="lx-pill">
                🎙 <Translate id="landing.home.pills.ptt" description="Home pill ptt">Push-to-Talk Voice</Translate>
              </span>
              <span className="lx-pill">
                ⌨️ <Translate id="landing.home.pills.input" description="Home pill input">Input Source Automation</Translate>
              </span>
            </div>
            <div className="lx-trust-line">
              <span>🪶 <Translate id="landing.home.trustline.size" description="Home trust line size">~10MB native</Translate></span>
              <span className="lx-trust-line-dot">·</span>
              <span>👤 <Translate id="landing.home.trustline.account" description="Home trust line account">No account</Translate></span>
              <span className="lx-trust-line-dot">·</span>
              <span>🔒 <Translate id="landing.home.trustline.telemetry" description="Home trust line privacy">AIx by consent</Translate></span>
              <span className="lx-trust-line-dot">·</span>
              <span>💻 <Translate id="landing.home.trustline.ondevice" description="Home trust line on-device">On-device</Translate></span>
            </div>
          </div>
        </section>

        <section className="lx-section lx-reveal">
          <div className="lx-section-label"><Translate id="landing.home.pain.section.label" description="Pain section label">The problem</Translate></div>
          <h2><Translate id="landing.home.pain.title" description="Pain section title">Small frictions that add up every day</Translate></h2>
          <p className="lx-section-desc">
            <Translate id="landing.home.pain.description" description="Pain section description">
              LinguaX removes the small mouse, voice, and language-switching interruptions that break your focus.
            </Translate>
          </p>
          <div className="lx-grid lx-grid-3">
            <article className="lx-card lx-card-pain lx-stagger">
              <h3><Translate id="landing.home.pain.card1.title" description="Pain card1 title">Third-party mice never quite feel right</Translate></h3>
              <p><Translate id="landing.home.pain.card1.description" description="Pain card1 description">Scrolling feels choppy, inertia is off, and macOS gives you almost no tuning controls for non-Apple mice.</Translate></p>
            </article>
            <article className="lx-card lx-card-pain lx-stagger">
              <h3><Translate id="landing.home.pain.card2.title" description="Pain card2 title">Side buttons are wasted real estate</Translate></h3>
              <p><Translate id="landing.home.pain.card2.description" description="Pain card2 description">Most third-party button mapping tools are clunky or app-unaware. You end up ignoring the buttons.</Translate></p>
            </article>
            <article className="lx-card lx-card-pain lx-stagger">
              <h3><Translate id="landing.home.pain.card3.title" description="Pain card3 title">Voice and language switching still breaks focus</Translate></h3>
              <p><Translate id="landing.home.pain.card3.description" description="Pain card3 description">Reaching for a key to start dictation, then manually switching input source — every single time.</Translate></p>
            </article>
          </div>
        </section>

        <section className="lx-section lx-reveal">
          <div className="lx-section-label">
            <Translate id="landing.home.mouseplus.section.label" description="Mouse+ section label">Core feature</Translate>
          </div>
          <h2>
            <Translate id="landing.home.mouseplus.title" description="Mouse+ section title">Mouse Enhancement for macOS</Translate>
          </h2>
          <p className="lx-section-desc">
            <Translate id="landing.home.mouseplus.description" description="Mouse+ section description">Everything your third-party mouse needs to feel like it belongs on macOS.</Translate>
          </p>
          <div className="lx-feature-block">
            <div className="lx-feature-block-tag">
              🖱 <Translate id="landing.home.mouseplus.block.tag" description="Mouse+ block tag">Mouse+ Enhancement</Translate>
            </div>
            <h3>
              <Translate id="landing.home.mouseplus.block.title" description="Mouse+ block title">Smooth, mappable, per-app configurable</Translate>
            </h3>
            <p>
              <Translate id="landing.home.mouseplus.block.description" description="Mouse+ block description">Works with any USB or Bluetooth mouse. No driver install needed — just LinguaX.</Translate>
            </p>
            <div className="lx-sub-grid">
              <div className="lx-sub-card lx-stagger">
                <span className="lx-sub-card-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M2 12c2-4 4-4 6 0s4 4 6 0 4-4 6 0" />
                  </svg>
                </span>
                <h4><Translate id="landing.home.mouseplus.sub1.title" description="Mouse+ sub1 title">Smooth Scrolling</Translate></h4>
                <p>
                  <Translate id="landing.home.mouseplus.sub1.description" description="Mouse+ sub1 description">Tunable scroll curve for any mouse, with fine-grained controls for step size, speed gain, and inertia duration. Per-app overrides when one app needs the smooth scrolling toggled.</Translate>{' '}
                  See the <a href={smoothScrollGuideUrl}><Translate id="landing.home.mouseplus.sub1.guide.link" description="Mouse+ sub1 guide link">smooth scrolling guide</Translate></a>.
                </p>
              </div>
              <div className="lx-sub-card lx-stagger">
                <span className="lx-sub-card-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 3l5 18 2.5-7L20 11z" />
                  </svg>
                </span>
                <h4><Translate id="landing.home.mouseplus.sub2.title" description="Mouse+ sub2 title">Gesture &amp; Button Mapping</Translate></h4>
                <p>
                  <Translate id="landing.home.mouseplus.sub2.description" description="Mouse+ sub2 description">Map clicks, long-press, and directional drags to real actions: app launch, system controls, media, or custom scripts.</Translate>{' '}
                  <a href={sideButtonGuideUrl}><Translate id="landing.home.mouseplus.sub2.guide.link" description="Mouse+ sub2 guide link">Map side buttons →</Translate></a>
                </p>
              </div>
              <div className="lx-sub-card lx-stagger">
                <span className="lx-sub-card-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <rect x="8" y="8" width="12" height="12" rx="2" />
                    <path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2" />
                  </svg>
                </span>
                <h4><Translate id="landing.home.mouseplus.sub3.title" description="Mouse+ sub3 title">App-Scoped Overrides</Translate></h4>
                <p>
                  <Translate id="landing.home.mouseplus.sub3.description" description="Mouse+ sub3 description">Override any button or scroll behavior for a specific app without touching the global config.</Translate>
                </p>
              </div>
            </div>
            <div className="lx-video-row">
              <figure className="lx-demo-video lx-stagger">
                <LazyVideo
                  src="https://st.linguax.app/video/demo-smooth-scroll3.mp4"
                  poster={useBaseUrl('/img/demo-smooth-scroll3-poster-hd.jpg')}
                  width={740}
                  height={480}
                  autoPlay
                  loop
                  muted
                  playsInline
                  aria-label={translate({ id: 'landing.home.mouseplus.video1.alt', message: 'LinguaX smooth scrolling before and after demo', description: 'Mouse+ video 1 alt' })}
                />
                <figcaption><Translate id="landing.home.mouseplus.video1.caption" description="Mouse+ video 1 caption">Smooth scrolling, before and after</Translate></figcaption>
              </figure>
              <figure className="lx-demo-video lx-stagger">
                <LazyVideo
                  src="https://st.linguax.app/video/demo-button-map3.mp4"
                  poster={useBaseUrl('/img/demo-button-map3-poster-hd.jpg')}
                  width={740}
                  height={480}
                  autoPlay
                  loop
                  muted
                  playsInline
                  aria-label={translate({ id: 'landing.home.mouseplus.video2.alt', message: 'LinguaX side button mapping demo', description: 'Mouse+ video 2 alt' })}
                />
                <figcaption><Translate id="landing.home.mouseplus.video2.caption" description="Mouse+ video 2 caption">Map a side button to any action</Translate></figcaption>
              </figure>
            </div>
          </div>
        </section>

        <section id="windows-flow" className="lx-section lx-reveal">
          <div className="lx-section-label">
            <Translate id="landing.home.winflow.section.label" description="Windows and Flow section label">Cross-platform</Translate>
          </div>
          <h2>
            <Translate id="landing.home.winflow.title" description="Windows and Flow section title">Now on Windows — with Mac ↔ Windows Flow</Translate>
          </h2>
          <p className="lx-section-desc">
            <Translate id="landing.home.winflow.description" description="Windows and Flow section description">
              Use one lightweight native utility across macOS and Windows 10/11: 120Hz smooth scrolling, native HID++ hardware controls, and LAN cursor &amp; clipboard sharing.
            </Translate>
          </p>
          <div className="lx-winflow-grid">
            <article className="lx-winflow-card lx-stagger">
              <div className="lx-winflow-card-head">
                <span className="lx-winflow-badge lx-winflow-badge-live">
                  <Translate id="landing.home.winflow.win.badge" description="Windows card live badge">Microsoft Store</Translate>
                </span>
                <h3>
                  <Translate id="landing.home.winflow.win.title" description="Windows card title">LinguaX for Windows</Translate>
                </h3>
                <p>
                  <Translate id="landing.home.winflow.win.desc" description="Windows card description">
                    Native Windows 10 (22H2+) &amp; Windows 11 app built with a C++20 Win32 low-level mouse engine: 120Hz smooth scrolling, side-button &amp; gesture remapping, Logitech/Razer HID++ DPI &amp; battery, and fullscreen game auto-pause.
                  </Translate>
                </p>
              </div>
              <figure className="lx-winflow-shot">
                <img
                  src={winMouseImageUrl}
                  width={992}
                  height={661}
                  loading="lazy"
                  alt={translate({
                    id: 'landing.home.winflow.win.imgAlt',
                    message: 'LinguaX for Windows showing mouse button mapping, hardware DPI, and smooth scrolling',
                    description: 'Alt text for Windows mouse UI screenshot',
                  })}
                />
              </figure>
              <div className="lx-winflow-actions">
                {windowsStoreUrl ? (
                  <a
                    className="lx-btn lx-btn-primary"
                    href={windowsStoreUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackDownloadCtaClick({ source: 'home_winflow_store', placement: 'home_winflow_store' })}
                  >
                    <Translate id="landing.home.winflow.win.cta" description="Windows Microsoft Store CTA button">
                      Get on Microsoft Store ↗
                    </Translate>
                  </a>
                ) : null}
                <a className="lx-btn lx-btn-ghost" href={betaPageUrl}>
                  <Translate id="landing.home.winflow.win.more" description="Windows details link">
                    See details →
                  </Translate>
                </a>
              </div>
            </article>

            <article className="lx-winflow-card lx-stagger">
              <div className="lx-winflow-card-head">
                <span className="lx-winflow-badge">
                  <Translate id="landing.home.winflow.flow.badge" description="Flow card badge">LAN · TLS 1.3</Translate>
                </span>
                <h3>
                  <Translate id="landing.home.winflow.flow.title" description="Flow card title">Mac ↔ Windows Flow</Translate>
                </h3>
                <p>
                  <Translate id="landing.home.winflow.flow.desc" description="Flow card description">
                    Glide your cursor across screen edges to control up to 4 paired Mac and Windows computers with one mouse and keyboard — with instant clipboard and file sharing over local network, zero cloud relay.
                  </Translate>
                </p>
              </div>
              <figure className="lx-winflow-shot">
                <img
                  src={winFlowImageUrl}
                  width={992}
                  height={661}
                  loading="lazy"
                  alt={translate({
                    id: 'landing.home.winflow.flow.imgAlt',
                    message: 'LinguaX Flow cross-screen arrangement connecting Windows and macOS over TLS 1.3',
                    description: 'Alt text for Flow screenshot',
                  })}
                />
              </figure>
              <div className="lx-winflow-actions">
                <a className="lx-btn lx-btn-ghost lx-btn-beta" href={betaPageUrl}>
                  <Translate id="landing.home.winflow.flow.cta" description="Explore Flow CTA button">
                    Explore Flow &amp; macOS Beta →
                  </Translate>
                </a>
              </div>
            </article>
          </div>
        </section>

        <section className="lx-section lx-reveal">
          <div className="lx-section-label">
            <Translate id="landing.home.ptt.section.label" description="PTT section label">Standout feature</Translate>
          </div>
          <h2>
            <Translate id="landing.home.ptt.title" description="PTT section title">Push-to-Talk Voice Typing on Mac</Translate>
          </h2>
          <p className="lx-section-desc">
            <Translate id="landing.home.ptt.description" description="PTT section description">Hold a mouse side button to start voice dictation. Release to stop. Your hands never leave the mouse.</Translate>
          </p>
          <div className="lx-ptt-block">
            <div>
              <div className="lx-ptt-label">
                <Translate id="landing.home.ptt.label" description="PTT how it works label">How it works</Translate>
              </div>
              <h3>
                <Translate id="landing.home.ptt.block.title" description="PTT block title">One hold. Instant dictation.</Translate>
              </h3>
              <p>
                <Translate id="landing.home.ptt.block.description" description="PTT block description">LinguaX maps a mouse side button to hold the macOS Fn / Globe key. While held, macOS Dictation activates. Release the button and dictation stops — just like a walkie-talkie.</Translate>
                {' '}
                <a href={pushToTalkGuideUrl}>
                  <Translate id="landing.home.ptt.guide.link" description="PTT guide link">Full setup guide →</Translate>
                </a>
              </p>
              <div className="lx-ptt-how">
                <div className="lx-ptt-how-step">
                  <div className="lx-ptt-step-num">1</div>
                  <span className="lx-ptt-step-text">
                    <Translate id="landing.home.ptt.step1" description="PTT step 1">Map any side button to "Hold Globe Key" in the Mapping panel</Translate>
                  </span>
                </div>
                <div className="lx-ptt-how-step">
                  <div className="lx-ptt-step-num">2</div>
                  <span className="lx-ptt-step-text">
                    <Translate id="landing.home.ptt.step2" description="PTT step 2">Hold the button — macOS Dictation starts immediately</Translate>
                  </span>
                </div>
                <div className="lx-ptt-how-step">
                  <div className="lx-ptt-step-num">3</div>
                  <span className="lx-ptt-step-text">
                    <Translate id="landing.home.ptt.step3" description="PTT step 3">Release — dictation stops. No keyboard required.</Translate>
                  </span>
                </div>
              </div>
              <div className="lx-ptt-compat">
                <span className="lx-ptt-compat-label">
                  <Translate id="landing.home.ptt.compat.label" description="PTT compat label">Works with:</Translate>
                </span>
                <span className="lx-compat-tag">macOS Dictation</span>
                <span className="lx-compat-tag">Wispr Flow</span>
                <span className="lx-compat-tag">superwhisper</span>
                <span className="lx-compat-tag"><Translate id="landing.home.ptt.compat.generic" description="PTT compat generic app">Any push-to-talk app</Translate></span>
              </div>
            </div>
            <div className="lx-ptt-visual">
              <LazyVideo
                className="lx-ptt-video"
                src="https://st.linguax.app/video/demo-push-to-talk3.mp4"
                poster={useBaseUrl('/img/demo-push-to-talk3-poster-hd.jpg')}
                width={740}
                height={480}
                autoPlay
                loop
                muted
                playsInline
                aria-label={translate({
                  id: 'landing.home.ptt.visual.art.alt',
                  message: 'Holding a mouse side button triggers voice dictation',
                  description: 'PTT visual illustration alt text'
                })}
              />
              <div className="lx-ptt-visual-caption">
                <Translate id="landing.home.ptt.visual.hold" description="PTT visual caption hold">Hold to talk, release to stop</Translate>
              </div>
            </div>
          </div>
        </section>

        <section className="lx-section lx-reveal">
          <div className="lx-section-label">
            <Translate id="landing.home.input.section.label" description="Input section label">Core feature</Translate>
          </div>
          <h2>
            <Translate id="landing.home.input.title" description="Input section title">Automatic Input Source Switching</Translate>
          </h2>
          <p className="lx-section-desc">
            <Translate id="landing.home.input.description" description="Input section description">
              Set input source rules by app and website so the right language is ready when you switch context.
            </Translate>
          </p>
          <div className="lx-two-col-block">
            <div>
              <h3><Translate id="landing.home.input.block.title" description="Input block title">Your input context follows your focus</Translate></h3>
              <p>
                <Translate id="landing.home.input.block.p1" description="Input block p1">Set one rule per app and one per domain. LinguaX switches input source automatically whenever context changes.</Translate>
              </p>
              <p>
                <Translate id="landing.home.input.block.p2" description="Input block p2">Falls back to your default input source when no rule matches. Works in the background, invisible when working correctly.</Translate>
                {' '}
                <a href={inputAutomationGuideUrl}>
                  <Translate id="landing.home.input.guide.link" description="Input guide link">Setup guide for app and domain rules →</Translate>
                </a>
              </p>
            </div>
            <div className="lx-rule-list">
              {[
                { icon: '💻', app: 'Xcode', input: '→ English', badge: 'App Rule' },
                { icon: '💬', app: 'WeChat', input: '→ 中文 (Pinyin)', badge: 'App Rule' },
                { icon: '🌐', app: 'linear.app', input: '→ English', badge: 'Domain Rule' },
                { icon: '🌐', app: 'zhihu.com', input: '→ 中文 (Pinyin)', badge: 'Domain Rule' },
              ].map((rule) => (
                <div key={rule.app} className="lx-rule-row">
                  <span className="lx-rule-icon">{rule.icon}</span>
                  <div className="lx-rule-text">
                    <div className="lx-rule-app-name">{rule.app}</div>
                    <div className="lx-rule-input-name">{rule.input}</div>
                  </div>
                  <span className="lx-rule-badge">{rule.badge}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="lx-section lx-reveal">
          <div className="lx-section-label">
            <Translate id="landing.home.compare.section.label" description="Comparison section label">Comparison</Translate>
          </div>
          <h2>
            <Translate id="landing.home.compare.title" description="Comparison table title">LinguaX vs Logi Options+: Mouse Enhancement for macOS</Translate>
          </h2>
          <p className="lx-section-desc">
            <Translate id="landing.home.compare.description" description="Comparison table description">How LinguaX compares to Logi Options+ and macOS built-in controls for third-party mice.</Translate>
          </p>
          <div className="lx-table-wrap">
            <table className="lx-table">
              <thead>
                <tr>
                  <th><Translate id="landing.home.compare.col.feature" description="Compare col feature">Feature</Translate></th>
                  <th className="lx-col-lx"><Translate id="landing.home.compare.col.lx" description="Compare col lx">LinguaX</Translate></th>
                  <th><Translate id="landing.home.compare.col.logi" description="Compare col logi">Logi Options+</Translate></th>
                  <th><Translate id="landing.home.compare.col.macos" description="Compare col macos">macOS Built-in</Translate></th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><Translate id="landing.home.compare.row1.feature" description="Compare row1 feature">Works with any third-party mouse</Translate></td>
                  <td className="lx-cell-yes"><Translate id="landing.home.compare.row1.lx" description="Compare row1 lx">✓ Yes</Translate></td>
                  <td className="lx-cell-partial"><Translate id="landing.home.compare.row1.logi" description="Compare row1 logi">Logitech only</Translate></td>
                  <td className="lx-cell-partial"><Translate id="landing.home.compare.row1.macos" description="Compare row1 macos">Limited</Translate></td>
                </tr>
                <tr>
                  <td><Translate id="landing.home.compare.row2.feature" description="Compare row2 feature">Smooth scrolling (tunable)</Translate></td>
                  <td className="lx-cell-yes"><Translate id="landing.home.compare.row2.lx" description="Compare row2 lx">✓ Yes</Translate></td>
                  <td className="lx-cell-yes"><Translate id="landing.home.compare.row2.logi" description="Compare row2 logi">✓ Yes</Translate></td>
                  <td className="lx-cell-no"><Translate id="landing.home.compare.row2.macos" description="Compare row2 macos">✗ No</Translate></td>
                </tr>
                <tr>
                  <td><Translate id="landing.home.compare.row3.feature" description="Compare row3 feature">Per-app scroll override</Translate></td>
                  <td className="lx-cell-yes"><Translate id="landing.home.compare.row3.lx" description="Compare row3 lx">✓ Yes</Translate></td>
                  <td className="lx-cell-partial"><Translate id="landing.home.compare.row3.logi" description="Compare row3 logi">Partial</Translate></td>
                  <td className="lx-cell-no"><Translate id="landing.home.compare.row3.macos" description="Compare row3 macos">✗ No</Translate></td>
                </tr>
                <tr>
                  <td><Translate id="landing.home.compare.row4.feature" description="Compare row4 feature">Side button to any action</Translate></td>
                  <td className="lx-cell-yes"><Translate id="landing.home.compare.row4.lx" description="Compare row4 lx">✓ Yes</Translate></td>
                  <td className="lx-cell-yes"><Translate id="landing.home.compare.row4.logi" description="Compare row4 logi">✓ Yes</Translate></td>
                  <td className="lx-cell-no"><Translate id="landing.home.compare.row4.macos" description="Compare row4 macos">✗ No</Translate></td>
                </tr>
                <tr>
                  <td><Translate id="landing.home.compare.row5.feature" description="Compare row5 feature">Push-to-talk voice input</Translate></td>
                  <td className="lx-cell-yes"><Translate id="landing.home.compare.row5.lx" description="Compare row5 lx">✓ Yes</Translate></td>
                  <td className="lx-cell-no"><Translate id="landing.home.compare.row5.logi" description="Compare row5 logi">✗ No</Translate></td>
                  <td className="lx-cell-no"><Translate id="landing.home.compare.row5.macos" description="Compare row5 macos">✗ No</Translate></td>
                </tr>
                <tr>
                  <td><Translate id="landing.home.compare.row6.feature" description="Compare row6 feature">Input source automation</Translate></td>
                  <td className="lx-cell-yes"><Translate id="landing.home.compare.row6.lx" description="Compare row6 lx">✓ Yes</Translate></td>
                  <td className="lx-cell-no"><Translate id="landing.home.compare.row6.logi" description="Compare row6 logi">✗ No</Translate></td>
                  <td className="lx-cell-no"><Translate id="landing.home.compare.row6.macos" description="Compare row6 macos">✗ No</Translate></td>
                </tr>
                <tr>
                  <td><Translate id="landing.home.compare.row8.feature" description="Compare row8 feature">Mac ↔ Windows Flow (LAN, no account)</Translate></td>
                  <td className="lx-cell-yes"><Translate id="landing.home.compare.row8.lx" description="Compare row8 lx">✓ Yes</Translate></td>
                  <td className="lx-cell-partial"><Translate id="landing.home.compare.row8.logi" description="Compare row8 logi">Logitech + account</Translate></td>
                  <td className="lx-cell-no"><Translate id="landing.home.compare.row8.macos" description="Compare row8 macos">✗ Mac/iPad only</Translate></td>
                </tr>
                <tr>
                  <td><Translate id="landing.home.compare.row7.feature" description="Compare row7 feature">Pricing</Translate></td>
                  <td className="lx-cell-yes"><Translate id="landing.home.compare.row7.lx" description="Compare row7 lx">Free trial + $9.9 lifetime</Translate></td>
                  <td><Translate id="landing.home.compare.row7.logi" description="Compare row7 logi">Free (Logitech only)</Translate></td>
                  <td><Translate id="landing.home.compare.row7.macos" description="Compare row7 macos">Free (limited)</Translate></td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="lx-cta-inline">
            <div className="lx-cta-inline-text">
              <Translate id="landing.home.cta.inline.title" description="Inline CTA title">Convinced it beats the alternatives?</Translate>
              <span>
                <Translate id="landing.home.cta.inline.sub" description="Inline CTA subtitle">Free 30-day trial · no account · one-time $9.9</Translate>
              </span>
            </div>
            <a
              className="lx-btn lx-btn-primary"
              href={downloadUrl}
              onClick={() => trackDownloadCtaClick({ source: 'home_compare', placement: 'home_compare_inline' })}
            >
              <Translate id="landing.home.cta.inline.download" description="Inline CTA download button">Download Free</Translate>
            </a>
          </div>
        </section>

        <section className="lx-section lx-reveal">
          <div className="lx-section-label">
            <Translate id="landing.home.shots.section.label" description="Screenshots section label">Product tour</Translate>
          </div>
          <h2><Translate id="landing.home.shots.title" description="Screenshots section title">Real product, not a concept</Translate></h2>
          <p className="lx-section-desc">
            <Translate id="landing.home.shots.description" description="Screenshots section description">
              See the real LinguaX interface for mouse controls, input rules, permissions, and settings.
            </Translate>
          </p>
          <div className="lx-grid lx-grid-4">
            <figure className="lx-shot lx-stagger">
              <ThemedImage
                width={992}
                height={696}
                loading="lazy"
                alt={translate({
                  id: 'landing.home.shots.card3.alt',
                  message: 'LinguaX Mouse+ enhancement settings',
                  description: 'Screenshot 3 alt'
                })}
                sources={{
                  light: useBaseUrl('/img/linguax-mouse.png'),
                  dark: useBaseUrl('/img/linguax-mouse-dark.png')
                }}
              />
              <figcaption><Translate id="landing.home.shots.card3.caption" description="Screenshot 3 caption">Mouse+ feel tuning and gesture entry</Translate></figcaption>
            </figure>
            <figure className="lx-shot lx-stagger">
              <ThemedImage
                width={992}
                height={696}
                loading="lazy"
                alt={translate({
                  id: 'landing.home.shots.card1.alt',
                  message: 'LinguaX keyboard shortcuts grouped by action type',
                  description: 'Screenshot 1 alt'
                })}
                sources={{
                  light: useBaseUrl('/img/linguax-keyboard.png'),
                  dark: useBaseUrl('/img/linguax-keyboard-dark.png')
                }}
              />
              <figcaption><Translate id="landing.home.shots.card1.caption" description="Screenshot 1 caption">Keyboard shortcuts by action type</Translate></figcaption>
            </figure>
            <figure className="lx-shot lx-stagger">
              <ThemedImage
                width={992}
                height={696}
                loading="lazy"
                alt={translate({
                  id: 'landing.home.shots.card2.alt',
                  message: 'LinguaX app and input source rule mapping',
                  description: 'Screenshot 2 alt'
                })}
                sources={{
                  light: useBaseUrl('/img/linguax-input-method-app-mapping.png'),
                  dark: useBaseUrl('/img/linguax-input-method-app-mapping-dark.png')
                }}
              />
              <figcaption><Translate id="landing.home.shots.card2.caption" description="Screenshot 2 caption">App and domain input rules</Translate></figcaption>
            </figure>
            <figure className="lx-shot lx-stagger">
              <ThemedImage
                width={992}
                height={696}
                loading="lazy"
                alt={translate({
                  id: 'landing.home.shots.card5.alt',
                  message: 'LinguaX Accessibility and Input Monitoring permissions',
                  description: 'Screenshot 5 alt'
                })}
                sources={{
                  light: useBaseUrl('/img/linguax-permissions.png'),
                  dark: useBaseUrl('/img/linguax-permissions-dark.png')
                }}
              />
              <figcaption><Translate id="landing.home.shots.card5.caption" description="Screenshot 5 caption">Permissions and app readiness</Translate></figcaption>
            </figure>
          </div>
        </section>

        <section className="lx-section lx-testimonials lx-reveal">
          <div className="lx-section-label">
            <Translate id="landing.home.testimonials.section.label" description="Testimonials section label">Sample feedback</Translate>
          </div>
          <h2>
            <Translate id="landing.home.testimonials.title" description="Testimonials section title">
              Everyday workflow stories
            </Translate>
          </h2>
          <p className="lx-section-desc">
            <Translate id="landing.home.testimonials.description" description="Testimonials section description">
              Illustrative feedback from fictional profiles.
            </Translate>
          </p>
          <div className="lx-testimonial-grid">
            {testimonials.map((testimonial) => {
              const initials = testimonial.name.split(' ').map((part) => part[0]).join('');

              return (
                <article className="lx-testimonial-card lx-stagger" key={testimonial.name}>
                  <span className="lx-testimonial-quote-mark" aria-hidden="true">“</span>
                  <blockquote>
                    <p>{testimonial.quote}</p>
                  </blockquote>
                  <footer className="lx-testimonial-author">
                    <span className="lx-testimonial-avatar" aria-hidden="true">{initials}</span>
                    <span>
                      <strong>{testimonial.name}</strong>
                    </span>
                  </footer>
                </article>
              );
            })}
          </div>
        </section>

        <section className="lx-section lx-proof lx-reveal">
          <div className="lx-section-label">
            <Translate id="landing.home.audience.section.label" description="Audience section label">Best fit</Translate>
          </div>
          <h2><Translate id="landing.home.audience.title" description="Audience title">Who usually benefits most</Translate></h2>
          <p className="lx-section-desc">
            <Translate id="landing.home.audience.description" description="Audience description">
              Built for people who want precise mouse control and smarter input workflows on macOS.
            </Translate>
          </p>
          <ul className="lx-list">
            <li><Translate id="landing.home.audience.item1" description="Audience item1">People using third-party mice who want smoother scrolling and more reliable button control on macOS.</Translate></li>
            <li><Translate id="landing.home.audience.item2" description="Audience item2">Developers, designers, and operators who rely on repeatable mouse and keyboard actions daily.</Translate></li>
            <li><Translate id="landing.home.audience.item3" description="Audience item3">Multilingual users who also want input automation without adding extra complexity.</Translate></li>
            <li>
              <Translate id="landing.home.audience.item4" description="Audience item4">
                People who have tried Logi Options+ or macOS built-in controls and found them too limited or device-locked.
              </Translate>
            </li>
          </ul>
        </section>

        <section className="lx-section lx-reveal">
          <div className="lx-section-label">
            <Translate id="landing.home.guides.section.label" description="Guides section label">Guides</Translate>
          </div>
          <h2><Translate id="landing.home.guides.title" description="Home guides section title">Popular guides for real-world workflows</Translate></h2>
          <p className="lx-section-desc">
            <Translate id="landing.home.guides.description" description="Home guides section description">
              Step-by-step help for configuring the workflows LinguaX supports.
            </Translate>
          </p>
          <ul className="lx-guide-list">
            <li>
              <a className="lx-guide-link" href={pushToTalkGuideUrl}>
                🎙 <Translate id="landing.home.guides.item5" description="Home guide item 5">How to push-to-talk for voice typing with a mouse button</Translate>
                <span className="lx-guide-link-arrow">→</span>
              </a>
            </li>
            <li>
              <a className="lx-guide-link" href={smoothScrollGuideUrl}>
                〰️ <Translate id="landing.home.guides.item1" description="Home guide item 1">How to fix choppy mouse scrolling on macOS</Translate>
                <span className="lx-guide-link-arrow">→</span>
              </a>
            </li>
            <li>
              <a className="lx-guide-link" href={sideButtonGuideUrl}>
                🖱 <Translate id="landing.home.guides.item2" description="Home guide item 2">How to map mouse side buttons on macOS</Translate>
                <span className="lx-guide-link-arrow">→</span>
              </a>
            </li>
            <li>
              <a className="lx-guide-link" href={inputAutomationGuideUrl}>
                ⌨️ <Translate id="landing.home.guides.item4" description="Home guide item 4">How to auto switch input source by app and website domain</Translate>
                <span className="lx-guide-link-arrow">→</span>
              </a>
            </li>
            <li>
              <a className="lx-guide-link" href={logiAlternativeGuideUrl}>
                ⚖️ <Translate id="landing.home.guides.item3" description="Home guide item 3">How to evaluate a Logi Options+ alternative on macOS</Translate>
                <span className="lx-guide-link-arrow">→</span>
              </a>
            </li>
          </ul>
        </section>

        <section className="lx-section lx-reveal">
          <div className="lx-section-label">
            <Translate id="landing.home.compat.section.label" description="Compatibility section label">Product principles</Translate>
          </div>
          <h2><Translate id="landing.home.compat.title" description="Compatibility section title">Lightweight, compatible, and private</Translate></h2>
          <p className="lx-section-desc">
            <Translate id="landing.home.compat.description" description="Compatibility section description">A native menu-bar app that respects your machine and your data.</Translate>
          </p>
          <div className="lx-trust-grid">
            <article className="lx-signal lx-stagger">
              <div className="lx-signal-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M20 4S9 5 5 13c-1.5 3-1.5 5-1.5 5S6 17 9 17c8 0 11-13 11-13z" />
                  <path d="M5 19c2-4 5-7 9-9" />
                </svg>
              </div>
              <h3><Translate id="landing.home.compat.signal1.title" description="Compatibility signal1 title">~10MB native app</Translate></h3>
              <p><Translate id="landing.home.compat.signal1.description" description="Compatibility signal1 description">Written in Swift, not Electron — roughly 1/50 the size of Logi Options+. No driver install needed.</Translate></p>
            </article>
            <article className="lx-signal lx-stagger">
              <div className="lx-signal-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <circle cx="10" cy="8" r="4" />
                  <path d="M3 21c0-4 3-6 7-6 1.5 0 2.8.3 4 .9" />
                  <path d="M16 16l5 5M21 16l-5 5" />
                </svg>
              </div>
              <h3><Translate id="landing.home.compat.signal2.title" description="Compatibility signal2 title">No account needed</Translate></h3>
              <p><Translate id="landing.home.compat.signal2.description" description="Compatibility signal2 description">Download and use it. 30-day full-feature trial, no sign-up, one-time purchase.</Translate></p>
            </article>
            <article className="lx-signal lx-stagger">
              <div className="lx-signal-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" />
                  <circle cx="12" cy="12" r="3" />
                  <path d="M3 3l18 18" />
                </svg>
              </div>
              <h3><Translate id="landing.home.compat.signal3.title" description="Compatibility signal3 title">AIx on demand</Translate></h3>
              <p><Translate id="landing.home.compat.signal3.description" description="Compatibility signal3 description">AIx sends text only when you request an action and agree to its transfer.</Translate></p>
            </article>
            <article className="lx-signal lx-stagger">
              <div className="lx-signal-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="3" y="4" width="18" height="12" rx="2" />
                  <path d="M2 20h20" />
                  <path d="M9 9l2 2 4-4" />
                </svg>
              </div>
              <h3><Translate id="landing.home.compat.signal4.title" description="Compatibility signal4 title">Core rules stay local</Translate></h3>
              <p><Translate id="landing.home.compat.signal4.description" description="Compatibility signal4 description">Rules stored locally on macOS 13+ (Apple Silicon &amp; Intel). Optional iCloud sync when you turn it on.</Translate></p>
            </article>
          </div>
        </section>

        <section id="download" className="lx-section lx-cta lx-reveal">
          <h2><Translate id="landing.home.cta.title" description="Home CTA title">Try LinguaX in your real routine</Translate></h2>
          <p><Translate id="landing.home.cta.description" description="Home CTA description">Start with a full-feature 30-day trial on macOS or Windows. One-time $9.9 license covers up to 3 devices across Mac and Windows — no subscription.</Translate></p>
          <div className="lx-actions">
            <a
              className="lx-btn lx-btn-primary lx-btn-platform"
              href={downloadUrl}
              onClick={() => trackDownloadCtaClick({ source: 'home_bottom', placement: 'home_bottom_cta' })}
            >
              <svg className="lx-btn-icon lx-btn-icon-apple" width="15" height="15" viewBox="3.5 2.2 17 18.2" fill="currentColor" aria-hidden="true">
                <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.96 6.32c.68-.83 1.14-1.98 1.01-3.12-.98.04-2.16.65-2.86 1.48-.63.72-1.18 1.89-1.03 3.01 1.09.08 2.2-.55 2.88-1.37z" />
              </svg>
              <Translate id="landing.home.cta.download2" description="Home CTA secondary download">Download for macOS</Translate>
            </a>
            {windowsStoreUrl ? (
              <a
                className="lx-btn lx-btn-ghost lx-btn-win"
                href={windowsStoreUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackDownloadCtaClick({ source: 'home_bottom_windows', placement: 'home_bottom_windows' })}
              >
                <svg className="lx-btn-icon" width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M2 3.5L10.8 2.3V11.3H2V3.5ZM12 2.1L22 0.7V11.3H12V2.1ZM2 12.5H10.8V21.5L2 20.3V12.5ZM12 12.5H22V23.1L12 21.7V12.5Z" />
                </svg>
                <Translate id="landing.home.cta.windowsBottom" description="Home bottom Windows CTA">Get for Windows ↗</Translate>
              </a>
            ) : null}
            <a className="lx-btn lx-btn-ghost" href={pricingUrl}>
              <Translate id="landing.home.cta.compare" description="Home CTA compare">Compare Plans</Translate>
            </a>
          </div>
        </section>

        <section className="lx-section lx-reveal">
          <div className="lx-section-label">
            <Translate id="landing.home.faq.section.label" description="FAQ section label">Common questions</Translate>
          </div>
          <h2><Translate id="landing.home.faq.title" description="Home FAQ title">FAQ</Translate></h2>
          <p className="lx-section-desc">
            <Translate id="landing.home.faq.description" description="Home FAQ description">
              Answers about compatibility, setup, core capabilities, and pricing.
            </Translate>
          </p>
          <div className="lx-faq">
            <h3><Translate id="landing.home.faq.q1" description="Home FAQ question1">Is LinguaX mainly for mouse enhancement?</Translate></h3>
            <p><Translate id="landing.home.faq.a1" description="Home FAQ answer1">Mouse+ is what we lead with — smooth scrolling, gesture/button mapping, and per-app overrides. But push-to-talk voice input and automatic input source switching are equally core capabilities, not add-ons. You get all three.</Translate></p>
            <h3><Translate id="landing.home.faq.q2" description="Home FAQ question2">Do I still get input automation?</Translate></h3>
            <p><Translate id="landing.home.faq.a2" description="Home FAQ answer2">Yes. LinguaX also provides app and domain input switching to keep typing aligned with your active context.</Translate></p>
            <h3><Translate id="landing.home.faq.q3" description="Home FAQ question3">What is the pricing model?</Translate></h3>
            <p><Translate id="landing.home.faq.a3" description="Home FAQ answer3">You can start with a full-feature trial and upgrade to Lifetime with one-time pricing when ready.</Translate></p>
            <h3><Translate id="landing.home.faq.q4" description="Home FAQ question4">Is setup complicated?</Translate></h3>
            <p><Translate id="landing.home.faq.a4" description="Home FAQ answer4">Usually no. Most users can get a useful first setup in a few minutes and refine later if needed.</Translate></p>
            <h3><Translate id="landing.home.faq.q5" description="Home FAQ question5">Does LinguaX work with any mouse, or only Logitech?</Translate></h3>
            <p><Translate id="landing.home.faq.a5" description="Home FAQ answer5">Any USB or Bluetooth mouse. No brand restriction, no driver needed.</Translate></p>
            <h3><Translate id="landing.home.faq.q6" description="Home FAQ question6">Does LinguaX support Windows as well as macOS?</Translate></h3>
            <p><Translate id="landing.home.faq.a6" description="Home FAQ answer6">Yes. LinguaX for Windows (Windows 10 22H2+ and Windows 11) is available on the Microsoft Store with 120Hz smooth scrolling, button remapping, HID++ peripheral controls, and LAN Mac ↔ Windows Flow. Your $9.9 lifetime license covers up to 3 devices across Mac and Windows.</Translate></p>
          </div>
        </section>
      </main>
    </Layout>
  );
}
