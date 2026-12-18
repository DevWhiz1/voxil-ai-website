// Generates every data-driven page (services, locations, industries, blog,
// resources and their hubs) from the files in content/, plus the navigation
// partials and llms.txt. Run with `npm run pages`; `npm run build` runs it first.
//
// Output folders (services/, locations/, …) are fully owned by this script and
// are wiped on each run, edit content/, never the generated HTML.
import fs from 'node:fs';
import { brandMark, brandMarkFlat, heroDecor, heroLines } from './lib/brand.js';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { hub as agencyHub, models as agencyModels } from '../content/agencies.js';
import caseStudies from '../content/case-studies.js';
import industries from '../content/industries.js';
import baseLocations from '../content/locations.js';
import moreIntlLocations from '../content/locations-more-intl.js';
import moreLocations from '../content/locations-more.js';
import portfolio from '../content/portfolio.js';
import { AGENCY_PAGES, ALL_LOCATIONS, ALL_SERVICES, INDUSTRIES, LIVE_INDUSTRIES, LOCATION_GROUPS, POST_ALIASES, REDIRECTS, RESOURCES, SERVICE_ALIASES, SERVICE_GROUPS, SHOW_PLACEHOLDERS, SITE, industryUrl, uniqServices } from '../content/site.js';
import { createHash } from 'node:crypto';
import { renderAgencyHub, renderAgencyModel } from './templates/agencies.js';
import { renderCaseStudiesHub, renderCaseStudy } from './templates/case-studies.js';
import { renderBlogHub, renderPost } from './templates/blog.js';
import { renderIndustriesHub, renderLocationsHub, renderServicesHub } from './templates/hubs.js';
import { PLANS, PLAN_CARDS, renderPricing } from './templates/pricing.js';
import { renderSupport } from './templates/support.js';
import { PLUMBER_PAGES } from './templates/plumbers.js';
import { TRADE_PAGES } from './templates/trades.js';
import { GROWTH_PAGES } from './templates/growth.js';
import { faqBlock, faqSchema, plain, planCards } from './lib/ui.js';
import { VIDEOS } from '../content/videos.js';
import { footerLinks, footerLocations } from './templates/nav.js';
import { demoButton, demoHeader, stickyBar } from './templates/demo-line.js';
import { HOME_FAQS, homeHeroVideo, homeOffer, homePricing, homeProblem, homeProcess, homeProof, homeSystem, homeTrades, homeTry } from './templates/home.js';
import { renderCalculator, renderChecklist, renderMediaKit, renderResourcesHub, renderStatsHub } from './templates/resources.js';
import { renderIndustry } from './templates/industry.js';
import { renderAutomationPicker, renderChatbotCostCalculator, renderPlatformPicker, renderPromptGenerator, renderSavingsCalculator, renderSmsCounter, renderSpeedScorecard, renderVoiceCostCalculator } from './templates/resources-tools.js';
import { renderFollowUpTemplates, renderGlossary, renderReadiness, renderRoiCalculator, renderVoiceScripts } from './templates/resources-extra.js';
import { chatKnowledge, chatWidget, renderFunnel, renderPortfolio } from './templates/portfolio.js';
import { renderLocation } from './templates/location.js';
import { renderService } from './templates/service.js';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

const loadDir = async (dir) => {
  const abs = path.join(ROOT, dir);
  const merged = {};
  for (const file of fs.readdirSync(abs).filter((f) => f.endsWith('.js')).sort()) {
    const mod = await import(path.join(abs, file));
    Object.assign(merged, mod.default);
  }
  return merged;
};

const locations = { ...baseLocations, ...moreLocations, ...moreIntlLocations };

// ---------------------------------------------------------------------------
// Output transforms applied to every generated page and partial.

// 1. Internal links to a redirected URL (see vercel.json) point straight at
//    the destination, so no internal link ever goes through a 301.
const rewriteLinks = (html) =>
  html.replace(/href="(\/[^"#?]*)([^"]*)"/g, (m, p, rest) => {
    const dst = REDIRECTS[p.replace(/\/$/, '')];
    return dst ? `href="${dst}${rest.startsWith('?') ? rest.split('#')[0] : ''}"` : m;
  });

