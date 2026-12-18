import { track } from '../utils/track';
/* =========================
Live chat widget (portfolio page and demo funnels)

Markup comes from scripts/templates/portfolio.js:
  <div data-chat data-bot="voxil" data-greeting="…">
    <div data-chat-log></div>
    <div data-chat-suggest><button class="chat-chip">…</button></div>
    <form data-chat-form><input name="message" /></form>
  </div>

Messages go to /api/chat (Vercel function, Claude). When the API is not
reachable (local dev, missing key, rate limit) the widget answers from a small
set of scripted replies so the demo never looks broken.
=========================== */

const MAX_HISTORY = 12;
const SITE = 'https://www.voxilai.tech';

const VOXIL_REPLIES = [
  [/price|cost|pricing|how much|budget|quote/i, `Plans start at $97 a month plus a $200 setup for Missed-Call Rescue. AI Front Desk is $297 a month plus $497 setup and $0.40 per call minute. Every plan has a 14-day free trial: ${SITE}/pricing/`],
  [/trial|guarantee|risk/i, `Every plan starts with a 14-day free trial on your real calls. If it doesn't book jobs you would have missed, you walk away. Details: ${SITE}/support/`],
  [/how long|when|live|days|setup time/i, 'Packaged plans go live in 10 business days from your onboarding form. You spend about an hour on it.'],
  [/jobber|housecall|servicetitan|job software|calendar/i, `Bookings go straight into your calendar or GoHighLevel. For Jobber, Housecall Pro or ServiceTitan we show you exactly how jobs reach it on the call: ${SITE}/integrations/`],
  [/emergenc|after.?hours|night|weekend/i, 'You decide what counts as an emergency. Those calls ring your on-call phone right away, and everything else gets booked.'],
  [/agency|white.?label|resell/i, `We work with agencies as a white label partner, quoted on a call: ${SITE}/for-agencies/`],
  [/^(hi|hello|hey|salam|yo)\b/i, 'Hi! What kind of business do you run, and where are calls or jobs slipping right now?'],
];
const VOXIL_DEFAULT = `Good question. The quickest way to a precise answer is the free 30-minute call: ${SITE}/book-meeting.html. You can also email info@voxilai.tech.`;

