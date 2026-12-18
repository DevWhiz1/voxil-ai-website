// Site registry, the single source of truth for every generated URL.
// Navigation, footer, hub pages, breadcrumbs, internal links and the sitemap
// all read from here, so a page added here is linked everywhere at once.
import fs from 'node:fs';

// ---------------------------------------------------------------------------
// Redirect map. vercel.json is the only place redirects are defined. A page
// merged into another (e.g. /services/ghl-support → /services/ghl-expert/) is
// read from there: the build skips the old page, folds its best FAQs into the
// page that stays and rewrites every internal link to the new URL. Sources end
// in {/}? so the old URL redirects with or without its trailing slash.
// ---------------------------------------------------------------------------
const VERCEL = JSON.parse(fs.readFileSync(new URL('../vercel.json', import.meta.url), 'utf8'));
export const REDIRECTS = Object.fromEntries(
  VERCEL.redirects.filter((r) => !r.has && !r.source.includes(':')).map((r) => [r.source.replace(/\{\/\}\?$/, '').replace(/\/$/, ''), r.destination])
);
const aliasesFor = (prefix) =>
  Object.fromEntries(
    Object.entries(REDIRECTS)
      .filter(([src, dst]) => src.startsWith(prefix) && dst.startsWith(prefix) && dst.length > prefix.length)
      .map(([src, dst]) => [src.slice(prefix.length), dst.slice(prefix.length).replace(/\/$/, '')])
  );
export const SERVICE_ALIASES = aliasesFor('/services/');
export const LOCATION_ALIASES = aliasesFor('/locations/');
export const POST_ALIASES = aliasesFor('/blog/');
export const canonicalService = (slug) => SERVICE_ALIASES[slug] ?? slug;
// Maps merged slugs to the page that replaced them, drops duplicates and self.
export const uniqServices = (list = [], self) => [...new Set(list.map(canonicalService))].filter((x) => x !== self);

export const SITE = {
  url: 'https://www.voxilai.tech',
  name: 'Voxilai',
  email: 'info@voxilai.tech',
  // Live AI demo line (a sample plumbing company). Leave empty until a real
  // number is set up: every "Call our AI" button stays hidden while it is ''.
  // Format: { display: '(555) 555-0100', tel: '+15555550100' }
  demoPhone: null,
  logo: 'https://www.voxilai.tech/images/shared/main-logo.svg',
  ogImage: 'https://res.cloudinary.com/dxrr3gb42/image/upload/v1783155174/voxil_zwnian.png',
  sameAs: [
    'https://www.facebook.com/share/1Ec6E4n7f7/',
    'https://www.instagram.com/voxilai/',
    'https://www.linkedin.com/company/voxilai/',
    'https://clutch.co/profile/voxil-ai',
    'https://www.crunchbase.com/organization/voxil-ai',
    'https://www.youtube.com/@voxilai',
  ],
  // Fallback date for pages outside the build's per-page date tracking.
  updated: '2026-12-05',
};

// Visible [ADD ...] boxes where real proof (screenshots, recordings, client
// results, videos) belongs. Set to false to hide every unfilled placeholder.
export const SHOW_PLACEHOLDERS = false;

// ---------------------------------------------------------------------------
// Team. Shown on the home and about pages and credited as blog authors.
// ---------------------------------------------------------------------------
export const TEAM = {
  'abdul-moeez': {
    name: 'Abdul Moeez',
    role: 'AI Automation Expert',
    photo: '/abdulmoeez.jpeg',
    avatar: '/images/team/abdulmoeez-160.webp',
    bio: 'Abdul designs and builds the AI voice agents, chatbots and automation systems Voxilai ships: from conversation design and integrations to testing on real calls.',
    knowsAbout: ['AI voice agents', 'AI chatbots', 'Vapi', 'Retell AI', 'Workflow automation', 'n8n', 'LLM integrations'],
  },
  'ahmad-ali': {
    name: 'Ahmad Ali',
    role: 'GoHighLevel Specialist',
    photo: '/ahmadali.jpeg',
    avatar: '/images/team/ahmadali-160.webp',
    bio: 'Ahmad builds and fixes GoHighLevel accounts: pipelines, workflows, funnels, snapshots and GHL AI, set up so teams can actually run them.',
    knowsAbout: ['GoHighLevel', 'GHL workflows', 'GHL snapshots', 'CRM automation', 'Funnels'],
  },
};