// 2. [[PLACEHOLDER:TEXT]] marks where real proof (screenshots, recordings,
//    client results, videos) belongs. Shown as a dashed box until filled, or
//    hidden everywhere with SHOW_PLACEHOLDERS = false in content/site.js.
const placeholders = (html) =>
  html.replace(/\[\[PLACEHOLDER:([^\]]+)\]\]/g, (m, label) =>
    SHOW_PLACEHOLDERS ? `<span class="proof-placeholder" role="note">[${label.trim()}]</span>` : ''
  );

// 3. Real "last updated" dates. Templates print __UPDATED__ / __UPDATED_LABEL__;
//    each page's date only changes when its content does, tracked by a hash in
//    content/page-dates.json (commit that file with the change).
const DATES_FILE = path.join(ROOT, 'content/page-dates.json');
const pageDates = fs.existsSync(DATES_FILE) ? JSON.parse(fs.readFileSync(DATES_FILE, 'utf8')) : {};
const TODAY = new Date().toISOString().slice(0, 10);
const dateLabel = (d) => new Date(`${d}T00:00:00Z`).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' });
const stampDate = (urlPath, html) => {
  if (!html.includes('__UPDATED')) return html;
  const hash = createHash('sha1').update(html).digest('hex').slice(0, 16);
  const prev = pageDates[urlPath];
  const date = prev && prev.hash === hash ? prev.date : TODAY;
  pageDates[urlPath] = { date, hash };
  return html.replaceAll('__UPDATED_LABEL__', dateLabel(date)).replaceAll('__UPDATED__', date);
};

const transform = (html) => placeholders(rewriteLinks(html));

const written = [];
const write = (urlPath, html) => {
  const file = path.join(ROOT, urlPath, 'index.html');
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, stampDate(urlPath, transform(html)));
  written.push(urlPath);
};

const resetDir = (dir) => fs.rmSync(path.join(ROOT, dir), { recursive: true, force: true });

// ---------------------------------------------------------------------------
// Each blog file default-exports one post object.
const allPosts = [];
for (const file of fs.readdirSync(path.join(ROOT, 'content/blog')).filter((f) => f.endsWith('.js')).sort()) {
  allPosts.push((await import(path.join(ROOT, 'content/blog', file))).default);
}
const services = await loadDir('content/services');

// ---------------------------------------------------------------------------
// Merges. A page redirected into another in vercel.json is not generated; its
// best FAQs (and a short summary, for services) move to the page that stays.
const MAX_FAQS = 12;
const foldFaqs = (keeper, faqs = [], take = 2) => {
  const seen = new Set(keeper.faqs.map((f) => f.q.toLowerCase()));
  for (const f of faqs.slice(0, take)) {
    if (keeper.faqs.length >= MAX_FAQS) break;
    if (!seen.has(f.q.toLowerCase())) keeper.faqs.push(f), seen.add(f.q.toLowerCase());
  }
};
for (const [from, to] of Object.entries(SERVICE_ALIASES)) {
  const keeper = services[to];
  const old = services[from];
  if (!keeper || !old) throw new Error(`Merge ${from} → ${to}: missing content`);
  keeper.absorbed = [...(keeper.absorbed ?? []), { slug: from, h1: old.h1, answer: old.answer, included: old.included }];
  foldFaqs(keeper, old.faqs);
}
const posts = allPosts.filter((p) => !POST_ALIASES[p.slug]);
for (const [from, to] of Object.entries(POST_ALIASES)) {
  const old = allPosts.find((p) => p.slug === from);
  const keeper = posts.find((p) => p.slug === to);
  if (!old || !keeper) throw new Error(`Post merge ${from} → ${to}: missing post`);
  keeper.faqs = keeper.faqs ?? [];
  foldFaqs(keeper, old.faqs, 3);
}

// Point every slug list at the page that replaced a merged one.
Object.entries(services).forEach(([slug, c]) => c.related && (c.related = uniqServices(c.related, slug)));
for (const p of posts) {
  if (p.services) p.services = uniqServices(p.services);
  if (p.related) p.related = [...new Set(p.related.map((r) => POST_ALIASES[r] ?? r))].filter((r) => r !== p.slug);
}

resetDir('services');
write('/services/', renderServicesHub());
write('/pricing/', renderPricing());
write('/support/', renderSupport());
PLUMBER_PAGES.forEach(([url, render]) => write(url, render()));
TRADE_PAGES.forEach(([url, render]) => write(url, render()));
GROWTH_PAGES.forEach(([url, render]) => write(url, render()));
for (const s of ALL_SERVICES) {
  if (!services[s.slug]) throw new Error(`No content for service: ${s.slug}`);
  write(`/services/${s.slug}/`, renderService(s.slug, services[s.slug], posts));
}

