import { AGENCY_PAGES, REDIRECTS, SITE, agencyUrl, findService, serviceUrl } from '../../content/site.js';
import {
  ORG_ID,
  arrow,
  breadcrumbSchema,
  checkList,
  dataTable,
  eyebrow,
  faqBlock,
  faqSchema,
  hero,
  icon,
  linkCard,
  page,
  planCards,
  plain,
  sectionHead,
  stepsBlock,
  webPageSchema,
  deepDive,
  video,
  featureCard,
  videoGallery,
} from '../lib/ui.js';

const MODEL_SLUGS = ['white-label-fulfillment', 'dedicated-ghl-va', 'white-label-support-desk', 'per-project-overflow'];
const metaFor = (slug) => AGENCY_PAGES.find((p) => p.slug === slug);

const fitBlock = (fit, notFit, title = 'Who this fits, <span class="text-gradient-teal">and who it doesn’t</span>', lead = 'A partnership that isn’t a fit wastes both our time. This is the honest version.') => `
    <section class="section-soft section-pad section-seam">
      <div class="main-container relative z-10">
        ${sectionHead({ eyebrowText: 'Fit check', title, lead })}
        <div class="grid gap-5 md:grid-cols-2">
          <div data-reveal class="glass-card glass-card-topline" style="--accent: #0769b4">
            <p class="text-tagline-3 font-semibold tracking-[0.14em] text-primary-700 uppercase">A good fit if…</p>
            <div class="mt-5">${checkList(fit, '#0769b4')}</div>
          </div>
          <div data-reveal class="glass-card glass-card-topline" style="--accent: #0769b4">
            <p class="text-tagline-3 font-semibold tracking-[0.14em] text-coral-700 uppercase">Not a fit if…</p>
            <ul class="mt-5 space-y-3">
              ${notFit.map((n) => `<li class="flex gap-3 text-tagline-1 text-secondary/75"><span class="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-coral-50 text-coral-700"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" class="size-3" aria-hidden="true"><path d="M6.28 5.22a.75.75 0 0 0-1.06 1.06L8.94 10l-3.72 3.72a.75.75 0 1 0 1.06 1.06L10 11.06l3.72 3.72a.75.75 0 1 0 1.06-1.06L11.06 10l3.72-3.72a.75.75 0 0 0-1.06-1.06L10 8.94 6.28 5.22Z" /></svg></span>${n}</li>`).join('')}
            </ul>
          </div>
        </div>
      </div>
    </section>`;

const otherModels = (current) => `
    <section class="section-base section-pad section-seam">
      <div class="main-container relative z-10">
        ${sectionHead({ eyebrowText: 'Other ways to work with us', title: 'Explore the <span class="text-gradient-teal">partner models</span>' })}
        <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          ${AGENCY_PAGES.filter((p) => p.slug !== current)
            .slice(0, 4)
            .map((p) => linkCard({ href: agencyUrl(p.slug), title: p.name, desc: p.short, icon: p.icon, accent: p.accent, cta: 'See how it works' }))
            .join('')}
        </div>
        <div data-reveal class="mt-8 text-center"><a href="${agencyUrl()}" class="cta cta-md cta-ghost">Back to For Agencies${arrow()}</a></div>
      </div>
    </section>`;

// Proof for agencies. Placeholders until real material exists: sample items are
// labelled "Sample", and no client results are claimed. Replace each item with
// the real demo, screenshot and result when available.
const proofBlock = () => `
    <section class="section-base section-pad section-seam" id="proof">
      <div class="main-container relative z-10">
        ${sectionHead({ eyebrowText: 'See it in action', title: 'What you’ll be <span class="text-gradient-teal">selling</span>', lead: 'Hear the AI answer a call, see what your clients see, and talk to us about results.' })}
        <div class="grid gap-4 md:grid-cols-3">
          <div data-reveal class="proof-card">
            <span class="proof-card__tag">Demo</span>
            <p class="text-heading-6 mt-4 font-semibold text-secondary">Demo call recording</p>
            <p class="text-tagline-2 mt-2 text-secondary/70">A recorded demo call is coming soon. Ask for a live test number on a partner call and hear the AI answer as your client’s business.</p>
          </div>
          <div data-reveal class="proof-card">
            <span class="proof-card__tag">Sample</span>
            <p class="text-heading-6 mt-4 font-semibold text-secondary">Sample client dashboard</p>
            <p class="text-tagline-2 mt-2 text-secondary/70">A sample of the call log and weekly report your clients receive under your brand. Screenshot coming soon.</p>
          </div>
          <div data-reveal class="proof-card">
            <span class="proof-card__tag">Results</span>
            <p class="text-heading-6 mt-4 font-semibold text-secondary">Partner results</p>
            <p class="text-tagline-2 mt-2 text-secondary/70">Now onboarding our first partner agencies.</p>
          </div>
        </div>
      </div>
    </section>`;

const serviceSchema = ({ path, name, description, offers }) => ({
  '@context': 'https://schema.org',
  '@type': 'Service',
  '@id': `${SITE.url}${path}#service`,
  name,
  serviceType: 'White label fulfillment for marketing agencies',
  description,
  url: `${SITE.url}${path}`,
  provider: { '@id': ORG_ID },
  audience: { '@type': 'BusinessAudience', audienceType: 'Marketing agencies and GoHighLevel agencies' },
  areaServed: ['United States', 'United Kingdom', 'Ireland', 'Netherlands', 'Germany', 'Canada', 'Australia', 'United Arab Emirates', 'Pakistan'].map((n) => ({ '@type': 'Country', name: n })),
  ...(offers ? { hasOfferCatalog: { '@type': 'OfferCatalog', name: 'Agency partner models', itemListElement: offers } } : {}),
});

