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

const mount = async (box) => {
  await loadScript();
  box.innerHTML = '';
  window.Calendly?.initInlineWidget({ url: box.dataset.calUrl, parentElement: box });
  track('calendar_view', { location: 'final' });
};

const box = document.querySelector('[data-cal-lazy]');
if (box && 'IntersectionObserver' in window) {
  const io = new IntersectionObserver(
    (entries) => {
      if (entries.some((e) => e.isIntersecting)) {
        io.disconnect();
        mount(box);
      }
    },
    { rootMargin: '400px 0px' }
  );
  io.observe(box);
}

// Any Calendly booking on the site: record it and show the thank-you page.
let booked = false;
window.addEventListener('message', (e) => {
  if (booked || typeof e.origin !== 'string' || !e.origin.includes('calendly.com')) return;
  if (e.data?.event !== 'calendly.event_scheduled') return;
  booked = true;
  trackLead('booking_complete', { location: box ? 'final' : 'booking_page' });
  setTimeout(() => window.location.assign('/booked.html'), 600);
});