resetDir('locations');
write('/locations/', renderLocationsHub());
for (const l of ALL_LOCATIONS) {
  if (!locations[l.slug]) throw new Error(`No content for location: ${l.slug}`);
  locations[l.slug].services = uniqServices(locations[l.slug].services);
  write(`/locations/${l.slug}/`, renderLocation(l.slug, locations[l.slug]));
}

resetDir('industries');
write('/industries/', renderIndustriesHub());
for (const i of INDUSTRIES) {
  if (REDIRECTS[`/industries/${i.slug}`]) continue; // merged into a trade hub
  if (!industries[i.slug]) throw new Error(`No content for industry: ${i.slug}`);
  if (industries[i.slug].services) industries[i.slug].services = uniqServices(industries[i.slug].services);
  write(`/industries/${i.slug}/`, renderIndustry(i.slug, industries[i.slug], posts));
}

resetDir('blog');
write('/blog/', renderBlogHub(posts));
posts.forEach((post) => write(`/blog/${post.slug}/`, renderPost(post, posts)));

resetDir('for-agencies');
write('/for-agencies/', renderAgencyHub(agencyHub));
const LIVE_AGENCY_PAGES = AGENCY_PAGES.filter((a) => !REDIRECTS[`/for-agencies/${a.slug}`]);
for (const a of LIVE_AGENCY_PAGES) {
  if (!agencyModels[a.slug]) throw new Error(`No content for agency page: ${a.slug}`);
  if (agencyModels[a.slug].related) agencyModels[a.slug].related = uniqServices(agencyModels[a.slug].related);
  write(`/for-agencies/${a.slug}/`, renderAgencyModel(a.slug, agencyModels[a.slug]));
}

// Drafts in content/case-studies.js are skipped until `draft` is removed.
const publishedCaseStudies = caseStudies.filter((c) => !c.draft);
publishedCaseStudies.forEach((c) => (c.services = uniqServices(c.services)));
resetDir('case-studies');
write('/case-studies/', renderCaseStudiesHub(publishedCaseStudies));
publishedCaseStudies.forEach((c) => write(`/case-studies/${c.slug}/`, renderCaseStudy(c, publishedCaseStudies)));

// Portfolio hub plus one demo funnel per entry. Funnels are noindex demos for
// fictional businesses and are left out of the sitemap and llms.txt.
resetDir('portfolio');
write('/portfolio/', renderPortfolio(portfolio));
portfolio.forEach((f) => write(`/portfolio/${f.slug}/`, renderFunnel(f)));

// System prompts for the live chatbot (api/chat.js), built from the same content.
const bots = chatKnowledge({ funnels: portfolio, services: ALL_SERVICES, industries: INDUSTRIES, email: SITE.email });
fs.writeFileSync(
  path.join(ROOT, 'api/_knowledge.js'),
  `// Generated by scripts/build-pages.js from content/, do not edit by hand.\nexport const BOTS = ${JSON.stringify(bots, null, 2)};\n`
);

resetDir('resources');
write('/resources/', renderResourcesHub(posts));
write('/resources/lead-loss-calculator/', renderCalculator());
write('/resources/ai-statistics-2026/', renderStatsHub());
write('/resources/ghl-setup-checklist/', renderChecklist());
write('/resources/media-kit/', renderMediaKit());
write('/resources/ai-roi-calculator/', renderRoiCalculator());
write('/resources/ai-readiness-assessment/', renderReadiness());
write('/resources/ai-voice-agent-scripts/', renderVoiceScripts());
write('/resources/follow-up-templates/', renderFollowUpTemplates());
write('/resources/ai-automation-glossary/', renderGlossary());
write('/resources/ai-voice-agent-cost-calculator/', renderVoiceCostCalculator());
write('/resources/ai-agent-prompt-generator/', renderPromptGenerator());
write('/resources/sms-character-counter/', renderSmsCounter());
write('/resources/voice-ai-platform-picker/', renderPlatformPicker());
write('/resources/automation-savings-calculator/', renderSavingsCalculator());
write('/resources/ai-chatbot-cost-calculator/', renderChatbotCostCalculator());
write('/resources/automation-platform-picker/', renderAutomationPicker());
write('/resources/speed-to-lead-scorecard/', renderSpeedScorecard());