// Sample plumbing company (homepage browser demo) when the API is unreachable.
const PLUMBER_REPLIES = [
  [/gas/i, 'This is the AI assistant for Sample Plumbing Co. If you smell gas, please leave the building now, avoid light switches and flames, and call your gas company emergency line or 911 from outside. I am alerting our on-call plumber right now.'],
  [/flood|burst|leak|water everywhere|sewage|backing up/i, 'I am the AI assistant for Sample Plumbing Co. and I can help. Is water still running right now, and can you reach the main shutoff valve?'],
  [/price|cost|how much|charge|fee/i, 'Our service call fee is $89. The plumber quotes the repair on site before starting. Would you like me to book a visit?'],
  [/book|appointment|schedule|come out|time/i, 'I can book that. I have tomorrow at 8:00 AM or 1:00 PM. Which works better, and what is the service address?'],
  [/real|robot|ai|human|who built/i, `I am an AI receptionist demo built by Voxilai. It can be set up on your own number with your prices and service area: ${SITE}/book-meeting.html`],
];
// Any-business demo (homepage) when the API is unreachable: remembers the chosen business.
const anyDemoReply = (text, state) => {
  const m = text.match(/\b(?:be|as|am|run|i'm|im)\s+(?:a|an)?\s*([a-z][a-z &-]{2,30})/i);
  if (!state.biz && m) {
    state.biz = m[1].trim().replace(/[.!?]$/, '');
    return `Great, I'm now the AI assistant for Sample ${state.biz.replace(/\b\w/g, (c) => c.toUpperCase())}. Go ahead and call in as a customer: what can I help you with today?`;
  }
  if (!state.biz) return 'What kind of business should I be today? For example a plumber, an HVAC company, a med spa, a dental office or a law firm.';
  if (/price|cost|how much|charge|fee/i.test(text)) return 'The business confirms pricing directly, so I will not guess. I can book you in and they will go over it with you. Does tomorrow at 10:00 AM or 2:00 PM work?';
  if (/gas|smoke|fire|emergenc|urgent|burst|flood/i.test(text)) return 'If anyone is in danger, please get to safety and call 911 now. I am alerting the on-call person right away. What is the address?';
  if (/real|robot|ai|human|who built/i.test(text)) return `I am an AI receptionist demo built by Voxilai. It can be set up on your own number with your services and prices: ${SITE}/book-meeting.html`;
  return 'I can help with that. Can I take your name and the best number to reach you, and would tomorrow at 10:00 AM or 2:00 PM work?';
};

const PLUMBER_DEFAULT = 'Thanks for calling Sample Plumbing Co., I am the AI assistant. What is going on with your plumbing today, and what is the service address?';

// Funnel bots fall back to the FAQ on their own page.
const faqReply = (text) => {
  const words = text.toLowerCase().match(/[a-z]{4,}/g) || [];
  let best = null;
  let score = 0;
  document.querySelectorAll('.faq-item').forEach((item) => {
    const q = item.querySelector('.faq-trigger span')?.textContent || '';
    const a = item.querySelector('.faq-panel-inner')?.textContent || '';
    const hay = `${q} ${a}`.toLowerCase();
    const s = words.filter((w) => hay.includes(w)).length;
    if (s > score) {
      score = s;
      best = a.trim();
    }
  });
  return best || 'Happy to help! The quickest way to get started is the short form at the top of this page, it takes about 30 seconds.';
};

const scriptedState = {};
const scripted = (bot, text) => {
  if (bot === 'any-demo') return anyDemoReply(text, scriptedState);
  if (bot === 'plumber-demo') return (PLUMBER_REPLIES.find(([re]) => re.test(text)) || [null, PLUMBER_DEFAULT])[1];
  if (bot !== 'voxil') return faqReply(text);
  const hit = VOXIL_REPLIES.find(([re]) => re.test(text));
  return hit ? hit[1] : VOXIL_DEFAULT;
};

// Renders text with bare URLs turned into links; never injects HTML.
const renderText = (el, text) => {
  text.split(/(https?:\/\/[^\s]+)/g).forEach((part, i) => {
    if (i % 2 === 0) {
      if (part) el.appendChild(document.createTextNode(part));
      return;
    }
    const trail = part.match(/[.,!?)]+$/)?.[0] || '';
    const url = trail ? part.slice(0, -trail.length) : part;
    const a = document.createElement('a');
    a.href = url;
    a.textContent = url.replace(/^https?:\/\/(www\.)?/, '');
    a.className = 'underline underline-offset-2';
    if (!url.startsWith(SITE)) {
      a.target = '_blank';
      a.rel = 'noopener';
    }
    el.appendChild(a);
    if (trail) el.appendChild(document.createTextNode(trail));
  });
};

const initChat = (root) => {
  const log = root.querySelector('[data-chat-log]');
  const form = root.querySelector('[data-chat-form]');
  const input = form.querySelector('input');
  const send = form.querySelector('button');
  const suggest = root.querySelector('[data-chat-suggest]');
  const bot = root.dataset.bot || 'voxil';
  const history = [];
  let busy = false;
  let offline = false;

  const bubble = (role, text) => {
    const p = document.createElement('p');
    p.className = role === 'user' ? 'bubble-out' : 'bubble-in';
    renderText(p, text);
    log.appendChild(p);
    log.scrollTop = log.scrollHeight;
    return p;
  };

  const typing = () => {
    const p = document.createElement('p');
    p.className = 'bubble-in';
    p.innerHTML = '<span class="typing" role="img" aria-label="Assistant is typing"><span></span><span></span><span></span></span>';
    log.appendChild(p);
    log.scrollTop = log.scrollHeight;
    return p;
  };

  const ask = async (messages) => {
    if (offline) throw new Error('offline');
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 25000);
    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ bot, messages }),
        signal: ctrl.signal,
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.reply) throw new Error(data.error || `HTTP ${res.status}`);
      return data.reply;
    } finally {
      clearTimeout(timer);
    }
  };

  const submit = async (text) => {
    text = text.trim().slice(0, 600);
    if (!text || busy) return;
    busy = true;
    send.disabled = true;
    if (suggest) suggest.hidden = true;
    if (!history.length) track('browser_demo_start', { bot });
    bubble('user', text);
    history.push({ role: 'user', content: text });
    const dots = typing();

    let reply;
    try {
      reply = await ask(history.slice(-MAX_HISTORY));
    } catch {
      // Keep the conversation going with scripted answers from here on.
      offline = true;
      await new Promise((r) => setTimeout(r, 600));
      reply = scripted(bot, text);
    }
    dots.remove();
    bubble('assistant', reply);
    history.push({ role: 'assistant', content: reply });
    busy = false;
    send.disabled = false;
  };

  if (root.dataset.greeting) bubble('assistant', root.dataset.greeting);

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const text = input.value;
    input.value = '';
    submit(text);
  });

  suggest?.querySelectorAll('.chat-chip').forEach((chip) => chip.addEventListener('click', () => submit(chip.textContent)));
};

// Floating launcher used on the demo funnels.
const initFloat = (wrap) => {
  const toggle = wrap.querySelector('[data-chat-toggle]');
  const panel = wrap.querySelector('[data-chat-panel]');
  toggle.addEventListener('click', () => {
    const open = panel.hidden;
    panel.hidden = !open;
    toggle.setAttribute('aria-expanded', String(open));
    if (open) panel.querySelector('input')?.focus();
  });
};

const init = () => {
  document.querySelectorAll('[data-chat]').forEach(initChat);
  document.querySelectorAll('[data-chat-float]').forEach(initFloat);
};

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
