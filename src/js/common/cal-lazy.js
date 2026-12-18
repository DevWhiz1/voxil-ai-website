/* =========================
Lazy calendar for the closing CTA (src/components/shared/cta.htm).
Loads Calendly's widget only when [data-cal-lazy] comes near the viewport,
fires calendar_view once, and sends booked visitors to the thank-you page.
=========================== */
import { track, trackLead } from '../utils/track';

const WIDGET = 'https://assets.calendly.com/assets/external/widget.js';

const loadScript = () =>
  new Promise((resolve) => {
    if (window.Calendly) return resolve();
    const existing = document.querySelector(`script[src="${WIDGET}"]`);
    if (existing) return existing.addEventListener('load', () => resolve(), { once: true });
    const s = document.createElement('script');
    s.src = WIDGET;
    s.async = true;
    s.onload = () => resolve();
    document.head.appendChild(s);
  });

// Which audience the visible calendar is for: 'business' or 'agency'.
// Decides the thank-you page (separate URLs so GA4 can tell them apart).
let calKind = 'business';

// Hides the loader once Calendly reports in (any calendly.* message from this
// box's iframe) or its iframe has loaded; a 15s fallback means it never sticks.
const showLoader = (box) => {
  const loader = box.querySelector('[data-cal-loader]');
  if (!loader) return;
  loader.classList.remove('is-done');
  loader.removeAttribute('aria-hidden');
};

// Call after the old iframe is removed, so only the new one is watched.
const watchReady = (box) => {
  const loader = box.querySelector('[data-cal-loader]');
  if (!loader) return;
  let done = false;
  const hide = () => {
    if (done) return;
    done = true;
    loader.classList.add('is-done');
    loader.setAttribute('aria-hidden', 'true');
    window.removeEventListener('message', onMsg);
  };
  const onMsg = (e) => {
    const frame = box.querySelector('iframe');
    if (typeof e.origin === 'string' && e.origin.includes('calendly.com') && typeof e.data?.event === 'string' && e.data.event.startsWith('calendly.') && (!frame || e.source === frame.contentWindow)) hide();
  };
  window.addEventListener('message', onMsg);
  const target = box.querySelector('[data-cal-target]') || box;
  // Fallback only: the iframe's load event fires before Calendly draws its slots,
  // so wait a little longer to avoid flashing an empty white box.
  const watch = (f) => f.addEventListener('load', () => setTimeout(hide, 2500), { once: true });
  const existing = target.querySelector('iframe');
  if (existing) watch(existing);
  else {
    const mo = new MutationObserver(() => {
      const f = target.querySelector('iframe');
      if (f) {
        mo.disconnect();
        watch(f);
      }
    });
    mo.observe(target, { childList: true, subtree: true });
  }
  setTimeout(hide, 15000);
};

export const mountCalendar = async (box, url, kind = 'business', location = 'booking_page') => {
  calKind = kind;
  const target = box.querySelector('[data-cal-target]') || box;
  showLoader(box);
  await loadScript();
  target.innerHTML = '';
  watchReady(box);
  window.Calendly?.initInlineWidget({ url, parentElement: target });
  track('calendar_view', { location, type: kind });
};

// Lazy calendars (closing CTA on most pages, partner CTA on /for-agencies/).
document.querySelectorAll('[data-cal-lazy]').forEach((box) => {
  if (!('IntersectionObserver' in window)) return;
  const io = new IntersectionObserver(
    (entries) => {
      if (entries.some((e) => e.isIntersecting)) {
        io.disconnect();
        mountCalendar(box, box.dataset.calUrl, box.dataset.calKind || 'business', 'final');
      }
    },
    { rootMargin: '400px 0px' }
  );
  io.observe(box);
});

// Any Calendly booking on the site: record it and show the matching thank-you page.
let booked = false;
window.addEventListener('message', (e) => {
  if (booked || typeof e.origin !== 'string' || !e.origin.includes('calendly.com')) return;
  if (e.data?.event !== 'calendly.event_scheduled') return;
  booked = true;
  trackLead(calKind === 'agency' ? 'partner_booking_complete' : 'booking_complete', { type: calKind });
  setTimeout(() => window.location.assign(calKind === 'agency' ? '/booked-partner.html' : '/booked.html'), 600);
});
