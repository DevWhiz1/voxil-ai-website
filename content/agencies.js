// For Agencies: white label partner hub and partner-model pages.
// Target keywords: white label AI automation agency, white label AI agency,
// white label AI automation services, white label fulfillment for agencies, white label GoHighLevel
// fulfillment, GoHighLevel fulfillment team, white label AI voice agents for
// agencies, white label GHL support, GHL virtual assistant for agencies.
const link = (href, text) => `<a href="${href}" class="font-semibold text-primary-700 underline underline-offset-4">${text}</a>`;

export const hub = {
  title: 'White Label GHL Fulfillment & AI Automation | Voxilai',
  description:
    'White label GHL fulfillment and AI automation for agencies: GoHighLevel builds, AI voice agents and chatbots delivered in your accounts, under your brand.',
  h1: 'White label GHL fulfillment and <span class="text-gradient-teal">AI automation for agencies</span>',
  lead: 'White label GHL fulfillment for agencies that sold the work and need it built. We build it under your brand, inside your accounts, and your client never hears our name: GoHighLevel, AI voice and chat agents, funnels, websites and automations.',
  answer:
    '<strong>White label GHL fulfillment</strong> means a partner builds the GoHighLevel work your agency sells, inside your client’s account and under your brand, while you stay the only name your client sees. Voxilai does this for GoHighLevel systems, AI voice agents, chatbots, funnels, websites and automations, through four partner models: done-for-you fulfillment, a dedicated GHL assistant, a white label support desk and per-project overflow. Partner pricing is shared on a call.',
  facts: [
    { label: 'Partner models', value: 'Four' },
    { label: 'Platform depth', value: 'GoHighLevel + AI' },
    { label: 'Where we build', value: 'Your accounts' },
    { label: 'Contract', value: 'Month to month' },
  ],
  pills: ['100% white label', 'Your brand, your accounts', 'No client contact', 'Fixed quotes'],
  modelsIntro: 'Pick the one that matches the gap you actually have. Most agencies start with a single overflow project, then move to a dedicated assistant once volume is steady.',
  details: [
    {
      slug: 'white-label-fulfillment',
      body: 'You close the deal and send the scope. We build the whole system inside your client’s sub-account: pipelines, workflows, funnels, calendars, integrations and the automations behind them. You get a Loom walkthrough and written notes so your account manager can present it as your team’s work. You keep the margin and the relationship.',
      best: 'you sell a defined package again and again, and delivery is what limits how many you can sell.',
    },
    {
      slug: 'dedicated-ghl-va',
      body: 'A GoHighLevel-trained assistant works only on your accounts, inside your Slack and task board, during the hours you choose. Routine builds, edits, imports and reporting get done daily, and anything complex is reviewed by a senior engineer before it ships.',
      best: 'you have a steady stream of GHL tasks every week and want a consistent person who learns your clients.',
    },
    {
      slug: 'white-label-support-desk',
      body: '“The calendar stopped syncing.” “The automation fired twice.” “Why didn’t this lead get the text?” We take those tickets against your accounts, find the real cause instead of restarting the workflow and hoping, and report back in your channel, in your name.',
      best: 'you have a retained client base and support volume, not project volume, is what’s burning your team.',
    },
    {
      slug: 'per-project-overflow',
      body: 'One build, one fixed price, no retainer and no commitment past delivery. It’s how most partnerships start, because you judge us on real work instead of a sales call. It’s also the right shape for work outside your usual stack: a WordPress site, a Shopify store, a CRM migration or an AI voice agent.',
      best: 'demand is lumpy, or you sold something your team doesn’t normally build.',
    },
  ],
  fit: [
    'You sell GoHighLevel, AI or web services and delivery is the bottleneck',
    'You’re turning down projects, or quietly missing deadlines on the ones you took',
    'You want capacity without payroll, recruiting or ramp-up time',
    'Clients are asking for AI voice agents or chatbots you can’t build yet',
    'You’re happy to stay the client-facing owner of every relationship',
  ],
  notFit: [
    'You want us to sell for you. We deliver; new business stays yours',
    'You need someone on-site every day',
    'The cheapest hourly rate matters more than quality',
    'You expect us to take over or bill your clients directly',
    'The scope changes daily and nobody on your side owns the brief',
  ],
  scope: [
    { title: 'GoHighLevel builds', desc: 'Sub-accounts, pipelines, workflows, snapshots, calendars, forms, reputation and reporting.', icon: 'layers', href: '/services/ghl-expert/' },
    { title: 'AI voice & chat agents', desc: 'Vapi and Retell voice agents, chatbots, WhatsApp bots and the booking logic behind them.', icon: 'mic', href: '/for-agencies/white-label-ai-agents/' },
    { title: 'Funnels & landing pages', desc: 'Built, wired to the CRM, tracked and tested before your client ever sees them.', icon: 'funnel', href: '/services/sales-funnel-builder/' },
    { title: 'Websites', desc: 'WordPress, GoHighLevel sites and platform rebuilds, delivered under your brand.', icon: 'desktop', href: '/services/website-design/' },
    { title: 'CRM migrations', desc: 'Moving clients off HubSpot, ActiveCampaign, Keap or spreadsheets without losing history.', icon: 'swap', href: '/services/crm-migration/' },
    { title: 'Integrations', desc: 'Make, Zapier and n8n scenarios connecting the tools your client won’t give up.', icon: 'puzzle', href: '/services/make-automation/' },
  ],
  steps: [
    { title: 'Intro call', desc: 'We learn your offers, stack, clients and where delivery is stuck. Free, 30 minutes.' },
    { title: 'Pilot project', desc: 'Send one real scope. We quote a fixed price and deliver it in your account.' },
    { title: 'Pick a model', desc: 'Keep going per project, or move to a dedicated assistant or support desk.' },
    { title: 'Scale quietly', desc: 'Shared Slack, your task board, your brand. Your clients only ever see you.' },
  ],
  compare: {
    title: 'Partner vs. hiring vs. <span class="text-gradient-teal">freelancers</span>',
    lead: 'An honest comparison of the three ways agencies usually add delivery capacity.',
    head: ['', 'Voxilai partner', 'In-house hire', 'Freelance marketplace'],
    rows: [
      ['Time to capacity', 'Days', 'Weeks to months', 'Days, variable quality'],
      ['Cost structure', 'Fixed quotes or monthly plan', 'Salary, benefits, tools', 'Hourly, often open-ended'],
      ['GoHighLevel + AI + web in one team', 'Yes', 'Rarely one person', 'Usually several freelancers'],
      ['White label by default', 'Yes', 'Yes', 'Depends on the freelancer'],
      ['Senior review before delivery', 'Yes', 'If you have seniors', 'Rarely'],
      ['Scale up or down', 'Month to month', 'Hiring and notice periods', 'Re-hire each time'],
    ],
  },
  faqs: [
    { q: 'What is white label fulfillment for agencies?', a: 'White label fulfillment means a partner delivers the work your agency sells, under your agency’s brand. Your client deals only with you; the partner builds inside your accounts, communicates through you and never contacts or bills your client.' },
    { q: 'How does white label GoHighLevel fulfillment work with Voxilai?', a: 'You send the scope and give us access to the relevant sub-account. We build the pipelines, workflows, funnels, calendars and automations, test them, and hand you a Loom walkthrough and written notes to present to your client as your team’s work.' },
    { q: 'Will my clients know you exist?', a: 'No. We work under your brand, in your accounts and your communication channels. We never contact your clients unless you explicitly ask us to, and we’re happy to work under an NDA.' },
    { q: 'Can we resell AI voice agents and chatbots?', a: `Yes. We build custom AI voice agents on Vapi and Retell AI and chatbots for your clients, branded as yours, and connect them to their GoHighLevel accounts. See ${link('/for-agencies/white-label-ai-agents/', 'white label AI agents')}.` },
    { q: 'How do you price white label work?', a: 'Per-project work gets a fixed quote from the scope you send. Dedicated assistants and support desks run on month-to-month plans. There are no long-term contracts, and you set your own client pricing and margin.' },
    { q: 'What is white label GHL fulfillment?', a: 'It is when a partner builds the GoHighLevel work your agency sells, such as sub-account setups, funnels, automations and calendars, inside your accounts and under your brand. Your client only ever deals with your agency.' },
    { q: 'How much does white label GHL fulfillment cost?', a: 'Partner pricing is shared on a call, because it depends on the model you choose and the scope of work. Per-project work gets a fixed quote before anything starts.' },
    { q: 'Can a white label GHL fulfillment partner work from our snapshots and SOPs?', a: 'Yes. We can build from your existing snapshots, follow your SOPs and naming rules, and create new snapshots that stay yours to reuse.' },
    { q: 'How do I choose a white label GHL fulfillment partner?', a: 'Start with one real pilot project and judge the build quality, communication and handover. Check that the partner works only in your accounts, never contacts your clients and gives you a delivery date before starting.' },
    { q: 'How fast can you start?', a: 'Usually within a few days of the intro call. Most agencies start with one pilot project so they can judge the quality before committing to anything ongoing.' },
    { q: 'Which tools do you work in?', a: 'GoHighLevel first, plus WordPress, Shopify, Make, Zapier, n8n, Vapi, Retell AI, HubSpot and most tools with an API. We work inside your Slack, ClickUp, Asana or whatever your team already uses.' },
    { q: 'Who owns the work and the snapshots?', a: 'You do. Everything we build lives in your accounts, and any snapshots or templates we create for you are yours to reuse and resell.' },
  ],
};

