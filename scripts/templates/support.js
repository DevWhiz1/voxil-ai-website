// /support/: how customers get help, and the 14-day free trial on every service.
// Facts confirmed by the owner (Dec 2026): every Voxilai service has a 14-day free trial.
// Trial terms (cost, card, limits, what happens after) are agreed on the call,
// so they are not listed here. Don't add terms the owner hasn't confirmed.
import { arrow, breadcrumbSchema, checkList, faqBlock, faqSchema, hero, page, sectionHead, stepsBlock, webPageSchema } from '../lib/ui.js';

const link = (href, text) => `<a href="${href}" class="font-semibold text-primary-700 underline underline-offset-4">${text}</a>`;
const START_URL = '/book-meeting.html?source=support-trial';

export const SUPPORT_EMAIL = 'info@voxilai.tech';

// Services covered by the trial, linked to their pages.
const TRIAL_SERVICES = [
  ['/services/ai-receptionist/', 'AI receptionist', 'answers calls, texts back missed calls and books jobs'],
  ['/services/ai-chatbot-developer/', 'Website chatbot', 'replies to website visitors and books them in'],
  ['/services/ghl-setup/', 'CRM and follow-up (GoHighLevel)', 'saves every lead and follows up until they book'],
  ['/services/ai-follow-up-system/', 'AI lead follow-up', 'replies to new leads in seconds by text and email'],
  ['/services/ai-voice-agents/', 'AI voice agents', 'answers and returns calls in a natural voice'],
  ['/services/whatsapp-automation/', 'WhatsApp assistant', 'answers and books customers on WhatsApp'],
  ['/services/website-design/', 'Website', 'a fast site built to turn visitors into calls'],
  ['/services/seo-paid-ads/', 'Local search and Google Maps', 'helps customers in your area find you first'],
];

