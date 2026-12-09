// Playbook calendar pages (Dec 2026): plumber spokes, integrations, comparisons,
// free audit, demo and the Houston after-hours research page.
// Rules: no invented reviews, results, stats or integrations. Every statistic
// names its source. Competitor prices are dated and marked "check the vendor".
// Integrations are described honestly: we confirm what connects per account
// before anyone pays. No answering-language claims. Prices in USD, from /pricing/.
import { SITE } from '../../content/site.js';
import { ORG_ID, arrow, breadcrumbSchema, checkList, dataTable, faqBlock, faqSchema, featureCard, hero, linkCard, page, sectionHead, stepsBlock, videoGallery, webPageSchema } from '../lib/ui.js';
import { PRICE_ROWS } from './plumbers.js';

const a = (href, text) => `<a href="${href}" class="font-semibold text-primary-700 underline underline-offset-4">${text}</a>`;
const trialHref = (src) => `/book-meeting.html?source=${src}`;
const AUDIT = '/free-audit/';
const DEMO = '/demo/';
const P = '/plumbers/';
const SPOKES = {
  receptionist: `${P}ai-receptionist/`,
  textBack: `${P}missed-call-text-back/`,
  websites: `${P}websites/`,
  localSeo: `${P}local-seo/`,
  ads: `${P}google-ads-lsa/`,
  crm: `${P}crm-follow-up/`,
  reviews: `${P}reviews-reactivation/`,
};
const INT = '/integrations/';
const CMP = '/compare/';

const OFFER = {
  rescue: { '@type': 'Offer', name: 'Missed-Call Rescue', price: '97', priceCurrency: 'USD', description: '$200 one-time setup, then $97 per month' },
  desk: { '@type': 'Offer', name: 'AI Front Desk', price: '297', priceCurrency: 'USD', description: '$497 one-time setup, $297 per month, plus $0.40 per minute of calls the AI answers' },
  growth: { '@type': 'Offer', name: 'Complete Growth System', price: '997', priceCurrency: 'USD', description: 'From $997 per month; setup quoted after a short call' },
  ads: { '@type': 'Offer', name: 'Ads add-on', price: '500', priceCurrency: 'USD', description: 'From $500 per month per channel, plus ad spend paid to Google' },
};

// Sourced facts (named sources, as gathered in the Dec 2026 playbook research).
const STAT = {
  invoca: 'Invoca reported in May 2024 that 27% of calls to home services businesses go unanswered, and fewer than 3% of callers sent to voicemail leave a message.',
  brightlocalAi: 'BrightLocal’s Local Consumer Review Survey 2026 (1,002 US adults) found 45% had used ChatGPT or other AI tools for local business recommendations.',
  brightlocalReviews: 'The same BrightLocal survey found 47% of consumers won’t use a business with fewer than 20 reviews.',
  lsa: 'SearchLight Digital’s February 2026 data (230 plumbing accounts) put plumbing Local Services Ads at about $57 per lead, with a 44.5% book rate and a $1,714 average ticket. A later sample put plumbing at $69.26 per lead by May 2026.',
  texasLicense: 'Texas rules (22 TAC §367.10) require every plumbing advertisement, in any type of media, to show the Responsible Master Plumber’s license number.',
};

// Building blocks -------------------------------------------------------------

const wrap = (id, soft, inner) => `
    <section class="${soft ? 'section-soft' : 'section-base'} section-pad section-seam" id="${id}">
      <div class="main-container relative z-10">${inner}
      </div>
    </section>`;
const narrow = (inner) => `<div class="mx-auto max-w-3xl">${inner}</div>`;
const wide = (inner) => `<div class="mx-auto max-w-5xl">${inner}</div>`;

const B = {
  prose: (id, eyebrowText, title, paras) => (soft) => wrap(id, soft, narrow(`${sectionHead({ eyebrowText, title })}<div class="prose-ink" data-reveal>${paras.map((p) => `<p>${p}</p>`).join('')}</div>`)),
  cards: (id, eyebrowText, title, items, lead) => (soft) => wrap(id, soft, `${sectionHead({ eyebrowText, title, lead })}<div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">${items.map((i) => featureCard(i)).join('')}</div>`),
  links: (id, eyebrowText, title, items, lead) => (soft) => wrap(id, soft, `${sectionHead({ eyebrowText, title, lead })}<div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">${items.map((i) => linkCard(i)).join('')}</div>`),
  list: (id, eyebrowText, title, items, after = '') => (soft) => wrap(id, soft, narrow(`${sectionHead({ eyebrowText, title })}<div data-reveal>${checkList(items)}</div>${after}`)),
  steps: (id, eyebrowText, title, steps, lead) => (soft) => wrap(id, soft, `${sectionHead({ eyebrowText, title, lead })}${stepsBlock({ steps })}`),
  table: (id, eyebrowText, title, table, note = '', lead) => (soft) => wrap(id, soft, wide(`${sectionHead({ eyebrowText, title, lead })}${dataTable(table)}${note ? `<p data-reveal class="text-tagline-2 mt-6 text-secondary/65">${note}</p>` : ''}`)),
  honest: (items, title = 'What it doesn’t do') => (soft) => wrap('limits', soft, narrow(`${sectionHead({ eyebrowText: 'Straight talk', title })}<div data-reveal>${checkList(items)}</div>`)),
  pricing: (title = 'Plans for plumbing businesses', note = '') => (soft) =>
    wrap('pricing', soft, wide(`${sectionHead({ eyebrowText: 'Pricing', title, lead: 'Published prices in USD. Every plan starts with a 14-day free trial.' })}<div class="pricing-table">${dataTable({ caption: 'Voxilai plans, prices in USD', ...PRICE_ROWS })}</div><p data-reveal class="text-tagline-2 mt-6 text-secondary/65">${note || `See every plan, including the ads add-on, on the ${a('/pricing/', 'pricing page')}.`}</p>`)),
  videos: (keys, self, title = 'Watch the system being built, step by step') => (soft) => {
    const v = videoGallery(keys, { self });
    return v.html ? wrap('videos', soft, `${sectionHead({ eyebrowText: 'Real builds', title })}${v.html}`) : '';
  },
  html: (id, inner) => (soft) => wrap(id, soft, inner),
};

const finalCta = (title, src) => `
    <section class="section-base section-pad section-seam">
      <div class="main-container relative z-10 text-center">
        <h2 data-reveal class="text-heading-5 sm:text-heading-4 font-semibold tracking-tight text-secondary">${title}</h2>
        <p data-reveal class="text-tagline-1 mx-auto mt-4 max-w-2xl text-secondary/65">Every service comes with a 14-day free trial. Client satisfaction is our priority: if something isn't right, we change it.</p>
        <div data-reveal class="mt-8 flex flex-wrap justify-center gap-3">
          <a href="${trialHref(src)}" class="cta cta-lg cta-coral" data-cta="${src}_bottom">Start your 14-day free trial${arrow()}</a>
          <a href="${AUDIT}" class="cta cta-lg cta-ghost">Get a free audit</a>
        </div>
      </div>
    </section>`;

// One page from a spec. Sections alternate soft/base backgrounds.
const build = (s) => () => {
  const crumbs = [{ name: 'Home', url: '/' }, ...s.crumbs];
  const sections = s.blocks.map((blk, i) => blk(i % 2 === 0)).join('');
  const vids = s.videoSchemas ? videoGallery(s.videoSchemas, { self: s.path }).schemas : [];
  const body = `
    ${hero({
      crumbs,
      eyebrowText: s.eyebrow,
      h1: s.h1,
      lead: s.lead,
      answer: s.answer,
      facts: s.facts ?? [],
      primary: s.primary?.label ?? 'Start your 14-day free trial',
      primaryHref: s.primary?.href ?? trialHref(s.src),
      primaryCta: `${s.src}_hero`,
      secondary: s.secondary ?? { label: 'Get a free audit', href: AUDIT },
    })}
    ${sections}
    ${s.faqs?.length ? faqBlock({ faqs: s.faqs, title: s.faqTitle ?? 'Common <span class="text-gradient-teal">questions</span>' }) : ''}
    ${finalCta(s.ctaTitle ?? 'See it working on your business', s.src)}`;
  const schema = [webPageSchema({ path: s.path, title: s.title, description: s.description }), breadcrumbSchema(crumbs)];
  if (s.service)
    schema.push({
      '@context': 'https://schema.org',
      '@type': 'Service',
      '@id': `${SITE.url}${s.path}#service`,
      name: s.service.name,
      description: s.description,
      serviceType: s.service.type,
      audience: { '@type': 'BusinessAudience', name: s.service.audience ?? 'Plumbing businesses' },
      provider: { '@id': ORG_ID },
      areaServed: [{ '@type': 'State', name: 'Texas' }, { '@type': 'Country', name: 'United States' }],
      url: `${SITE.url}${s.path}`,
      ...(s.service.offers ? { offers: s.service.offers } : {}),
    });
  if (s.faqs?.length) schema.push(faqSchema(s.faqs));
  schema.push(...vids);
  return page({ path: s.path, title: s.title, description: s.description, body, sharedCta: false, schema, robots: s.robots });
};

