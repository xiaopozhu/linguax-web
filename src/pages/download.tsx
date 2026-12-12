import React, {useCallback, useEffect, useRef, useState} from 'react';
import Translate, {translate} from '@docusaurus/Translate';
import Layout from '@theme/Layout';
import Head from '@docusaurus/Head';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import useBaseUrl from '@docusaurus/useBaseUrl';
import {resolveDownloadChannel, useDownload} from '@site/src/hooks/useDownload';
import {resolveDownloadSource, trackAppDownload} from '@site/src/utils/analytics';
import StructuredData from '@site/src/components/StructuredData';
import FaqSchema from '@site/src/components/StructuredData/FaqSchema';
import '@site/src/css/landing.css';

const BREW_INSTALL_COMMAND = 'brew install --cask linguax';

export default function DownloadPage(): React.JSX.Element {
  const {siteConfig} = useDocusaurusContext();
  const pricingUrl = useBaseUrl('/pricing');
  const betaPageUrl = useBaseUrl('/beta');
  const changelogUrl = useBaseUrl('/docs/reference/changelog');
  const previousVersionsUrl = useBaseUrl('/docs/reference/previous-versions');
  const smoothScrollGuideUrl = useBaseUrl('/docs/mouse-plus/recipes/fix-choppy-mouse-scrolling-macos');
  const sideButtonGuideUrl = useBaseUrl('/docs/mouse-plus/recipes/map-mouse-side-buttons-macos');
  const inputAutomationGuideUrl = useBaseUrl('/docs/input-source/auto-switch-input-source-app-domain-mac');
  const pttGuideUrl = useBaseUrl('/docs/push-to-talk/push-to-talk-voice-typing-mac');
  const pageUrl = `${siteConfig.url}${useBaseUrl('/download')}`;
  const pageTitle = translate({
    id: 'landing.download.meta.title',
    message: 'Download LinguaX for Mac – Free 30-Day Trial',
    description: 'Download page title'
  });
  const pageDescription = translate({
    id: 'landing.download.meta.description',
    message: 'Download LinguaX free for 30 days — mouse smooth scrolling, side-button mapping, and push-to-talk on macOS. Or install with brew install --cask linguax.',
    description: 'Download page meta description'
  });
  const {loading, error, releaseInfo, betaReleaseInfo, handleDownload} = useDownload();
  const [attempted, setAttempted] = useState(false);
  const [betaFallbackDownloaded, setBetaFallbackDownloaded] = useState(false);
  const [brewCopied, setBrewCopied] = useState(false);
  const downloadSourceRef = useRef<string>('direct');
  const brewCopyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const betaEnabled = Boolean(siteConfig.customFields?.macOSBetaDownloadEnabled);
  const betaDownloadUrl = betaReleaseInfo?.downloadUrl;
  const betaVersion = betaReleaseInfo?.version;

  useEffect(() => {
    downloadSourceRef.current = resolveDownloadSource();
    return () => {
      if (brewCopyTimerRef.current) {
        clearTimeout(brewCopyTimerRef.current);
      }
    };
  }, []);
  const installSteps = [
    {
      icon: '📦',
      id: 'landing.download.install.step1',
      message: 'Open the downloaded .zip file and extract LinguaX.app.',
    },
    {
      icon: '📁',
      id: 'landing.download.install.step2',
      message: 'Move LinguaX.app to your Applications folder.',
    },
    {
      icon: '🔐',
      id: 'landing.download.install.step3',
      message: 'Open LinguaX and grant required permissions (Accessibility and Input Monitoring) when prompted.',
    },
    {
      icon: '✅',
      id: 'landing.download.install.step4',
      message: 'Verify Mouse+ behavior in your most-used app, then add one app rule and one domain rule for input automation.',
    },
  ] as const;

  useEffect(() => {
    if (attempted) {
      return;
    }

    const requestedChannel = new URLSearchParams(window.location.search).get('channel');
    const betaChannelRequested = requestedChannel?.trim().toLowerCase() === 'beta';
    if (betaChannelRequested) {
      if (betaEnabled && (loading || (!releaseInfo && !error && !betaDownloadUrl))) {
        return;
      }
    }

    const choice = resolveDownloadChannel({
      requestedChannel,
      betaEnabled,
      betaDownloadUrl,
    });

    if (choice.channel === 'beta' && betaDownloadUrl) {
      setAttempted(true);
      const link = document.createElement('a');
      link.href = betaDownloadUrl;
      link.download = '';
      link.style.display = 'none';
      document.body.appendChild(link);
      try {
        link.click();
        trackAppDownload({
          channel: 'beta',
          trigger: 'auto',
          source: downloadSourceRef.current,
          version: betaVersion,
          fileUrl: betaDownloadUrl,
        });
      } finally {
        document.body.removeChild(link);
      }
      return;
    }

    if (loading) {
      return;
    }

    setAttempted(true);
    handleDownload().then((downloaded) => {
      if (downloaded) {
        trackAppDownload({
          channel: 'stable',
          trigger: 'auto',
          source: downloadSourceRef.current,
          version: releaseInfo?.version,
          fileUrl: releaseInfo?.downloadUrl,
        });
      }
      if (choice.betaUnavailable && downloaded) {
        setBetaFallbackDownloaded(true);
      }
    });
  }, [attempted, betaDownloadUrl, betaEnabled, betaVersion, error, handleDownload, loading, releaseInfo]);

  const handleStableButtonClick = useCallback(async () => {
    const downloaded = await handleDownload();
    if (downloaded) {
      trackAppDownload({
        channel: 'stable',
        trigger: 'manual_button',
        source: downloadSourceRef.current,
        version: releaseInfo?.version,
        fileUrl: releaseInfo?.downloadUrl,
      });
    }
  }, [handleDownload, releaseInfo]);

  const handleBetaButtonClick = useCallback(() => {
    trackAppDownload({
      channel: 'beta',
      trigger: 'manual_button',
      source: downloadSourceRef.current,
      version: betaVersion,
      fileUrl: betaDownloadUrl,
    });
  }, [betaDownloadUrl, betaVersion]);

  const handleCopyBrew = useCallback(async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(BREW_INSTALL_COMMAND);
      } else {
        const textarea = document.createElement('textarea');
        textarea.value = BREW_INSTALL_COMMAND;
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
      }
      setBrewCopied(true);
      if (brewCopyTimerRef.current) {
        clearTimeout(brewCopyTimerRef.current);
      }
      brewCopyTimerRef.current = setTimeout(() => {
        setBrewCopied(false);
      }, 2000);
      trackAppDownload({
        channel: 'homebrew',
        trigger: 'copy_command',
        source: downloadSourceRef.current,
        version: releaseInfo?.version,
      });
    } catch {
      // Ignore clipboard failures in restricted browser contexts.
    }
  }, [releaseInfo]);

  const stableDownloadButton = (
    <button className="lx-btn lx-btn-primary" type="button" onClick={handleStableButtonClick} disabled={loading}>
      {loading ? translate({
        id: 'landing.download.cta.loading',
        message: 'Preparing...',
        description: 'Download button loading state'
      }) : translate({
        id: 'landing.download.cta.download',
        message: 'Download Free',
        description: 'Download button text'
      })}
    </button>
  );
  const betaDownloadButton = betaEnabled && betaDownloadUrl ? (
    <a className="lx-btn lx-btn-ghost lx-btn-beta" href={betaDownloadUrl} download onClick={handleBetaButtonClick}>
      <Translate id="landing.download.cta.betaButton" description="LinguaX beta CTA">
        Download Beta
      </Translate>
    </a>
  ) : null;

  return (
    <Layout
      title={pageTitle}
      description={pageDescription}
    >
      <StructuredData type="product" pagePath="/download" pageName="Download" />
      <FaqSchema faqs={[
        {
          q: translate({id: 'landing.download.faq.schema.q1', message: 'What are the system requirements for LinguaX?'}),
          a: translate({id: 'landing.download.faq.schema.a1', message: 'macOS 13 (Ventura) or later, Apple Silicon or Intel Mac. About 10MB disk; no drivers or kernel extensions. Core mouse and input-source processing runs locally. Downloads, updates, and license validation use the network. AIx sends submitted text only when you invoke an AI action and consent. iCloud configuration sync is optional.'}),
        },
        {
          q: translate({id: 'landing.download.faq.schema.q2', message: 'Homebrew Cask or direct download - which should I use?'}),
          a: translate({id: 'landing.download.faq.schema.a2', message: 'Use Homebrew Cask (brew install --cask linguax) if you already manage Mac apps from the terminal - one command install plus auto-update via brew upgrade. Use direct download if you do not use Homebrew - drag LinguaX.app into Applications, the in-app Sparkle updater handles new versions.'}),
        },
        {
          q: translate({id: 'landing.download.faq.schema.q3', message: 'How do I update LinguaX to the latest version?'}),
          a: translate({id: 'landing.download.faq.schema.a3', message: 'Two paths - Homebrew Cask users run brew upgrade --cask linguax; direct download users get an in-app Sparkle updater that checks on launch. Both consume the same appcast so they cannot conflict.'}),
        },
        {
          q: translate({id: 'landing.download.faq.schema.q4', message: 'How do I uninstall LinguaX?'}),
          a: translate({id: 'landing.download.faq.schema.a4', message: 'Homebrew Cask users - brew uninstall --cask linguax removes the app and the cask receipt. Direct download users - drag LinguaX.app to Trash. To also purge preferences and the license file, follow the uninstall notes in the troubleshooting docs.'}),
        },
        {
          q: translate({id: 'landing.download.faq.schema.q5', message: 'Is there a free trial? Do I need to enter a credit card?'}),
          a: translate({id: 'landing.download.faq.schema.a5', message: 'Yes - 30 day full-feature free trial, no credit card required, no account required. After the trial it is a $9.9 one-time Lifetime license for 3 devices. Not a subscription.'}),
        },
      ]} />
      <Head>
        <link rel="canonical" href={pageUrl} />
        <meta
          name="keywords"
          content={translate({
            id: 'landing.download.meta.keywords',
            message: 'download LinguaX, Mouse+ enhancement for macOS, smooth scrolling macOS utility, mouse gesture mapping Mac, app-specific mouse behavior, input automation app'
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
      <main className="lx-page lx-page-download">
        <section className="lx-hero lx-hero-compact lx-reveal">
          <div className="lx-chip">
            <Translate id="landing.download.hero.chip" description="Download hero chip">Start in under 10 minutes</Translate>
          </div>
          <h1>
            <Translate id="landing.download.hero.title" description="Download hero title">
              Download starts automatically. Here's what to do next.
            </Translate>
          </h1>
          <p>
            <Translate id="landing.download.hero.description" description="Download hero description">
              LinguaX fully supports macOS 27 and remains compatible with macOS 13.0 or later. If the download doesn't start, use the button below. Setup takes under 10 minutes.
            </Translate>
            {releaseInfo?.version ? ` ${translate({
              id: 'landing.download.hero.versionPrefix',
              message: 'Latest version:',
              description: 'Version prefix on download page'
            })} v${releaseInfo.version}.` : ''}
            {' '}
            <a href={changelogUrl}>
              <Translate id="landing.download.hero.changelog" description="Download changelog link">See latest changelog</Translate>
            </a>
            {' · '}
            <a href={previousVersionsUrl}>
              <Translate id="landing.download.hero.previousVersions" description="Download previous versions link">Previous versions</Translate>
            </a>
            {betaEnabled ? (
              <>
                {' · '}
                <a href={betaPageUrl}>
                  <Translate id="landing.download.hero.betaPreview" description="Link from download page to Beta overview page">
                    Beta &amp; Windows preview
                  </Translate>
                </a>
              </>
            ) : null}
          </p>
          <div className="lx-actions">
            {stableDownloadButton}
            {betaDownloadButton}
            <a className="lx-btn lx-btn-ghost" href={pricingUrl}>
              <Translate id="landing.download.cta.buyLifetime" description="Buy lifetime button text">Buy Lifetime</Translate>
            </a>
          </div>
          {error ? <p className="lx-inline-error">{error}</p> : null}
          {betaFallbackDownloaded ? (
            <p className="lx-download-beta-hint" role="status" style={{marginTop: '14px', fontSize: '13px', color: 'var(--lx-muted)'}}>
              <Translate id="landing.download.hero.betaUnavailable" description="Fallback message when a requested beta is unavailable">
                Beta is unavailable right now. The stable release was downloaded instead.
              </Translate>
            </p>
          ) : null}
          {betaEnabled && betaVersion ? (
            <p className="lx-download-beta-hint" style={{marginTop: '14px', fontSize: '13px', color: 'var(--lx-muted)'}}>
              <Translate
                id="landing.download.hero.betaMeta"
                description="LinguaX beta version and compatibility line under the CTA row"
                values={{version: betaVersion}}
              >
                {'Beta v{version} — pre-release for macOS 13 or later. Report issues to hello@linguax.app.'}
              </Translate>
            </p>
          ) : null}
          <div className="lx-download-brew-hint">
            <span>
              <Translate id="landing.download.hero.brewHint" description="Homebrew install hint">
                Prefer the terminal? Install with Homebrew Cask:
              </Translate>
            </span>
            <span className="lx-brew-command-group">
              <code className="lx-brew-code">{BREW_INSTALL_COMMAND}</code>
              <button
                type="button"
                className={`lx-brew-copy-btn${brewCopied ? ' lx-brew-copy-btn-copied' : ''}`}
                onClick={handleCopyBrew}
                aria-label={translate({
                  id: 'landing.download.hero.brewCopyAria',
                  message: 'Copy Homebrew install command',
                  description: 'Aria label for Homebrew copy button'
                })}
              >
                {brewCopied ? translate({
                  id: 'landing.download.hero.brewCopied',
                  message: 'Copied',
                  description: 'Homebrew command copied state'
                }) : translate({
                  id: 'landing.download.hero.brewCopy',
                  message: 'Copy',
                  description: 'Homebrew command copy button text'
                })}
              </button>
            </span>
          </div>
        </section>

        <section className="lx-section lx-install-guide lx-reveal">
          <h2>
            <Translate id="landing.download.install.title" description="Download install guide title">
              Setup guide after download
            </Translate>
          </h2>
          <p>
            <Translate id="landing.download.install.description" description="Download install guide description">
              Follow these four steps to install, grant permissions, and complete a simple first setup.
            </Translate>
          </p>
          <ol className="lx-install-steps">
            {installSteps.map((step, index) => (
              <li key={step.id} className="lx-install-step-card">
                <span className="lx-install-step-index">{index + 1}</span>
                <span className="lx-install-step-icon" aria-hidden="true">{step.icon}</span>
                <p className="lx-install-step-text">
                  <Translate id={step.id} description={`Download install guide step ${index + 1}`}>
                    {step.message}
                  </Translate>
                </p>
              </li>
            ))}
          </ol>
          <div className="lx-compat-strip">
            <span style={{fontWeight: 700, color: 'var(--lx-title)', fontSize: '12px'}}>
              <Translate id="landing.download.compat.strip.label" description="Download compat strip label">Requires:</Translate>
            </span>
            {[
              { id: 'landing.download.compat.item1', msg: 'macOS 13 Ventura or later' },
              { id: 'landing.download.compat.item2', msg: 'Apple Silicon or Intel' },
              { id: 'landing.download.compat.item3', msg: 'Accessibility permission' },
              { id: 'landing.download.compat.item4', msg: 'Input Monitoring permission' },
            ].map((item) => (
              <div key={item.id} className="lx-compat-strip-item">
                <span className="lx-compat-dot" />
                <Translate id={item.id} description={`Download compat ${item.id}`}>{item.msg}</Translate>
              </div>
            ))}
          </div>
        </section>

        <section className="lx-section lx-reveal">
          <div className="lx-section-label">
            <Translate id="landing.download.onboard.section.label" description="Download onboard label">First session</Translate>
          </div>
          <h2>
            <Translate id="landing.download.onboard.title" description="Download onboard title">Your first 10 minutes</Translate>
          </h2>
          <p style={{color: 'var(--lx-muted)', fontSize: '14px', marginBottom: '16px'}}>
            <Translate id="landing.download.onboard.description" description="Download onboard description">Don't try to configure everything at once. Start small and add layers.</Translate>
          </p>
          <div className="lx-onboard-grid">
            <div className="lx-onboard-card lx-stagger">
              <div className="lx-onboard-num">1</div>
              <h4><Translate id="landing.download.onboard.card1.title" description="Download onboard card1 title">Enable smooth scrolling</Translate></h4>
              <p><Translate id="landing.download.onboard.card1.description" description="Download onboard card1 description">Go to Mouse+ and turn on smooth scrolling. Adjust the curve until scrolling feels right in your main app.</Translate></p>
              <span className="lx-onboard-tag"><Translate id="landing.download.onboard.card1.tag" description="Download onboard card1 tag">Mouse+ tab</Translate></span>
            </div>
            <div className="lx-onboard-card lx-stagger">
              <div className="lx-onboard-num">2</div>
              <h4><Translate id="landing.download.onboard.card2.title" description="Download onboard card2 title">Map one side button</Translate></h4>
              <p><Translate id="landing.download.onboard.card2.description" description="Download onboard card2 description">Pick the action you'd use most: push-to-talk, app launch, or a system shortcut. One button is enough to start.</Translate></p>
              <span className="lx-onboard-tag"><Translate id="landing.download.onboard.card2.tag" description="Download onboard card2 tag">Mouse+ → Mapping</Translate></span>
            </div>
            <div className="lx-onboard-card lx-stagger">
              <div className="lx-onboard-num">3</div>
              <h4><Translate id="landing.download.onboard.card3.title" description="Download onboard card3 title">Add your first rule</Translate></h4>
              <p><Translate id="landing.download.onboard.card3.description" description="Download onboard card3 description">Set one app rule and one domain rule. LinguaX will switch your input source automatically.</Translate></p>
              <span className="lx-onboard-tag"><Translate id="landing.download.onboard.card3.tag" description="Download onboard card3 tag">Mapping tab</Translate></span>
            </div>
          </div>
        </section>

        <section className="lx-section lx-reveal">
          <h2><Translate id="landing.download.guides.title" description="Download guides section title">Need setup help?</Translate></h2>
          <ul className="lx-guide-list">
            <li>
              <a className="lx-guide-link" href={smoothScrollGuideUrl}>
                〰️ <Translate id="landing.download.guides.item1" description="Download guide item 1">Fix choppy mouse scrolling on macOS</Translate>
                <span className="lx-guide-link-arrow">→</span>
              </a>
            </li>
            <li>
              <a className="lx-guide-link" href={sideButtonGuideUrl}>
                🖱 <Translate id="landing.download.guides.item2" description="Download guide item 2">Map mouse side buttons on macOS</Translate>
                <span className="lx-guide-link-arrow">→</span>
              </a>
            </li>
            <li>
              <a className="lx-guide-link" href={pttGuideUrl}>
                🎙 <Translate id="landing.download.guides.item3" description="Download guide item 3">Set up push-to-talk voice typing with a mouse button</Translate>
                <span className="lx-guide-link-arrow">→</span>
              </a>
            </li>
            <li>
              <a className="lx-guide-link" href={inputAutomationGuideUrl}>
                ⌨️ <Translate id="landing.download.guides.item4" description="Download guide item 4">Auto switch input source by app and domain</Translate>
                <span className="lx-guide-link-arrow">→</span>
              </a>
            </li>
            <li>
              <a className="lx-guide-link" href={previousVersionsUrl}>
                🗂 <Translate id="landing.download.guides.item5" description="Download guide item 5">Download previous versions & rollback guide</Translate>
                <span className="lx-guide-link-arrow">→</span>
              </a>
            </li>
          </ul>
        </section>

        <section className="lx-section lx-reveal">
          <div className="lx-pricing-nudge">
            <div className="lx-pricing-nudge-text">
              <Translate id="landing.download.nudge.text" description="Download pricing nudge text">
                Using LinguaX daily after 30 days? Upgrade to Lifetime to keep your setup running. One-time, no subscription.
              </Translate>
            </div>
            <div style={{textAlign: 'center', flexShrink: 0}}>
              <div className="lx-pricing-nudge-price">
                <Translate id="landing.download.nudge.price" description="Download nudge price">$9.9</Translate>
                <span><Translate id="landing.download.nudge.period" description="Download nudge period">once</Translate></span>
              </div>
              <a className="lx-btn lx-btn-primary" href={pricingUrl} style={{marginTop: '8px', fontSize: '13px', padding: '9px 16px', display: 'block', width: '100%', textAlign: 'center'}}>
                <Translate id="landing.download.nudge.cta" description="Download nudge cta">Upgrade to Lifetime</Translate>
              </a>
            </div>
          </div>
        </section>
      </main>
    </Layout>
  );
}