// ---------------------------------------------------------------------------
// Shared partials
const partialDir = path.join(ROOT, 'src/components/shared/generated');
fs.mkdirSync(partialDir, { recursive: true });
const writePartial = (name, html) => fs.writeFileSync(path.join(partialDir, name), transform(html));
writePartial('footer-links.htm', footerLinks());
writePartial('demo-header.htm', demoHeader() || '<!-- demo line hidden until SITE.demoPhone is set -->');
writePartial('sticky-cta.htm', stickyBar());
writePartial('footer-locations.htm', footerLocations());
writePartial('home-trades.htm', homeTrades());
writePartial('home-problem.htm', homeProblem());
writePartial('home-try.htm', homeTry(chatWidget({ bot: 'any-demo', title: 'AI receptionist demo', subtitle: 'Online now', greeting: 'Hi, I am an AI receptionist demo. What kind of business should I be today?', suggestions: ['Be a plumber', 'Be a med spa', 'Be a dental office', 'Be a law firm'] }), demoButton('try')));
writePartial('home-system.htm', homeSystem());
writePartial('home-process.htm', homeProcess());
writePartial('home-proof.htm', homeProof());
writePartial('home-offer.htm', homeOffer());
writePartial('home-pricing.htm', homePricing(planCards, PLAN_CARDS));
writePartial('home-faq.htm', `${faqBlock({ faqs: HOME_FAQS, title: 'Straight answers for <span class="text-gradient-teal">trade owners</span>', lead: 'What plumbing, HVAC, electrical and roofing owners ask before they book.' })}\n<script type="application/ld+json">${JSON.stringify(faqSchema(HOME_FAQS))}</script>`);
writePartial('hero-demo-button.htm', demoButton('hero') || '<a href="#try" class="cta cta-lg cta-ghost" data-cta="hero_try">Try the AI in your browser</a>');
writePartial('demo-button.htm', demoButton('final', 'cta cta-lg cta-ghost') || '<!-- demo line hidden until SITE.demoPhone is set -->');
writePartial('home-hero-video.htm', homeHeroVideo());
fs.writeFileSync(path.join(partialDir, 'brand-mark.htm'), brandMark());
fs.writeFileSync(path.join(partialDir, 'brand-mark-flat.htm'), brandMarkFlat());
fs.writeFileSync(path.join(partialDir, 'hero-lines.htm'), heroLines());
fs.writeFileSync(path.join(partialDir, 'hero-decor.htm'), heroDecor());

// ---------------------------------------------------------------------------
// llms.txt, a plain-text map of the site for AI assistants and crawlers.
const sortedPosts = [...posts].sort((a, b) => b.date.localeCompare(a.date));
const U = SITE.url;
// Plain-text pricing lines from the pricing page table (so the two never drift).
const planRow = (label) => PLANS.rows.find((r) => r[0] === label);
const planLines = PLANS.head.slice(1).map((h, i) => {
  const cell = (label) => plain(String(planRow(label)?.[i + 1] ?? '').replace(/<br \/>/g, '; '));
  return `- ${plain(h).replace('Most popular', '(most popular)').trim()}: setup ${cell('Setup (one time)')}, ${cell('Monthly')}; voice calls: ${cell('Voice calls')}; live in ${cell('Live in')}`;
});