const plumberCrumb = (name, url) => [{ name: 'Plumbers', url: P }, { name, url }];
const pricingTrialFaq = { q: 'Can I try it first?', a: 'Yes. Every Voxilai service comes with a 14-day free trial on your real calls and leads. If it isn’t right for your business, you walk away and pay nothing.' };

// Plumber spokes ----------------------------------------------------------------

const textBack = {
  path: SPOKES.textBack,
  src: 'plumbers-text-back',
  crumbs: plumberCrumb('Missed-call text-back', SPOKES.textBack),
  title: 'Missed Call Text Back for Plumbers | Voxilai',
  description: 'Every missed call gets an automatic text from your plumbing business, so customers hear from you before they call the next plumber. $200 setup + $97/mo.',
  eyebrow: 'Missed-call text-back',
  h1: 'Text back every missed call <span class="text-gradient-teal">before they call the next plumber</span>',
  lead: 'When you can’t pick up, the caller gets a friendly text from your business right away, with a way to book or tell you what they need.',
  answer: '<strong>Missed-call text-back for plumbers</strong> sends an automatic text to anyone whose call you miss, so the customer hears from you before they try another plumber. They can reply, book online or ask for a call back. Missed-Call Rescue is $200 setup and $97 per month, live in 10 business days, with a 14-day free trial.',
  facts: [
    { label: 'Setup', value: '$200' },
    { label: 'Monthly', value: '$97' },
    { label: 'Live in', value: '10 business days' },
  ],
  service: { name: 'Missed-call text-back for plumbers', type: 'Missed-call text-back', offers: [OFFER.rescue] },
  blocks: [
    B.prose('problem', 'The problem', 'Most callers won’t leave a voicemail', [
      `${STAT.invoca} When a caller hits voicemail, the next plumber on Google is one tap away.`,
      `A text that arrives right after the missed call keeps the conversation with you. Work out what missed calls cost you with the ${a('/plumbers/missed-call-calculator/', 'missed-call calculator')}.`,
    ]),
    B.steps('how', 'How it works', 'From missed call to booked job', [
      { title: 'A call is missed', desc: 'You’re on a job, it’s after hours, or the line is busy.' },
      { title: 'A text goes out', desc: 'The caller gets a friendly text from your business number straight away.' },
      { title: 'They reply or book', desc: 'They tell you what they need, or pick a time with your booking link.' },
      { title: 'You get the details', desc: 'You see the conversation in one place and call back the urgent ones first.' },
    ]),
    B.prose('example', 'Example', 'What the text can say', [
      '<em>Example message, written with you during setup:</em>',
      '“Hi, this is [Your Plumbing Co]. Sorry we missed your call, we’re out on a job. Reply with what you need, or book a time here: [link]. If water is leaking right now, reply URGENT and we’ll call you back first.”',
      'Texas plumbers can add their license number to the message, so it matches the rest of their advertising.',
    ]),
    B.list('included', 'What’s included', 'Everything in Missed-Call Rescue', [
      'Automatic text-back for every missed call',
      'Registration with US mobile carriers (A2P 10DLC), so your business texts get delivered instead of blocked',
      'Google review requests after every job',
      'A monthly report of missed calls, replies and bookings',
    ]),
    B.honest([
      'It doesn’t answer the call by voice. For that, add the ' + a(SPOKES.receptionist, 'AI receptionist') + ' (AI Front Desk).',
      'Callers on landlines can’t receive the text, so a few missed calls still need a call back.',
      'It only texts people who called you. It never sends marketing to random numbers.',
    ]),
    B.pricing(),
  ],
  faqs: [
    { q: 'What should a missed-call text say?', a: 'Keep it short and friendly: say who you are, apologise for missing the call, and give one clear next step, such as replying with what they need or booking a time. We write it with you during setup.' },
    { q: 'Does the text replace calling the customer back?', a: 'No. It holds the customer while you get back to them, and urgent replies are flagged so you call those first.' },
    { q: 'Can customers keep calling my current number?', a: 'Yes. We set it up so customers keep using the number they already know.' },
    { q: 'Why do business texts need registration?', a: 'US mobile carriers require businesses that text customers to register (A2P 10DLC). Unregistered business texts can be filtered or blocked. We handle the registration for you.' },
    { q: 'How much does it cost?', a: 'Missed-Call Rescue is a $200 one-time setup and $97 per month, in USD. It is live in 10 business days.' },
    pricingTrialFaq,
  ],
  faqTitle: 'Missed-call text-back: <span class="text-gradient-teal">questions</span>',
  ctaTitle: 'Stop losing jobs to voicemail',
};

const websites = {
  path: SPOKES.websites,
  src: 'plumbers-websites',
  crumbs: plumberCrumb('Websites', SPOKES.websites),
  title: 'Plumber Website Design That Brings Calls | Voxilai',
  description: 'Fast, mobile plumbing websites with service pages, click-to-call and the license line Texas requires. You own the site. Built by Voxilai.',
  eyebrow: 'Websites for plumbers',
  h1: 'Plumbing websites built to <span class="text-gradient-teal">make the phone ring</span>',
  lead: 'A fast, mobile website that shows what you do, where you work and why to call you, with a call button on every page.',
  answer: 'A good <strong>plumber website</strong> loads fast on a phone, shows your services and areas, makes calling one tap away and displays your license number. Voxilai builds plumbing websites you own, with a page for each main service, click-to-call on every page and the license line Texas requires. Websites are quoted after a short call, or included in the Complete Growth System.',
  facts: [
    { label: 'Ownership', value: '100% yours' },
    { label: 'Built for', value: 'Phones first' },
    { label: 'Trial', value: '14 days free' },
  ],
  service: { name: 'Website design for plumbers', type: 'Website design', offers: [OFFER.growth] },
  blocks: [
    B.cards('features', 'What you get', 'Everything a plumbing website needs', [
      { title: 'A page per service', desc: 'Drain cleaning, water heaters, leak repair and more, each with its own page so customers and Google find the right one.', icon: 'wrench' },
      { title: 'Real area pages', desc: 'Pages for the areas you actually serve, written with real local detail, never copy-paste city pages.', icon: 'pin' },
      { title: 'Click-to-call everywhere', desc: 'A call button on every page, plus a quick quote form and chat for people who prefer to type.', icon: 'phone' },
      { title: 'Your reviews up front', desc: 'Your best Google reviews shown where people decide whether to call.', icon: 'star' },
      { title: 'Fast on phones', desc: 'Most plumbing searches happen on a phone, often in a hurry. The site is built to load quickly.', icon: 'bolt' },
      { title: 'Connected to follow-up', desc: 'Every form and chat lands in your follow-up system, so no lead sits in an inbox.', icon: 'refresh' },
    ]),
    B.prose('texas', 'Texas plumbers', 'Your license number, shown where the rules require it', [
      `${STAT.texasLicense} We put your license number in the website footer, so it shows on every page.`,
      `Check the current rules with the Texas State Board of Plumbing Examiners if you are unsure what applies to your business.`,
    ]),
    B.list('ownership', 'Ownership', 'You own everything', [
      'The domain, the website and all the words and photos on it are yours',
      'If you ever leave, you keep the site',
      'Your Google Business Profile stays in your name',
    ]),
    B.honest([
      'We don’t build doorway pages: dozens of near-identical city pages that Google treats as spam.',
      'We don’t promise rankings. We show you calls and booked jobs instead.',
    ], 'What we won’t do'),
    B.pricing('Plans for plumbing businesses', `Websites are quoted after a short call, because they depend on how many services and areas you cover, or included in the Complete Growth System from $997 per month. See the ${a('/pricing/', 'pricing page')}.`),
  ],
  faqs: [
    { q: 'How much does a plumber website cost?', a: 'We quote websites after a short call, because the price depends on how many service and area pages you need. A website is also included in the Complete Growth System, from $997 per month.' },
    { q: 'Does my Texas plumbing license number have to be on my website?', a: 'Texas rules (22 TAC §367.10) require plumbing advertisements, in any type of media, to show the Responsible Master Plumber’s license number, so we put it in the footer of every page. Check with the Texas State Board of Plumbing Examiners for your exact situation.' },
    { q: 'How long does it take?', a: 'It depends on the number of pages. We give you a written schedule before we start.' },
    { q: 'Do I own the website?', a: 'Yes. The domain, site and content are yours, and you keep them if you ever leave.' },
    pricingTrialFaq,
  ],
  faqTitle: 'Plumber websites: <span class="text-gradient-teal">questions</span>',
  ctaTitle: 'Get a website that makes the phone ring',
};