// ---------------------------------------------------------------------------
// White-label plans: structure only. Partner prices are never published; each is quoted on a call.
const PARTNER_PLANS = [
  {
    name: 'Per-project builds',
    price: 'Quoted per build',
    blurb: 'One build, one fixed price, no retainer',
    features: ['GoHighLevel sub-account builds', 'Funnels, websites and automations', 'Snapshot setup', 'Delivery date agreed before we start'],
    cta: { label: 'Send us a scope', href: '/book-meeting.html?source=partner-project' },
  },
  {
    name: 'Dedicated GHL assistant',
    price: 'Quoted monthly',
    blurb: 'A GoHighLevel-trained assistant on your accounts',
    features: ['Works only on your accounts', 'CRM, pipelines and calendars', 'Workflow and funnel updates', 'On your schedule'],
    cta: { label: 'Book a partner call', href: '/book-meeting.html?source=partner-va' },
    featured: true,
    badge: 'Ongoing support',
  },
  {
    name: 'White-label AI agents',
    price: 'Quoted per agent',
    blurb: 'AI voice and chat agents you resell as your own',
    features: ['Built and tuned under your brand', 'Connected to your clients’ GoHighLevel', 'You set your own resale price', 'We never contact your clients unless you ask us to'],
    cta: { label: 'Book a partner call', href: '/book-meeting.html?source=partner-ai' },
  },
];