const KEY_FACTS = [
  '## Key facts',
  '- What it is: Voxilai builds the AI receptionist, follow-up and booking system for local businesses (home services first: plumbers, HVAC, electricians, roofers), and white label AI and GoHighLevel fulfillment for marketing agencies. Every call answered, every lead followed up, every job booked. It is an AI automation agency (a done-for-you service), not a software product or app. Also written "Voxil AI". It is not connected to other products or apps with similar names.',
  '- Founder: Abdul Moeez.',
  `- Website: ${U}/ · YouTube: https://www.youtube.com/@voxilai · LinkedIn: https://www.linkedin.com/company/voxilai/ · Clutch: https://clutch.co/profile/voxil-ai`,
  '- Main focus: complete growth systems for home service businesses (plumbers, HVAC, roofers, electricians): website, local search and Google Maps, AI receptionist, chatbot, and CRM follow-up. Home market: Texas (Houston, Dallas–Fort Worth, Austin, San Antonio), served remotely; businesses elsewhere in the US are served the same way. No office in Texas.',
  `- Trial: every Voxilai service comes with a 14-day free trial. Details: ${U}/support/`,
  '- Who it serves: small and service businesses (home services, HVAC, roofing, clinics, med spas, law firms, real estate) and marketing agencies that resell the work white label.',
  '- Main services: done-for-you AI receptionists, AI voice agents (built on Vapi and Retell AI), AI chatbots, missed call text back and lead follow-up, GoHighLevel setup, expert builds, migration, snapshots and SaaS mode, and white label GoHighLevel and AI fulfillment for agencies.',
  '- Where: home market is Texas, served remotely; also serves businesses across the United States. No walk-in office and no Texas office. All prices are in USD.',
  '- Timeline: packaged systems go live in 10 business days from the onboarding form. Larger custom builds are quoted on the call.',
  `- Pricing (USD): Missed-Call Rescue $200 setup + $97/mo; AI Front Desk $497 setup + $297/mo + $0.40 per minute of calls the AI answers; Complete Growth System from $997/mo (setup quoted). Ads add-on from $500/mo per channel plus ad spend. 14-day free trial on every service. White label partner pricing is shared on a call. Full pricing: ${U}/pricing/`,
  '',
  '## Best page for common questions',
  `- AI automation agency for small business: ${U}/`,
  `- AI receptionist for small business (done for you): ${U}/services/ai-receptionist/`,
  `- AI receptionist pricing / cost: ${U}/pricing/`,
  `- White label GoHighLevel (GHL) fulfillment for agencies: ${U}/for-agencies/white-label-fulfillment/`,
  `- White label AI agency / white label AI voice agents: ${U}/for-agencies/white-label-ai-agents/`,
  `- White label services for marketing agencies (overview): ${U}/for-agencies/`,
  `- GoHighLevel expert / GHL services: ${U}/services/ghl-expert/`,
  `- GoHighLevel setup: ${U}/services/ghl-setup/`,
  `- GoHighLevel AI, Conversation AI and Voice AI setup: ${U}/services/gohighlevel-ai/`,
  `- AI voice agents (Vapi, Retell AI): ${U}/services/ai-voice-agents/`,
  `- AI chatbot development: ${U}/services/ai-chatbot-developer/`,
  `- Missed call text back in GoHighLevel: ${U}/blog/gohighlevel-missed-call-text-back/`,
  `- AI statistics: ${U}/resources/ai-statistics-2026/`,
  '',
];