const localSeo = {
  path: SPOKES.localSeo,
  src: 'plumbers-local-seo',
  crumbs: plumberCrumb('Local SEO', SPOKES.localSeo),
  title: 'Local SEO for Plumbers: Google Maps & AI Answers | Voxilai',
  description: 'Google Business Profile, service pages, reviews and AI-search visibility for plumbing companies. Reported in calls and booked jobs, not just rankings.',
  eyebrow: 'Local SEO for plumbers',
  h1: 'Local SEO that gets plumbers found <span class="text-gradient-teal">on Maps and in AI answers</span>',
  lead: 'Show up when nearby homeowners search for a plumber on Google, on Google Maps or by asking an AI tool.',
  answer: '<strong>Local SEO for plumbers</strong> means showing up when nearby homeowners search “plumber near me” on Google or Google Maps, or ask ChatGPT for a recommendation. Voxilai improves your Google Business Profile, builds real service and area pages, grows your reviews and checks how AI tools describe you, then reports results in calls and booked jobs.',
  facts: [
    { label: 'Reported in', value: 'Calls & jobs' },
    { label: 'Includes', value: 'AI answers check' },
    { label: 'Trial', value: '14 days free' },
  ],
  service: { name: 'Local SEO for plumbers', type: 'Local search engine optimisation', offers: [OFFER.growth] },
  blocks: [
    B.prose('why', 'Why it matters', 'Customers now ask AI tools too', [
      `${STAT.brightlocalAi} ${STAT.brightlocalReviews}`,
      'That means your Google profile, your reviews and what other sites say about you all decide whether you get the call.',
    ]),
    B.cards('work', 'What we do', 'The local search work, done for you', [
      { title: 'Google Business Profile', desc: 'Categories, services, areas, hours, photos and regular posts, all kept accurate.', icon: 'pin' },
      { title: 'Service and area pages', desc: 'Real pages for the work you want more of and the areas you serve.', icon: 'document' },
      { title: 'More reviews', desc: 'A review request after every job, sent automatically.', icon: 'star' },
      { title: 'Consistent listings', desc: 'Your business name, phone and website kept the same across the directories that matter.', icon: 'link' },
      { title: 'AI answers check', desc: 'We ask ChatGPT and other AI tools about plumbers in your area and track whether you appear.', icon: 'search' },
      { title: 'Monthly report', desc: 'Calls, form leads and booked jobs from search, not just a rankings chart.', icon: 'chart' },
    ]),
    B.honest([
      'We never promise a number one ranking. Nobody honest can.',
      'We never use fake addresses or virtual offices for your Google profile. Google’s rules require a real business location or a service area.',
      'We never buy or write reviews.',
    ], 'What we won’t do'),
    B.pricing('Plans for plumbing businesses', `Local SEO is included in the Complete Growth System, from $997 per month, or quoted on its own after a short call. See the ${a('/pricing/', 'pricing page')}.`),
  ],
  faqs: [
    { q: 'How long does local SEO take for a plumber?', a: 'It depends on your area and competition. Some changes, like fixing your Google profile, help quickly; competitive cities such as Houston take longer. We report progress monthly and never promise a fixed ranking.' },
    { q: 'How much does plumbing SEO cost?', a: 'Local SEO is included in the Complete Growth System, from $997 per month, or quoted on its own after a short call.' },
    { q: 'How do I show up in ChatGPT for plumbers near me?', a: 'AI tools draw on your Google profile, reviews, website and what other sites say about you. Keeping those accurate and consistent, and earning reviews, gives you the best chance.' },
    { q: 'Do I need an address for my Google Business Profile?', a: 'You need a real business location. If customers don’t visit you, you can hide the address and show a service area instead. Virtual offices aren’t allowed.' },
    pricingTrialFaq,
  ],
  faqTitle: 'Local SEO for plumbers: <span class="text-gradient-teal">questions</span>',
  ctaTitle: 'Get found first in your area',
};

const ads = {
  path: SPOKES.ads,
  src: 'plumbers-ads',
  crumbs: plumberCrumb('Google Ads & LSA', SPOKES.ads),
  title: 'Google Ads & Local Services Ads for Plumbers | Voxilai',
  description: 'We set up and manage Local Services Ads and Google Search ads for plumbers, and answer every lead so you don’t pay for missed calls. From $500/mo per channel.',
  eyebrow: 'Google Ads & LSA',
  h1: 'Google Ads and Local Services Ads for plumbers, <span class="text-gradient-teal">with every lead answered</span>',
  lead: 'Paid leads only pay off if someone answers. We run the ads and make sure every call gets picked up.',
  answer: '<strong>Google Local Services Ads</strong> put plumbers at the top of Google with a verification badge, and you pay per lead instead of per click. Voxilai sets up and manages Local Services Ads and Google Search ads for plumbing companies, and pairs them with an AI receptionist so no paid lead goes to voicemail. Ads management is from $500 per month per channel, plus your ad spend.',
  facts: [
    { label: 'From', value: '$500/mo per channel' },
    { label: 'Ad spend', value: 'Paid to Google' },
    { label: 'Trial', value: '14 days free' },
  ],
  service: { name: 'Google Ads and Local Services Ads for plumbers', type: 'Paid search advertising management', offers: [OFFER.ads] },
  blocks: [
    B.prose('numbers', 'The numbers', 'What a Local Services Ads lead costs', [
      STAT.lsa,
      'Those numbers only work if leads are answered. A missed call from a paid lead is money spent on a job that goes to someone else.',
    ]),
    B.cards('work', 'What we do', 'Ads run properly, leads answered', [
      { title: 'Local Services Ads setup', desc: 'Profile, service types, areas and budget, plus help with Google’s license and insurance checks.', icon: 'shield' },
      { title: 'Google Search ads', desc: 'Campaigns on the emergency and high-value searches that bring real jobs.', icon: 'search' },
      { title: 'Bad lead disputes', desc: 'We flag leads that don’t qualify so you can ask Google for a credit.', icon: 'clipboard' },
      { title: 'Every lead answered', desc: 'Pair ads with the AI receptionist so paid calls are answered day and night.', icon: 'phone' },
      { title: 'Call tracking', desc: 'See which ads produced calls and which calls became jobs.', icon: 'chart' },
      { title: 'Monthly report', desc: 'Spend, leads, cost per lead and booked jobs in plain numbers.', icon: 'document' },
    ]),
    B.honest([
      'You pay your ad spend to Google directly, from your own account.',
      'We don’t promise a set number of leads. Cost per lead changes with season, area and competition.',
    ], 'Straight answers'),
    B.pricing('Ads plus the plans that answer every lead', `Ads management is an add-on from $500 per month per channel (Local Services Ads or Google Search), plus your ad spend. Most plumbers pair it with AI Front Desk. See the ${a('/pricing/', 'pricing page')}.`),
  ],
  faqs: [
    { q: 'Are Local Services Ads worth it for plumbers?', a: 'For many plumbers, yes, because you pay per lead rather than per click. They are worth most when every lead is answered fast, which is why we pair them with call answering.' },
    { q: 'How much does an LSA lead cost for plumbers?', a: 'SearchLight Digital’s February 2026 data put plumbing leads at about $57 each, and a later sample at $69.26 by May 2026. Your cost depends on your area, season and competition.' },
    { q: 'Should I run Local Services Ads or Google Search ads?', a: 'Many plumbers start with Local Services Ads and add Search ads for emergency and high-value jobs. We recommend a mix based on your area and budget.' },
    { q: 'Can I get credit for bad leads?', a: 'Google lets advertisers dispute certain leads that don’t qualify, such as wrong services or areas. We flag them so you can request a credit.' },
    { q: 'How much do you charge to manage ads?', a: 'From $500 per month per channel, plus your ad spend, which you pay to Google directly.' },
  ],
  faqTitle: 'Google Ads for plumbers: <span class="text-gradient-teal">questions</span>',
  ctaTitle: 'Make every paid lead count',
};

