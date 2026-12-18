import EXTRA from '../../content/locations-extra.js';
import { ALL_LOCATIONS, INDUSTRIES, LOCATION_GROUPS, SITE, findService, industryUrl, locationUrl, serviceUrl } from '../../content/site.js';
import {
  ORG_ID,
  arrow,
  breadcrumbSchema,
  chipLink,
  eyebrow,
  faqBlock,
  faqSchema,
  hero,
  icon,
  featureCard,
  page,
  sectionHead,
  webPageSchema,
  deepDive,
} from '../lib/ui.js';

// The one question every location answers; local FAQs from the content files come first.
const sharedFaqs = (l) => [
  {
    q: `Do you have an office in ${l.name}?`,
    a: `Voxilai is a remote-first agency. We serve ${l.name} businesses through video calls, shared workspaces and async updates, and schedule working sessions inside ${l.tzShort} business hours. Remote delivery keeps costs lower than a local agency while giving you the same senior team.`,
  },
];

export const renderLocation = (slug, l) => {
  const meta = ALL_LOCATIONS.find((x) => x.slug === slug);
  const path = locationUrl(slug);
  const crumbs = [
    { name: 'Home', url: '/' },
    { name: 'Locations', url: '/locations/' },
    { name: meta.name, url: path },
  ];
  const local = EXTRA[slug] ?? { useCases: l.useCases, faq: l.faq };
  const faqs = [...l.faqs, ...(local.faq ? [local.faq] : []), ...sharedFaqs({ name: l.shortName ?? meta.name, tzShort: l.tzShort })];
  const industries = l.industries.map((s) => INDUSTRIES.find((i) => i.slug === s));
  const group = LOCATION_GROUPS.find((g) => g.key === meta.group);
  const nearby = ALL_LOCATIONS.filter((x) => x.slug !== slug);
  const accent = meta.group === 'north-america' ? '#1d8fe1' : '#38bdf8';
  const place = l.shortName ?? meta.name;

  const body = [
    hero({
      crumbs,
      eyebrowText: `${meta.name} · ${group.title}`,
      accent,
      h1: l.h1 ?? `AI automation agency serving <span class="text-gradient-teal">${place}</span>`,
      lead: `${l.lead} We work with clients here remotely.`,
      answer: l.answer,
      answerLabel: 'At a glance',
      facts: [
        { label: 'Time zone', value: l.tzShort },
        { label: 'Delivery', value: 'Remote-first' },
        { label: 'Go-live', value: '10 business days' },
        { label: 'Free trial', value: '14 days' },
      ],
      pills: l.pills,
    }),

    // --- Local market ---------------------------------------------------
    `
    <section class="section-soft section-pad">
      <span class="top-glow" aria-hidden="true"></span>
      <span class="dot-field" aria-hidden="true"></span>
      <div class="main-container relative z-10">
        <div class="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div>
            ${eyebrow(`The ${place} market`, accent)}
            <h2 data-reveal class="text-heading-5 sm:text-heading-4 font-semibold tracking-tight text-secondary">${l.marketTitle}</h2>
            <div class="mt-6 space-y-4">
              ${l.market.map((p) => `<p data-reveal class="text-tagline-1 text-secondary/65">${p}</p>`).join('\n              ')}
            </div>
          </div>
          <div class="space-y-4 self-start">
            <div data-reveal class="glass-card glass-card-topline" style="--accent: ${accent}">
              <p class="text-tagline-3 font-semibold tracking-[0.14em] text-secondary/60 uppercase">Industries we automate in ${place}</p>
              <div class="mt-4 flex flex-wrap gap-2">${industries.map((i) => chipLink(industryUrl(i.slug), i.name, i.icon)).join('')}</div>
            </div>
            <div data-reveal class="glass-card" style="--accent: ${accent}">
              <p class="text-tagline-3 flex items-center gap-2 font-semibold tracking-[0.14em] text-secondary/60 uppercase">${icon('pin', 'size-4 text-primary-600')} Areas we serve</p>
              <p class="text-tagline-2 mt-3 text-secondary/70">${l.areas.join(' · ')}</p>
            </div>
          </div>
        </div>
      </div>
    </section>`,

    // --- Local use cases and services ------------------------------------
    `
    <section class="section-base section-pad section-seam">
      <span class="orb top-1/4 -right-24 size-[380px]" style="--orb: ${accent}; --orb-opacity: 0.14" aria-hidden="true"></span>
      <div class="main-container relative z-10">
        ${sectionHead({ eyebrowText: 'Most requested', dot: accent, title: `What ${place} businesses <span class="text-gradient-teal">automate first</span>`, lead: l.servicesLead })}
        ${
          local.useCases
            ? `<div class="grid gap-4 md:grid-cols-3">
          ${local.useCases.map((u) => featureCard({ ...u, accent })).join('')}
        </div>`
            : ''
        }
        <div data-reveal class="mt-8 rounded-2xl border border-secondary/[0.08] bg-secondary/[0.03] p-6 md:p-8">
          <p class="text-tagline-2 font-semibold text-secondary">Services ${place} clients start with</p>
          <div class="mt-4 flex flex-wrap gap-2">
            ${l.services.map((sv) => { const r = findService(sv); return chipLink(serviceUrl(sv), r.name, r.icon); }).join('')}
            <a href="/services/" class="chip-link chip-link--accent"><span>All services</span>${arrow('size-3.5')}</a>
          </div>
        </div>
      </div>
    </section>`,

    deepDive(l.deepDive, accent),

    // --- Compliance -------------------------------------------------------
    `
    <section class="section-soft section-pad-sm section-seam">
      <div class="main-container relative z-10">
        <div data-reveal class="grid gap-6 rounded-2xl border border-secondary/[0.09] bg-white p-6 md:grid-cols-[auto_1fr] md:items-start md:p-8">
          <span class="icon-tile" style="--accent: ${accent}">${icon('shield')}</span>
          <div>
            <h2 class="text-heading-6 font-semibold text-secondary">${l.compliance.title}</h2>
            <p class="text-tagline-2 mt-2 text-secondary/60">${l.compliance.text}</p>
            <p class="text-tagline-3 mt-3 text-secondary/60">General information, not legal advice. Confirm specifics with your counsel.</p>
          </div>
        </div>
      </div>
    </section>`,


    // --- Pricing ---
    `
    <section class="section-base section-pad-sm section-seam">
      <div class="main-container relative z-10">
        <div data-reveal class="rounded-2xl border border-secondary/[0.08] bg-white p-6 md:p-8">
          <h2 class="text-heading-6 font-semibold text-secondary">Pricing for ${place}</h2>
          <p class="text-tagline-2 mt-2 text-secondary/65">The same plans apply everywhere, priced in US dollars: from a $200 setup fee and $97 per month for missed-call text-back and booking, up to AI Front Desk at $497 setup, $297 per month and $0.40 per minute of calls the AI answers, and the Complete Growth System from $997 per month. <a href="/pricing/" class="font-semibold text-primary-700 underline underline-offset-4">See full pricing</a>.</p>
          <p class="text-tagline-2 mt-3 text-secondary/65">Time zones covered: ${l.tzShort}. The AI answers 24/7; we book setup calls inside your business hours.</p>
        </div>
      </div>
    </section>`,

    faqBlock({ faqs, title: `AI automation in ${place}: <span class="text-gradient-teal">FAQ</span>` }),

    // --- Nearby ---------------------------------------------------------
    `
    <section class="section-base section-pad-sm section-seam">
      <div class="main-container relative z-10">
        <div data-reveal class="rounded-2xl border border-secondary/[0.08] bg-secondary/[0.03] p-6 md:p-8">
          <p class="text-tagline-2 font-semibold text-secondary">We also serve</p>
          <div class="mt-4 flex flex-wrap gap-2">
            ${nearby.map((n) => chipLink(locationUrl(n.slug), n.name, 'pin')).join('')}
            <a href="/locations/" class="chip-link chip-link--accent"><span>All locations</span>${arrow('size-3.5')}</a>
          </div>
        </div>
      </div>
    </section>`,
  ].join('\n');

  // Keep titles within ~60 characters so Google shows them in full.
  const longTitle = `AI Automation Agency in ${meta.name} | AI Voice Agents | Voxilai`;
  const title = l.title ?? (longTitle.length <= 60 ? longTitle : `AI Automation Agency in ${meta.name} | Voxilai`);
  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${SITE.url}${path}#service`,
    name: `AI automation services in ${meta.name}`,
    serviceType: 'AI automation, AI voice agents, AI chatbots and CRM automation',
    provider: { '@id': ORG_ID },
    areaServed: l.schemaPlace,
    url: `${SITE.url}${path}`,
    description: l.description,
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: `AI automation services for ${meta.name}`,
      itemListElement: l.services.map((s) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: findService(s).name, url: `${SITE.url}${serviceUrl(s)}` } })),
    },
  };

  return page({
    path,
    title,
    description: l.description,
    body,
    schema: [webPageSchema({ path, title, description: l.description }), serviceSchema, breadcrumbSchema(crumbs), faqSchema(faqs)],
    // Focus is the US (Texas first). Other country pages stay live for existing
    // visitors but drop out of search; 301 them once Google has deindexed them.
    robots: slug === 'united-states' ? undefined : 'noindex, follow',
  });
};

