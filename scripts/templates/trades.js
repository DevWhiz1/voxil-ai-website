// Trade hubs beside /plumbers/: /hvac/, /electricians/ and /roofers/ (Dec 2026
// playbook). /industries/hvac/ and /industries/roofing/ 301 here (vercel.json).
// Same rules as plumbers.js: no Texas in the H1 or hero (Texas lives in titles,
// schema and the "Where we work" section), no invented reviews, results,
// integrations or stats, and prices only from the published plans (USD).
import { tradeDemoSections } from './trade-demo.js';
import { SITE } from '../../content/site.js';
import { ORG_ID, arrow, breadcrumbSchema, checkList, dataTable, faqBlock, faqSchema, featureCard, hero, linkCard, page, sectionHead, videoGallery, webPageSchema } from '../lib/ui.js';
import { PRICE_ROWS } from './plumbers.js';


// Texas section per trade (Texas is our home market): real seasonal patterns and
// the state licensing body, no invented stats. We serve Texas remotely, no office there.
const TEXAS = {
  hvac: {
    title: 'Built for Texas heat, and the odd Texas freeze',
    points: [
      'Summer runs well past 100°F in much of Texas, and a no-cool call in July can’t wait until morning. The AI answers at any hour and flags homes with babies, older residents or medical needs.',
      'Cold snaps, like the February 2021 winter storm, flip demand to no-heat calls overnight. Your emergency rules switch with the season.',
      'Tune-up reminders go out in spring and fall, before the rush, so your techs aren’t booked out when the heat arrives.',
      'We can show your TDLR air conditioning and refrigeration contractor license number on your site and booking texts.',
    ],
  },
  electricians: {
    title: 'Built for Texas storms and outages',
    points: [
      'Spring storms and Gulf Coast hurricane season bring waves of outage, surge and generator calls. The AI takes every one, flags safety issues and books the rest.',
      'After a widespread outage, your phone rings all at once. Callers get answered and a callback time instead of a busy line.',
      'Panel upgrade, EV charger and generator quotes get followed up until they book or say no.',
      'We can show your TDLR electrical contractor license number on your site and booking texts.',
    ],
  },
  roofers: {
    title: 'Built for Texas hail and hurricane season',
    points: [
      'Spring hail across North and Central Texas and the June to November hurricane season on the Gulf Coast bring storm calls in waves. The AI answers all of them and books inspections in order.',
      'Every storm caller lands on a list, so you can work a neighborhood after the crews are free.',
      'Inspections can be timed around insurance adjuster visits, and every estimate gets followed up.',
      'Leaks during a storm are flagged to your crew lead right away, with the address and what the caller can see.',
    ],
  },
};

const CITIES = ['Houston', 'Dallas–Fort Worth', 'Austin', 'San Antonio'];

const CALCULATOR = '/resources/lead-loss-calculator/';
const a = (href, text) => `<a href="${href}" class="font-semibold text-primary-700 underline underline-offset-4">${text}</a>`;