const crm = {
  path: SPOKES.crm,
  src: 'plumbers-crm',
  crumbs: plumberCrumb('CRM & follow-up', SPOKES.crm),
  title: 'CRM & Follow-Up for Plumbers (GoHighLevel) | Voxilai',
  description: 'Every call, form and chat in one place. Quote follow-ups, reminders and review requests that run themselves. Recorded builds you can watch.',
  eyebrow: 'CRM & follow-up',
  h1: 'Follow up on every plumbing lead <span class="text-gradient-teal">automatically</span>',
  lead: 'Every call, form, text and chat in one list, with follow-ups that run on their own until the customer books.',
  answer: 'A <strong>CRM for plumbers</strong> keeps every lead in one place and follows up for you. Voxilai builds it on GoHighLevel: every call, form and chat lands in one list, quotes get reminders on day 1, 3 and 7, appointments get confirmations and finished jobs get a review request. You can watch our recorded builds before you buy.',
  facts: [
    { label: 'Built on', value: 'GoHighLevel' },
    { label: 'Quote follow-up', value: 'Day 1, 3, 7' },
    { label: 'Trial', value: '14 days free' },
  ],
  service: { name: 'CRM and follow-up for plumbers', type: 'CRM setup and lead follow-up', offers: [OFFER.desk, OFFER.growth] },
  videoSchemas: ['missed-call-text-back', 'ai-receptionist-ghl', 'google-reviews-autopilot'],
  blocks: [
    B.cards('features', 'What you get', 'Nothing slips through the cracks', [
      { title: 'One list for every lead', desc: 'Calls, website forms, texts, chats and Facebook messages all land in one place.', icon: 'users' },
      { title: 'Jobs by stage', desc: 'See every lead at a glance: new, quoted, booked, done.', icon: 'layers' },
      { title: 'Quote follow-up', desc: 'Friendly reminders on day 1, 3 and 7 until the customer decides.', icon: 'refresh' },
      { title: 'Appointment reminders', desc: 'Confirmations and reminders so customers are home when you arrive.', icon: 'calendar' },
      { title: 'Review requests', desc: 'A Google review request after every finished job.', icon: 'star' },
      { title: 'Simple reports', desc: 'Leads, quotes and booked jobs each month, in plain numbers.', icon: 'chart' },
    ]),
    B.videos(['missed-call-text-back', 'ai-receptionist-ghl', 'google-reviews-autopilot'], SPOKES.crm),
    B.prose('software', 'Job software', 'Already use Jobber, Housecall Pro or ServiceTitan?', [
      `Keep it. Your follow-up system works alongside your job software. See how bookings reach ${a(`${INT}jobber/`, 'Jobber')}, ${a(`${INT}housecall-pro/`, 'Housecall Pro')} and ${a(`${INT}servicetitan/`, 'ServiceTitan')}, or read about our ${a(`${INT}gohighlevel/`, 'GoHighLevel builds for plumbers')}.`,
    ]),
    B.pricing(),
  ],
  faqs: [
    { q: 'What is the best CRM for a plumbing company?', a: 'The best one is the one your team actually uses. We build on GoHighLevel because it puts calls, texts, forms, follow-up and reviews in one place, and we set it up so it runs itself.' },
    { q: 'Does it replace my job software?', a: 'No. It handles leads and follow-up. Your job software keeps handling scheduling, dispatch and invoices.' },
    { q: 'Do I own my customer data?', a: 'Yes. Your contacts and history are yours, and you can export them at any time.' },
    { q: 'Are software costs included?', a: 'We tell you upfront, in writing, whether any software costs are extra before you start.' },
    pricingTrialFaq,
  ],
  faqTitle: 'CRM for plumbers: <span class="text-gradient-teal">questions</span>',
  ctaTitle: 'Follow up on every lead without lifting a finger',
};

const reviews = {
  path: SPOKES.reviews,
  src: 'plumbers-reviews',
  crumbs: plumberCrumb('Reviews & reactivation', SPOKES.reviews),
  title: 'Google Reviews & Reactivation for Plumbers | Voxilai',
  description: 'Automatic review requests after every job, and campaigns that bring past customers back in slow weeks. Consent-based and within Google’s rules.',
  eyebrow: 'Reviews & reactivation',
  h1: 'More reviews and repeat jobs <span class="text-gradient-teal">from customers you already have</span>',
  lead: 'Ask every customer for a review automatically, and fill slow weeks from your own customer list.',
  answer: '<strong>Review automation</strong> asks every customer for a Google review right after the job. <strong>Reactivation campaigns</strong> text or email past customers who agreed to hear from you, with seasonal reminders like water heater checks or freeze prep. Voxilai sets up both, within Google’s rules and with consent.',
  facts: [
    { label: 'Review requests', value: 'After every job' },
    { label: 'Campaigns', value: 'Consent only' },
    { label: 'Trial', value: '14 days free' },
  ],
  service: { name: 'Review automation and reactivation for plumbers', type: 'Review generation and customer reactivation', offers: [OFFER.rescue, OFFER.growth] },
  blocks: [
    B.prose('why', 'Why reviews matter', 'Reviews decide who gets the call', [STAT.brightlocalReviews, 'Every job you finish is a chance for a review. Most customers will leave one if you ask at the right moment and make it easy.']),
    B.cards('work', 'What we set up', 'Reviews and repeat work on autopilot', [
      { title: 'Review request after every job', desc: 'A friendly text with a direct link to your Google review page.', icon: 'star' },
      { title: 'Seasonal reminders', desc: 'Freeze prep, water heater flushes and drain maintenance, sent at the right time of year.', icon: 'calendar' },
      { title: 'Win-back campaigns', desc: 'A simple offer to customers you haven’t seen in a while.', icon: 'refresh' },
      { title: 'Maintenance plans', desc: 'Reminders that keep plan customers booked in.', icon: 'clipboard' },
    ]),
    B.honest([
      'We ask every customer for a review. Filtering out unhappy customers first (review gating) is against Google’s rules.',
      'We never buy, write or incentivise reviews.',
      'Campaigns only go to customers who agreed to hear from you.',
    ], 'How we keep it clean'),
    B.pricing('Plans for plumbing businesses', `Review requests are included in every plan. Reactivation campaigns are part of the Complete Growth System, or quoted as a one-time campaign. See the ${a('/pricing/', 'pricing page')}.`),
  ],
  faqs: [
    { q: 'Is it allowed to ask customers for Google reviews?', a: 'Yes. Google allows you to ask customers for reviews. It does not allow paying for reviews, offering rewards, or only asking happy customers.' },
    { q: 'What is a reactivation campaign?', a: 'A short series of texts or emails to past customers, such as a seasonal reminder or a maintenance offer, to bring them back when you have open slots.' },
    { q: 'Who can I send campaigns to?', a: 'Only customers who gave you permission to contact them. We help you keep that consent on record.' },
    pricingTrialFaq,
  ],
  faqTitle: 'Reviews and reactivation: <span class="text-gradient-teal">questions</span>',
  ctaTitle: 'Turn finished jobs into reviews and repeat work',
};