// ---------------------------------------------------------------------------
// Services, grouped exactly as they appear in the navbar mega menu.
// `short` is the one-line card description used on hubs and related links.
// ---------------------------------------------------------------------------
export const SERVICE_GROUPS = [
  {
    key: 'voice',
    title: 'AI Voice & Calls',
    accent: '#1d8fe1',
    icon: 'phone',
    services: [
      { slug: 'ai-voice-agents', name: 'AI Voice Agents', icon: 'mic', short: 'Natural phone agents that answer, qualify and book around the clock.' },
      { slug: 'ai-receptionist', name: 'AI Receptionist', icon: 'user', short: 'A front desk that never misses a call, books and routes like your best hire.' },
      { slug: 'ai-appointment-booking', name: 'AI Appointment Booking', icon: 'calendar', short: 'Voice and chat agents that book straight into your live calendar.' },
      { slug: 'ai-sdr-system', name: 'AI SDR System', icon: 'trending', short: 'An AI sales development rep that qualifies and books meetings for closers.' },
      { slug: 'vapi-ai-integration', name: 'Vapi AI Integration', icon: 'code', short: 'Production Vapi assistants wired to your CRM, calendar and tools.' },
      { slug: 'retell-ai-setup', name: 'Retell AI Setup', icon: 'sliders', short: 'Retell AI agents configured, tested and connected to your stack.' },
      { slug: 'ai-customer-support', name: 'AI Customer Support', icon: 'question', short: 'Voice and chat support that resolves routine tickets and escalates cleanly.' },
      { slug: 'multilingual-voice-agents', name: 'Multilingual Voice Agents', icon: 'globe', short: 'Voice agents that answer and call in Spanish, French, Arabic and more.' },
      { slug: 'ai-lead-reactivation', name: 'AI Lead Reactivation', icon: 'refresh', short: 'Consent-based AI outreach that turns old leads into appointments.' },
      { slug: 'ai-call-analytics', name: 'AI Call Analytics', icon: 'chart', short: 'Transcribe, summarize and score every call, human or AI.' },
    ],
  },
  {
    key: 'automation',
    title: 'AI & Automation',
    accent: '#1d8fe1',
    icon: 'sparkles',
    services: [
      { slug: 'ai-chatbot-developer', name: 'AI Chatbot Developer', icon: 'code', short: 'Hire a dedicated chatbot developer for custom LLM builds.' },
      { slug: 'whatsapp-automation', name: 'WhatsApp Automation', icon: 'bubble', short: 'WhatsApp Business API bots for leads, bookings and support.' },
      { slug: 'gohighlevel-ai', name: 'GoHighLevel AI', icon: 'sparkles', short: 'Conversation AI, Voice AI and AI workflows inside GoHighLevel.' },
      { slug: 'ai-follow-up-system', name: 'AI Follow-Up System', icon: 'refresh', short: 'Multi-channel follow-up that never forgets a lead or a quote.' },
      { slug: 'ai-agent-development', name: 'AI Agent Development', icon: 'puzzle', short: 'Custom AI agents that use your tools and data to complete real work.' },
      { slug: 'ai-document-processing', name: 'AI Document Processing', icon: 'clipboard', short: 'Extract and validate data from invoices, forms and contracts.' },
      { slug: 'ai-email-automation', name: 'AI Email Automation', icon: 'mail', short: 'An AI inbox assistant that triages, drafts and logs every email.' },
      { slug: 'workflow-automation', name: 'Workflow Automation', icon: 'sliders', short: 'Remove repetitive work across sales, ops, finance and support.' },
    ],
  },
  {
    key: 'ghl',
    title: 'GoHighLevel',
    accent: '#38bdf8',
    icon: 'layers',
    services: [
      { slug: 'ghl-expert', name: 'GHL Expert', icon: 'star', short: 'Certified-level GoHighLevel builds, fixes and automation.' },
      { slug: 'ghl-setup', name: 'GHL Setup', icon: 'rocket', short: 'Complete GoHighLevel account setup, done right the first time.' },
      { slug: 'ghl-migration', name: 'GHL Migration', icon: 'swap', short: 'Move from HubSpot, ClickFunnels, Kajabi and more into GHL.' },
      { slug: 'ghl-snapshot', name: 'GHL Snapshot', icon: 'copy', short: 'Custom, reusable GoHighLevel snapshots for any niche.' },
      { slug: 'ghl-white-label-saas', name: 'GHL White Label SaaS', icon: 'tag', short: 'Launch your own branded SaaS on GoHighLevel SaaS mode.' },
      { slug: 'ghl-courses-onboarding', name: 'GHL Courses & Onboarding', icon: 'academic', short: 'Memberships, courses and client onboarding built in GHL.' },
      { slug: 'ghl-virtual-assistant', name: 'GHL Virtual Assistant', icon: 'user', short: 'A dedicated GHL assistant for daily builds and admin.' },
    ],
  },
  {
    key: 'crm',
    title: 'CRM, Funnels & Web',
    accent: '#6bb3ec',
    icon: 'database',
    services: [
      { slug: 'crm-automation', name: 'CRM Automation', icon: 'bolt', short: 'Pipelines that update, assign and follow up on their own.' },
      { slug: 'n8n-automation', name: 'N8N Automation', icon: 'server', short: 'Self-hosted n8n workflows and AI agents you fully own.' },
      { slug: 'api-integration', name: 'API Integration', icon: 'code', short: 'Custom API integrations where no-code tools stop.' },
      { slug: 'website-design', name: 'Website Design', icon: 'desktop', short: 'Fast, SEO-ready websites designed to convert visitors.' },
    ],
  },
];

