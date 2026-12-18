// /plumbers/ trade hub and its Wave 1 pages (Dec 2026 home services positioning).
//   /plumbers/                         hub: booked-job systems for plumbers
//   /plumbers/ai-answering-service/    AI answering service for plumbers
//   /plumbers/missed-call-calculator/  missed-call cost calculator
//   /plumbers/houston/                 first city page (Texas is the first market)
// Rules (Dec 19 2026, user: "Texas is our area"): Texas in titles, metas, schema and the Where we work section; never in the H1; no Texas office claimed.
// Houston page. No invented reviews, results, integrations or stats. Prices come
// from the published plans on /pricing/ (USD). Plain language for visitors.
import { SITE } from '../../content/site.js';
import { tradeDemoSections } from './trade-demo.js';
import { ORG_ID, arrow, breadcrumbSchema, checkList, dataTable, faqBlock, faqSchema, featureCard, hero, linkCard, page, sectionHead, stepsBlock, video, videoGallery, webPageSchema } from '../lib/ui.js';
import { calcField, simpleHero } from './resources.js';

const BASE = '/plumbers/';
// Texas is our home market (schema only names the state and its largest metros; no office claimed).
const TX_AREAS = [{ '@type': 'State', name: 'Texas' }, ...['Houston', 'Dallas', 'Fort Worth', 'Austin', 'San Antonio'].map((name) => ({ '@type': 'City', name, containedInPlace: { '@type': 'State', name: 'Texas' } })), { '@type': 'Country', name: 'United States' }];

const URLS = {
  hub: BASE,
  answering: `${BASE}ai-receptionist/`,
  calculator: `${BASE}missed-call-calculator/`,
  houston: `${BASE}houston/`,
};
const TRIAL_URL = '/book-meeting.html?source=plumbers-trial';
const a = (href, text) => `<a href="${href}" class="font-semibold text-primary-700 underline underline-offset-4">${text}</a>`;
const trialButton = (cta) => `<a href="${TRIAL_URL}" class="cta cta-lg cta-coral" data-cta="${cta}">Start your 14-day free trial${arrow()}</a>`;

const crumbsFor = (name, url) => [
  { name: 'Home', url: '/' },
  { name: 'Plumbers', url: BASE },
  ...(url ? [{ name, url }] : []),
];

const serviceSchema = ({ path, name, description, areaServed }) => ({
  '@context': 'https://schema.org',
  '@type': 'Service',
  '@id': `${SITE.url}${path}#service`,
  name,
  description,
  serviceType: 'AI answering, website, local search and follow-up for plumbing businesses',
  audience: { '@type': 'BusinessAudience', name: 'Plumbing businesses' },
  provider: { '@id': ORG_ID },
  areaServed,
  url: `${SITE.url}${path}`,
  offers: [
    { '@type': 'Offer', name: 'Missed-Call Rescue', price: '97', priceCurrency: 'USD', description: '$200 one-time setup, then $97 per month' },
    { '@type': 'Offer', name: 'AI Front Desk', price: '297', priceCurrency: 'USD', description: '$497 one-time setup, $297 per month, plus $0.40 per minute of calls the AI answers' },
    { '@type': 'Offer', name: 'Complete Growth System', price: '997', priceCurrency: 'USD', description: 'From $997 per month; setup quoted after a short call' },
  ],
});

// Shared blocks ------------------------------------------------------------

export const PRICE_ROWS = {
  head: ['', 'Missed-Call Rescue', 'AI Front Desk', 'Complete Growth System'],
  rows: [
    ['Setup (one time)', '$200', '$497', 'Quoted after a short call'],
    ['Monthly', '$97 per month', '$297 per month', 'From $997 per month'],
    ['Voice calls', 'Not included (text-based)', '$0.40 per minute of calls the AI answers', '$0.40 per minute of calls the AI answers'],
    ['What it does', 'Missed-call text-back, Google review requests and a monthly report', 'Everything in Missed-Call Rescue, plus an AI that answers your calls 24/7, sends emergencies to you and books the job', 'Everything in AI Front Desk, plus your website, local search, follow-up on every quote and past-customer campaigns'],
  ],
};