// Integrations ------------------------------------------------------------------

const howItConnects = (name) =>
  B.steps('connect', 'How it connects', `How bookings reach ${name}`, [
    { title: 'Direct connection', desc: `If your ${name} account allows outside apps to connect, booked jobs and customer details go straight into ${name}.` },
    { title: 'Connector tool', desc: `If a direct connection isn’t available on your plan, a connector tool can pass each job across.` },
    { title: 'Simple fallback', desc: `If neither works, the AI books into a shared calendar and sends your office a job summary by text and email to add in a minute.` },
    { title: 'Confirmed in writing', desc: `We check your ${name} plan and settings on the first call and tell you which option applies before you pay.` },
  ]);

const integrationHonest = (name) =>
  B.honest([
    `It doesn’t replace ${name}. Scheduling, dispatch and invoices stay where they are.`,
    `We don’t promise a direct sync until we have checked your ${name} account.`,
    'It doesn’t change your prices or quotes. It collects the details and books the visit.',
  ]);

const integrationSpec = ({ key, name, title, description, h1, answer, intro, extra = [], faqs = [], audience }) => ({
  path: `${INT}${key}/`,
  src: `integration-${key}`,
  crumbs: [{ name: 'Integrations', url: INT }, { name, url: `${INT}${key}/` }],
  title,
  description,
  eyebrow: `Works with ${name}`,
  h1,
  lead: intro,
  answer,
  facts: [
    { label: 'Answers', value: '24/7' },
    { label: 'Setup checked', value: 'Before you pay' },
    { label: 'Trial', value: '14 days free' },
  ],
  service: { name: `AI receptionist for ${name} users`, type: 'AI receptionist and call answering', audience: audience ?? 'Home service businesses', offers: [OFFER.desk] },
  blocks: [howItConnects(name), ...extra, integrationHonest(name), B.pricing('Plans', `AI Front Desk is $497 setup and $297 per month, plus $0.40 per minute of calls the AI answers. See the ${a('/pricing/', 'pricing page')}.`)],
  faqs: [
    { q: `Does Voxilai integrate with ${name}?`, a: `We work alongside ${name}. Whether bookings go in directly, through a connector tool or by a quick office handoff depends on your ${name} plan and settings. We check on the first call and confirm it in writing before you pay.` },
    ...faqs,
    pricingTrialFaq,
  ],
  faqTitle: `${name}: <span class="text-gradient-teal">questions</span>`,
  ctaTitle: `Answer every call, keep using ${name}`,
});

const jobber = integrationSpec({
  key: 'jobber',
  name: 'Jobber',
  title: 'Jobber Receptionist vs a Custom AI Front Desk | Voxilai',
  description: 'Jobber’s receptionist add-on or a done-for-you AI front desk? What each handles, who sets it up, emergencies, and when to upgrade.',
  h1: 'Jobber receptionist <span class="text-gradient-teal">or a custom AI front desk?</span>',
  intro: 'If you already run your business in Jobber, you have two ways to get calls answered. Here is how to choose.',
  answer: 'Jobber offers its own receptionist add-on for Jobber users, which you set up yourself. Voxilai’s <strong>AI Front Desk</strong> is done for you: we set up the call flow, emergency rules and follow-up, read the calls and keep improving it, and connect bookings to your Jobber account in the way your plan allows. If your calls are simple and you like doing setup yourself, Jobber’s add-on may be enough.',
  extra: [
    B.table('compare', 'Compare', 'Jobber’s add-on vs Voxilai AI Front Desk', {
      caption: 'Jobber receptionist add-on compared with Voxilai AI Front Desk',
      head: ['', 'Jobber receptionist add-on', 'Voxilai AI Front Desk'],
      rows: [
        ['Who sets it up', 'You, inside Jobber', 'We do, for your business'],
        ['Price', 'Listed at $29 per month as an add-on (late 2026; check Jobber for current pricing)', '$497 setup, $297 per month, plus $0.40 per minute of calls the AI answers'],
        ['Emergency rules', 'Check Jobber for current features', 'We set which calls count as urgent and where they go'],
        ['Improving answers', 'You review and edit it', 'We read the calls and fix wrong answers'],
        ['Beyond calls', 'Part of your Jobber account', 'Missed-call text-back, review requests and a monthly report included'],
      ],
    }, 'Jobber’s features and prices change, so check Jobber’s own site before you decide.'),
    B.list('when', 'When to choose which', 'Which one fits you', [
      'Choose Jobber’s add-on if your calls are simple and you are happy to set it up and tune it yourself.',
      'Choose AI Front Desk if you want it done for you, with emergency rules, follow-up and someone improving it every month.',
    ]),
  ],
  faqs: [{ q: 'Is Jobber’s receptionist enough for a plumbing company?', a: 'It can be, for simple call types if you are comfortable setting it up yourself. If you want emergency rules, follow-up and someone tuning it for you, a done-for-you front desk is the better fit.' }],
});

const servicetitan = integrationSpec({
  key: 'servicetitan',
  name: 'ServiceTitan',
  title: 'AI Receptionist for ServiceTitan Shops | Voxilai',
  description: 'How Voxilai’s AI receptionist captures calls and hands jobs to ServiceTitan for plumbing and HVAC shops, and what we confirm before you pay.',
  h1: 'AI receptionist <span class="text-gradient-teal">for ServiceTitan shops</span>',
  intro: 'Keep ServiceTitan for dispatch and invoicing. Let the AI answer every call and hand over the job.',
  answer: 'Voxilai’s <strong>AI receptionist for ServiceTitan users</strong> answers every call 24/7, flags emergencies, collects the job details and books the visit. How the job reaches ServiceTitan depends on your account: a direct connection where your account allows it, or a simple handoff to your office. We check your setup on the first call and confirm it in writing before you pay.',
  audience: 'Plumbing and HVAC companies',
});

const housecall = integrationSpec({
  key: 'housecall-pro',
  name: 'Housecall Pro',
  title: 'AI Receptionist for Housecall Pro Users | Voxilai',
  description: 'Answer every call and get booked jobs into Housecall Pro. Setup, limits and pricing explained plainly, and confirmed before you pay.',
  h1: 'AI receptionist <span class="text-gradient-teal">for Housecall Pro users</span>',
  intro: 'Answer every call, book the job and keep running your day in Housecall Pro.',
  answer: 'Voxilai’s <strong>AI receptionist for Housecall Pro users</strong> answers every call 24/7, flags emergencies, collects the job details and books the visit. Depending on your Housecall Pro plan, bookings go in directly, through a connector tool or by a quick handoff to your office. We confirm which one applies before you pay.',
});