const TRADES = {
  hvac: {
    path: '/hvac/',
    crumb: 'HVAC',
    audience: 'HVAC businesses',
    noun: 'HVAC contractors',
    business: 'HVAC business',
    title: 'AI Receptionist for Texas HVAC Companies: Book Every Call',
    description: 'No-cool calls in a Texas summer answered day and night, booked and followed up. For HVAC companies across Texas. Live in 10 business days, 14-day free trial.',
    eyebrow: 'For HVAC contractors',
    h1: 'AI receptionist and booking system <span class="text-gradient-teal">for HVAC companies</span>',
    lead: 'We build the complete system that turns searches and calls into booked HVAC jobs: a website that converts, local search that gets you found, an AI receptionist and chat that answer every call, and follow-up that books the estimate.',
    answer: 'A <strong>complete growth system for HVAC contractors</strong> connects every step from search to finished job: homeowners find you on Google and in AI answers, your website and AI receptionist answer them day and night, no-heat and no-cool emergencies go straight to your on-call tech, and estimates and reviews are followed up automatically. Plans start at $97 per month with a 14-day free trial.',
    problemTitle: 'The busiest week of summer is when calls go unanswered',
    problem: [
      'When the first heat wave or cold snap hits, every phone in town rings at once. Your techs are on jobs, the office line is busy, and homeowners with no cooling do not wait. They call the next company on Google.',
      'It adds up fast. <strong>For example, miss 6 calls a month at $500 a job and $3,000 goes to a competitor.</strong> Use the ' + a(CALCULATOR, 'lead loss calculator') + ' to work out your own number.',
    ],
    callsTitle: 'Built for the calls HVAC companies actually get',
    calls: [
      { title: 'No heat, no cool', desc: 'Flagged urgent and sent to your on-call tech with the address and a short summary.', icon: 'bolt' },
      { title: 'Tune-ups and maintenance', desc: 'Books seasonal tune-ups and reminds maintenance-plan customers when they are due.', icon: 'calendar' },
      { title: 'Replacement estimates', desc: 'Asks the key questions, like system age and home size, then books the estimate visit.', icon: 'home' },
      { title: 'Quote follow-up', desc: 'Follows up on every replacement quote until the homeowner decides.', icon: 'refresh' },
    ],
    faqs: [
      { q: 'What happens with no-heat or no-cool emergencies?', a: 'You choose what counts as urgent, such as no heat in winter, no cooling in summer or a gas smell. Those calls are flagged and sent straight to your on-call phone with the address and a short summary.' },
      { q: 'Can it handle the summer and winter rush?', a: 'Yes. The AI answers every call at the same time, so nobody hits a busy signal or voicemail during a heat wave or cold snap.' },
    ],
    finalTitle: 'See it working on your HVAC business',
  },
  electricians: {
    path: '/electricians/',
    crumb: 'Electricians',
    audience: 'Electrical contractors',
    noun: 'electricians',
    business: 'electrical business',
    title: 'AI Receptionist for Texas Electricians: Never Miss a Quote',
    description: 'Calls answered while you’re on the job, quotes followed up and reviews requested. For electricians across Texas. From $97/mo, 14-day free trial.',
    eyebrow: 'For electrical contractors',
    h1: 'AI receptionist and booking system <span class="text-gradient-teal">for electricians</span>',
    lead: 'We build the complete system that turns searches and calls into booked electrical jobs: a website that converts, local search that gets you found, an AI receptionist and chat that answer every call, and follow-up that books the quote.',
    answer: 'A <strong>complete growth system for electricians</strong> connects every step from search to finished job: customers find you on Google and in AI answers, your website and AI receptionist answer them day and night, urgent calls like a power outage or burning smell go straight to you, and quotes and reviews are followed up automatically. Plans start at $97 per month with a 14-day free trial.',
    problemTitle: 'You can’t answer the phone with your hands in a panel',
    problem: [
      'Electrical work needs both hands and full attention. When the phone rings mid-job, it goes to voicemail, and the customer who needed a panel upgrade or an outlet fixed calls the next electrician instead.',
      'It adds up fast. <strong>For example, miss 6 calls a month at $350 a job and $2,100 goes to a competitor.</strong> Use the ' + a(CALCULATOR, 'lead loss calculator') + ' to work out your own number.',
    ],
    callsTitle: 'Built for the calls electricians actually get',
    calls: [
      { title: 'Outages and hazards', desc: 'Power loss, sparking or a burning smell is flagged urgent and sent straight to you.', icon: 'bolt' },
      { title: 'Panel upgrades', desc: 'Asks about the home and the current panel, then books the estimate visit.', icon: 'home' },
      { title: 'EV chargers and installs', desc: 'Collects the details you need for a quote and books a site visit.', icon: 'signal' },
      { title: 'Quote follow-up', desc: 'Follows up on every quote until the customer decides.', icon: 'refresh' },
    ],
    faqs: [
      { q: 'What happens with urgent electrical calls?', a: 'You choose what counts as urgent, such as a full power loss, sparking or a burning smell. Those calls are flagged and sent straight to your phone with the address and a short summary, and the AI tells the caller to stay safe while they wait.' },
      { q: 'Can it quote prices for jobs?', a: 'Only if you want it to. Most electricians prefer the AI to collect the details and book an estimate, so you give the price yourself.' },
    ],
    finalTitle: 'See it working on your electrical business',
  },
  roofers: {
    path: '/roofers/',
    crumb: 'Roofers',
    audience: 'Roofing contractors',
    noun: 'roofers',
    business: 'roofing business',
    title: 'AI Receptionist for Texas Roofers: Answer Storm Calls',
    description: 'Texas hail and storm calls answered, inspections booked and every estimate followed up. Live in 10 business days, 14-day free trial.',
    eyebrow: 'For roofing contractors',
    h1: 'AI receptionist and booking system <span class="text-gradient-teal">for roofers</span>',
    lead: 'We build the complete system that turns searches and calls into signed roofing jobs: a website that converts, local search that gets you found, an AI receptionist and chat that answer every call after a storm, and follow-up that books the inspection.',
    answer: 'A <strong>complete growth system for roofers</strong> connects every step from search to signed job: homeowners find you on Google and in AI answers, your website and AI receptionist answer every call even after a storm, inspections are booked into your calendar, and estimates and reviews are followed up automatically. Plans start at $97 per month with a 14-day free trial.',
    problemTitle: 'After a storm, the roofer who answers first gets the job',
    problem: [
      'After hail or high winds, homeowners call several roofers at once. Your crews are on roofs and your phone is overloaded. The homeowner who reaches a person first books that company’s inspection.',
      'Roofing jobs are large, so each missed call matters. Use the ' + a(CALCULATOR, 'lead loss calculator') + ' to work out what missed calls cost your business.',
    ],
    callsTitle: 'Built for the calls roofers actually get',
    calls: [
      { title: 'Storm damage', desc: 'Every caller after a storm is answered, asked the key questions and booked for an inspection.', icon: 'bolt' },
      { title: 'Active leaks', desc: 'Flagged urgent and sent to you with the address and a short summary.', icon: 'home' },
      { title: 'Inspections', desc: 'Books inspections into your calendar with reminders so homeowners are there.', icon: 'calendar' },
      { title: 'Estimate follow-up', desc: 'Follows up on every estimate until the homeowner decides.', icon: 'refresh' },
    ],
    faqs: [
      { q: 'Can it handle the call spike after a storm?', a: 'Yes. The AI answers every call at the same time, so no homeowner hits voicemail when everyone calls at once after hail or high winds.' },
      { q: 'Does it work with my roofing software?', a: 'We connect booking to your calendar or GoHighLevel. If you use roofing software like JobNimbus or AccuLynx, ask us on the call and we will tell you honestly what connects and what does not.' },
    ],
    finalTitle: 'Ready for the next storm season?',
  },
};