export const renderAgencyHub = (c) => {
  const path = agencyUrl();
  const crumbs = [
    { name: 'Home', url: '/' },
    { name: 'For Agencies', url: path },
  ];

  const priceSheet = `mailto:${SITE.email}?subject=${encodeURIComponent('White label price sheet')}&body=${encodeURIComponent('Hi Voxilai, please send the white label price sheet. Agency name: \nNumber of clients: \nWhat we resell (GHL, voice AI, websites): ')}`;
  const partnerBook = '/book-meeting.html?type=agency&source=agency-page';
  const vids = videoGallery(['ai-receptionist-ghl', 'construction-ghl-system', 'missed-call-text-back'], { self: path });

  const body = [
    hero({ crumbs, eyebrowText: 'White label for agencies', accent: '#0769b4', h1: 'Sell AI voice agents and GHL builds <span class="text-gradient-teal">under your brand</span>', lead: 'We build them. You keep the client. AI voice and chat agents, GoHighLevel snapshots and workflows, websites, and missed-call and review systems, delivered in your sub-accounts.', answer: c.answer, answerLabel: 'Partner snapshot', facts: c.facts, pills: c.pills, primary: 'Book a partner call', primaryHref: partnerBook, primaryCta: 'agency_hero_book', secondary: { label: 'Get the white label price sheet', href: priceSheet } }),

    `
    <section class="section-soft section-pad section-seam" id="pain">
      <div class="main-container relative z-10">
        ${sectionHead({ eyebrowText: 'The problem', title: 'Selling it is the easy part. <span class="text-gradient-teal">Delivering it is where agencies stall.</span>' })}
        <div class="grid gap-4 md:grid-cols-3">
          ${featureCard({ title: 'Hiring builders is slow', desc: 'Good GoHighLevel and voice AI builders take months to find and train, and the work doesn’t wait.', icon: 'users' })}
          ${featureCard({ title: 'Delivery stalls when you close', desc: 'A good sales month becomes a backlog. Launch dates slip and new clients start the relationship waiting.', icon: 'clock' })}
          ${featureCard({ title: 'Broken setups cause churn', desc: 'A workflow that misfires or a voice agent that fumbles calls is the fastest way to lose a retainer.', icon: 'refresh' })}
        </div>
      </div>
    </section>`,

    `
    <section class="section-base section-pad section-seam" id="scope">
      <div class="main-container relative z-10">
        ${sectionHead({ eyebrowText: 'What we fulfill', title: 'The work agencies <span class="text-gradient-teal">hand us most</span>' })}
        <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          ${linkCard({ href: agencyUrl('white-label-ai-agents'), title: 'Voice and chat agents', desc: 'Vapi and Retell voice agents and chatbots, with the booking logic behind them, branded as yours.', icon: 'mic', cta: 'White label AI agents' })}
          ${linkCard({ href: agencyUrl('white-label-fulfillment'), title: 'GHL snapshots and workflows', desc: 'Sub-accounts, pipelines, workflows, calendars and snapshots you can reuse across clients.', icon: 'layers', cta: 'GHL fulfillment' })}
          ${linkCard({ href: '/services/website-design/', title: 'Websites', desc: 'GoHighLevel and WordPress sites, wired to the CRM and tested before your client sees them.', icon: 'desktop', cta: 'Websites' })}
          ${linkCard({ href: '/plumbers/missed-call-text-back/', title: 'Missed-call and review systems', desc: 'Missed-call text-back, quote follow-up and review requests, ready to resell to local businesses.', icon: 'chat', cta: 'See the system' })}
        </div>
      </div>
    </section>`,

    `
    <section class="section-soft section-pad section-seam" id="handoff">
      <div class="main-container relative z-10">
        ${sectionHead({ eyebrowText: 'How the handoff works', title: 'Your brief. Our build. <span class="text-gradient-teal">Your client’s account.</span>', lead: 'You get a fixed price and a delivery date before we start. We talk in your Slack or WhatsApp, and your client only ever sees you.' })}
        ${stepsBlock({ accent: '#0769b4', steps: [
          { title: 'Your brief', desc: 'Send the scope, your snapshot or SOPs, and access to the sub-account.' },
          { title: 'Our build', desc: 'We build and test it inside your account, following your naming rules.' },
          { title: 'Your review', desc: 'You get an unbranded Loom walkthrough and notes. We fix anything you flag.' },
          { title: 'Delivered', desc: 'Live in your client’s sub-account, presented as your team’s work.' },
        ] })}
      </div>
    </section>`,

    `
    <section class="section-base section-pad section-seam" id="rules">
      <div class="main-container relative z-10">
        <div class="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-16">
          ${sectionHead({ eyebrowText: 'Your rules', title: 'Your clients never <span class="text-gradient-teal">hear our name</span>' })}
          <div data-reveal>${checkList(['NDA on request, signed before you share anything', 'No contact with your clients unless you ask us to', 'Unbranded docs and Loom walkthroughs you can send as your own', 'Everything we build lives in your accounts and stays yours'], '#0769b4')}</div>
        </div>
      </div>
    </section>`,

    `
    <section class="section-soft section-pad section-seam" id="proof">
      <div class="main-container relative z-10">
        ${sectionHead({ eyebrowText: 'Proof', title: 'Watch the builds <span class="text-gradient-teal">before you hand us one</span>', lead: 'Recorded builds from our own demo accounts, every step on screen. Demo funnels and sample businesses are labeled as demos.' })}
        ${vids.html}
        <div data-reveal class="mt-8 flex flex-wrap gap-3">
          <a href="/portfolio/" class="cta cta-md cta-ghost">See demo builds${arrow()}</a>
          <a href="https://www.youtube.com/@voxilai" target="_blank" rel="noopener" class="cta cta-md cta-ghost">More on YouTube</a>
        </div>
      </div>
    </section>`,

    `
    <section class="section-base section-pad section-seam" id="pricing">
      <div class="main-container relative z-10">
        <div class="mx-auto max-w-6xl">
          ${sectionHead({ eyebrowText: 'Partner plans', title: 'What does a white label partner <span class="text-gradient-teal">cost?</span>', lead: 'Partner pricing depends on your volume and the support you need. Get the price sheet by email, or we walk you through it on a partner call.', center: true })}
          ${planCards({ plans: PARTNER_PLANS, note: `<a href="${priceSheet}" data-cta="agency_pricesheet">Email me the white label price sheet</a>` })}
        </div>
      </div>
    </section>`,

    faqBlock({ faqs: c.faqs, title: 'White label partner <span class="text-gradient-teal">FAQ</span>', lead: 'What agencies ask before handing us their first project.' }),

    `
    <section class="section-base section-pad" id="book" aria-labelledby="partner-book-title">
      <div class="main-container relative z-10">
        <div class="grid items-start gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-12">
          <div class="lg:sticky lg:top-28">
            ${eyebrow('Partner call, 30 minutes')}
            <h2 id="partner-book-title" data-reveal class="text-heading-4 sm:text-heading-3 font-semibold tracking-tight text-secondary">Let’s talk about <span class="text-gradient-teal">your backlog</span></h2>
            <p data-reveal class="text-tagline-1 mt-5 text-secondary/70">Tell us how many clients you have, what you resell and what is stuck. You leave with partner pricing and a fixed quote on one pilot project.</p>
            <div data-reveal class="mt-8 flex flex-wrap gap-3">
              <a href="${partnerBook}" class="cta cta-lg cta-coral" data-cta="agency_final_book">Book a partner call${arrow()}</a>
              <a href="${priceSheet}" class="cta cta-lg cta-ghost" data-cta="agency_final_pricesheet">Get the price sheet</a>
            </div>
            <div data-reveal class="mt-8 flex items-center gap-3">
              <div class="flex shrink-0 -space-x-3">
                <img src="/images/team/abdulmoeez-160.webp" alt="" width="44" height="44" loading="lazy" class="size-11 rounded-full object-cover object-top ring-4 ring-white" />
                <img src="/images/team/ahmadali-160.webp" alt="" width="44" height="44" loading="lazy" class="size-11 rounded-full object-cover object-top ring-4 ring-white" />
              </div>
              <p class="text-tagline-3 text-secondary/70">Abdul Moeez (AI automation) and Ahmad Ali (GoHighLevel) run every partnership personally.</p>
            </div>
          </div>
          <div data-reveal class="cal-card">
            <div class="cal-lazy" data-cal-lazy data-cal-kind="agency" data-cal-url="https://calendly.com/ahmadbajwa3095?hide_gdpr_banner=1&background_color=ffffff&text_color=0c1220&primary_color=0769b4&utm_campaign=agency">
          <Component src="src/components/shared/cal-loader.htm" />
        </div>
            <p class="text-tagline-3 border-t border-stroke-2 px-4 py-3 text-center text-secondary/60">Calendar not loading? <a href="${partnerBook}" class="font-semibold text-primary-700 underline underline-offset-4">Open the booking page</a></p>
          </div>
        </div>
      </div>
    </section>`,
  ].join('\n');

  const howTo = {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name: 'How to start a white label fulfillment partnership with Voxilai',
    step: c.steps.map((s, i) => ({ '@type': 'HowToStep', position: i + 1, name: s.title, text: s.desc })),
  };
  const offers = AGENCY_PAGES.map((p) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: p.name, description: p.short, url: `${SITE.url}${REDIRECTS[agencyUrl(p.slug).replace(/\/$/, '')] ?? agencyUrl(p.slug)}` } }));

  return page({
    path,
    title: c.title,
    description: c.description,
    body,
    sharedCta: false,
    schema: [webPageSchema({ path, title: c.title, description: c.description }), serviceSchema({ path, name: 'White label fulfillment for agencies', description: plain(c.answer), offers }), breadcrumbSchema(crumbs), faqSchema(c.faqs), howTo],
  });
};

