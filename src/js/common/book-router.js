/* =========================
Booking page router (/book-meeting.html).
"Which describes you?" picks the agenda panel and the Calendly URL, and tells
cal-lazy.js which thank-you page to open after booking. ?type=agency (or a
source starting with "agency"/"partner") preselects the agency path.
=========================== */
import { mountCalendar } from './cal-lazy';
import { track } from '../utils/track';

const box = document.querySelector('[data-cal-box]');
const choice = document.querySelector('[data-book-choice]');

if (box && choice) {
  const params = new URLSearchParams(window.location.search);
  const src = params.get('source') || '';
  const initial = params.get('type') === 'agency' || /^(agency|partner)/.test(src) ? 'agency' : 'business';
  const radios = choice.querySelectorAll('input[name="book-type"]');

  const apply = (type, fromUser) => {
    radios.forEach((r) => (r.checked = r.value === type));
    document.querySelectorAll('[data-book-panel]').forEach((p) => (p.hidden = p.dataset.bookPanel !== type));
    mountCalendar(box, type === 'agency' ? box.dataset.urlAgency : box.dataset.urlBusiness, type);
    if (fromUser) track('book_type_select', { type });
  };

  radios.forEach((r) => r.addEventListener('change', () => apply(r.value, true)));
  apply(initial, false);
}