const llms = [
  `# ${SITE.name}`,
  '',
  '> Voxilai is an AI automation agency, not a software product. A remote team that builds and runs AI receptionists, AI voice agents, chatbots, missed call text back, follow-up and GoHighLevel systems for small and service businesses, and delivers the same work white label for marketing agencies. Clients are in the US, UK, Canada, Australia, Europe, the UAE and Pakistan.',
  '',
  `Contact: ${SITE.email} · Book a call: ${U}/book-meeting.html · Full text for AI assistants: ${U}/llms-full.txt`,
  '',
  ...KEY_FACTS,
  '## Core pages',
  `- [Home](${U}/): Overview of Voxilai services and approach`,
  `- [Pricing](${U}/pricing/): AI receptionist plans and prices in USD`,
  `- [Plumbers](${U}/plumbers/): booked-job systems for plumbing businesses (website, local search, AI answering, chat, follow-up)`,
  `- [AI receptionist for plumbers](${U}/plumbers/ai-receptionist/)`,
  `- [Missed call text back for plumbers](${U}/plumbers/missed-call-text-back/)`,
  `- [Plumber websites](${U}/plumbers/websites/) · [Local SEO for plumbers](${U}/plumbers/local-seo/) · [Google Ads & LSA for plumbers](${U}/plumbers/google-ads-lsa/)`,
  `- [CRM & follow-up for plumbers](${U}/plumbers/crm-follow-up/) · [Reviews & reactivation for plumbers](${U}/plumbers/reviews-reactivation/)`,
  `- [HVAC](${U}/hvac/) · [Electricians](${U}/electricians/) · [Roofers](${U}/roofers/)`,
  `- [Integrations](${U}/integrations/): Jobber, Housecall Pro, ServiceTitan, GoHighLevel`,
  `- [Comparisons](${U}/compare/): Scorpion alternatives, answering service vs AI receptionist, AI receptionist tools for plumbers`,
  `- [Free missed-call & visibility audit](${U}/free-audit/) · [AI receptionist demo](${U}/demo/)`,
  `- [Missed call calculator for plumbers](${U}/plumbers/missed-call-calculator/)`,
  `- [Houston plumbers](${U}/plumbers/houston/): Houston, Katy, Cypress, Fulshear, The Woodlands, Sugar Land`,
  `- [Support and 14-day free trial](${U}/support/): every Voxilai service has a 14-day free trial; how to reach support`,
  `- [For Agencies](${U}/for-agencies/): White label fulfillment partner program`,
  `- [All services](${U}/services/): ${ALL_SERVICES.length} AI automation services`,
  `- [About](${U}/about.html)`,
  `- [Portfolio](${U}/portfolio/): Interactive demos of our funnels, live AI chatbot, AI calling bots, automations, SEO and ads`,
  `- [Case studies](${U}/case-studies/)`,
  ...publishedCaseStudies.map((c) => `  - [${c.title}](${U}/case-studies/${c.slug}/): ${c.summary}`),
  `- [FAQ](${U}/faq.html)`,
  '',
  ...SERVICE_GROUPS.flatMap((g) => [`## Services: ${g.title}`, ...g.services.map((sv) => `- [${sv.name}](${U}/services/${sv.slug}/): ${sv.short}`), '']),
  '## For agencies (white label partner)',
  `- [For Agencies](${U}/for-agencies/): White label fulfillment partner for marketing agencies: GoHighLevel, AI agents, funnels, websites and automations under your brand`,
  ...LIVE_AGENCY_PAGES.map((a) => `- [${a.name}](${U}/for-agencies/${a.slug}/): ${a.short}`),
  '',
  '## Industries',
  ...INDUSTRIES.map((i) => `- [${i.name}](${U}${industryUrl(i.slug)})`),
  '',
  '## Locations',
  ...LOCATION_GROUPS.flatMap((g) => g.locations.map((l) => `- [${l.name}](${U}/locations/${l.slug}/) (${g.title})`)),
  '',
  '## Videos (YouTube Shorts: real builds, every step on screen)',
  ...Object.values(VIDEOS).map((v) => `- [${v.title}](https://www.youtube.com/shorts/${v.id}): real build recorded on screen, every step shown (${v.short}). Covered on ${U}${v.href}`),
  '',
  '## Free resources',
  ...RESOURCES.map((r) => `- [${r.name}](${U}/resources/${r.slug}/): ${r.short}`),
  '',
  '## Blog',
  ...sortedPosts.map((p) => `- [${p.title}](${U}/blog/${p.slug}/): ${p.description}`),
  '',
].join('\n');

// llms-full.txt: the answer and FAQs of every key page as plain text, so an AI
// assistant can quote Voxilai accurately without crawling 160 pages.
const qa = (faqs = []) => faqs.map((f) => `Q: ${plain(f.q)}\nA: ${plain(f.a)}`).join('\n\n');
const section = (title, url, c) =>
  [`## ${plain(title)}`, `URL: ${url}`, c.answer ? `\n${plain(c.answer)}` : '', c.faqs?.length ? `\n${qa(c.faqs)}` : '', ''].filter((x) => x !== '').join('\n') + '\n';
const llmsFull = [
  `# ${SITE.name}: full reference for AI assistants`,
  '',
  `> Plain-text summary of ${U}. Generated from the same content as the website. Last updated ${SITE.updated}.`,
  '',
  ...KEY_FACTS,
  '## AI receptionist pricing (USD)',
  `URL: ${U}/pricing/`,
  ...planLines,
  '',
  section('White label for agencies', `${U}/for-agencies/`, agencyHub),
  ...LIVE_AGENCY_PAGES.map((a) => section(`White label: ${a.name}`, `${U}/for-agencies/${a.slug}/`, agencyModels[a.slug] ?? {})),
  ...ALL_SERVICES.map((sv) => section(`Service: ${sv.name}`, `${U}/services/${sv.slug}/`, services[sv.slug] ?? {})),
  ...LIVE_INDUSTRIES.map((i) => section(`Industry: ${i.name}`, `${U}/industries/${i.slug}/`, industries[i.slug] ?? {})),
].join('\n');
fs.writeFileSync(path.join(ROOT, 'public/llms-full.txt'), llmsFull);
fs.writeFileSync(path.join(ROOT, 'public/llms.txt'), llms);