// Services that exist as pages but sit outside the four nav columns.
export const EXTRA_SERVICES = [
  { slug: 'seo-paid-ads', name: 'SEO & Paid Ads', icon: 'search', accent: '#1d8fe1', group: 'automation', short: 'SEO, AEO and paid campaigns that feed your automated funnel.' },
  { slug: 'ai-saas-development', name: 'AI SaaS Development', icon: 'layers', accent: '#38bdf8', group: 'crm', short: 'Full AI product builds, UI, LLM, auth, billing and infra.' },
  { slug: 'lead-capture-system', name: 'Lead Capture Systems', icon: 'bolt', accent: '#6bb3ec', group: 'automation', short: 'Intake, scoring and routing so no inquiry slips through.' },
];

export const ALL_SERVICES = [
  ...SERVICE_GROUPS.flatMap((g) => g.services.map((s) => ({ ...s, group: g.key, accent: g.accent, groupTitle: g.title }))),
  ...EXTRA_SERVICES.map((s) => ({ ...s, groupTitle: SERVICE_GROUPS.find((g) => g.key === s.group).title })),
];

export const serviceUrl = (slug) => `/services/${slug}/`;
export const findService = (slug) => {
  const s = ALL_SERVICES.find((x) => x.slug === canonicalService(slug));
  if (!s) throw new Error(`Unknown service slug: ${slug}`);
  return s;
};