const pricingSection = (id = 'pricing') => `
    <section class="section-base section-pad section-seam" id="${id}">
      <div class="main-container relative z-10">
        <div class="mx-auto max-w-5xl">
          ${sectionHead({ eyebrowText: 'Pricing', title: 'Plans for plumbing businesses', lead: 'Published prices in USD. Every plan starts with a 14-day free trial.' })}
          <div class="pricing-table">${dataTable({ caption: 'Plans for plumbers, prices in USD', ...PRICE_ROWS })}</div>
          <p data-reveal class="text-tagline-2 mt-6 text-secondary/65">Websites and local search are quoted after a short call, because they depend on how many services and areas you cover. See every plan on the ${a('/pricing/', 'pricing page')}.</p>
        </div>
      </div>
    </section>`;

const compareSection = () => `
    <section class="section-soft section-pad section-seam" id="compare">
      <div class="main-container relative z-10">
        <div class="mx-auto max-w-5xl">
          ${sectionHead({ eyebrowText: 'Compare', title: 'Voxilai vs a marketing agency vs a DIY AI app', lead: 'Three ways plumbers try to get more booked jobs, and what each one leaves to you.' })}
          ${dataTable({
            caption: 'Voxilai compared with a typical marketing agency and a DIY AI answering app',
            head: ['', 'Voxilai', 'Typical marketing agency', 'DIY AI answering app'],
            rows: [
              ['What you get', 'Website, local search, AI answering, chat and follow-up as one system', 'Usually ads or SEO only', 'Call answering only'],
              ['Who sets it up', 'We do, for your business', 'They do the marketing part', 'You do'],
              ['Missed and after-hours calls', 'Answered, booked or texted back', 'Not their job', 'Answered, if you set it up well'],
              ['Follow-up on quotes', 'Automatic reminders until they book', 'Rarely included', 'Rarely included'],
              ['Fixing wrong answers', 'We read the calls and fix it', 'Not included', 'You fix it yourself'],
              ['Try before you commit', '14-day free trial on every service', 'Varies', 'Often a free trial, but you do the setup'],
            ],
          })}
        </div>
      </div>
    </section>`;

const finalCta = (title = 'See it working on your plumbing business') => `
    <section class="section-base section-pad section-seam">
      <div class="main-container relative z-10 text-center">
        <h2 data-reveal class="text-heading-5 sm:text-heading-4 font-semibold tracking-tight text-secondary">${title}</h2>
        <p data-reveal class="text-tagline-1 mx-auto mt-4 max-w-2xl text-secondary/65">Every service comes with a 14-day free trial. Client satisfaction is our priority: if something isn't right, we change it.</p>
        <div data-reveal class="mt-8 flex flex-wrap justify-center gap-3">
          ${trialButton('plumbers_bottom')}
          <a href="${URLS.calculator}" class="cta cta-lg cta-ghost">Work out your missed-call cost</a>
        </div>
      </div>
    </section>`;

const objectionFaqs = [
  { q: 'Will my customers know they are talking to an AI?', a: 'It sounds natural and speaks in your business name. If you prefer, we set it to tell callers it is your virtual assistant. Urgent or tricky calls go straight to you or your on-call plumber.' },
  { q: 'What happens with emergency calls like a burst pipe?', a: 'You choose what counts as urgent, such as active leaks, no water or sewage backups. Those calls are flagged and sent straight to your on-call phone with the address and a short summary.' },
  { q: 'Does it work with my job software?', a: 'We connect booking to your calendar or GoHighLevel. If you use other job software, ask us on the call and we will tell you honestly what connects and what does not.' },
  { q: 'How much does it cost?', a: 'Missed-Call Rescue is a $200 one-time setup and $97 per month. AI Front Desk, which answers calls by voice, is $497 setup, $297 per month and $0.40 per minute of calls the AI answers. The Complete Growth System, with your website and local search, starts at $997 per month. All prices are in USD.' },
  { q: 'Can I try it first?', a: 'Yes. Every Voxilai service comes with a 14-day free trial, so you can see it working on your own calls and leads before you pay anything.' },
];

// /plumbers/ ----------------------------------------------------------------