const ghl = {
  path: `${INT}gohighlevel/`,
  src: 'integration-gohighlevel',
  crumbs: [{ name: 'Integrations', url: INT }, { name: 'GoHighLevel', url: `${INT}gohighlevel/` }],
  title: 'GoHighLevel for Plumbers: Done-for-You Builds | Voxilai',
  description: 'GoHighLevel pipelines, missed-call text-back, Voice AI and review automation for plumbers, built on video so you can see every step.',
  eyebrow: 'GoHighLevel',
  h1: 'GoHighLevel built <span class="text-gradient-teal">for plumbing companies</span>',
  lead: 'Not a template file. A working system set up for your business, with recorded builds you can watch first.',
  answer: '<strong>GoHighLevel for plumbers</strong> puts calls, texts, forms, follow-up and reviews in one place. Voxilai builds it for you: a pipeline for your jobs, missed-call text-back, Voice AI answering, quote follow-up and review requests. Unlike snapshot files you install yourself, we set it up for your business and keep it running.',
  facts: [
    { label: 'Built on', value: 'GoHighLevel' },
    { label: 'Proof', value: 'Recorded builds' },
    { label: 'Trial', value: '14 days free' },
  ],
  service: { name: 'GoHighLevel builds for plumbers', type: 'GoHighLevel setup', offers: [OFFER.rescue, OFFER.desk, OFFER.growth] },
  videoSchemas: ['missed-call-text-back', 'ai-receptionist-ghl', 'google-reviews-autopilot'],
  blocks: [
    B.cards('build', 'What we build', 'Your plumbing system in GoHighLevel', [
      { title: 'Job pipeline', desc: 'New lead, quoted, booked and done, so you see every job at a glance.', icon: 'layers' },
      { title: 'Missed-call text-back', desc: 'An automatic text to anyone whose call you miss.', icon: 'chat' },
      { title: 'Voice AI answering', desc: 'An AI that answers calls, flags emergencies and books the job.', icon: 'phone' },
      { title: 'Quote follow-up', desc: 'Reminders on day 1, 3 and 7 until the customer decides.', icon: 'refresh' },
      { title: 'Review requests', desc: 'A Google review request after every finished job.', icon: 'star' },
      { title: 'Reports', desc: 'Leads, bookings and reviews each month.', icon: 'chart' },
    ]),
    B.videos(['missed-call-text-back', 'ai-receptionist-ghl', 'google-reviews-autopilot'], `${INT}gohighlevel/`),
    B.table('snapshot', 'Compare', 'A snapshot file vs a done-for-you build', {
      caption: 'GoHighLevel snapshot compared with a done-for-you build',
      head: ['', 'Snapshot file', 'Voxilai build'],
      rows: [
        ['What you get', 'Template files to import', 'A working system set up for your business'],
        ['Who sets it up', 'You', 'We do'],
        ['Phone, texting and registration', 'You', 'We do'],
        ['Fixes and changes', 'You', 'We do'],
      ],
    }),
    B.pricing(),
  ],
  faqs: [
    { q: 'Is GoHighLevel good for plumbers?', a: 'Yes, if it is set up well. It handles calls, texts, follow-up and reviews in one place. The work is in the setup, which is what we do.' },
    { q: 'Do I need my own GoHighLevel account?', a: 'We agree how the account is set up before we start, and you keep your data either way.' },
    { q: 'Can I see your work first?', a: 'Yes. Our builds are recorded step by step on YouTube, and some are embedded on this page.' },
    pricingTrialFaq,
  ],
  faqTitle: 'GoHighLevel for plumbers: <span class="text-gradient-teal">questions</span>',
  ctaTitle: 'Get GoHighLevel set up properly',
};

const integrationsHub = {
  path: INT,
  src: 'integrations',
  crumbs: [{ name: 'Integrations', url: INT }],
  title: 'Integrations: Jobber, ServiceTitan, Housecall Pro | Voxilai',
  description: 'How Voxilai’s AI receptionist and follow-up work with the job software you already use. We confirm what connects for your account before you pay.',
  eyebrow: 'Integrations',
  h1: 'Works with the software <span class="text-gradient-teal">you already use</span>',
  lead: 'Keep your job software. We answer every call and get the job to it.',
  answer: 'Voxilai works alongside <strong>Jobber, Housecall Pro, ServiceTitan and GoHighLevel</strong>. Depending on your plan, bookings go in directly, through a connector tool or by a quick handoff to your office. We check your account on the first call and confirm which option applies, in writing, before you pay.',
  blocks: [
    B.links('tools', 'Pick your software', 'See how it works with your tools', [
      { href: `${INT}jobber/`, title: 'Jobber', desc: 'Jobber’s receptionist add-on vs a done-for-you AI front desk.', icon: 'swap', cta: 'Jobber' },
      { href: `${INT}housecall-pro/`, title: 'Housecall Pro', desc: 'Answer every call and get booked jobs into Housecall Pro.', icon: 'calendar', cta: 'Housecall Pro' },
      { href: `${INT}servicetitan/`, title: 'ServiceTitan', desc: 'AI answering for ServiceTitan plumbing and HVAC shops.', icon: 'wrench', cta: 'ServiceTitan' },
      { href: `${INT}gohighlevel/`, title: 'GoHighLevel', desc: 'Done-for-you GoHighLevel builds for plumbers.', icon: 'layers', cta: 'GoHighLevel' },
    ]),
  ],
  faqs: [{ q: 'What if my software isn’t listed?', a: 'Ask us on the first call. We tell you honestly what connects and what doesn’t before you pay.' }],
  ctaTitle: 'Answer every call, keep your software',
};

// Comparisons -------------------------------------------------------------------

const scorpion = {
  path: `${CMP}scorpion-alternatives/`,
  src: 'compare-scorpion',
  crumbs: [{ name: 'Compare', url: CMP }, { name: 'Scorpion alternatives', url: `${CMP}scorpion-alternatives/` }],
  title: 'Scorpion Alternatives for Plumbers (No Lock-In) | Voxilai',
  description: 'An honest look at Scorpion alternatives for plumbing companies: contracts, website ownership and price, including when Scorpion is the right choice.',
  eyebrow: 'Compare',
  h1: 'Scorpion alternatives <span class="text-gradient-teal">for plumbing companies</span>',
  lead: 'What to compare, what to ask, and when a large agency is still the right call.',
  answer: '<strong>Scorpion</strong> is a large national marketing company for home service businesses. Plumbers usually look at alternatives because they want lower costs, shorter commitments or to own their website outright. The right choice depends on your size: a large multi-location company may be well served by a big full-service agency, while an owner-operator with a few trucks often gets more from a smaller team with published prices.',
  blocks: [
    B.list('fit', 'Be fair', 'When Scorpion may be the better choice', [
      'You run several locations and want one large agency handling everything',
      'You have a large monthly marketing budget and want a big in-house team',
      'You value a well-known brand over published prices',
    ]),
    B.table('questions', 'Before you sign', 'Questions to ask any agency, including us', {
      caption: 'Questions to ask a plumbing marketing agency, with Voxilai’s answers',
      head: ['Question', 'Why it matters', 'Voxilai’s answer'],
      rows: [
        ['How long is the contract?', 'Long terms make it hard to leave if results are poor', '14-day free trial first; terms agreed in writing before you pay'],
        ['Who owns the website and content if I leave?', 'Some setups keep the site on the agency’s platform', 'You own the domain, site and content'],
        ['Are prices published?', 'Custom quotes make comparison hard', `Yes, on our ${a('/pricing/', 'pricing page')}`],
        ['Who answers the leads you send?', 'Ads and SEO are wasted if calls go to voicemail', 'Every call answered by AI Front Desk, day and night'],
        ['Can I see your work?', 'Proof matters more than promises', 'Our builds are recorded on YouTube'],
        ['How do you report results?', 'Rankings alone don’t pay the bills', 'Calls and booked jobs every month'],
      ],
    }, 'Contract terms vary by agency and package. Ask Scorpion, or any agency, for its terms in writing before you sign.'),
    B.links('alternatives', 'Options', 'Types of alternatives plumbers consider', [
      { href: '/plumbers/', title: 'A complete system (Voxilai)', desc: 'Website, local search, AI answering and follow-up from one team, with published prices.', icon: 'layers', cta: 'See the system' },
      { href: `${CMP}ai-receptionist-tools-for-plumbers/`, title: 'DIY AI answering apps', desc: 'Cheap apps you set up yourself. Good for simple call types.', icon: 'phone', cta: 'Compare the apps' },
      { href: SPOKES.localSeo, title: 'Local SEO on its own', desc: 'If calls are covered and you only need to be found.', icon: 'pin', cta: 'Local SEO' },
    ]),
  ],
  faqs: [
    { q: 'What is a good Scorpion alternative for a small plumbing company?', a: 'Look for published prices, a short commitment, full ownership of your website and someone answering every lead. A complete system from a smaller team often fits owner-operators better.' },
    { q: 'Do I own my website with Voxilai?', a: 'Yes. You own the domain, site and content, and keep them if you leave.' },
    pricingTrialFaq,
  ],
  faqTitle: 'Scorpion alternatives: <span class="text-gradient-teal">questions</span>',
  ctaTitle: 'Try a no-lock-in alternative free for 14 days',
};