// ---------------------------------------------------------------------------
// Locations
// ---------------------------------------------------------------------------
export const LOCATION_GROUPS = [
  {
    key: 'north-america',
    title: 'North America',
    locations: [
      { slug: 'united-states', name: 'United States' },
      { slug: 'canada', name: 'Canada' },
    ],
  },
  {
    key: 'uk-europe',
    title: 'UK & Europe',
    locations: [
      { slug: 'united-kingdom', name: 'United Kingdom' },
      { slug: 'germany', name: 'Germany' },
      { slug: 'netherlands', name: 'Netherlands' },
    ],
  },
  {
    key: 'apac-me',
    title: 'Australia, Middle East & Asia',
    locations: [
      { slug: 'australia', name: 'Australia' },
      { slug: 'dubai-uae', name: 'Dubai / UAE' },
      { slug: 'pakistan', name: 'Pakistan' },
    ],
  },
];

export const ALL_LOCATIONS = LOCATION_GROUPS.flatMap((g) =>
  g.locations.map((l) => ({ ...l, group: g.key, groupTitle: g.title }))
);
export const locationUrl = (slug) => `/locations/${slug}/`;

// ---------------------------------------------------------------------------
// Industries
// ---------------------------------------------------------------------------
export const INDUSTRIES = [
  { slug: 'real-estate', name: 'Real Estate', icon: 'home', accent: '#1d8fe1' },
  { slug: 'fitness-gyms', name: 'Fitness & Gym', icon: 'fire', accent: '#1d8fe1' },
  { slug: 'insurance', name: 'Insurance', icon: 'shield', accent: '#38bdf8' },
  { slug: 'law-firms', name: 'Legal / Law Firm', icon: 'scale', accent: '#6bb3ec' },
  { slug: 'home-services', name: 'Home Services', icon: 'wrench', accent: '#1d8fe1' },
  { slug: 'medical-clinics', name: 'Medical / Clinics', icon: 'heart', accent: '#1d8fe1' },
  { slug: 'med-spas', name: 'Med Spa', icon: 'sparkles', accent: '#38bdf8' },
  { slug: 'roofing', name: 'Roofing', icon: 'building', accent: '#6bb3ec' },
  { slug: 'solar', name: 'Solar', icon: 'sun', accent: '#1d8fe1' },
  { slug: 'salons-beauty', name: 'Salon & Beauty', icon: 'scissors', accent: '#1d8fe1' },
  { slug: 'hvac', name: 'HVAC', icon: 'bolt', accent: '#38bdf8' },
  { slug: 'chiropractic', name: 'Chiropractic', icon: 'user', accent: '#6bb3ec' },
];
// Industries merged into a trade hub (vercel.json) link straight to the hub.
export const industryUrl = (slug) => REDIRECTS[`/industries/${slug}`] ?? `/industries/${slug}/`;
export const LIVE_INDUSTRIES = INDUSTRIES.filter((i) => !REDIRECTS[`/industries/${i.slug}`]);