export const renderPlumbersHub = () => {
  const path = URLS.hub;
  const crumbs = crumbsFor();
  const title = 'AI Receptionist for Texas Plumbers: Answer Every Call';
  const description = 'Burst pipe at 9 p.m.? We answer, flag emergencies to your on-call plumber and book the job. For plumbers across Texas. 14-day free trial.';
  const vids = videoGallery(['missed-call-text-back', 'ai-receptionist-ghl', 'google-reviews-autopilot'], { self: path });

  const body = `
    ${hero({
      crumbs,
      eyebrowText: 'For plumbing businesses',
      h1: 'AI receptionist and booking system <span class="text-gradient-teal">for plumbers</span>',
      lead: 'We build the complete system that turns searches and calls into booked plumbing jobs: a website that converts, local search that gets you found, an AI receptionist and chat that answer every call and message, and follow-up that books the quote.',
      answer: 'A <strong>booked-job system for plumbers</strong> connects every step from search to finished job: customers find you on Google and in AI answers, your website and AI receptionist answer them day and night, urgent leaks go straight to your on-call plumber, and quotes and reviews are followed up automatically. Plans start at $97 per month with a 14-day free trial.',
      facts: [
        { label: 'Answering', value: '24/7' },
        { label: 'Plans from', value: '$97/mo' },
        { label: 'Trial', value: '14 days' },
      ],
      primary: 'Start your 14-day free trial',
      primaryHref: TRIAL_URL,
      primaryCta: 'plumbers_hero',
      secondary: { label: 'Work out your missed-call cost', href: URLS.calculator },
    })}

    <section class="section-base section-pad section-seam" id="problem">
      <div class="main-container relative z-10">
        <div class="mx-auto max-w-3xl">
          ${sectionHead({ eyebrowText: 'The problem', title: 'Every unanswered call is a job for the next plumber' })}
          <div class="prose-ink" data-reveal>
            <p>You're under a sink or in a crawl space when the phone rings. It goes to voicemail. The customer with water on the floor doesn't leave a message. They call the next plumber on Google, and that plumber gets the job.</p>
            <p>It adds up fast. <strong>Miss 8 calls a month at $400 a job and $3,200 goes to a competitor.</strong> Use the ${a(URLS.calculator, 'missed-call calculator')} to work out your own number.</p>
          </div>
        </div>
      </div>
    </section>

    <section class="section-soft section-pad section-seam" id="system">
      <div class="main-container relative z-10">
        ${sectionHead({ eyebrowText: 'The system', title: 'Everything a plumbing business needs to win its area', lead: 'Each part works on its own. Together they make sure nobody who finds you slips away.' })}
        <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          ${linkCard({ href: '/plumbers/local-seo/', title: 'Get found', desc: 'Google Business Profile, service area pages and reviews so you show up in Google Maps and AI answers.', icon: 'pin', cta: 'Local search' })}
          ${linkCard({ href: '/plumbers/websites/', title: 'Get chosen', desc: 'A fast, mobile website with your services, areas, reviews and a call button on every page.', icon: 'desktop', cta: 'Websites' })}
          ${linkCard({ href: URLS.answering, title: 'Every call answered', desc: 'An AI receptionist that answers day and night, books the job and sends emergencies to your on-call phone.', icon: 'phone', cta: 'AI answering service' })}
          ${linkCard({ href: '/services/ai-chatbot-developer/', title: 'Every message answered', desc: 'Website chat, texts and Facebook messages answered in seconds and booked into your calendar.', icon: 'chat', cta: 'Chat and text' })}
          ${linkCard({ href: '/plumbers/crm-follow-up/', title: 'Every quote followed up', desc: 'Every lead saved in one place, with reminders on day 1, 3 and 7 until the quote is booked.', icon: 'refresh', cta: 'CRM and follow-up' })}
          ${linkCard({ href: '/plumbers/missed-call-text-back/', title: 'Every missed call texted back', desc: 'Anyone whose call you miss gets a friendly text from your business right away.', icon: 'chat', cta: 'Missed-call text-back' })}
          ${linkCard({ href: '/plumbers/google-ads-lsa/', title: 'Paid leads that pay off', desc: 'Local Services Ads and Google Search ads, with every paid lead answered.', icon: 'megaphone', cta: 'Google Ads & LSA' })}
          ${linkCard({ href: '/plumbers/reviews-reactivation/', title: 'More reviews', desc: 'Every finished job gets a friendly Google review request, which helps you rank higher.', icon: 'star', cta: 'Reviews on autopilot' })}
        </div>
      </div>
    </section>

    <section class="section-base section-pad section-seam" id="calls">
      <div class="main-container relative z-10">
        ${sectionHead({ eyebrowText: 'Plumbing calls', title: 'Built for the calls plumbers actually get' })}
        <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          ${featureCard({ title: 'Burst pipes and leaks', desc: 'Flagged urgent and sent to your on-call plumber with the address and a summary.', icon: 'bolt' })}
          ${featureCard({ title: 'Water heaters', desc: 'Asks the key questions, like gas or electric and how old, then books the visit.', icon: 'fire' })}
          ${featureCard({ title: 'Drains and sewer', desc: 'Separates a slow drain from a sewage backup, so the right calls jump the queue.', icon: 'wrench' })}
          ${featureCard({ title: 'Estimates', desc: 'Books estimate visits and follows up on every quote until the customer decides.', icon: 'calendar' })}
        </div>
      </div>
    </section>

    ${tradeDemoSections('plumbers')}

    ${vids.html ? `
    <section class="section-soft section-pad section-seam" id="videos">
      <div class="main-container relative z-10">
        ${sectionHead({ eyebrowText: 'Real builds', title: 'Watch the system being built, step by step' })}
        ${vids.html}
      </div>
    </section>` : ''}

    ${pricingSection()}
    ${compareSection()}

    <section class="section-base section-pad section-seam" id="areas">
      <div class="main-container relative z-10">
        <div class="mx-auto max-w-3xl">
          ${sectionHead({ eyebrowText: 'Where we work', title: 'Serving plumbers across Texas', lead: 'Texas is our home market: Houston, Dallas–Fort Worth, Austin, San Antonio and the towns around them. We work remotely, so plumbers anywhere in the US can start too.' })}
          <h3 data-reveal class="text-heading-6 font-semibold text-secondary">Built for how Texas plumbing calls come in</h3>
          <div data-reveal class="mt-4">${checkList([
            'Freeze nights, like the February 2021 winter storm, bring burst-pipe calls all at once. The AI answers every one, walks callers to the shutoff and queues them for your crews.',
            'Slab leak and water heater calls get the right questions up front, so you know what you are driving to.',
            'Summer drain and sewer calls on holiday weekends get answered and booked, not sent to voicemail.',
            'We can show your TSBPE license number on your site and booking texts. See our guide to <a href="/blog/texas-plumbing-license-number-advertising/">Texas plumbing license numbers in advertising</a>.',
          ], '#0769b4')}</div>
          <p data-reveal class="text-tagline-2 mt-6 text-secondary/65">We have no office in Texas. Everything is set up on your service area, your prices and your emergency rules, over video calls.</p>
          <div data-reveal class="mt-6 flex flex-wrap gap-3">
            <a href="${URLS.houston}" class="chip-link"><span>Plumbers in Houston</span></a>
          </div>
        </div>
      </div>
    </section>

    ${faqBlock({ faqs: objectionFaqs, title: 'Questions plumbers <span class="text-gradient-teal">ask us</span>' })}
    ${finalCta()}`;

  return page({
    path,
    title,
    description,
    body,
    sharedCta: false,
    schema: [
      webPageSchema({ path, title, description }),
      breadcrumbSchema(crumbs),
      serviceSchema({ path, name: 'Booked-job systems for plumbers', description, areaServed: TX_AREAS }),
      faqSchema(objectionFaqs),
      ...vids.schemas,
    ],
  });
};

