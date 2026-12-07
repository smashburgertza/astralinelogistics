import { GA_MEASUREMENT_ID } from './gaConfig';

type Gtag = (...args: unknown[]) => void;
type Params = Record<string, string | number | boolean | undefined>;

declare global {
  interface Window {
    dataLayer: unknown[];
    gtag?: Gtag;
  }
}

// Keys that could carry personal data are never sent to Google Analytics.
const BLOCKED_KEYS = /(name|email|phone|address|message|password|user_?id|customer|tracking)/i;
const LOOKS_PERSONAL = /(@|\+?\d[\d\s-]{6,}\d)/;

export function sanitizeParams(params: Params = {}): Params {
  const out: Params = {};
  for (const [key, value] of Object.entries(params)) {
    if (value === undefined || BLOCKED_KEYS.test(key)) continue;
    if (typeof value === 'string' && LOOKS_PERSONAL.test(value)) continue;
    out[key] = typeof value === 'string' ? value.slice(0, 100) : value;
  }
  return out;
}

/** Removes query parameters that could identify a person before a URL reaches GA. */
export function sanitizeUrl(href: string): string {
  try {
    const url = new URL(href);
    for (const [key, value] of Array.from(url.searchParams.entries())) {
      if (BLOCKED_KEYS.test(key) || LOOKS_PERSONAL.test(value) || /token|code|session|ref_id/i.test(key)) {
        url.searchParams.delete(key);
      }
    }
    url.hash = '';
    return url.toString();
  } catch {
    return href.split('?')[0];
  }
}

function syncPageLocation() {
  window.gtag?.('set', { page_location: sanitizeUrl(location.href) });
}

let installed = false;

/** Loads GA4 once. Consent Mode defaults in index.html decide what it may store. */
export function installAnalytics() {
  if (installed || typeof window === 'undefined' || !GA_MEASUREMENT_ID) return;
  // Skip if another GA tag for this ID is already on the page.
  if (document.querySelector(`script[src*="googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}"]`)) {
    installed = true;
    return;
  }
  installed = true;
  window.dataLayer = window.dataLayer || [];
  if (!window.gtag) {
    window.gtag = function gtag() {
      // eslint-disable-next-line prefer-rest-params -- gtag.js needs the Arguments object
      window.dataLayer.push(arguments);
    };
  }
  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`;
  document.head.appendChild(script);

  window.gtag('set', 'developer_id.dZjgwMW', true);
  window.gtag('js', new Date());
  // First page view comes from config; later route changes come from GA4's
  // enhanced measurement (browser history events), so none are sent manually.
  // Keep the address GA records free of personal query parameters, on every route change.
  for (const method of ['pushState', 'replaceState'] as const) {
    const original = history[method].bind(history);
    history[method] = (...args: Parameters<History['pushState']>) => {
      original(...args);
      syncPageLocation();
    };
  }
  window.addEventListener('popstate', syncPageLocation);

  syncPageLocation();
  window.gtag('config', GA_MEASUREMENT_ID, {
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
  });

  // WhatsApp links anywhere on the site.
  document.addEventListener(
    'click',
    (e) => {
      const link = (e.target as Element | null)?.closest?.('a[href]') as HTMLAnchorElement | null;
      if (!link) return;
      if (/wa\.me|whatsapp\.com/i.test(link.href)) {
        trackEvent('whatsapp_click', { link_location: link.dataset.gaLocation || location.pathname });
      } else if (/^tel:/i.test(link.href)) {
        trackEvent('phone_click', { link_location: link.dataset.gaLocation || location.pathname });
      } else if (/^mailto:/i.test(link.href)) {
        trackEvent('email_click', { link_location: link.dataset.gaLocation || location.pathname });
      }
    },
    true,
  );
}

export function trackEvent(name: string, params?: Params) {
  if (typeof window === 'undefined' || !window.gtag) return;
  window.gtag('event', name, sanitizeParams(params));
}
