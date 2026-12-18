import { callout, link, table } from '../../scripts/lib/content-helpers.js';

export default {
  slug: 'how-ai-receptionists-work-for-plumbers',
  title: 'How AI Receptionists Work for Plumbing Calls, Step by Step',
  metaTitle: 'How Do AI Receptionists Work? A Plumber’s Guide | Voxilai',
  description: 'How an AI receptionist answers a plumbing call: picking up, asking the right questions, spotting emergencies, booking the job and texting a confirmation.',
  category: 'AI Calling Bots',
  tags: ['AI Calling Bots'],
  date: '2026-12-18',
  video: 'ai-receptionist-ghl',
  keywords: ['how do ai receptionists work', 'ai receptionist for plumbers', 'ai answering service plumbing', 'ai phone answering for plumbers'],
  excerpt: 'What actually happens when an AI receptionist answers a plumbing call, from the first ring to the text confirmation, and where it hands off to a person.',
  takeaways: [
    'An AI receptionist answers your business line, understands what the caller says and replies in a natural voice.',
    'For plumbers it follows a set call flow: answer, ask, sort urgent from routine, book or transfer, confirm by text.',
    'You decide what counts as an emergency, and those calls go straight to your on-call phone.',
    'It books into your calendar and sends you a summary of every call.',
    'It works best when someone keeps reading the calls and improving the answers.',
  ],
  services: ['ai-receptionist', 'ai-voice-agents', 'ai-follow-up-system'],
  related: ['missed-call-statistics', 'gohighlevel-missed-call-text-back'],
  body: `
<p>An AI receptionist is software that answers your business phone, understands what the caller says and talks back in a natural voice. For a plumbing company, it is set up to do one job well: turn a ringing phone into a booked job, and get real emergencies to a person fast. Here is how it works, step by step.</p>

<h2>Step 1: It answers straight away</h2>
<p>Calls reach the AI either directly or when your team can’t pick up, such as after hours or when the line is busy. It answers in your business name on the first ring, and because it is software, it can take several calls at once. That matters on the nights when everyone in town has a burst pipe.</p>

<h2>Step 2: It asks the questions you would ask</h2>
<p>During setup we write down the questions your best office person asks: what is wrong, the address, whether water is leaking now, whether it is a home or a business, and the best number to call back. The AI asks them in a natural conversation and writes down the answers.</p>

<h2>Step 3: It sorts emergencies from routine jobs</h2>
<p>You choose what counts as urgent. Typical plumbing examples:</p>
${table(
  ['Call', 'Usually treated as', 'What the AI does'],
  [
    ['Burst pipe or active leak', 'Emergency', 'Transfers to your on-call phone or texts you the address and summary'],
    ['Sewage backup', 'Emergency', 'Same as above'],
    ['No hot water', 'Urgent or next available, your choice', 'Books the first open slot or flags it'],
    ['Slow drain, dripping tap', 'Routine', 'Books a visit'],
    ['Quote for a water heater or repipe', 'Estimate', 'Collects details and books an estimate visit'],
  ],
  'How an AI receptionist sorts common plumbing calls'
)}

<h2>Step 4: It books the job or hands it over</h2>
<p>For routine work, the AI checks your calendar and books a time that suits the caller. For emergencies, it follows your rules: a live transfer to the on-call plumber, or an instant text with the details. If a caller asks for a person, it can pass them to you.</p>

<h2>Step 5: Everyone gets a confirmation</h2>
<p>The customer gets a text confirming the booking. You get a short summary of the call with the details, so nobody has to listen to a recording to know what is going on.</p>

${callout('What it doesn’t do', 'It doesn’t quote prices unless you want it to, it doesn’t replace your job software, and it isn’t perfect on day one. The answers get better when someone reads the call summaries and fixes what it got wrong.')}

<h2>Where missed-call text-back fits</h2>
<p>If a call is still missed, for example the caller hangs up before the AI answers, ${link('/plumbers/missed-call-text-back/', 'missed-call text-back')} sends them a text so they hear from you first.</p>

<h2>Want to hear one?</h2>
<p>The quickest way to judge an AI receptionist is to listen to it handle a plumbing call. Watch the build in the video above, read about our ${link('/plumbers/ai-receptionist/', 'AI receptionist for plumbers')}, or ${link('/demo/', 'book a live demo')}.</p>
`,
  faqs: [
    { q: 'How does an AI receptionist work?', a: 'It answers your business phone, understands what the caller says, asks set questions, then books the job, transfers urgent calls or takes a message, and sends a text confirmation and a call summary.' },
    { q: 'Can an AI receptionist handle emergency plumbing calls?', a: 'Yes. You decide what counts as urgent, such as active leaks or sewage backups, and those calls are transferred to your on-call phone or sent to you straight away with the address and a summary.' },
    { q: 'Will customers know it is an AI?', a: 'It speaks naturally in your business name. You can also have it say that it is your virtual assistant. Callers who want a person can be passed to you.' },
    { q: 'How long does it take to set up?', a: 'With Voxilai, AI Front Desk is live in 10 business days, and every plan starts with a 14-day free trial.' },
  ],
};
