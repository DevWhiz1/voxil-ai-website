/* =========================
Google AdSense, loaded on demand

Ads run only on content pages: the blog and free resources (which include the
statistics pages). Service, industry, location, agency, pricing, case-study,
home and booking pages stay ad-free, because one lost lead there is worth more
than months of ad income.

The AdSense script is large and auto ads can push the page down when they
fill, so it is injected only after the visitor's first scroll, touch, key
press or pointer move. Noindex pages (demo funnels) are always skipped.
=========================== */

import { firstInteraction } from './interaction';

const ADSENSE_CLIENT = 'ca-pub-1553070913460255';
const AD_PATHS = ['/blog/', '/resources/'];

const isNoindex = () => {
  const robots = document.querySelector('meta[name="robots"]');
  return robots && /noindex/i.test(robots.getAttribute('content') || '');
};

const isContentPage = () => AD_PATHS.some((p) => window.location.pathname.startsWith(p));

if (isContentPage() && !isNoindex()) {
  firstInteraction.then(() => {
    if (document.querySelector(`script[src*="adsbygoogle.js"]`)) return;
    const script = document.createElement('script');
    script.async = true;
    script.crossOrigin = 'anonymous';
    script.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT}`;
    document.head.appendChild(script);
  });
}