// /plumbers/ai-answering-service/ ---------------------------------------------

export const renderPlumbersAnswering = () => {
  const path = URLS.answering;
  const crumbs = crumbsFor('AI answering service', path);
  const title = 'AI Receptionist for Plumbers: 24/7, Books Jobs | Voxilai';
  const description = 'An AI answering service for plumbing businesses: answers every call 24/7, books jobs, sends emergencies to your on-call plumber and texts back missed calls.';
  const vid = video({ key: 'ai-receptionist-ghl' });

  const faqs = [
    { q: 'What is an AI answering service for plumbers?', a: 'It is an AI receptionist that answers your business phone in a natural voice, day and night. It answers common questions, books jobs into your calendar, sends emergencies to your on-call plumber and texts back anyone it misses.' },
    { q: 'How is it different from a live answering service?', a: 'A live answering service takes a message and charges per minute or per call. The AI answers every call at once, books the job itself, follows up by text, and costs a flat monthly fee plus $0.40 per minute of calls it answers.' },
    ...objectionFaqs.filter((f) => !f.q.startsWith('How much')),
    { q: 'How long does setup take?', a: 'AI Front Desk is live in 10 business days. You spend about an hour with us; we write the greeting and answers, connect your calendar and test it on real calls.' },
  ];

  const body = `
    ${hero({
      crumbs,
      eyebrowText: 'AI answering service',
      h1: 'An AI receptionist built <span class="text-gradient-teal">for plumbing calls</span>',
      lead: 'Every call answered right away, day and night. Emergencies go straight to your on-call plumber, routine jobs get booked into your calendar, and anyone who hangs up gets a text back.',
      answer: 'An <strong>AI answering service for plumbers</strong> answers every call 24/7 in a natural voice, asks the right questions, books the job, sends urgent leaks to your on-call phone and texts back missed callers. Voxilai\'s AI Front Desk is $497 setup and $297 per month plus $0.40 per minute, with a 14-day free trial.',
      facts: [
        { label: 'Answers', value: '24/7' },
        { label: 'Live in', value: '10 business days' },
        { label: 'Trial', value: '14 days' },
      ],
      primary: 'Start your 14-day free trial',
      primaryHref: TRIAL_URL,
      primaryCta: 'plumbers_answering_hero',
      secondary: { label: 'See pricing', href: '#pricing' },
    })}

    <section class="section-base section-pad section-seam" id="what-it-does">
      <div class="main-container relative z-10">
        <div class="grid gap-10 lg:grid-cols-[1fr_0.8fr] lg:items-start">
          <div>
            ${sectionHead({ eyebrowText: 'What it does', title: 'What happens when a customer calls' })}
            <div data-reveal>${checkList([
              'Answers in your business name, any time of day or night',
              'Answers questions from your own services, prices and service area',
              'Asks the key questions: what is wrong, how urgent, the address',
              'Sends urgent jobs like active leaks to your on-call phone by text, with a summary',
              'Books routine jobs and estimates into your calendar, with a confirmation text',
              'Texts back anyone who hangs up, so the lead is not lost',
              'Sends you a short summary of every call',
            ])}</div>
          </div>
          ${vid.html || ''}
        </div>
      </div>
    </section>

    <section class="section-soft section-pad section-seam" id="how-it-works">
      <div class="main-container relative z-10">
        ${sectionHead({ eyebrowText: 'Setup', title: 'Live in 10 business days', lead: 'You spend about an hour with us. We do the rest.' })}
        ${stepsBlock({
          steps: [
            { title: 'Map your calls', desc: 'What callers ask, which calls must reach you right away, and how you like to book.' },
            { title: 'Build and connect', desc: 'We write the greeting and answers and connect your calendar and on-call phone.' },
            { title: 'Test on real calls', desc: 'We call it dozens of ways, fix wrong answers and switch it on for after-hours first.' },
            { title: 'Full time', desc: 'Once you are happy, it answers every call. We keep reading the summaries and improving it.' },
          ],
        })}
      </div>
    </section>

    ${pricingSection()}

    <section class="section-soft section-pad section-seam" id="vs-answering-service">
      <div class="main-container relative z-10">
        <div class="mx-auto max-w-5xl">
          ${sectionHead({ eyebrowText: 'Compare', title: 'AI answering vs a live answering service vs voicemail' })}
          ${dataTable({
            caption: 'AI answering service compared with a live answering service and voicemail',
            head: ['', 'Voxilai AI answering', 'Live answering service', 'Voicemail'],
            rows: [
              ['Answers every call', 'Yes, all at once, 24/7', 'Usually, but busy times mean holds', 'No'],
              ['Books the job', 'Yes, into your calendar', 'Usually takes a message', 'No'],
              ['Emergencies', 'Sent to your on-call phone with a summary', 'Passed on as a message', 'You find out later'],
              ['Missed callers', 'Texted back automatically', 'No', 'No'],
              ['How you pay', 'Flat monthly fee plus $0.40 per minute', 'Per minute or per call', 'Free, but you lose jobs'],
            ],
          })}
          <p data-reveal class="text-tagline-2 mt-6 text-secondary/65">More detail in our guide: ${a('/blog/ai-receptionist-vs-answering-service/', 'AI receptionist vs answering service')}.</p>
        </div>
      </div>
    </section>

    ${faqBlock({ faqs, title: 'AI answering for plumbers: <span class="text-gradient-teal">FAQ</span>' })}
    ${finalCta('Hear it answer your plumbing calls')}`;

  return page({
    path,
    title,
    description,
    body,
    sharedCta: false,
    schema: [
      webPageSchema({ path, title, description }),
      breadcrumbSchema(crumbs),
      serviceSchema({ path, name: 'AI answering service for plumbers', description, areaServed: TX_AREAS }),
      faqSchema(faqs),
      ...(vid.schema ? [vid.schema] : []),
    ],
  });
};

