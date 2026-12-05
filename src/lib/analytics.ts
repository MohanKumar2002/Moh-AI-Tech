'use client';

type EventParams = Record<string, string | number | boolean | undefined>;

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    clarity?: (...args: unknown[]) => void;
  }
}

/**
 * Fires a safe analytics event to Google Analytics 4 (and Clarity if present)
 * without throwing when analytics env vars are not configured.
 */
export function trackEvent(eventName: string, params: EventParams = {}): void {
  if (typeof window === 'undefined') return;
  try {
    if (typeof window.gtag === 'function') {
      window.gtag('event', eventName, {
        page_path: window.location.pathname,
        ...params,
      });
    }
    if (typeof window.clarity === 'function') {
      window.clarity('set', eventName, JSON.stringify(params));
    }
  } catch {
    // Non-fatal telemetry guard
  }
}

/**
 * Captures UTM / referrer / current page attribution for lead forms.
 */
export function getLeadAttribution(): {
  sourcePage: string;
  referrer: string;
  utmSource: string;
  utmMedium: string;
  utmCampaign: string;
} {
  if (typeof window === 'undefined') {
    return {
      sourcePage: '/',
      referrer: 'direct',
      utmSource: '',
      utmMedium: '',
      utmCampaign: '',
    };
  }
  const params = new URLSearchParams(window.location.search);
  return {
    sourcePage: `${window.location.pathname}${window.location.search}`,
    referrer: document.referrer || 'direct',
    utmSource: params.get('utm_source') || params.get('source') || '',
    utmMedium: params.get('utm_medium') || '',
    utmCampaign: params.get('utm_campaign') || '',
  };
}
