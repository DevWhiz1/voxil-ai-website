import { callout, link, table } from '../../scripts/lib/content-helpers.js';

export default {
  slug: 'missed-call-text-message-examples',
  title: 'What Should a Missed-Call Text Say? 10 Examples for Home Service Businesses',
  metaTitle: 'Missed Call Text Message Examples for Contractors | Voxilai',
  description: 'Ten ready-to-use missed-call text messages for plumbers, HVAC, electricians and roofers, plus the rules that make customers reply instead of calling someone else.',
  category: 'Lead Generation',
  tags: ['Lead Generation'],
  date: '2026-12-18',
  video: 'missed-call-text-back',
  keywords: ['missed call text message examples', 'what should a missed call text say', 'missed call text back template', 'missed call text for contractors'],
  excerpt: 'Copy-and-adapt missed-call texts for plumbers, HVAC companies, electricians and roofers, and the five rules that get customers to reply.',
  takeaways: [
    'A missed-call text should say who you are, say sorry, and give one clear next step.',
    'Keep it under about 300 characters so it reads in one glance.',
    'Give emergencies a fast lane, such as “reply URGENT”.',
    'Send it from the number they called, straight after the missed call.',
    'Business texting in the US needs carrier registration (A2P 10DLC) to be delivered reliably.',
  ],
  services: ['ai-receptionist', 'ai-follow-up-system', 'gohighlevel-automation'],
  related: ['gohighlevel-missed-call-text-back', 'missed-call-statistics', 'how-ai-receptionists-work-for-plumbers'],
  body: `
<p>A missed-call text is the automatic message a customer gets when you can’t pick up. Done well, it keeps them talking to you instead of calling the next company on Google. Here are five rules and ten examples you can adapt for your business.</p>

<h2>Five rules for a missed-call text that gets replies</h2>
<ol>
  <li><strong>Say who you are.</strong> Use your business name in the first words.</li>
  <li><strong>Say sorry, briefly.</strong> One short line about why you missed them.</li>
  <li><strong>Give one next step.</strong> Reply with the problem, or book with a link. Not both plus a phone number plus a website.</li>
  <li><strong>Give emergencies a fast lane.</strong> “Reply URGENT” lets you call those back first.</li>
  <li><strong>Keep it short.</strong> Aim for under about 300 characters.</li>
</ol>

<h2>Examples for plumbers</h2>
<ol>
  <li>“Hi, this is [Business]. Sorry we missed your call, we’re out on a job. What do you need help with? If water is leaking right now, reply URGENT and we’ll call you back first.”</li>
  <li>“[Business] here. We missed your call but we’re on it. Book a time that suits you here: [link]. Got an emergency? Reply URGENT.”</li>
  <li>After hours: “Thanks for calling [Business]. We’re closed for the night, but if you have an active leak or sewage backup reply URGENT. Otherwise, book a morning visit here: [link].”</li>
</ol>

<h2>Examples for HVAC companies</h2>
<ol start="4">
  <li>“Hi, it’s [Business]. Sorry we missed you. Is your system not heating or cooling at all? Reply NO HEAT or NO AC and we’ll prioritise your call.”</li>
  <li>“[Business] here. We’re with a customer right now. Want to book a tune-up or a repair visit? Pick a time here: [link].”</li>
</ol>

<h2>Examples for electricians</h2>
<ol start="6">
  <li>“Hi, this is [Business]. Sorry we missed your call. If you have no power, sparking or a burning smell, reply URGENT and keep clear of the area. Otherwise, tell us what you need.”</li>
  <li>“[Business] here. Looking for a quote on a panel upgrade or EV charger? Reply with your address and we’ll get back to you today.”</li>
</ol>

<h2>Examples for roofers</h2>
<ol start="8">
  <li>“Hi, it’s [Business]. Sorry we missed you, we’re on a roof. Storm damage or a leak? Reply with your address and a photo if you can, and we’ll book your inspection.”</li>
  <li>“[Business] here. Busy day after the storm, but you’re on our list. Book your free inspection here: [link].”</li>
</ol>

<h2>A follow-up if they don’t reply</h2>
<ol start="10">
  <li>Sent a few hours later: “Hi, [Business] again. Just checking you still need help. Reply here any time, or book here: [link].”</li>
</ol>

${table(
  ['Do', 'Don’t'],
  [
    ['Use your business name', 'Send from an unknown number'],
    ['Give one clear next step', 'List every way to contact you'],
    ['Offer a fast lane for emergencies', 'Make urgent callers wait in the same queue'],
    ['Follow up once if they go quiet', 'Send marketing to people who only called once'],
  ],
  'Missed-call text do’s and don’ts'
)}

${callout('Texas plumbers', 'Texas rules require plumbing advertising to show the license number, so many plumbers add it to their texts too. See our guide to <a href="/blog/texas-plumbing-license-number-advertising/">Texas plumbing license number rules</a>.')}

<h2>Getting your texts delivered</h2>
<p>US mobile carriers require businesses that text customers to register (A2P 10DLC). Unregistered business texts can be filtered or blocked, so registration comes first. Our ${link('/plumbers/missed-call-text-back/', 'Missed-Call Rescue plan')} includes the registration, the text-back and review requests for $200 setup and $97 per month.</p>
`,
  faqs: [
    { q: 'What should a missed-call text say?', a: 'Your business name, a short apology and one clear next step, such as replying with what they need or booking with a link. Add a fast lane for emergencies, like “reply URGENT”.' },
    { q: 'How fast should a missed-call text go out?', a: 'Straight after the missed call, automatically. The sooner it arrives, the less likely the customer is to call someone else.' },
    { q: 'Do I need to register to send business texts?', a: 'Yes, in the US. Carriers require A2P 10DLC registration for business texting, and unregistered texts can be blocked.' },
    { q: 'Should the text replace calling them back?', a: 'No. It holds the customer while you get to them. Urgent replies should still get a call back first.' },
  ],
};