// /plumbers/missed-call-calculator/ ---------------------------------------------

export const renderPlumbersCalculator = () => {
  const path = URLS.calculator;
  const crumbs = crumbsFor('Missed-call calculator', path);
  const title = 'Missed Call Calculator for Plumbers | Voxilai';
  const description = 'Free calculator for plumbing businesses: see how much revenue missed and unanswered calls cost you each month and each year. Runs in your browser.';

  const faqs = [
    { q: 'How is the missed-call cost worked out?', a: 'Calls per month, times the share you miss, times the share that are real jobs, times how many of those you would normally book, times your average job value.' },
    { q: 'What numbers should I use?', a: 'Check your phone bill or call log for calls and missed calls. If you are not sure, start with the defaults and adjust. The result is an estimate, not a promise.' },
    { q: 'Is anything I enter saved?', a: 'No. The calculator runs in your browser. Nothing you enter is sent or stored.' },
    { q: 'How do I stop missing calls?', a: 'An AI answering service answers every call day and night, books the job and texts back anyone who hangs up. Every Voxilai service comes with a 14-day free trial.' },
  ];

  const body = `
    ${simpleHero({ crumbs, eyebrowText: 'Free tool for plumbers', accent: '#0769b4', h1: 'Missed call <span class="text-gradient-warm">calculator for plumbers</span>', lead: 'See what unanswered calls cost your plumbing business every month and every year. It runs in your browser and nothing is saved.' })}

    <section class="section-soft section-pad-sm">
      <div class="main-container relative z-10">
        <form class="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]" data-lead-calc onsubmit="return false" aria-label="Missed call calculator">
          <div class="glass-card space-y-7" style="--accent: #0769b4">
            <p class="text-tagline-3 font-semibold tracking-[0.14em] text-secondary/60 uppercase">Your numbers</p>
            ${calcField({ id: 'calls', label: 'Calls and leads per month', hint: 'All calls, texts and web leads combined.', min: 20, max: 2000, step: 10, value: 200 })}
            ${calcField({ id: 'missed', label: 'Share you miss or answer too late', hint: 'Unanswered calls, voicemails and leads not called back within an hour.', min: 0, max: 80, step: 1, value: 20, suffix: '%' })}
            ${calcField({ id: 'opportunity', label: 'Share that are real jobs', hint: 'Leave out spam, wrong numbers and existing customers.', min: 5, max: 100, step: 1, value: 60, suffix: '%' })}
            ${calcField({ id: 'close', label: 'Share of real jobs you normally book', hint: 'Of the callers you do reach, how many book.', min: 1, max: 90, step: 1, value: 50, suffix: '%' })}
            ${calcField({ id: 'value', label: 'Average job value', hint: 'Your average ticket for a plumbing job.', min: 50, max: 10000, step: 25, value: 400, prefix: '$' })}
            ${calcField({ id: 'recovery', label: 'Share you could win back', hint: 'A cautious default. Not every missed caller can be won back.', min: 10, max: 100, step: 5, value: 60, suffix: '%' })}
          </div>
          <div class="space-y-4 lg:sticky lg:top-28 lg:self-start" aria-live="polite">
            <div class="edge-card">
              <div class="p-7 md:p-8">
                <p class="text-tagline-3 font-semibold tracking-[0.14em] text-secondary/60 uppercase">Revenue lost to missed calls</p>
                <p class="stat-num text-heading-3 mt-3 text-gradient-warm" data-result="monthly">$0</p>
                <p class="text-tagline-2 text-secondary/60">per month · <span class="font-semibold text-secondary" data-result="yearly">$0</span> per year</p>
                <div class="hairline my-6"></div>
                <p class="text-tagline-3 font-semibold tracking-[0.14em] text-secondary/60 uppercase">You could win back</p>
                <p class="stat-num text-heading-4 mt-3 text-gradient-teal" data-result="recoverable">$0</p>
                <p class="text-tagline-2 text-secondary/60">per month · <span class="font-semibold text-secondary" data-result="recoverableYearly">$0</span> per year</p>
              </div>
            </div>
            <div class="grid grid-cols-2 gap-4">
              <div class="stat-card-ink"><p class="stat-num text-heading-5 text-secondary" data-result="lostLeads">0</p><p class="text-tagline-3 mt-1 text-secondary/60">missed jobs per month</p></div>
              <div class="stat-card-ink"><p class="stat-num text-heading-5 text-secondary" data-result="lostCustomers">0</p><p class="text-tagline-3 mt-1 text-secondary/60">lost bookings per month</p></div>
            </div>
            <div class="glass-card" style="--accent: #0769b4">
              <p class="text-tagline-2 font-semibold text-secondary">Stop missing calls</p>
              <p class="text-tagline-3 mt-1 text-secondary/60">Our ${a(URLS.answering, 'AI answering service')} answers every call and texts back anyone who hangs up. Try it for 14 days.</p>
              <a href="${TRIAL_URL}" class="cta cta-md cta-coral mt-4 w-full" data-cta="plumbers_calculator">Start your 14-day free trial${arrow()}</a>
            </div>
          </div>
        </form>
        <p class="text-tagline-3 mx-auto mt-8 max-w-3xl text-center text-secondary/60">Estimates only, based on the numbers you enter. Formula: calls × missed share × real-job share × booking rate × average job value. Win-back = lost revenue × win-back share.</p>
      </div>
    </section>

    ${faqBlock({ faqs, title: 'Calculator <span class="text-gradient-teal">FAQ</span>' })}
    ${finalCta('Turn missed calls into booked jobs')}`;

  return page({
    path,
    title,
    description,
    body,
    sharedCta: false,
    schema: [
      webPageSchema({ path, title, description }),
      breadcrumbSchema(crumbs),
      {
        '@context': 'https://schema.org',
        '@type': 'WebApplication',
        name: 'Missed Call Calculator for Plumbers',
        url: `${SITE.url}${path}`,
        applicationCategory: 'BusinessApplication',
        operatingSystem: 'Any',
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
        provider: { '@id': ORG_ID },
      },
      faqSchema(faqs),
    ],
  });
};