export const renderSupport = () => {
  const path = '/support/';
  const crumbs = [
    { name: 'Home', url: '/' },
    { name: 'Support', url: path },
  ];
  const title = 'Support and 14-Day Trial on Every Service | Voxilai';
  const description = 'Every Voxilai service comes with a 14-day free trial, so you can test it on your own business first. See how the trial works and how to reach our support team.';

  // Only confirmed facts go in the FAQ (and its schema).
  const faqs = [
    { q: 'Does Voxilai offer a trial?', a: 'Yes. Every Voxilai service comes with a 14-day free trial, so you can test it on your own business before you commit. Book a call or email us to start.' },
    { q: 'Which services have a 14-day free trial?', a: 'All of them: the AI receptionist, website chatbot, CRM and follow-up, AI lead follow-up, AI voice agents, WhatsApp assistant, websites, and local search and Google Maps.' },
    { q: 'How do I start my trial?', a: `Book a free call at voxilai.tech/book-meeting.html, or email ${SUPPORT_EMAIL} if you would rather write. We agree what to test, set it up, and your 14 days start.` },
    { q: 'How do I get help if something is wrong?', a: `Email ${SUPPORT_EMAIL} or book a call at voxilai.tech/book-meeting.html. You talk to the people who built your system, not a ticket queue.` },
    { q: 'Can I get support in writing instead of on the phone?', a: `Yes. You can do everything by email, including starting a trial, asking questions and getting answers in writing. Live captions are available on video calls when you ask.` },
  ];

  const body = `
    ${hero({
      crumbs,
      eyebrowText: 'Support',
      h1: 'Try any service free for 14 days. <span class="text-gradient-teal">Get help from real people.</span>',
      lead: 'Every Voxilai service comes with a 14-day free trial, so you can see it working on your own business before you commit. When you need help, you talk to the team that built your system.',
      answer: `<strong>Every Voxilai service has a 14-day free trial</strong>: AI receptionist, chatbot, CRM and follow-up, voice agents, WhatsApp, websites and local search. For help, email <a href="mailto:${SUPPORT_EMAIL}">${SUPPORT_EMAIL}</a> or book a call.`,
      answerLabel: 'Quick answer',
      facts: [
        { label: 'Trial', value: '14 days' },
        { label: 'Covers', value: 'Every service' },
        { label: 'Email', value: SUPPORT_EMAIL },
      ],
      primary: 'Start your 14-day free trial',
      primaryHref: START_URL,
      primaryCta: 'support_hero',
      secondary: { label: 'Get help now', href: '#help' },
    })}

    <section class="section-base section-pad section-seam" id="trial">
      <div class="main-container relative z-10">
        <div class="mx-auto max-w-4xl">
          ${sectionHead({ eyebrowText: '14-day free trial', title: 'Every service, tested on your business first', lead: 'Pick one service or the full system. We set it up for your business, and you use it for 14 days before you decide.' })}
          <ul data-reveal class="support-services">
            ${TRIAL_SERVICES.map(([href, name, what]) => `<li><a href="${href}"><strong>${name}</strong><span>${what}</span></a></li>`).join('\n            ')}
          </ul>
        </div>
      </div>
    </section>

    <section class="section-soft section-pad section-seam" id="how-the-trial-works">
      <div class="main-container relative z-10">
        ${sectionHead({ eyebrowText: 'How it works', title: 'How the 14-day free trial works' })}
        ${stepsBlock({
          steps: [
            { title: 'Tell us what to test', desc: 'Book a short call, or email us if you prefer writing. We agree which service to try and what a good result looks like.' },
            { title: 'We set it up', desc: 'We build it for your business, using your services, prices and hours, and test it before it goes live.' },
            { title: 'Use it for 14 days', desc: 'It runs on your real calls, messages and leads. We watch it and fix anything that needs changing.' },
            { title: 'You decide', desc: 'At the end of the 14 days we review the results with you, and you choose whether to keep it. If you don’t keep it, you pay nothing.' },
          ],
        })}
      </div>
    </section>


    <section class="section-base section-pad section-seam" id="satisfaction">
      <div class="main-container relative z-10">
        <div class="mx-auto max-w-4xl">
          ${sectionHead({ eyebrowText: 'Our promise', title: 'Client satisfaction is our priority', lead: 'We would rather earn your business than lock you in. That is why every service starts with a 14-day free trial.' })}
          <div class="grid gap-4 md:grid-cols-3">
            <div data-reveal class="glass-card glass-card-topline" style="--accent: #0769b4">
              <h3 class="text-heading-6 font-semibold text-secondary">See it work first</h3>
              <p class="text-tagline-2 mt-2 text-secondary/65">Test any service on your own calls, messages and leads for 14 days before you decide.</p>
            </div>
            <div data-reveal class="glass-card glass-card-topline" style="--accent: #0769b4">
              <h3 class="text-heading-6 font-semibold text-secondary">We fix it fast</h3>
              <p class="text-tagline-2 mt-2 text-secondary/65">If something isn't right during your trial, tell us and we change it. You never have to fix it yourself.</p>
            </div>
            <div data-reveal class="glass-card glass-card-topline" style="--accent: #0284c7">
              <h3 class="text-heading-6 font-semibold text-secondary">Real people, not tickets</h3>
              <p class="text-tagline-2 mt-2 text-secondary/65">You talk to the team that built your system, by email, form or a call.</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="section-soft section-pad section-seam" id="help">
      <div class="main-container relative z-10">
        <div class="mx-auto max-w-4xl">
          ${sectionHead({ eyebrowText: 'Get help', title: 'How to reach support', lead: 'You talk to the people who built your system, not a ticket queue.' })}
          <div class="grid gap-4 md:grid-cols-3">
            <div data-reveal class="glass-card">
              <h3 class="text-heading-6 font-semibold text-secondary">Email</h3>
              <p class="text-tagline-2 mt-2 text-secondary/65"><a class="font-semibold text-primary-700 underline underline-offset-4" href="mailto:${SUPPORT_EMAIL}">${SUPPORT_EMAIL}</a>. Best for questions, changes and anything you want in writing.</p>
            </div>
            <div data-reveal class="glass-card">
              <h3 class="text-heading-6 font-semibold text-secondary">Contact page</h3>
              <p class="text-tagline-2 mt-2 text-secondary/65">See all the ways to reach us on the <a class="font-semibold text-primary-700 underline underline-offset-4" href="/contact.html">contact page</a>.</p>
            </div>
            <div data-reveal class="glass-card">
              <h3 class="text-heading-6 font-semibold text-secondary">Call with the team</h3>
              <p class="text-tagline-2 mt-2 text-secondary/65"><a class="font-semibold text-primary-700 underline underline-offset-4" href="/book-meeting.html">Book a time</a> to talk it through. Live captions on request.</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="section-base section-pad section-seam" id="written">
      <div class="main-container relative z-10">
        <div class="mx-auto max-w-3xl">
          ${sectionHead({ eyebrowText: 'Prefer writing?', title: 'Everything can be done in writing' })}
          <div data-reveal>${checkList([
            'Start your trial by email, without a phone call',
            'Get answers and updates in writing',
            'Live captions on video calls when you ask',
            `Email ${link('mailto:' + SUPPORT_EMAIL, SUPPORT_EMAIL)} any time`,
          ])}</div>
        </div>
      </div>
    </section>

    ${faqBlock({ faqs })}

    <section class="section-soft section-pad section-seam">
      <div class="main-container relative z-10 text-center">
        <h2 data-reveal class="text-heading-5 sm:text-heading-4 font-semibold tracking-tight text-secondary">Ready to test it on your business?</h2>
        <div data-reveal class="mt-8 flex flex-wrap justify-center gap-3">
          <a href="${START_URL}" class="cta cta-lg cta-coral" data-cta="support_bottom">Start your 14-day free trial${arrow()}</a>
          <a href="mailto:${SUPPORT_EMAIL}" class="cta cta-lg cta-ghost">Email us instead</a>
        </div>
      </div>
    </section>`;

  return page({
    path,
    title,
    description,
    body,
    sharedCta: false,
    schema: [webPageSchema({ path, title, description }), breadcrumbSchema(crumbs), faqSchema(faqs)],
  });
};