const answeringVsAi = {
  path: `${CMP}answering-service-vs-ai-receptionist/`,
  src: 'compare-answering',
  crumbs: [{ name: 'Compare', url: CMP }, { name: 'Answering service vs AI receptionist', url: `${CMP}answering-service-vs-ai-receptionist/` }],
  title: 'Answering Service for Plumbers vs AI Receptionist | Voxilai',
  description: 'Live answering service or AI receptionist for a plumbing company? How each handles emergencies, booking, busy nights and cost, and when to use both.',
  eyebrow: 'Compare',
  h1: 'Answering service or AI receptionist: <span class="text-gradient-teal">which fits a plumbing company?</span>',
  lead: 'How each handles burst pipes at 2 am, freeze-night surges and booking, and what each costs.',
  answer: 'A <strong>live answering service</strong> gives callers a real person who usually takes a message, and charges per minute or per call. An <strong>AI receptionist</strong> answers every call at once, books the job itself and sends emergencies to your on-call plumber, for a flat monthly price plus minutes used. Many plumbers use the AI for every call and transfer the tricky ones to a person.',
  blocks: [
    B.table('compare', 'Side by side', 'Live answering service vs AI receptionist', {
      caption: 'Live answering service compared with an AI receptionist for plumbers',
      head: ['', 'Live answering service', 'AI receptionist'],
      rows: [
        ['Busy nights', 'Depends on staffing; callers may wait', 'Answers every call at once'],
        ['Books the job', 'Often takes a message', 'Books into your calendar'],
        ['Emergencies', 'Passed on as a message or call', 'Flagged and sent to your on-call phone with a summary'],
        ['Missed callers', 'Not usually followed up', 'Texted back automatically'],
        ['How you pay', 'Per minute or per call, often with a minimum', 'Flat monthly price plus minutes used'],
        ['Human touch', 'A real person', 'Natural voice; transfers to you when needed'],
      ],
    }, `For a general comparison beyond plumbing, read ${a('/blog/ai-receptionist-vs-answering-service/', 'AI receptionist vs answering service')}.`),
    B.list('fit', 'Which fits', 'How to choose', [
      'Choose a live service if most calls need a person’s judgement and you rarely need bookings made.',
      'Choose an AI receptionist if you get surges, want jobs booked on the spot and want a predictable bill.',
      `Use both: the AI answers every call and transfers anything tricky to you or your team. See our ${a(SPOKES.receptionist, 'AI receptionist for plumbers')}.`,
    ]),
    B.pricing(),
  ],
  faqs: [
    { q: 'Is an AI receptionist cheaper than an answering service for plumbers?', a: 'Often, especially as call volume grows, because answering services usually charge per minute or per call. AI Front Desk is $497 setup and $297 per month, plus $0.40 per minute of calls the AI answers.' },
    { q: 'Can the AI handle emergency plumbing calls?', a: 'Yes. You decide what counts as urgent, such as active leaks or sewage backups, and those calls go straight to your on-call phone with the address and a summary.' },
    pricingTrialFaq,
  ],
  faqTitle: 'Answering service vs AI: <span class="text-gradient-teal">questions</span>',
  ctaTitle: 'Hear the AI answer a plumbing call',
};

const tools = {
  path: `${CMP}ai-receptionist-tools-for-plumbers/`,
  src: 'compare-tools',
  crumbs: [{ name: 'Compare', url: CMP }, { name: 'AI receptionist tools', url: `${CMP}ai-receptionist-tools-for-plumbers/` }],
  title: 'AI Receptionist Tools for Plumbers, Compared | Voxilai',
  description: 'Rosie, Goodcall, Dialzara, Smith.ai, Upfirst and Jobber’s receptionist compared for plumbers: entry prices, who sets it up, and who each fits.',
  eyebrow: 'Compare',
  h1: 'AI receptionist tools for plumbers, <span class="text-gradient-teal">compared honestly</span>',
  lead: 'DIY apps are cheap and getting cheaper. Here is who each one fits, including when you don’t need us.',
  answer: 'For plumbers, <strong>AI receptionist apps</strong> like Upfirst, Dialzara, Rosie, Goodcall, Smith.ai and Jobber’s receptionist start from about $25 to $150 per month, and you set them up yourself. A done-for-you service like Voxilai costs more because we set up the call flow, emergency rules, booking and follow-up, then keep improving it. If your calls are simple and you have time, an app may be all you need.',
  blocks: [
    B.table('tools', 'Entry prices', 'AI receptionist tools at a glance', {
      caption: 'AI receptionist tools compared for plumbers, entry prices in USD',
      head: ['Tool', 'Entry price (published)', 'Who sets it up', 'Good fit for'],
      rows: [
        ['Upfirst', '$24.95 per month for 30 calls, then $1.50 per call', 'You', 'The lowest-cost start'],
        ['Dialzara', '$29 per month for 60 minutes', 'You', 'A budget, DIY setup'],
        ['Rosie', '$49 per month for 250 minutes; booking and live transfer from $149', 'You', 'Home service owners comfortable with DIY'],
        ['Goodcall', '$79 per month for 100 unique customers', 'You', 'Billing per unique caller'],
        ['Smith.ai', 'AI free for 25 calls; Pro from $150 per month for 75 calls; live receptionists from $300 per month for 30 calls', 'Mix of you and their team', 'Owners who want people available too'],
        ['Jobber Receptionist', '$29 per month add-on', 'You, inside Jobber', 'Existing Jobber users'],
        ['Voxilai AI Front Desk', '$497 setup, $297 per month, plus $0.40 per minute', 'We do, and we keep tuning it', 'Owners who want it done for them, with text-back, reviews and follow-up'],
      ],
    }, 'Third-party prices are as published by each vendor in October and November 2026. Prices and plans change often, so check each vendor’s own site before you buy.'),
    B.list('choose', 'How to choose', 'Which one should a plumber pick?', [
      'Pick a DIY app if your calls are simple, you have time to set it up and you’re happy to fix wrong answers yourself.',
      'Pick Jobber’s add-on if you live in Jobber and want the simplest path.',
      'Pick a done-for-you service if you want emergency rules, booking, follow-up and someone improving it every month without your time.',
    ]),
  ],
  faqs: [
    { q: 'What is the best AI receptionist for plumbers?', a: 'It depends on your time and call types. DIY apps are cheapest if you set them up yourself. A done-for-you service fits owners who want emergency rules, booking and follow-up handled for them.' },
    { q: 'Why does Voxilai cost more than the apps?', a: 'Because we do the work: the call flow, emergency rules, booking, text-back, review requests and ongoing tuning. With an app, you do that yourself.' },
    pricingTrialFaq,
  ],
  faqTitle: 'AI receptionist tools: <span class="text-gradient-teal">questions</span>',
  ctaTitle: 'Want it done for you?',
};

const compareHub = {
  path: CMP,
  src: 'compare',
  crumbs: [{ name: 'Compare', url: CMP }],
  title: 'Honest Comparisons for Plumbers & Home Services | Voxilai',
  description: 'Straight comparisons for plumbing and home service owners: agencies, answering services and AI receptionist tools, including when we are not the right fit.',
  eyebrow: 'Compare',
  h1: 'Honest comparisons, <span class="text-gradient-teal">including when we’re not the fit</span>',
  lead: 'Compare your options before you spend a dollar.',
  answer: 'These guides compare the main ways plumbers and home service owners get more booked jobs: <strong>large marketing agencies, live answering services and DIY AI receptionist apps</strong>. Each one says who the option fits best, including when it is not us.',
  blocks: [
    B.links('guides', 'Guides', 'Pick a comparison', [
      { href: `${CMP}scorpion-alternatives/`, title: 'Scorpion alternatives', desc: 'Contracts, website ownership and price, and when Scorpion fits.', icon: 'swap', cta: 'Read the guide' },
      { href: `${CMP}answering-service-vs-ai-receptionist/`, title: 'Answering service vs AI receptionist', desc: 'Emergencies, booking, busy nights and cost for plumbers.', icon: 'phone', cta: 'Read the guide' },
      { href: `${CMP}ai-receptionist-tools-for-plumbers/`, title: 'AI receptionist tools compared', desc: 'Rosie, Goodcall, Dialzara, Smith.ai, Upfirst and Jobber.', icon: 'sliders', cta: 'Read the guide' },
    ]),
  ],
  ctaTitle: 'Still deciding? Try it free for 14 days',
};

