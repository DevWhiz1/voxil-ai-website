import { ALL_LOCATIONS, findService, INDUSTRIES, industryUrl, locationUrl, RESOURCES, resourceUrl, serviceUrl, SITE } from '../../content/site.js';
import {
  ORG_ID,
  arrow,
  breadcrumbSchema,
  checkList,
  chipLink,
  dataTable,
  eyebrow,
  faqBlock,
  faqSchema,
  featureCard,
  hero,
  icon,
  linkCard,
  page,
  plain,
  sectionHead,
  stepsBlock,
  webPageSchema,
  deepDive,
  video,
} from '../lib/ui.js';

// GoHighLevel hub: ghl-setup is the main GoHighLevel page. The overlapping
// specialist pages point to it (banner + first related link) and the hub links
// back to each, so ranking signals concentrate on one page instead of seven.
// Services kept out of Google (none right now; website-design and seo-paid-ads
// became core home service offers in Dec 2026).
const NOINDEX_SERVICES = [];

const GHL_HUB = 'ghl-setup';
const GHL_SPOKES = ['ghl-expert', 'gohighlevel-ai', 'ghl-migration', 'ghl-snapshot', 'ghl-virtual-assistant', 'ghl-white-label-saas'];

const ghlHubBanner = () => `
    <section class="section-base pt-10 pb-2">
      <div class="main-container relative z-10">
        <a href="${serviceUrl(GHL_HUB)}" data-reveal class="group flex flex-col gap-3 rounded-2xl border border-primary-600/25 bg-primary-50 p-5 transition hover:border-primary-600/50 sm:flex-row sm:items-center sm:justify-between md:p-6">
          <span>
            <span class="text-tagline-3 font-semibold tracking-[0.12em] text-primary-700 uppercase">Part of our GoHighLevel services</span>
            <span class="text-tagline-1 mt-1 block font-semibold text-secondary">Start with GoHighLevel setup: the full build, from sub-account to automations</span>
          </span>
          <span class="link-arrow shrink-0 text-primary-700">See GoHighLevel setup${arrow()}</span>
        </a>
      </div>
    </section>`;

const ghlSpokesSection = () => `
    <section class="section-soft section-pad section-seam" id="ghl-services">
      <div class="main-container relative z-10">
        ${sectionHead({ eyebrowText: 'GoHighLevel services', title: 'Specialist <span class="text-gradient-teal">GoHighLevel help</span>', lead: 'Need one part rather than a full setup? These services cover a specific job.' })}
        <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          ${GHL_SPOKES.map((s) => {
            const r = findService(s);
            return linkCard({ href: serviceUrl(s), title: r.name, desc: r.short, icon: r.icon, accent: r.accent });
          }).join('')}
        </div>
      </div>
    </section>`;

// Cities featured in the "available in" strip on every service page.
const FEATURED_LOCATIONS = ['united-states', 'canada', 'united-kingdom', 'australia', 'germany', 'netherlands', 'dubai-uae', 'pakistan'];

// Free tools that fit each service group, linked from every service page.
const GROUP_TOOLS = {
  voice: ['ai-voice-agent-cost-calculator', 'voice-ai-platform-picker', 'ai-voice-agent-scripts'],
  automation: ['ai-chatbot-cost-calculator', 'automation-savings-calculator', 'automation-platform-picker'],
  ghl: ['ghl-setup-checklist', 'follow-up-templates', 'speed-to-lead-scorecard'],
  crm: ['lead-loss-calculator', 'ai-roi-calculator', 'automation-platform-picker'],
};