const sharedFaqs = (t) => [
  { q: 'Will my customers know they are talking to an AI?', a: `It sounds natural and speaks in your business name. If you prefer, we set it to tell callers it is your virtual assistant. Urgent or tricky calls go straight to you.` },
  { q: 'How much does it cost?', a: 'Missed-Call Rescue is a $200 one-time setup and $97 per month. AI Front Desk, which answers calls by voice, is $497 setup, $297 per month and $0.40 per minute of calls the AI answers. The Complete Growth System, with your website and local search, starts at $997 per month. All prices are in USD.' },
  { q: 'How long does setup take?', a: `Your system is live in 10 business days. You spend about an hour with us; we set up everything else for your ${t.business}.` },
  { q: 'Can I try it first?', a: 'Yes. Every Voxilai service comes with a 14-day free trial, so you can see it working on your own calls and leads before you pay anything.' },
];

const renderTradeHub = (key) => {
  const t = TRADES[key];
  const { path, title, description } = t;
  const trialUrl = `/book-meeting.html?source=${key}-trial`;
  const crumbs = [{ name: 'Home', url: '/' }, { name: t.crumb, url: path }];
  const faqs = [...t.faqs, ...sharedFaqs(t)];
  const vids = videoGallery(['missed-call-text-back', 'ai-receptionist-ghl', 'google-reviews-autopilot'], { self: path });

  const body = `
    ${hero({
      crumbs,
      eyebrowText: t.eyebrow,
      h1: t.h1,
      lead: t.lead,
      answer: t.answer,
      facts: [
        { label: 'Answering', value: '24/7' },
        { label: 'Plans from', value: '$97/mo' },
        { label: 'Live in', value: '10 business days' },
      ],
      primary: 'Start your 14-day free trial',
      primaryHref: trialUrl,
      primaryCta: `${key}_hero`,
      secondary: { label: 'Work out your missed-call cost', href: CALCULATOR },
    })}

    <section class="section-base section-pad section-seam" id="problem">
      <div class="main-container relative z-10">
        <div class="mx-auto max-w-3xl">
          ${sectionHead({ eyebrowText: 'The problem', title: t.problemTitle })}
          <div class="prose-ink" data-reveal>${t.problem.map((p) => `<p>${p}</p>`).join('')}</div>
        </div>
      </div>
    </section>

    <section class="section-soft section-pad section-seam" id="system">
      <div class="main-container relative z-10">
        ${sectionHead({ eyebrowText: 'The system', title: `Everything ${t.noun} need to win their area`, lead: 'Each part works on its own. Together they make sure nobody who finds you slips away.' })}
        <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          ${linkCard({ href: '/services/seo-paid-ads/', title: 'Get found', desc: 'Google Business Profile, service area pages and reviews so you show up in Google Maps and AI answers.', icon: 'pin', cta: 'Local search' })}
          ${linkCard({ href: '/services/website-design/', title: 'Get chosen', desc: 'A fast, mobile website with your services, areas, reviews and a call button on every page.', icon: 'desktop', cta: 'Websites' })}
          ${linkCard({ href: '/services/ai-receptionist/', title: 'Every call answered', desc: 'An AI receptionist that answers day and night, books the job and sends emergencies to your phone.', icon: 'phone', cta: 'AI receptionist' })}
          ${linkCard({ href: '/services/ai-chatbot-developer/', title: 'Every message answered', desc: 'Website chat, texts and Facebook messages answered in seconds and booked into your calendar.', icon: 'chat', cta: 'Chat and text' })}
          ${linkCard({ href: '/services/ghl-setup/', title: 'Every quote followed up', desc: 'Every lead saved in one place, with reminders on day 1, 3 and 7 until the quote is booked.', icon: 'refresh', cta: 'CRM and follow-up' })}
          ${linkCard({ href: '/industries/home-services/', title: 'More reviews', desc: 'Every finished job gets a friendly Google review request, which helps you rank higher.', icon: 'star', cta: 'Reviews on autopilot' })}
        </div>
      </div>
    </section>

    <section class="section-base section-pad section-seam" id="calls">
      <div class="main-container relative z-10">
        ${sectionHead({ eyebrowText: 'Your calls', title: t.callsTitle })}
        <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          ${t.calls.map((c) => featureCard(c)).join('')}
        </div>
      </div>
    </section>

    ${tradeDemoSections(key)}

    ${vids.html ? `
    <section class="section-soft section-pad section-seam" id="videos">
      <div class="main-container relative z-10">
        ${sectionHead({ eyebrowText: 'Real builds', title: 'Watch the system being built, step by step' })}
        ${vids.html}
      </div>
    </section>` : ''}

    <section class="section-base section-pad section-seam" id="pricing">
      <div class="main-container relative z-10">
        <div class="mx-auto max-w-5xl">
          ${sectionHead({ eyebrowText: 'Pricing', title: `Plans for ${t.noun}`, lead: 'Published prices in USD. Every plan starts with a 14-day free trial.' })}
          <div class="pricing-table">${dataTable({ caption: `Plans for ${t.noun}, prices in USD`, ...PRICE_ROWS })}</div>
          <p data-reveal class="text-tagline-2 mt-6 text-secondary/65">Websites and local search are quoted after a short call, because they depend on how many services and areas you cover. See every plan on the ${a('/pricing/', 'pricing page')}.</p>
        </div>
      </div>
    </section>

    <section class="section-soft section-pad section-seam" id="areas">
      <div class="main-container relative z-10">
        <div class="mx-auto max-w-3xl">
          ${sectionHead({ eyebrowText: 'Where we work', title: `Serving ${t.noun} across Texas`, lead: `Texas is our home market: ${CITIES.join(', ')} and the towns around them. We work remotely, so ${t.noun} anywhere in the US can start too.` })}
          <h3 data-reveal class="text-heading-6 font-semibold text-secondary">${TEXAS[key].title}</h3>
          <div data-reveal class="mt-4">${checkList(TEXAS[key].points, '#0769b4')}</div>
          <p data-reveal class="text-tagline-2 mt-6 text-secondary/65">We have no office in Texas. Everything is set up on your service area, your prices and your emergency rules, over video calls.</p>
        </div>
      </div>
    </section>

    ${faqBlock({ faqs, title: `Questions ${t.noun} <span class="text-gradient-teal">ask us</span>` })}

    <section class="section-base section-pad section-seam">
      <div class="main-container relative z-10 text-center">
        <h2 data-reveal class="text-heading-5 sm:text-heading-4 font-semibold tracking-tight text-secondary">${t.finalTitle}</h2>
        <p data-reveal class="text-tagline-1 mx-auto mt-4 max-w-2xl text-secondary/65">Every service comes with a 14-day free trial. Client satisfaction is our priority: if something isn't right, we change it.</p>
        <div data-reveal class="mt-8 flex flex-wrap justify-center gap-3">
          <a href="${trialUrl}" class="cta cta-lg cta-coral" data-cta="${key}_bottom">Start your 14-day free trial${arrow()}</a>
          <a href="${CALCULATOR}" class="cta cta-lg cta-ghost">Work out your missed-call cost</a>
        </div>
      </div>
    </section>`;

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
        '@type': 'Service',
        '@id': `${SITE.url}${path}#service`,
        name: `Complete growth systems for ${t.noun}`,
        description,
        serviceType: `Website, local search, AI answering and follow-up for ${t.audience.toLowerCase()}`,
        audience: { '@type': 'BusinessAudience', name: t.audience },
        provider: { '@id': ORG_ID },
        areaServed: [{ '@type': 'State', name: 'Texas' }, ...['Houston', 'Dallas', 'Fort Worth', 'Austin', 'San Antonio'].map((name) => ({ '@type': 'City', name, containedInPlace: { '@type': 'State', name: 'Texas' } })), { '@type': 'Country', name: 'United States' }],
        url: `${SITE.url}${path}`,
        offers: [
          { '@type': 'Offer', name: 'Missed-Call Rescue', price: '97', priceCurrency: 'USD', description: '$200 one-time setup, then $97 per month' },
          { '@type': 'Offer', name: 'AI Front Desk', price: '297', priceCurrency: 'USD', description: '$497 one-time setup, $297 per month, plus $0.40 per minute of calls the AI answers' },
          { '@type': 'Offer', name: 'Complete Growth System', price: '997', priceCurrency: 'USD', description: 'From $997 per month; setup quoted after a short call' },
        ],
      },
      faqSchema(faqs),
      ...vids.schemas,
    ],
  });
};

export const TRADE_PAGES = Object.keys(TRADES).map((key) => [TRADES[key].path, () => renderTradeHub(key)]);