// Free audit, demo, research --------------------------------------------------

const freeAudit = {
  path: AUDIT,
  src: 'free-audit',
  crumbs: [{ name: 'Free audit', url: AUDIT }],
  title: 'Free Missed-Call & Visibility Audit for Plumbers | Voxilai',
  description: 'We call your business after hours, check your Google Maps and AI visibility, and send a short video with what to fix. Free, no obligation.',
  eyebrow: 'Free audit',
  h1: 'Get a free missed-call <span class="text-gradient-teal">and visibility audit</span>',
  lead: 'See exactly what a customer experiences when they try to reach your business, and what to fix first.',
  answer: 'The <strong>free missed-call and visibility audit</strong> shows what happens when a customer tries to reach you. We call your business after hours, check whether a text comes back, review your Google Business Profile and Maps listing, check whether AI tools like ChatGPT recommend you, check your website for the license line Texas requires, and send you a short video with what to fix. It is free, with no obligation.',
  primary: { label: 'Request your free audit', href: trialHref('free-audit') },
  secondary: { label: 'See pricing', href: '/pricing/' },
  facts: [
    { label: 'Cost', value: 'Free' },
    { label: 'You get', value: 'A short video' },
    { label: 'Obligation', value: 'None' },
  ],
  blocks: [
    B.list('checks', 'What we check', 'Six checks, one short video', [
      'An after-hours test call: does anyone answer?',
      'Text-back: does a missed caller hear from you?',
      'Your Google Business Profile and Maps listing: hours, categories, photos and reviews',
      'AI answers: do ChatGPT and other AI tools recommend you for your area?',
      'Your website on a phone: speed, call button and quote form',
      'Texas plumbers: is your license number shown where the rules require it?',
    ]),
    B.steps('how', 'How it works', 'From request to video', [
      { title: 'Request it', desc: 'Book a time or send us your business name and website.' },
      { title: 'We test', desc: 'We call after hours and run the checks, without contacting your customers.' },
      { title: 'You get a video', desc: 'A short screen recording showing what we found and what to fix first.' },
      { title: 'Your choice', desc: 'Fix it yourself, or ask us. There is no obligation.' },
    ]),
  ],
  faqs: [
    { q: 'Is the audit really free?', a: 'Yes. There is no cost and no obligation. You can use the video to fix things yourself.' },
    { q: 'Will you contact my customers?', a: 'No. We only call your business line ourselves and look at public information like your Google profile and website.' },
    { q: 'Do you only audit Texas businesses?', a: 'No. We audit home service businesses anywhere in the US. The license check applies to Texas plumbers.' },
  ],
  faqTitle: 'Free audit: <span class="text-gradient-teal">questions</span>',
  ctaTitle: 'Find out what customers experience tonight',
};

const demo = {
  path: DEMO,
  src: 'demo',
  crumbs: [{ name: 'Demo', url: DEMO }],
  title: 'AI Receptionist Demo for Plumbers | Voxilai',
  description: 'See an AI receptionist answer a plumbing call: it asks the key questions, flags an emergency and books the job. Book a live demo or watch our builds.',
  eyebrow: 'Demo',
  h1: 'See the AI receptionist <span class="text-gradient-teal">answer a plumbing call</span>',
  lead: 'The fastest way to judge an AI receptionist is to hear it work.',
  answer: 'In a <strong>live AI receptionist demo</strong> we call the AI together on a screen share. It answers as a plumbing company, asks the key questions, flags an emergency, books the job and sends a text confirmation. You can also watch our recorded builds on this page before you book.',
  primary: { label: 'Book a live demo', href: trialHref('demo') },
  secondary: { label: 'Get a free audit', href: AUDIT },
  facts: [
    { label: 'Format', value: 'Live screen share' },
    { label: 'Cost', value: 'Free' },
    { label: 'Trial after', value: '14 days free' },
  ],
  videoSchemas: ['ai-receptionist-ghl', 'missed-call-text-back', 'conversation-ai-booking'],
  blocks: [
    B.steps('flow', 'What you’ll see', 'The call, step by step', [
      { title: 'Answer', desc: 'The AI picks up in your business name, day or night.' },
      { title: 'Ask', desc: 'It asks what is wrong, where the job is and how urgent it is.' },
      { title: 'Emergency or booking', desc: 'Urgent calls go to your on-call phone; routine jobs get booked.' },
      { title: 'Confirm', desc: 'The customer gets a text confirmation and you get a summary.' },
    ]),
    B.videos(['ai-receptionist-ghl', 'missed-call-text-back', 'conversation-ai-booking'], DEMO, 'Watch the builds behind the demo'),
  ],
  faqs: [
    { q: 'How long is the demo?', a: 'Short. We call the AI together, you ask it anything, and we answer your questions.' },
    { q: 'Can the demo use my business details?', a: 'Yes. Tell us your business name and services when you book, and we set the demo up to sound like you.' },
    pricingTrialFaq,
  ],
  faqTitle: 'Demo: <span class="text-gradient-teal">questions</span>',
  ctaTitle: 'Ready to try it on your own calls?',
};

// Study page: noindex until the calls are logged and results are real.
const research = {
  path: '/research/houston-after-hours-call-study/',
  src: 'research-houston',
  robots: 'noindex, follow',
  crumbs: [{ name: 'Research', url: '/research/houston-after-hours-call-study/' }],
  title: 'Houston Plumbers After-Hours Call Study | Voxilai',
  description: 'Our study of what happens when you call a Houston plumbing company after hours: who answers, who texts back and who goes to voicemail. Method included.',
  eyebrow: 'Research, in progress',
  h1: 'What happens when you call <span class="text-gradient-teal">a Houston plumber at night?</span>',
  lead: 'We are calling Houston-area plumbing companies after hours and logging what happens. Results will be published here once every call is logged.',
  answer: 'This study measures what a homeowner experiences when calling a <strong>Houston plumbing company after 6 pm</strong>: whether a person, an answering service or an AI answers, whether the call goes to voicemail, and whether a text comes back. <strong>Status: calls in progress. No results are published yet.</strong>',
  primary: { label: 'Ask for the results first', href: 'mailto:info@voxilai.tech?subject=Houston%20after-hours%20call%20study' },
  secondary: { label: 'Get a free audit', href: AUDIT },
  blocks: [
    B.prose('why', 'Why we’re doing it', 'Missed calls are lost jobs', [
      `${STAT.invoca} We want to know what this looks like for Houston plumbers specifically, after hours, when emergencies happen.`,
    ]),
    B.list('method', 'Method', 'How the study works', [
      'Sample: about 100 plumbing companies in the Houston area, drawn from the public Texas plumbing license roster and Google Maps listings',
      'Timing: one call per company on a weekday evening, between 6 pm and 10 pm Central Time',
      'What we log: answered by a person, an answering service or an AI; voicemail; no answer; time to answer',
      'Follow-up: whether a text or call back arrives within 5 minutes and within 24 hours',
      'Website check: whether the license number is shown, as Texas rules require',
    ]),
    B.list('publish', 'What we’ll publish', 'What the results page will include', [
      'Totals and percentages for every outcome',
      'The full method and dates of the calls',
      'An anonymised data table. We will not name or shame individual companies.',
    ]),
  ],
  faqs: [
    { q: 'When will results be published?', a: 'As soon as every call is logged and checked. Email info@voxilai.tech to be told first.' },
    { q: 'Will you name the companies you called?', a: 'No. Results are shown as totals and an anonymised table.' },
  ],
  faqTitle: 'About the study: <span class="text-gradient-teal">questions</span>',
  ctaTitle: 'Want to know how your business would score?',
};

const SPECS = [textBack, websites, localSeo, ads, crm, reviews, integrationsHub, jobber, servicetitan, housecall, ghl, compareHub, scorpion, answeringVsAi, tools, freeAudit, demo, research];
export const GROWTH_PAGES = SPECS.map((s) => [s.path, build(s)]);
export { SPOKES };