// /plumbers/houston/ ---------------------------------------------------------

const HOUSTON_AREAS = ['Houston', 'Katy', 'Cypress', 'Fulshear', 'The Woodlands', 'Sugar Land'];

export const renderPlumbersHouston = () => {
  const path = URLS.houston;
  const crumbs = crumbsFor('Houston', path);
  const title = 'Houston Plumbers: AI Answering & Booked Jobs | Voxilai';
  const description = 'For plumbers in Houston, Katy, Cypress, Fulshear, The Woodlands and Sugar Land: AI answering, local search, website and follow-up. 14-day free trial.';

  const faqs = [
    { q: 'Do you work with plumbers in Houston?', a: `Yes. Houston is our first market. We work with plumbing businesses across the Houston area, including ${HOUSTON_AREAS.slice(1).join(', ')}.` },
    { q: 'Can it handle the call surge during a freeze?', a: 'Yes. The AI answers every call at once, so a freeze night with dozens of burst-pipe calls does not mean dozens of voicemails. Urgent calls are sorted and sent to your on-call team first.' },
    { q: 'Which time zone does it book in?', a: 'Bookings, reminders and summaries run on Central Time, matching your calendar.' },
    { q: 'Can I try it first?', a: 'Yes. Every Voxilai service comes with a 14-day free trial.' },
  ];

  const body = `
    ${hero({
      crumbs,
      eyebrowText: 'Houston plumbers',
      h1: 'Booked-job systems for <span class="text-gradient-teal">Houston plumbers</span>',
      lead: `For plumbing businesses in ${HOUSTON_AREAS.slice(0, -1).join(', ')} and ${HOUSTON_AREAS.at(-1)}: every call answered, freeze-night surges handled, and every quote followed up.`,
      answer: '<strong>Voxilai builds booked-job systems for Houston plumbers</strong>: an AI receptionist that answers every call 24/7, sends emergencies to your on-call plumber, books jobs on Central Time, and follows up quotes and reviews. Plus the website and local search to get found across the Houston area. 14-day free trial.',
      facts: [
        { label: 'Area', value: 'Greater Houston' },
        { label: 'Answering', value: '24/7' },
        { label: 'Trial', value: '14 days' },
      ],
      primary: 'Start your 14-day free trial',
      primaryHref: TRIAL_URL,
      primaryCta: 'plumbers_houston_hero',
      secondary: { label: 'See the AI answering service', href: URLS.answering },
    })}

    <section class="section-base section-pad section-seam" id="houston">
      <div class="main-container relative z-10">
        ${sectionHead({ eyebrowText: 'Why Houston is different', title: 'Built for how Houston plumbing calls really come in' })}
        <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          ${featureCard({ title: 'Freeze nights', desc: 'When temperatures drop, burst-pipe calls arrive all at once. The AI answers every one and sends the urgent ones to your on-call team first.', icon: 'bolt' })}
          ${featureCard({ title: 'Long, hot summers', desc: 'Busy season means more calls than your office can pick up. Nobody waits on hold or reaches voicemail.', icon: 'sun' })}
          ${featureCard({ title: 'Every quote followed up', desc: 'Quotes get friendly reminders until the customer books, so big jobs don’t go cold.', icon: 'refresh' })}
          ${featureCard({ title: 'A big service area', desc: 'The AI checks the address against the areas you cover before it books.', icon: 'pin' })}
        </div>
      </div>
    </section>

    <section class="section-soft section-pad section-seam" id="areas">
      <div class="main-container relative z-10">
        <div class="mx-auto max-w-3xl">
          ${sectionHead({ eyebrowText: 'Areas', title: 'Houston-area plumbers we can help' })}
          <ul data-reveal class="flex flex-wrap gap-2">${HOUSTON_AREAS.map((n) => `<li class="pill">${n}</li>`).join('')}</ul>
          <p data-reveal class="text-tagline-2 mt-6 text-secondary/65">Outside Houston? We work with plumbers across Texas and the rest of the US. See ${a(URLS.hub, 'booked-job systems for plumbers')}.</p>
        </div>
      </div>
    </section>

    <section class="section-base section-pad section-seam" id="system">
      <div class="main-container relative z-10">
        <div class="mx-auto max-w-3xl">
          ${sectionHead({ eyebrowText: 'What you get', title: 'The complete system for a Houston plumbing business' })}
          <div data-reveal>${checkList([
            `An ${a(URLS.answering, 'AI answering service')} that answers every call 24/7`,
            'Urgent jobs sent to your on-call plumber with the address and a summary',
            'Bookings and reminders on Central Time',
            `A ${a('/services/website-design/', 'website')} with a page for each Houston-area community you serve`,
            `${a('/services/seo-paid-ads/', 'Local search')} work on your Google Business Profile and reviews`,
            'Quote follow-ups and Google review requests after every job',
          ])}</div>
        </div>
      </div>
    </section>

    ${pricingSection()}
    ${faqBlock({ faqs, title: 'Houston plumbers: <span class="text-gradient-teal">FAQ</span>' })}
    ${finalCta('Ready for the next freeze night?')}`;

  return page({
    path,
    title,
    description,
    body,
    sharedCta: false,
    schema: [
      webPageSchema({ path, title, description }),
      breadcrumbSchema(crumbs),
      serviceSchema({ path, name: 'Booked-job systems for Houston plumbers', description, areaServed: HOUSTON_AREAS.map((name) => ({ '@type': 'City', name, containedInPlace: { '@type': 'State', name: 'Texas' } })) }),
      faqSchema(faqs),
    ],
  });
};

export const PLUMBER_PAGES = [
  [URLS.hub, renderPlumbersHub],
  [URLS.answering, renderPlumbersAnswering],
  [URLS.calculator, renderPlumbersCalculator],
  [URLS.houston, renderPlumbersHouston],
];
