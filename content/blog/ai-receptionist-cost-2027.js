import { callout, link, table } from '../../scripts/lib/content-helpers.js';

export default {
  slug: 'ai-receptionist-cost-2027',
  title: 'AI Receptionist Cost in 2027: Setup, Monthly and Per-Minute Pricing',
  metaTitle: 'AI Receptionist Cost 2027: Setup, Monthly & Per Minute',
  description:
    'What an AI receptionist costs in 2027: setup fees, monthly prices and per-minute voice charges, worked examples by call volume, and the hidden costs to ask about.',
  category: 'Guides',
  tags: ['AI Calling Bots'],
  author: 'abdul-moeez',
  updated: '2026-12-05',
  date: '2026-11-27',
  keywords: [
    'AI receptionist cost',
    'AI receptionist pricing',
    'AI receptionist cost 2027',
    'AI voice agent pricing per minute',
    'how much does an AI receptionist cost',
  ],
  excerpt:
    'AI receptionist prices look confusing because they mix three charges: setup, monthly and per minute. Here is how each works, with worked examples so you can estimate your own bill.',
  takeaways: [
    'Most AI receptionists charge a one-time setup fee, a monthly price and, for voice calls, a per-minute rate.',
    'Missed-call texts and booking links usually don’t use call minutes.',
    'Your per-minute bill depends on how many calls the AI answers and how long they last.',
    'Ask about setup, minimums, extra languages, custom voices and what happens if you cancel.',
    'Compare the monthly cost with the value of the jobs you currently lose to voicemail.',
  ],
  services: ['ai-receptionist', 'ai-appointment-booking', 'ai-follow-up-system'],
  related: ['ai-receptionist-for-small-business-2027', 'is-an-ai-receptionist-worth-it', 'how-much-does-an-ai-voice-agent-cost'],
  body: `
<p>Ask three providers what an AI receptionist costs and you may get three answers that are hard to compare. That’s because most pricing mixes three different charges. Once you separate them, it’s easy to estimate your own bill.</p>

<h2>The three parts of AI receptionist pricing</h2>
<ol>
  <li><strong>Setup fee (one time):</strong> building your greeting and answers, connecting your calendar and phone, and testing.</li>
  <li><strong>Monthly price:</strong> the system running every day, including texts, booking links, reminders and reports.</li>
  <li><strong>Per-minute charge:</strong> only when an AI answers calls by voice, billed for the minutes it is on a call.</li>
</ol>
${callout('Good to know', 'Missed-call text-back and booking links normally don’t use call minutes. You only pay per minute while the AI is talking to a caller.')}

<h2>Our 2027 prices</h2>
<p>Here is what we charge, in USD, so you have real numbers to compare against. Full details are on our ${link('/pricing/', 'AI receptionist pricing page')}, and the service itself is explained on our ${link('/services/ai-receptionist/', 'AI receptionist for small business')} page.</p>
${table(
  ['Plan', 'Setup (one time)', 'Monthly', 'Voice calls'],
  [
    ['Missed-Call Rescue', '$200', '$97 per month', 'Not included'],
    ['AI Front Desk', '$497', '$297 per month', '$0.40 per minute'],
    ['Complete Growth System', 'Quoted after a short call', 'From $997 per month', '$0.40 per minute'],
  ],
  'Voxilai receptionist plans in USD'
)}

<h2>Worked examples: what voice calls cost per month</h2>
<p>With AI Front Desk, the per-minute part depends on how many calls the AI answers and how long they last. At $0.40 per minute:</p>
${table(
  ['Calls per month', 'Average length', 'Minutes', 'Per-minute cost'],
  [
    ['50 calls', '2 minutes', '100', '$40'],
    ['150 calls', '2 minutes', '300', '$120'],
    ['400 calls', '3 minutes', '1,200', '$480'],
  ],
  'Example monthly voice call costs at $0.40 per minute'
)}
<p>So a business taking 150 two-minute calls a month on AI Front Desk would pay $297 + $120 = $417 that month, after the one-time setup.</p>

<h2>Hidden costs to ask about</h2>
<ul>
  <li><strong>Minimums:</strong> do you pay for a set number of minutes even in quiet months?</li>
  <li><strong>Extra languages and custom voices:</strong> often quoted separately.</li>
  <li><strong>Phone numbers:</strong> is a number included, or extra?</li>
  <li><strong>Changes:</strong> does it cost extra to update answers, prices or hours?</li>
  <li><strong>Cancelling:</strong> what are the terms if it isn’t working for you?</li>
</ul>

<h2>AI receptionist vs a person: how the costs compare</h2>
${table(
  ['', 'AI receptionist', 'Part-time receptionist', 'Answering service'],
  [
    ['How you pay', 'Setup + monthly (+ per minute for voice)', 'Hourly wage, taxes, benefits', 'Per minute or per call, often with a minimum'],
    ['Hours covered', '24/7', 'Their shift only', '24/7'],
    ['Books into your calendar', 'Yes', 'Yes', 'Usually takes a message'],
    ['Cost in a quiet month', 'Monthly price; minutes only when used', 'Paid for the shift', 'Monthly minimum'],
  ],
  'How AI receptionist costs compare with a receptionist and an answering service'
)}
<p>For the full comparison, read ${link('/blog/ai-receptionist-vs-answering-service/', 'AI virtual receptionist vs live answering service')}.</p>

<h2>Is the cost worth it?</h2>
<p>Compare the monthly price with the jobs you currently lose. For example, if you miss 8 calls a month and an average job is worth $400, that’s $3,200 going to competitors. Estimate your own number with the ${link('/resources/lead-loss-calculator/', 'Missed Call Calculator')}, then read ${link('/blog/is-an-ai-receptionist-worth-it/', 'is an AI receptionist worth it?')}</p>
`,
  faqs: [
    { q: 'How much does an AI receptionist cost per month?', a: 'Our plans run from $97 per month (Missed-Call Rescue) to $297 per month (AI Front Desk), plus a one-time setup fee. Voice answering adds $0.40 per minute of calls the AI answers. The Complete Growth System, with a website and local search, starts at $997 per month.' },
    { q: 'How much does an AI receptionist cost per minute?', a: 'With our AI Front Desk it is $0.40 per minute, only while the AI is on a call. A two-minute call costs $0.80. Missed-call texts and booking links don’t use minutes.' },
    { q: 'Is there a setup fee?', a: 'Yes. Our one-time setup fee is $200, $497 or $697 depending on the plan. It covers building your answers, connecting your calendar and phone, and testing.' },
    { q: 'Is there a free AI receptionist?', a: 'Some apps offer free trials or limited free features, which are fine for testing but rarely book into your real calendar or hand urgent calls to you. We do not offer a free plan, but the missed-lead audit is free.' },
  ],
};
