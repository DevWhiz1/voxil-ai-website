/* =========================
GA4 tag + event tracking

Paste the GA4 Measurement ID (G-XXXXXXXXXX) into GA4_ID to turn tracking on.
Until then nothing loads and every event is a no-op.

Events:
- cta_click:         any link with data-cta="<location>_<label>" (e.g. hero_book);
                     location is header, hero, section, sticky or final
- demo_call_click:   a "Call our AI" link (data-demo-call="<location>")
- browser_demo_start: first message sent in the browser demo chat
- calendar_view:     the booking calendar was shown (booking page or final CTA)
- booking_complete:  a local business booked (Calendly "event scheduled", see
                     src/js/common/cal-lazy.js), then /booked.html
- partner_booking_complete: an agency booked a partner call, then /booked-partner.html
- book_type_select:  "Which describes you?" answered on the booking page
- booking_page_view: the booking page was opened (top of the booking funnel)
- form_submit:       the contact form was sent successfully
- calculator_used:   the missed-call calculator returned a result
- scroll_25/50/75/90: scroll depth, once each per page
- generate_lead:     sent with form_submit and booking_complete; mark this one
                     as a key event (conversion) in GA4 > Admin > Events

Microsoft Clarity (free heatmaps and recordings): paste the project ID into
CLARITY_ID. Nothing loads while it is empty.
The ?source= parameter on the current page is attached so leads can be traced
back to the button that sent the visitor (e.g. source=pricing).
=========================== */

const GA4_ID = '';
const CLARITY_ID = '';

if (GA4_ID) {
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    window.dataLayer.push(arguments);
  };
  window.gtag('js', new Date());
  window.gtag('config', GA4_ID);
  const load = () => {
    const s = document.createElement('script');
    s.async = true;
    s.src = `https://www.googletagmanager.com/gtag/js?id=${GA4_ID}`;
    document.head.appendChild(s);
  };
  // Load after the page is idle so the tag never delays the first paint.
  if ('requestIdleCallback' in window) requestIdleCallback(load, { timeout: 4000 });
  else setTimeout(load, 2000);
}

if (CLARITY_ID) {
  const loadClarity = () => {
    window.clarity =
      window.clarity ||
      function clarity() {
        (window.clarity.q = window.clarity.q || []).push(arguments);
      };
    const s = document.createElement('script');
    s.async = true;
    s.src = `https://www.clarity.ms/tag/${CLARITY_ID}`;
    document.head.appendChild(s);
  };
  if ('requestIdleCallback' in window) requestIdleCallback(loadClarity, { timeout: 5000 });
  else setTimeout(loadClarity, 3000);
}

const source = () => new URLSearchParams(window.location.search).get('source') || undefined;

export const track = (name, params = {}) => {
  if (typeof window.gtag === 'function') window.gtag('event', name, { ...params, source: params.source ?? source() });
};

// Lead events also fire generate_lead, the event to mark as a GA4 conversion.
export const trackLead = (name, params = {}) => {
  track(name, params);
  track('generate_lead', { method: name, ...params });
};

if (window.location.pathname.startsWith('/book-meeting')) {
  track('booking_page_view');
}

document.addEventListener('click', (e) => {
  const cta = e.target.closest('[data-cta]');
  if (cta) track('cta_click', { label: cta.dataset.cta, location: cta.dataset.cta.split('_')[0] });
  const demo = e.target.closest('[data-demo-call]');
  if (demo) track('demo_call_click', { location: demo.dataset.demoCall });
});

// Scroll depth, once per threshold per page.
const marks = [25, 50, 75, 90];
const seen = new Set();
let ticking = false;
window.addEventListener(
  'scroll',
  () => {
    if (ticking || seen.size === marks.length) return;
    ticking = true;
    requestAnimationFrame(() => {
      ticking = false;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const pct = max > 0 ? (window.scrollY / max) * 100 : 100;
      marks.forEach((m) => {
        if (pct >= m && !seen.has(m)) {
          seen.add(m);
          track(`scroll_${m}`);
        }
      });
    });
  },
  { passive: true }
);