export const renderService = (slug, c, posts = []) => {
  const meta = findService(slug);
  const accent = meta.accent;
  const path = serviceUrl(slug);
  const crumbs = [
    { name: 'Home', url: '/' },
    { name: 'Services', url: '/services/' },
    { name: meta.name, url: path },
  ];

  // Articles that list this service, newest first.
  const guides = posts
    .filter((p) => p.services?.includes(slug))
    .sort((a, b) => (b.updated ?? b.date).localeCompare(a.updated ?? a.date) || a.title.localeCompare(b.title))
    .slice(0, 6);
  const tools = (GROUP_TOOLS[meta.group] ?? []).map((t) => RESOURCES.find((r) => r.slug === t)).filter(Boolean);

  const industries = (c.industries ?? []).map((s) => INDUSTRIES.find((i) => i.slug === s)).filter(Boolean);
  // Optional demo video right under the hero: { id, title, description, uploadDate, duration, transcript }.
  const heroVideo = c.heroVideo ? video(c.heroVideo.key ? c.heroVideo : { title: `${meta.name} demo`, ...c.heroVideo }) : null;

  const body = [
    hero({
      crumbs,
      eyebrowText: meta.groupTitle,
      accent,
      h1: c.h1,
      lead: c.lead,
      answer: c.answer,
      facts: c.facts,
      pills: c.pills,
    }),

    heroVideo?.html
      ? `
    <section class="section-base pt-2 pb-10">
      <div class="main-container relative z-10"><div class="mx-auto max-w-3xl">${heroVideo.html}</div></div>
    </section>`
      : '',

    GHL_SPOKES.includes(slug) ? ghlHubBanner() : '',

    // --- What it is + what's included ---------------------------------
    `
    <section class="section-soft section-pad">
      <span class="top-glow" aria-hidden="true"></span>
      <span class="dot-field" aria-hidden="true"></span>
      <div class="main-container relative z-10">
        <div class="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div>
            ${eyebrow(c.whatIs.eyebrow ?? 'The short version', accent)}
            <h2 data-reveal class="text-heading-5 sm:text-heading-4 font-semibold tracking-tight text-secondary">${c.whatIs.title}</h2>
            <div class="mt-6 space-y-4">
              ${c.whatIs.paras.map((p) => `<p data-reveal class="text-tagline-1 text-secondary/65">${p}</p>`).join('\n              ')}
            </div>
          </div>
          <div data-reveal class="glass-card glass-card-topline self-start" style="--accent: ${accent}">
            <p class="text-tagline-3 font-semibold tracking-[0.14em] text-secondary/60 uppercase">What's included</p>
            <div class="mt-5">${checkList(c.included, accent)}</div>
            <a href="/book-meeting.html" class="cta cta-md cta-teal mt-7 w-full">${slug === 'ai-receptionist' ? 'Book a free call' : 'Get a fixed-price scope'}${arrow()}</a>
          </div>
        </div>
      </div>
    </section>`,

    // --- Capabilities ---------------------------------------------------
    `
    <section class="section-base section-pad section-seam">
      <span class="orb top-1/4 -right-24 size-[380px]" style="--orb: ${accent}; --orb-opacity: 0.16" aria-hidden="true"></span>
      <div class="main-container relative z-10">
        ${sectionHead({ eyebrowText: 'Capabilities', dot: accent, title: c.featuresTitle ?? `What you get with <span class="text-gradient-teal">${meta.name}</span>`, lead: c.featuresLead })}
        <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          ${c.features.map((f) => featureCard({ ...f, accent })).join('')}
        </div>
      </div>
    </section>`,

    // --- Process --------------------------------------------------------
    `
    <section class="section-soft section-pad section-seam">
      <span class="grid-field" aria-hidden="true"></span>
      <div class="main-container relative z-10">
        ${sectionHead({ eyebrowText: 'How it works', dot: accent, title: c.stepsTitle ?? 'From first call to <span class="text-gradient-warm">live in weeks</span>', lead: c.stepsLead, center: true })}
        ${stepsBlock({ steps: c.steps, accent })}
      </div>
    </section>`,

    // --- Optional comparison table -------------------------------------
    c.compare
      ? `
    <section class="section-base section-pad section-seam">
      <div class="main-container relative z-10">
        ${sectionHead({ eyebrowText: 'Compare', dot: accent, title: c.compare.title, lead: c.compare.lead })}
        ${dataTable(c.compare)}
      </div>
    </section>`
      : '',

    deepDive(c.deepDive, accent),

    // --- Pages merged into this one (see vercel.json) ---------------------
    c.absorbed?.length
      ? `
    <section class="section-soft section-pad section-seam" id="also-covers">
      <div class="main-container relative z-10">
        ${sectionHead({ eyebrowText: 'Also covered', dot: accent, title: `More ways we deliver <span class="text-gradient-teal">${meta.name}</span>`, lead: 'These related services are part of this offer, so you get one team and one connected system.' })}
        <div class="grid gap-4 md:grid-cols-2">
          ${c.absorbed
            .map(
              (a) => `<div data-reveal id="${a.slug}" class="glass-card" style="--accent: ${accent}">
            <h3 class="text-heading-6 font-semibold text-secondary">${plain(a.h1)}</h3>
            <p class="text-tagline-2 mt-3 text-secondary/65">${a.answer}</p>
          </div>`
            )
            .join('\n          ')}
        </div>
      </div>
    </section>`
      : '',

    slug === GHL_HUB ? ghlSpokesSection() : '',

    // --- Who it's for + stack ------------------------------------------
    `
    <section class="section-tint section-pad section-seam">
      <span class="dot-field" aria-hidden="true"></span>
      <div class="main-container relative z-10">
        <div class="grid gap-10 lg:grid-cols-2 lg:gap-14">
          <div>
            ${eyebrow('Best fit', accent)}
            <h2 data-reveal class="text-heading-5 sm:text-heading-4 font-semibold tracking-tight text-secondary">Who this is <span class="text-gradient-teal">built for</span></h2>
            <div class="mt-6">${checkList(c.fit, accent)}</div>
            ${
              industries.length
                ? `<p data-reveal class="text-tagline-3 mt-8 font-semibold tracking-[0.14em] text-secondary/60 uppercase">Popular in</p>
            <div data-reveal class="mt-3 flex flex-wrap gap-2">${industries.map((i) => chipLink(industryUrl(i.slug), i.name, i.icon)).join('')}</div>`
                : ''
            }
          </div>
          <div data-reveal class="glass-card self-start" style="--accent: ${accent}">
            <div class="flex items-center gap-3">
              <span class="icon-tile" style="--accent: ${accent}">${icon('puzzle')}</span>
              <div>
                <h3 class="text-heading-6 font-semibold text-secondary">Works with your stack</h3>
                <p class="text-tagline-3 text-secondary/60">No rip-and-replace. We integrate with what you already run.</p>
              </div>
            </div>
            <div class="mt-6 flex flex-wrap gap-2">${c.integrations.map((t) => `<span class="pill">${t}</span>`).join('')}</div>
          </div>
        </div>
      </div>
    </section>`,

    // GoHighLevel pages get a white label banner for agencies (internal link to the hub).
    meta.group === 'ghl'
      ? `
    <section class="section-base section-pad-sm section-seam">
      <div class="main-container relative z-10">
        <div data-reveal class="flex flex-col items-start justify-between gap-4 rounded-2xl border border-primary-500/25 p-6 sm:flex-row sm:items-center md:p-8" style="background: linear-gradient(150deg, #eef6fd 0%, #ffffff 60%, #eef6fd 100%)">
          <div class="flex items-center gap-4">
            <span class="icon-tile" style="--accent: #0769b4">${icon('briefcase')}</span>
            <div>
              <p class="text-heading-6 font-semibold text-secondary">Running an agency? We deliver ${meta.name} white label.</p>
              <p class="text-tagline-2 mt-1 text-secondary/65">Built under your brand, inside your accounts. Your client never hears our name.</p>
            </div>
          </div>
          <a href="/for-agencies/" class="cta cta-md cta-teal shrink-0">White label for agencies${arrow()}</a>
        </div>
      </div>
    </section>`
      : '',

    faqBlock({ faqs: c.faqs, title: `${meta.name} <span class="text-gradient-teal">FAQ</span>` }),

    // --- Guides and free tools ------------------------------------------
    guides.length || tools.length
      ? `
    <section class="section-soft section-pad-sm section-seam">
      <div class="main-container relative z-10">
        <div class="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
          ${
            guides.length
              ? `<div data-reveal class="rounded-2xl border border-secondary/[0.08] bg-white p-6 md:p-8">
            <h2 class="text-heading-6 font-semibold text-secondary">Guides on ${meta.name}</h2>
            <ul class="mt-4 space-y-2.5">
              ${guides.map((p) => `<li><a href="/blog/${p.slug}/" class="link-arrow text-tagline-2 font-medium text-secondary/75 hover:text-primary-700">${p.title}</a></li>`).join('\n              ')}
            </ul>
          </div>`
              : '<div></div>'
          }
          ${
            tools.length
              ? `<div data-reveal class="rounded-2xl border border-secondary/[0.08] bg-white p-6 md:p-8">
            <h2 class="text-heading-6 font-semibold text-secondary">Free tools</h2>
            <ul class="mt-4 space-y-2.5">
              ${tools.map((t) => `<li><a href="${resourceUrl(t.slug)}" class="link-arrow text-tagline-2 font-medium text-secondary/75 hover:text-primary-700">${t.name}</a></li>`).join('\n              ')}
            </ul>
            <a href="/resources/" class="link-arrow mt-4 text-tagline-2 text-primary-600">All free tools${arrow()}</a>
          </div>`
              : ''
          }
        </div>
      </div>
    </section>`
      : '',

    // --- Related + locations -------------------------------------------
    `
    <section class="section-base section-pad section-seam">
      <div class="main-container relative z-10">
        ${sectionHead({ eyebrowText: 'Keep exploring', dot: accent, title: 'Related <span class="text-gradient-teal">services</span>', lead: 'Most clients combine two or three of these into one connected system.' })}
        <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          ${(GHL_SPOKES.includes(slug) ? [GHL_HUB, ...c.related.filter((s) => s !== GHL_HUB)].slice(0, 4) : c.related)
            .map((s) => {
              const r = findService(s);
              return linkCard({ href: serviceUrl(s), title: r.name, desc: r.short, icon: r.icon, accent: r.accent });
            })
            .join('')}
        </div>
        <div data-reveal class="mt-12 rounded-2xl border border-secondary/[0.08] bg-secondary/[0.03] p-6 md:p-7">
          <p class="text-tagline-2 font-semibold text-secondary">${meta.name} for businesses in</p>
          <div class="mt-4 flex flex-wrap gap-2">
            ${FEATURED_LOCATIONS.map((l) => ALL_LOCATIONS.find((x) => x.slug === l)).map((l) => chipLink(locationUrl(l.slug), l.name, 'pin')).join('')}
            <a href="/locations/" class="chip-link chip-link--accent"><span>All locations</span>${arrow('size-3.5')}</a>
          </div>
        </div>
      </div>
    </section>`,
  ].join('\n');

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${SITE.url}${path}#service`,
    name: meta.name,
    serviceType: c.serviceType ?? meta.name,
    description: plain(c.answer),
    url: `${SITE.url}${path}`,
    provider: { '@id': ORG_ID },
    areaServed: ['United States', 'United Kingdom', 'Ireland', 'Netherlands', 'Germany', 'Canada', 'Australia', 'United Arab Emirates', 'Pakistan'].map((name) => ({ '@type': 'Country', name })),
    audience: { '@type': 'BusinessAudience', audienceType: plain(c.fit[0]) },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: `${meta.name} deliverables`,
      itemListElement: c.included.map((i) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: plain(i) } })),
    },
  };

  return page({
    path,
    title: c.title,
    description: c.description,
    body,
    robots: NOINDEX_SERVICES.includes(slug) ? 'noindex, follow' : undefined,
    schema: [webPageSchema({ path, title: c.title, description: c.description }), serviceSchema, breadcrumbSchema(crumbs), faqSchema(c.faqs), heroVideo?.schema].filter(Boolean),
  });
};
