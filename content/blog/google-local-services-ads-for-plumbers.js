import { callout, link, table } from '../../scripts/lib/content-helpers.js';

// LSA cost figures are SearchLight Digital's (Feb 2026, 230 plumbing accounts),
// as gathered in the Dec 2026 playbook research. Credited by name in the text.
export default {
  slug: 'google-local-services-ads-for-plumbers',
  title: 'Google Local Services Ads for Plumbers: What a Lead Really Costs',
  metaTitle: 'Local Services Ads for Plumbers: Cost per Lead | Voxilai',
  description: 'How Google Local Services Ads work for plumbers, what a plumbing lead costs, how to dispute bad leads and why answering every lead decides your return.',
  category: 'Lead Generation',
  tags: ['Lead Generation'],
  date: '2026-12-18',
  keywords: ['local services ads for plumbers', 'lsa cost per lead plumbing', 'google local services ads plumbers', 'google guaranteed plumber'],
  excerpt: 'Local Services Ads charge plumbers per lead, not per click. Here is what a lead costs, how to keep the cost down, and why the phone decides whether it pays off.',
  takeaways: [
    'Local Services Ads (LSA) show at the top of Google with a verification badge, and you pay per lead instead of per click.',
    'SearchLight Digital’s February 2026 data put plumbing LSA leads at about $57 each, with a 44.5% book rate and a $1,714 average ticket.',
    'A later sample put plumbing at $69.26 per lead by May 2026, so budget for change.',
    'You can dispute some leads that don’t qualify, such as wrong services or areas.',
    'An unanswered LSA call is a lead you paid for and lost, so answering every call matters most.',
  ],
  services: ['seo-paid-ads', 'ai-receptionist', 'ai-follow-up-system'],
  related: ['missed-call-statistics', 'how-ai-receptionists-work-for-plumbers'],
  body: `
<p>Google Local Services Ads (LSA) sit at the very top of Google’s results for searches like “plumber near me”. Instead of paying for every click, you pay when a customer contacts you. For plumbers, that makes them one of the most direct ways to buy calls. Here is what they cost and how to make them pay.</p>

<h2>How Local Services Ads work</h2>
<ol>
  <li>You set up a profile with your services, areas, hours and budget.</li>
  <li>Google checks your business, including license and insurance, before your ads run.</li>
  <li>Your ad shows with a verification badge, your reviews and a call button.</li>
  <li>You pay when a customer calls or messages you through the ad.</li>
</ol>

<h2>What a plumbing lead costs</h2>
<p>SearchLight Digital looked at 230 plumbing accounts in February 2026 and found:</p>
${table(
  ['Measure', 'Plumbing, February 2026'],
  [
    ['Average cost per lead', 'About $57'],
    ['Leads that became bookings', '44.5%'],
    ['Average ticket', '$1,714'],
  ],
  'Plumbing Local Services Ads benchmarks, SearchLight Digital, February 2026'
)}
<p>A later sample put plumbing at <strong>$69.26 per lead by May 2026</strong>. Your own cost depends on your area, the season, your reviews and how many plumbers are bidding near you.</p>
${callout('The quick maths', 'At about $57 a lead and a 44.5% book rate, each booked job costs roughly $128 in ad spend. With an average ticket of $1,714, that is why plumbers like LSA, as long as the leads actually get answered.')}

<h2>Four ways to get more from LSA</h2>
<ol>
  <li><strong>Answer every lead.</strong> You pay for the call whether or not you pick up. An ${link('/plumbers/ai-receptionist/', 'AI receptionist')} answers day and night, and ${link('/plumbers/missed-call-text-back/', 'missed-call text-back')} catches the rest.</li>
  <li><strong>Get more reviews.</strong> Reviews appear on your ad and affect how often it shows. Ask every customer after every job.</li>
  <li><strong>Dispute bad leads.</strong> Google lets advertisers dispute certain leads that don’t qualify, such as the wrong service or an area you don’t cover.</li>
  <li><strong>Match your hours to your answering.</strong> Showing ads at night only pays if someone, or something, answers at night.</li>
</ol>

<h2>LSA or Google Search ads?</h2>
<p>Many plumbers start with LSA and add Search ads for emergency and high-value jobs like water heater replacement. Search ads charge per click, so landing pages and call answering matter even more. See how we run both on our ${link('/plumbers/google-ads-lsa/', 'Google Ads and LSA for plumbers')} page.</p>
`,
  faqs: [
    { q: 'How much does a Local Services Ads lead cost for plumbers?', a: 'SearchLight Digital’s February 2026 data put plumbing leads at about $57 each, and a later sample at $69.26 per lead by May 2026. Your cost depends on area, season and competition.' },
    { q: 'Are Local Services Ads worth it for plumbers?', a: 'For many plumbers, yes, because you pay per lead and the average plumbing ticket is far higher than the lead cost. They only pay off if every lead is answered quickly.' },
    { q: 'Can I get money back for bad LSA leads?', a: 'Google lets advertisers dispute certain leads that don’t qualify, such as wrong services or areas. Review your leads regularly and dispute the ones that qualify.' },
    { q: 'Do I need reviews to run Local Services Ads?', a: 'Reviews show on your ad and help it perform, so the more genuine reviews you have, the better. Ask every customer after every job.' },
  ],
};
