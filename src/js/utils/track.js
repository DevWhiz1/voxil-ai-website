/* =========================
GA4 tag + event tracking

Paste the GA4 Measurement ID (G-XXXXXXXXXX) into GA4_ID to turn tracking on.
Until then nothing loads and every event is a no-op.

Events:
- cta_click:         any link with data-cta="<label>" (e.g. pricing_hero)
- booking_page_view: the booking page was opened (top of the booking funnel)
- form_submit:       the contact form was sent successfully
- call_booked:       Calendly's "event scheduled" message on the booking page
- generate_lead:     sent with form_submit and call_booked; mark this one as a
                     key event (conversion) in GA4 > Admin > Events
The ?source= parameter on the current page is attached so leads can be traced
back to the button that sent the visitor (e.g. source=pricing).
=========================== */

const GA4_ID = '';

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

const source = () => new URLSearchParams(window.location.search).get('source') || undefined;

export const track = (name, params = {}) => {
  if (typeof window.gtag === 'function') window.gtag('event', name, { ...params, source: params.source ?? source() });
};

// Lead events also fire generate_lead, the event to mark as a GA4 conversion.
export const trackLead = (name, params = {}) => {
  track(name, params);
  track('generate_lead', { method: name, ...params });
};

if (window.location.pathname.startsWith('/book-meeting')) track('booking_page_view');

document.addEventListener('click', (e) => {
  const el = e.target.closest('[data-cta]');
  if (el) track('cta_click', { label: el.dataset.cta });
});

window.addEventListener('message', (e) => {
  if (typeof e.origin === 'string' && e.origin.includes('calendly.com') && e.data?.event === 'calendly.event_scheduled') {
    trackLead('call_booked');
  }
});
