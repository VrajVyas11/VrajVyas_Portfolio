import { inject } from '@vercel/analytics';

/** Google Analytics, property "Vraj Vyas Portfolio". The number is public, every visitor's browser sees it. */
const GOOGLE = 'G-T3NNM451T2';
const SITE = 'vrajvyasportfolio.vercel.app';

// The European Economic Area, the United Kingdom and Switzerland ask for consent before cookies are set, so none are set there.
const ASK_FIRST = 'AT BE BG HR CY CZ DK EE FI FR DE GR HU IE IT LV LT LU MT NL PL PT RO SK SI ES SE IS LI NO GB CH'.split(' ');
const NO_ADS = { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' };

function start() {
  inject({ mode: 'production' });
  const queue: unknown[] = ((window as unknown as { dataLayer?: unknown[] }).dataLayer ??= []);
  // Google reads the "arguments" object itself. A normal array is ignored.
  // eslint-disable-next-line prefer-rest-params, @typescript-eslint/no-unused-vars
  function gtag(..._: unknown[]) { queue.push(arguments); }
  gtag('consent', 'default', { ...NO_ADS, analytics_storage: 'granted' });
  gtag('consent', 'default', { ...NO_ADS, analytics_storage: 'denied', region: ASK_FIRST });
  gtag('js', new Date());
  gtag('config', GOOGLE, { allow_google_signals: false });
  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GOOGLE}`;
  document.head.append(script);
}

/** Counts visits on the real site only, and only after the page has loaded, so it never slows the first view. */
export function countVisits() {
  if (location.hostname !== SITE) return;
  if (document.readyState === 'complete') start();
  else addEventListener('load', start, { once: true });
}