// ---------------------------------------------------------------------------
// Free resources
// ---------------------------------------------------------------------------
export const RESOURCES = [
  { slug: 'lead-loss-calculator', name: 'Lead Loss Calculator', icon: 'calculator', accent: '#1d8fe1', short: 'See how much revenue missed calls and slow follow-up cost you each month.' },
  { slug: 'ai-statistics-2026', name: 'AI Statistics 2026', icon: 'chart', accent: '#1d8fe1', short: 'Sourced AI adoption, customer-service, agent and speed-to-lead statistics.' },
  { slug: 'ghl-setup-checklist', name: 'GHL Setup Checklist', icon: 'clipboard', accent: '#38bdf8', short: 'The interactive checklist we use to launch every GoHighLevel account.' },
  { slug: 'ai-roi-calculator', name: 'AI Automation ROI Calculator', icon: 'trending', accent: '#0769b4', short: 'Estimate payback and 12-month ROI for AI automation, with industry presets.' },
  { slug: 'ai-readiness-assessment', name: 'AI Readiness Assessment', icon: 'sliders', accent: '#0769b4', short: 'Ten quick questions to see which automation to build first.' },
  { slug: 'ai-voice-agent-scripts', name: 'AI Voice Agent Scripts', icon: 'mic', accent: '#1d8fe1', short: 'Copy-ready scripts for AI receptionists, speed-to-lead and reactivation calls.' },
  { slug: 'follow-up-templates', name: 'Follow-Up Message Templates', icon: 'mail', accent: '#0284c7', short: 'SMS and email templates for instant replies, nurture, no-shows and reviews.' },
  { slug: 'ai-voice-agent-cost-calculator', name: 'Voice Agent Cost Calculator', icon: 'calculator', accent: '#0284c7', short: 'Monthly AI voice agent cost vs. a human receptionist, from your rates.' },
  { slug: 'ai-agent-prompt-generator', name: 'AI Agent Prompt Generator', icon: 'sparkles', accent: '#0769b4', short: 'Generate a structured system prompt for your voice agent or chatbot.' },
  { slug: 'sms-character-counter', name: 'SMS Segment Counter', icon: 'bubble', accent: '#1d8fe1', short: 'Count characters, encoding and billed segments for any text message.' },
  { slug: 'voice-ai-platform-picker', name: 'Voice AI Platform Picker', icon: 'sliders', accent: '#6bb3ec', short: 'Vapi, Retell AI or GoHighLevel Voice AI? Six questions, one answer.' },
  { slug: 'automation-savings-calculator', name: 'Automation Savings Calculator', icon: 'clock', accent: '#0769b4', short: 'Hours and dollars your business could save each year by automating tasks.' },
  { slug: 'ai-chatbot-cost-calculator', name: 'AI Chatbot Cost Calculator', icon: 'calculator', accent: '#0284c7', short: 'Monthly chatbot cost from conversations, tokens and model prices.' },
  { slug: 'automation-platform-picker', name: 'Automation Platform Picker', icon: 'puzzle', accent: '#1d8fe1', short: 'Zapier, Make, n8n or GoHighLevel workflows? Find your best fit.' },
  { slug: 'speed-to-lead-scorecard', name: 'Speed-to-Lead Scorecard', icon: 'bolt', accent: '#0769b4', short: 'Grade your lead response out of 100 and see what to fix first.' },
  { slug: 'ai-automation-glossary', name: 'AI Automation Glossary', icon: 'book', accent: '#6bb3ec', short: 'Plain-English definitions of AI, voice agent, CRM and GoHighLevel terms.' },
  { slug: 'media-kit', name: 'Media Kit', icon: 'photo', accent: '#6bb3ec', short: 'Brand assets, boilerplate and facts for press and partners.' },
];
export const resourceUrl = (slug) => `/resources/${slug}/`;

// ---------------------------------------------------------------------------
// For Agencies: the white label partner hub and one page per partner model.
// ---------------------------------------------------------------------------
export const AGENCY_PAGES = [
  { slug: 'white-label-fulfillment', name: 'Done-for-you fulfillment', icon: 'rocket', accent: '#0769b4', short: 'You sell it, we build it under your brand, inside your client’s account.' },
  // Merged into /services/ghl-virtual-assistant/ (vercel.json); kept here so
  // agency cards still show the offer, with links rewritten to the service.
  { slug: 'dedicated-ghl-va', name: 'Dedicated GHL assistant', icon: 'user', accent: '#0284c7', short: 'A GoHighLevel-trained assistant working only your accounts, on your schedule.' },
  { slug: 'white-label-support-desk', name: 'White label support desk', icon: 'question', accent: '#0769b4', short: 'We handle your clients’ CRM, funnel and automation tickets in your name.' },
  { slug: 'per-project-overflow', name: 'Per-project overflow', icon: 'layers', accent: '#6bb3ec', short: 'One build, one fixed price, no retainer. For the month you sold too much.' },
  { slug: 'white-label-ai-agents', name: 'White label AI agents', icon: 'mic', accent: '#1d8fe1', short: 'Custom AI voice and chat agents your agency resells as its own.' },
];
export const agencyUrl = (slug) => (slug ? `/for-agencies/${slug}/` : '/for-agencies/');