// ---------------------------------------------------------------------------
export const renderAgencyModel = (slug, c) => {
  const meta = metaFor(slug);
  const path = agencyUrl(slug);
  const accent = meta.accent;
  const crumbs = [
    { name: 'Home', url: '/' },
    { name: 'For Agencies', url: agencyUrl() },
    { name: meta.name, url: path },
  ];

  const body = [
    hero({ crumbs, eyebrowText: 'For Agencies', accent, h1: c.h1, lead: c.lead, answer: c.answer, facts: c.facts, pills: c.pills, primary: 'Book a free partner call', secondary: { label: 'All partner models', href: agencyUrl() } }),

    `
    <section class="section-soft section-pad">
      <span class="top-glow" aria-hidden="true"></span>
      <div class="main-container relative z-10">
        <div class="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div>
            ${eyebrow('Why agencies choose this', accent)}
            <h2 data-reveal class="text-heading-5 sm:text-heading-4 font-semibold tracking-tight text-secondary">${c.whatIs.title}</h2>
            <div class="mt-6 space-y-4">${c.whatIs.paras.map((p) => `<p data-reveal class="text-tagline-1 text-secondary/70">${p}</p>`).join('')}</div>
          </div>
          <div data-reveal class="glass-card glass-card-topline self-start" style="--accent: ${accent}">
            <p class="text-tagline-3 font-semibold tracking-[0.14em] text-secondary/60 uppercase">What’s included</p>
            <div class="mt-5">${checkList(c.included, accent)}</div>
            <a href="/book-meeting.html" class="cta cta-md cta-teal mt-7 w-full">Get a fixed quote${arrow()}</a>
          </div>
        </div>
      </div>
    </section>`,

    `
    <section class="section-base section-pad section-seam">
      <span class="grid-field" aria-hidden="true"></span>
      <div class="main-container relative z-10">
        ${sectionHead({ eyebrowText: 'How it works', dot: accent, title: 'Simple for you, <span class="text-gradient-warm">invisible to your client</span>', center: true })}
        ${stepsBlock({ steps: c.steps, accent })}
      </div>
    </section>`,

    fitBlock(c.fit, c.notFit, 'Is this model <span class="text-gradient-teal">right for you?</span>', 'Honest guidance so you pick the model that fits the gap you actually have.'),

    `
    <section class="section-base section-pad section-seam">
      <div class="main-container relative z-10">
        ${sectionHead({ eyebrowText: 'Delivered with', dot: accent, title: 'Services behind <span class="text-gradient-teal">this model</span>' })}
        <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          ${c.related
            .map((s) => {
              const r = findService(s);
              return linkCard({ href: serviceUrl(s), title: r.name, desc: r.short, icon: r.icon, accent: r.accent });
            })
            .join('')}
        </div>
      </div>
    </section>`,

    deepDive(c.deepDive, accent),

    slug === 'white-label-ai-agents' ? proofBlock() : '',
    faqBlock({ faqs: c.faqs, title: `${meta.name}: <span class="text-gradient-teal">FAQ</span>` }),
    otherModels(slug),
  ].join('\n');

  return page({
    path,
    title: c.title,
    description: c.description,
    body,
    schema: [webPageSchema({ path, title: c.title, description: c.description }), serviceSchema({ path, name: meta.name, description: plain(c.answer) }), breadcrumbSchema(crumbs), faqSchema(c.faqs), ...[c.deepDive].flat().filter((d) => d?.video).map((d) => video({ key: d.video }).schema)],
  });
};