export const models = {
  'white-label-fulfillment': {
    title: 'White Label GHL Fulfillment for Agencies | Voxilai',
    description: 'White label GHL fulfillment, done for you: we build GoHighLevel systems, funnels, AI agents and automations under your brand, with a handover you present.',
    h1: 'White label GHL fulfillment, <span class="text-gradient-teal">done for you</span>',
    lead: 'White label GHL fulfillment that lets you sell it while we build it. GoHighLevel systems, funnels, automations, websites and AI agents delivered under your brand, inside your client’s account.',
    answer: '<strong>White label GHL fulfillment</strong> means your agency sells the GoHighLevel project and Voxilai builds it inside your client’s account under your brand. You send the scope, get a fixed quote and delivery date, and we build, test and hand over a Loom walkthrough and notes so your team presents it as its own work. Partner pricing is shared on a call.',
    facts: [
      { label: 'Delivered in', value: 'Your accounts' },
      { label: 'Handover', value: 'Loom + notes' },
      { label: 'Pricing', value: 'Fixed quote' },
      { label: 'Client contact', value: 'None' },
    ],
    pills: ['GoHighLevel builds', 'Funnels', 'AI agents', 'Automations'],
    whatIs: {
      title: 'Sell more packages without delivery becoming the ceiling',
      paras: [
        'Most agencies hit the same wall: sales go well, then every new client adds another round of builds, fixes and revisions to an already stretched team. Growth stalls not because of demand, but because delivery can’t keep up.',
        'We become the delivery team behind your brand. You keep the client relationship, the pricing and the margin. We build the pipelines, workflows, funnels, calendars, integrations and AI agents, test them properly, and give you everything you need to present the finished work.',
      ],
    },
    included: [
      'Scope review and fixed-price quote',
      'Complete build inside your client’s sub-account',
      'Testing of every workflow and form path',
      'Loom walkthrough in your agency’s name',
      'Written notes and SOPs for your team',
      'Revision round included',
    ],
    steps: [
      { title: 'Send the scope', desc: 'Share the package, client details and account access.' },
      { title: 'Fixed quote', desc: 'You get a price and delivery date before we start.' },
      { title: 'We build & test', desc: 'Built in your account with progress in your channel.' },
      { title: 'You present it', desc: 'Loom and notes so your team delivers it as its own work.' },
    ],
    fit: ['Agencies selling repeatable GoHighLevel packages', 'Teams whose delivery backlog is growing', 'Agencies adding AI agents to their offer', 'Owners still doing builds themselves at night'],
    notFit: ['Projects with no defined scope', 'Agencies wanting us to talk to clients directly'],
    faqs: [
      { q: 'What can you fulfill white label?', a: 'GoHighLevel sub-account builds, pipelines, workflows, funnels, websites, calendars, reputation setups, CRM migrations, integrations and AI voice or chat agents.' },
      { q: 'How long does a typical build take?', a: 'Most single-client GoHighLevel builds take one to two weeks depending on scope. You get a delivery date with the quote.' },
      { q: 'Can you build from our snapshot?', a: 'Yes. We can deploy and customize your existing snapshot, or build a new one you can reuse across clients.' },
      { q: 'What happens if the client wants changes?', a: 'A revision round is included. Larger changes are quoted separately so your margin stays predictable.' },
      { q: 'How much does white label GHL fulfillment cost?', a: 'Partner pricing is shared on a call. Each project gets a fixed quote from your scope before work starts, so you can set your own client price and margin.' },
      { q: 'Do you need logins to our agency account for white label GHL fulfillment?', a: 'We only need access to the sub-accounts we are building in, with the permissions the job requires. You can remove access as soon as the work is delivered.' },
      { q: 'Will my client see Voxilai anywhere in the build?', a: 'No. Everything is named and branded as your agency, the walkthrough is recorded in your agency’s name, and we never contact your client unless you ask us to.' },
      { q: 'What do you need from us to start a white label GHL fulfillment project?', a: 'The scope or package you sold, access to the sub-account, any snapshot or brand guidelines, and one person on your side who can answer questions.' },
    ],
    deepDive: [
      {
        eyebrow: 'Process',
        title: 'How white label GHL fulfillment works, step by step',
        paras: [
          'Every project follows the same plain process, so you always know what is happening and when it will be ready.',
        ],
        html: `
          <div class="prose-ink mt-6">
            <ol>
              <li><strong>Intro call.</strong> We learn what you sell, which tools you use and where delivery is getting stuck. Partner pricing is shared on this call.</li>
              <li><strong>Send the scope.</strong> Share the package you sold, the client’s goals, access to the sub-account, and any snapshot, SOPs or brand guidelines.</li>
              <li><strong>Fixed quote and delivery date.</strong> You get a price and a date before anything starts, so you can confirm timing with your client.</li>
              <li><strong>Build in your account.</strong> We build the pipelines, workflows, funnels, calendars, forms and any AI agents inside the sub-account, with progress updates in your Slack or task board.</li>
              <li><strong>Test everything.</strong> Every form, booking path, message and automation is tested end to end before you see it.</li>
              <li><strong>Handover in your name.</strong> You get a Loom walkthrough recorded as your agency, plus written notes your team can use with the client.</li>
              <li><strong>Revision round.</strong> One round of changes is included. Larger changes are quoted separately.</li>
              <li><strong>Ongoing help if you want it.</strong> Keep going per project, or move to a dedicated assistant or support desk.</li>
            </ol>
          </div>`,
      },
      {
        eyebrow: 'Proof',
        title: 'What partners can expect',
        paras: [
          'Here is a real, complete GoHighLevel system we built for a construction company, recorded on screen step by step: the pipeline, instant replies to Facebook leads, AI follow-up, an AI receptionist that books site visits, reminders, review requests, a nurture email, a lead funnel and a website. This is the standard of build you hand to your clients under your brand.',
          'The next best proof is a pilot: send one real scope and judge the build, the communication and the handover yourself.',
        ],
        video: 'construction-ghl-system',
      },
    ],
    related: ['ghl-expert', 'gohighlevel-automation', 'ghl-snapshot', 'sales-funnel-builder'],
  },

  'dedicated-ghl-va': {
    title: 'Dedicated GHL Virtual Assistant for Agencies | Voxilai',
    description: 'Hire a dedicated GoHighLevel VA for your agency: daily GHL builds, edits, imports and reporting in your accounts, reviewed by senior engineers. Monthly.',
    h1: 'A dedicated <span class="text-gradient-sky">GoHighLevel assistant</span> for your agency',
    lead: 'A GHL-trained assistant working only your accounts, in your tools and on your schedule, with senior engineers reviewing anything complex.',
    answer: 'A <strong>dedicated GoHighLevel virtual assistant</strong> is a trained team member who works exclusively on your agency’s GHL accounts: building funnels and workflows, editing campaigns, importing contacts and preparing reports. With Voxilai, complex work is reviewed by a senior engineer before it goes live.',
    facts: [
      { label: 'Works on', value: 'Your accounts only' },
      { label: 'Tools', value: 'Your Slack & board' },
      { label: 'Oversight', value: 'Senior review' },
      { label: 'Contract', value: 'Month to month' },
    ],
    pills: ['Daily GHL tasks', 'Your time zone', 'Senior review', 'Month to month'],
    whatIs: {
      title: 'The consistency of a hire, without the hiring',
      paras: [
        'Freelancers change every project and have to relearn your clients each time. Hiring locally takes months and a lot of salary. A dedicated assistant gives you the same trained person every day, learning your clients, your snapshots and your standards.',
        'Your assistant works inside your Slack and task board during the hours you choose, including overlap with US, UK, European, UAE or Australian time. Anything beyond routine work goes to our senior GoHighLevel engineers, so quality doesn’t depend on one person.',
      ],
    },
    included: ['A dedicated, GHL-trained assistant', 'Onboarding to your accounts and SOPs', 'Work inside your Slack and task board', 'Senior engineer review on complex tasks', 'Weekly progress summary', 'Flexible hours, month to month'],
    steps: [
      { title: 'Define the work', desc: 'Task types, tools, hours and communication rhythm.' },
      { title: 'Match & onboard', desc: 'Your assistant learns your accounts, snapshots and SOPs.' },
      { title: 'Daily delivery', desc: 'Tasks flow through your board with senior oversight.' },
      { title: 'Adjust as you grow', desc: 'Change hours or add capacity month to month.' },
    ],
    fit: ['Agencies with a steady stream of GHL tasks', 'Owners doing admin they should delegate', 'Teams needing coverage across time zones', 'Agencies scaling client count quickly'],
    notFit: ['One-off projects (use per-project overflow)', 'Agencies needing someone on-site'],
    faqs: [
      { q: 'What can a GHL virtual assistant do for my agency?', a: 'Funnel and page builds, workflow edits, campaign scheduling, contact imports, pipeline hygiene, reporting and first-line support for your clients’ sub-accounts.' },
      { q: 'Is the assistant only working for my agency?', a: 'Yes. A dedicated assistant works only on your accounts during your agreed hours.' },
      { q: 'What if a task is too complex?', a: 'It’s escalated to a senior GoHighLevel engineer on our team and reviewed before it goes live.' },
      { q: 'How is it priced?', a: 'Month-to-month plans based on the hours you need. We quote after a short call about your task volume.' },
    ],
    related: ['ghl-virtual-assistant', 'ghl-support', 'ghl-expert', 'gohighlevel-automation'],
  },

  'white-label-support-desk': {
    title: 'GoHighLevel White Label Support Desk | Voxilai',
    description: 'GoHighLevel white label support for agencies: we resolve your clients’ GHL, funnel, calendar and automation tickets in your name and report back to you.',
    h1: 'GoHighLevel white label support <span class="text-gradient-warm">for your clients</span>',
    lead: 'We take the tickets your clients raise about their CRM, funnels, calendars and automations, so your team stops firefighting and gets back to billable work.',
    answer: 'A <strong>white label support desk</strong> handles your clients’ technical support requests under your agency’s name. Voxilai diagnoses and fixes GoHighLevel, funnel, calendar, phone and automation issues in your accounts and reports back through your channels, so clients only ever see your agency.',
    facts: [
      { label: 'Tickets', value: 'In your name' },
      { label: 'Fixes', value: 'Root cause' },
      { label: 'Reporting', value: 'Your channel' },
      { label: 'Contract', value: 'Month to month' },
    ],
    pills: ['GHL troubleshooting', 'Deliverability', 'Automations', 'Calendars & phone'],
    whatIs: {
      title: 'Support volume is what quietly burns agency teams',
      paras: [
        'Retained clients generate a steady flow of small, urgent issues: a calendar stops syncing, an automation fires twice, a text never arrives. Each one pulls someone out of billable work, and the fix is often a guess.',
        'Our support desk takes those tickets against your accounts, traces the actual cause, fixes it properly and documents what happened. Your client sees a fast, competent answer from your agency.',
      ],
    },
    included: ['Ticket intake through your channel or helpdesk', 'Root-cause diagnosis and fix', 'Deliverability, A2P and phone troubleshooting', 'Workflow and automation repairs', 'Client-ready replies written in your voice', 'Monthly summary of recurring issues'],
    steps: [
      { title: 'Connect channels', desc: 'Slack, helpdesk or email, routed to our desk.' },
      { title: 'Learn your accounts', desc: 'We audit and document your clients’ setups.' },
      { title: 'Resolve tickets', desc: 'Diagnose, fix and reply in your agency’s name.' },
      { title: 'Prevent repeats', desc: 'Monthly report on recurring issues and fixes.' },
    ],
    deepDive: {
      eyebrow: "GoHighLevel white label support",
      title: "An extra support team, invisible to your clients",
      paras: [
        "Most agencies don’t lose clients because of their marketing results; they lose them because support is slow. A white label support team that answers GoHighLevel tickets quickly, fixes the root cause and explains it clearly protects your retainers.",
        "We act as your agency’s support team behind the scenes. Tickets arrive through your helpdesk, email or Slack, we diagnose and fix them in your clients’ accounts, and we write client-ready replies in your voice. Common requests include broken workflows, calendar and phone issues, A2P and email deliverability, funnel changes and integration errors.",
        "Each month you get a summary of recurring issues, so you can fix problems at the source, such as a snapshot setting that causes the same ticket in every new account. See also our <a href=\"/services/ghl-support/\">GHL support</a> service for businesses, and <a href=\"/for-agencies/\">all agency partner options</a>."
      ],
    },
    fit: ['Agencies with many retained GHL clients', 'Teams losing hours to support requests', 'Agencies without a dedicated technical person', 'SaaS-mode agencies supporting subscribers'],
    notFit: ['Agencies with very few active clients', 'Requests for us to speak to clients by phone'],
    faqs: [
      { q: 'What kind of tickets do you handle?', a: 'GoHighLevel workflows and triggers, calendars, forms, funnels, email deliverability, SMS and A2P issues, phone setup, integrations and reporting.' },
      { q: 'Do you reply to clients directly?', a: 'Only in your name and through your channels, if you want that. Many agencies prefer we write the reply and their account manager sends it.' },
      { q: 'How fast do you respond?', a: 'Response targets are agreed in your plan based on your ticket volume and client expectations.' },
      { q: 'Can you support SaaS-mode subscribers?', a: 'Yes. We support sub-account users for agencies running GoHighLevel SaaS mode.' },
    ],
    related: ['ghl-support', 'ghl-expert', 'crm-automation', 'ghl-white-label-saas'],
  },

  'per-project-overflow': {
    title: 'Overflow Fulfillment for Agencies | White Label | Voxilai',
    description: 'Overflow fulfillment for agencies: one white label build, one fixed price, no retainer. GoHighLevel, websites, CRM migrations and AI agents.',
    h1: 'Per-project <span class="text-gradient-teal">overflow fulfillment</span>',
    lead: 'One build, one fixed price, no retainer. For the month you sold more than you can staff, or a project outside your team’s usual stack.',
    answer: '<strong>Per-project overflow fulfillment</strong> lets an agency hand off a single project to a white label partner at a fixed price, with no ongoing commitment. Voxilai builds it in your accounts under your brand, which makes it the lowest-risk way to test a fulfillment partner on real work.',
    facts: [
      { label: 'Pricing', value: 'Fixed per project' },
      { label: 'Commitment', value: 'None' },
      { label: 'Platforms', value: 'GHL, WP, Shopify, AI' },
      { label: 'White label', value: '100%' },
    ],
    pills: ['No retainer', 'Fixed price', 'Fast start', 'Any platform'],
    whatIs: {
      title: 'Judge us on real work, not a sales call',
      paras: [
        'Agency demand is lumpy. One month you’re quiet; the next you’ve sold three builds and a migration with the same team. Overflow fulfillment gives you extra capacity exactly when you need it and nothing when you don’t.',
        'It’s also the right shape for projects outside your usual stack: a WordPress or Shopify build, a CRM migration, or an AI voice agent your team has never built. We deliver it under your brand while your team stays focused on core work.',
      ],
    },
    included: ['Scope review and fixed quote', 'Delivery date agreed upfront', 'Build in your or your client’s account', 'Testing and QA', 'Handover notes and walkthrough', 'No ongoing commitment'],
    steps: [
      { title: 'Send one scope', desc: 'Any size, any platform we support.' },
      { title: 'Get a fixed quote', desc: 'Price and delivery date in writing.' },
      { title: 'We deliver', desc: 'Built, tested and documented under your brand.' },
      { title: 'Decide what’s next', desc: 'Another project, or move to an ongoing model.' },
    ],
    fit: ['Agencies with lumpy, seasonal demand', 'Projects outside your team’s stack', 'Agencies testing a new fulfillment partner', 'Deadlines your team can’t absorb'],
    notFit: ['Ongoing daily tasks (use a dedicated assistant)', 'Projects without an owner on your side'],
    faqs: [
      { q: 'What is overflow fulfillment?', a: 'Overflow fulfillment is outsourcing individual projects to a white label partner when your agency has more work than your team can deliver on time.' },
      { q: 'Is there a minimum commitment?', a: 'No. Each project is quoted and delivered on its own, with no retainer.' },
      { q: 'Which platforms can you deliver on?', a: 'GoHighLevel, WordPress, Shopify, Webflow, Make, Zapier, n8n, HubSpot, and AI voice and chat platforms like Vapi and Retell AI.' },
      { q: 'How quickly can you start a project?', a: 'Usually within a few days of receiving a clear scope and account access.' },
    ],
    related: ['website-design', 'crm-migration', 'ghl-migration', 'ai-voice-agents'],
  },

  'white-label-ai-agents': {
    title: 'White Label AI Voice Agents You Can Resell | Voxilai',
    description: 'White label AI voice agents and AI receptionists your agency resells as its own: custom voice AI on Vapi, Retell AI or GHL, connected to client CRMs.',
    h1: 'White label <span class="text-gradient-teal">AI voice agents & chatbots</span> for agencies',
    lead: 'Add AI receptionists, calling bots and chatbots to your offer without building a team. We build them custom, under your brand, connected to your clients’ GoHighLevel accounts.',
    answer: '<strong>White label AI agents</strong> are AI voice agents and chatbots built by a partner and sold by your agency as its own. Voxilai builds custom agents on Vapi, Retell AI and leading language models, connects them to your clients’ GoHighLevel or CRM, and supports them behind the scenes under your brand.',
    facts: [
      { label: 'Voice platforms', value: 'Vapi · Retell AI' },
      { label: 'Channels', value: 'Phone · Chat · WhatsApp' },
      { label: 'CRM', value: 'GHL connected' },
      { label: 'Branding', value: 'Yours' },
    ],
    pills: ['AI receptionists', 'Calling bots', 'Chatbots', 'WhatsApp bots'],
    whatIs: {
      title: 'Custom builds, not another template platform',
      paras: [
        'Self-serve white label AI platforms make it easy to launch a generic bot, and easy for your clients to find the same thing cheaper. Custom agents, designed around each client’s calls, calendar and CRM, are what clients actually keep paying for.',
        'We handle the hard parts: conversation design, voice and latency tuning, booking logic, CRM and GoHighLevel integration, testing on real calls and ongoing tuning. You sell it, set the price and own the relationship.',
        `Comparing a white label voice AI platform, GoHighLevel Voice AI and custom builds? Our ${link('/blog/white-label-ai-voice-agents-guide/', 'white label AI voice agents guide')} sets out the costs per minute, pricing models and margins for each.`,
      ],
    },
    included: ['Conversation design per client', 'Voice agents on Vapi or Retell AI', 'Chat and WhatsApp agents', 'GoHighLevel and CRM integration', 'Supervised pilot and tuning', 'Reusable templates for your niche'],
    steps: [
      { title: 'Pick a use case', desc: 'Receptionist, speed-to-lead, booking or support.' },
      { title: 'Build & brand', desc: 'Custom agent built under your agency’s name.' },
      { title: 'Integrate', desc: 'Connected to your client’s GHL, calendar and phone.' },
      { title: 'Launch & tune', desc: 'Pilot, tune and roll out; reuse for your next client.' },
    ],
    fit: ['GoHighLevel agencies adding AI to retainers', 'Agencies whose clients ask for AI receptionists', 'Niche agencies wanting a repeatable AI offer', 'Agencies tired of generic white label bots'],
    notFit: ['Agencies wanting the cheapest possible bot', 'Use cases requiring outbound calls without consent'],
    faqs: [
      { q: 'Can my agency resell AI voice agents under our brand?', a: 'Yes. We build the agents under your agency’s name, connect them to your clients’ systems and stay behind the scenes. You set the price and own the client relationship.' },
      { q: 'Do the AI agents work with GoHighLevel?', a: 'Yes. Our agents create contacts, book into GHL calendars, update pipelines and log call summaries in your clients’ GoHighLevel sub-accounts.' },
      { q: 'Vapi or Retell AI?', a: `We build on both and choose per use case. Read our ${link('/blog/vapi-vs-retell-ai/', 'Vapi vs Retell AI comparison')} for the trade-offs.` },
      { q: 'How are usage costs handled?', a: 'Per-minute voice and model costs run on the client’s or your accounts, so you can rebill them with your own margin.' },
      { q: 'Can we white label an AI receptionist?', a: 'Yes. AI receptionists are the most popular white label product: they answer every call 24/7, book appointments into the client’s calendar and transfer to staff, all branded as your agency’s service.' },
      { q: 'Is this a white label voice AI platform?', a: `No. Self-serve white label platforms give you a rebranded dashboard and templates. We build custom agents per client on Vapi, Retell AI or GoHighLevel Voice AI, which are harder for clients to replace with a cheaper tool. Our ${link('/blog/white-label-ai-voice-agents-guide/', 'white label AI voice agents guide')} compares the options.` },
      { q: 'How much does white label voice AI cost?', a: `It depends on call volume and complexity: voice and model usage per minute, telephony, and a setup and support fee. See the ${link('/blog/white-label-ai-voice-agents-guide/', 'cost breakdown in our guide')} or book a partner call for a fixed quote.` },
    ],
    related: ['ai-voice-agents', 'ai-receptionist', 'ai-chatbots', 'gohighlevel-ai'],
  },
};
