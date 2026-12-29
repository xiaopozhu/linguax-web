export type DownloadChannel = 'stable' | 'beta' | 'homebrew' | 'winget';
export type DownloadTrigger = 'auto' | 'manual_button' | 'copy_command';

export interface TrackDownloadParams {
  channel: DownloadChannel;
  trigger: DownloadTrigger;
  source?: string;
  version?: string;
  fileUrl?: string;
}

export interface TrackDownloadCtaParams {
  source: string;
  placement: string;
}

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

const DOWNLOAD_SOURCE_STORAGE_KEY = 'linguax_download_source';

const sanitizeSource = (value: string | null | undefined): string => {
  if (!value) {
    return '';
  }
  return value
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9_:/-]/g, '')
    .slice(0, 64);
};

export const withDownloadSource = (downloadUrl: string, source: string): string => {
  const cleanSource = sanitizeSource(source);
  if (!cleanSource) {
    return downloadUrl;
  }
  const separator = downloadUrl.includes('?') ? '&' : '?';
  return `${downloadUrl}${separator}from=${encodeURIComponent(cleanSource)}`;
};

export const rememberDownloadSource = (source: string): void => {
  if (typeof window === 'undefined') {
    return;
  }
  const cleanSource = sanitizeSource(source);
  if (!cleanSource) {
    return;
  }
  try {
    window.sessionStorage.setItem(DOWNLOAD_SOURCE_STORAGE_KEY, cleanSource);
  } catch {
    // Ignore storage access failures in private browsing contexts.
  }
};

export const resolveDownloadSource = (): string => {
  if (typeof window === 'undefined') {
    return 'direct';
  }

  const fromParam = sanitizeSource(new URLSearchParams(window.location.search).get('from'));
  if (fromParam) {
    rememberDownloadSource(fromParam);
    return fromParam;
  }

  try {
    const stored = sanitizeSource(window.sessionStorage.getItem(DOWNLOAD_SOURCE_STORAGE_KEY));
    if (stored) {
      return stored;
    }
  } catch {
    // Ignore storage access failures.
  }

  if (document.referrer) {
    try {
      const refUrl = new URL(document.referrer);
      if (refUrl.origin === window.location.origin) {
        const refPath = sanitizeSource(refUrl.pathname || '/');
        return refPath ? `ref:${refPath}` : 'ref:/';
      }
    } catch {
      // Ignore malformed referrer URLs.
    }
  }

  return 'direct';
};

export const trackDownloadCtaClick = ({source, placement}: TrackDownloadCtaParams): void => {
  rememberDownloadSource(source);
  if (typeof window === 'undefined' || typeof window.gtag !== 'function') {
    return;
  }
  window.gtag('event', 'download_cta_click', {
    cta_source: sanitizeSource(source) || 'unknown',
    cta_placement: sanitizeSource(placement) || 'unknown',
  });
};

export const trackAppDownload = ({
  channel,
  trigger,
  source,
  version,
  fileUrl,
}: TrackDownloadParams): void => {
  if (typeof window === 'undefined' || typeof window.gtag !== 'function') {
    return;
  }
  window.gtag('event', 'app_download', {
    download_channel: channel,
    download_trigger: trigger,
    download_source: sanitizeSource(source) || 'direct',
    app_version: version || 'unknown',
    file_url: fileUrl || '',
  });
};
