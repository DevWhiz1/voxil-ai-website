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

export const mountCalendar = async (box, url, kind = 'business', location = 'booking_page') => {
  calKind = kind;
  await loadScript();
  box.innerHTML = '';
  window.Calendly?.initInlineWidget({ url, parentElement: box });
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