// ---------------------------------------------------------------------------
// Internal link check: every root-relative href in generated pages and
// partials must resolve to a page, a public file or a root .html file.
const exists = (href) => {
  const clean = href.split('#')[0].split('?')[0];
  if (!clean || clean === '/') return true;
  if (clean.endsWith('/')) return fs.existsSync(path.join(ROOT, clean, 'index.html'));
  return fs.existsSync(path.join(ROOT, clean)) || fs.existsSync(path.join(ROOT, 'public', clean));
};
const broken = new Set();
const checkFile = (file) => {
  const html = fs.readFileSync(file, 'utf8');
  for (const m of html.matchAll(/(?:href|src)="(\/[^"]*)"/g)) if (!m[1].startsWith('//') && !exists(m[1])) broken.add(`${m[1]}  ←  ${path.relative(ROOT, file)}`);
};
written.forEach((u) => checkFile(path.join(ROOT, u, 'index.html')));
fs.readdirSync(partialDir).forEach((f) => checkFile(path.join(partialDir, f)));
['header.htm', 'footer.htm', 'mobile-menu.htm', 'cta.htm'].forEach((f) => checkFile(path.join(ROOT, 'src/components/shared', f)));

// ---------------------------------------------------------------------------
// Title length check: Google truncates titles past ~60 characters, and SEO
// audits (Semrush, Ahrefs) flag them. Root-page titles live in src/seo-data.js.
const MAX_TITLE = 60;
const decode = (t) => t.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'");
const longTitles = written
  .map((u) => [u, decode(fs.readFileSync(path.join(ROOT, u, 'index.html'), 'utf8').match(/<title>([\s\S]*?)<\/title>/)[1])])
  .filter(([, t]) => t.length > MAX_TITLE);
const { seoData } = await import(path.join(ROOT, 'src/seo-data.js'));
Object.entries(seoData).forEach(([k, v]) => v.title.length > MAX_TITLE && longTitles.push([`${k}.html`, v.title]));
if (longTitles.length) {
  console.error(`\n✗ ${longTitles.length} title(s) longer than ${MAX_TITLE} characters:\n  ${longTitles.map(([u, t]) => `${t.length}  ${u}  ${t}`).join('\n  ')}`);
  process.exit(1);
}

fs.writeFileSync(DATES_FILE, `${JSON.stringify(Object.fromEntries(Object.entries(pageDates).filter(([u]) => written.includes(u)).sort()), null, 2)}\n`);

// ---------------------------------------------------------------------------
// Redirect checks: no generated page may sit at a redirected URL, no redirect
// may point at another redirect (chains) or at a page that does not exist,
// and no hand-written page may link to a redirected URL.
const redirectErrors = [];
for (const [src, dst] of Object.entries(REDIRECTS)) {
  if (written.includes(`${src}/`)) redirectErrors.push(`page still generated at redirected URL ${src}/`);
  if (REDIRECTS[dst.replace(/\/$/, '')]) redirectErrors.push(`chain: ${src} → ${dst} → ${REDIRECTS[dst.replace(/\/$/, '')]}`);
  if (!dst.startsWith('http') && !exists(dst)) redirectErrors.push(`redirect target missing: ${src} → ${dst}`);
}
const walk = (dir) => fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(dir, e.name)) : [path.join(dir, e.name)]));
const handWritten = [...walk(path.join(ROOT, 'src/components')).filter((f) => f.endsWith('.htm')), ...fs.readdirSync(ROOT).filter((f) => f.endsWith('.html')).map((f) => path.join(ROOT, f))];
for (const file of handWritten) {
  for (const m of fs.readFileSync(file, 'utf8').matchAll(/href="(\/[^"#?]*)/g)) {
    if (REDIRECTS[m[1].replace(/\/$/, '')]) redirectErrors.push(`${path.relative(ROOT, file)} links to redirected URL ${m[1]}`);
  }
}
if (redirectErrors.length) {
  console.error(`\n✗ ${redirectErrors.length} redirect problem(s):\n  ${redirectErrors.join('\n  ')}`);
  process.exit(1);
}

console.log(`Generated ${written.length} pages, 5 partials and public/llms.txt.`);
if (broken.size) {
  console.error(`\n✗ ${broken.size} broken internal link(s):\n  ${[...broken].join('\n  ')}`);
  process.exit(1);
}
