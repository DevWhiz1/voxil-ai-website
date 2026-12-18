import { callout, link, table } from '../../scripts/lib/content-helpers.js';

// Rule text checked against 22 TAC §367.10 (LII copy, amended eff. 2020-08-16) on 2026-12-18.
// Not legal advice: the post says so and points readers to TSBPE.
export default {
  slug: 'texas-plumbing-license-number-advertising',
  title: 'Texas Plumbing License Number Rules: Ads, Websites, Trucks and Invoices',
  metaTitle: 'Texas Plumbing License Number Advertising Rules | Voxilai',
  description: 'Where Texas plumbing companies must show the RMP license number under 22 TAC §367.10: ads and websites, service vehicles, and proposals and invoices.',
  category: 'Industry Guides',
  tags: ['Lead Generation'],
  date: '2026-12-18',
  keywords: ['texas plumbing license number advertising', 'tsbpe advertising rules', '22 tac 367.10', 'plumbing license number on website texas', 'plumber truck license number texas'],
  excerpt: 'Texas requires plumbing companies to show the Responsible Master Plumber’s license number on ads, trucks and invoices. Here is what 22 TAC §367.10 says, in plain English.',
  takeaways: [
    'Texas rule 22 TAC §367.10 requires plumbing ads to state the RMP of record’s license number, regardless of the type of media.',
    'That includes websites, business cards, flyers and coupons; a few ad types are exempt.',
    'Service vehicles need the company name and the RMP license number on both sides, in letters at least two inches high.',
    'The first page of every proposal, invoice or contract needs the RMP’s name and number and the TSBPE disclosure in at least 12-point font.',
    'The simplest fix for websites is the footer, so the number shows on every page.',
  ],
  services: ['website-design', 'seo-paid-ads', 'ai-receptionist'],
  related: ['missed-call-statistics', 'get-recommended-by-chatgpt'],
  body: `
<p>If you run a plumbing company in Texas, the license number of your Responsible Master Plumber (RMP) has to appear in more places than most owners realise. The rule is <strong>22 TAC §367.10</strong>, from the Texas State Board of Plumbing Examiners (TSBPE). Here is what it requires, in plain English.</p>
${callout('Not legal advice', 'This is a plain-English summary of the rule as published, checked in December 2026. Rules change, so confirm the current wording with the <a href="https://tsbpe.texas.gov/">Texas State Board of Plumbing Examiners</a> before you rely on it.')}

<h2>1. Advertising, including your website</h2>
<p>The rule says advertisements by a plumbing company that are designed to solicit plumbing business must “state the license number of the RMP of record, regardless of the type of media used.” It names business cards, flyers, referral coupons and other handouts. A website that promotes your plumbing services is advertising, so the number belongs there too.</p>
<p>There are a few exemptions, including:</p>
<ul>
  <li>Ads with no visual part, such as radio or phone calls, if the business says it complies with state licensing and the number is available on request</li>
  <li>Nationally placed or interstate TV ads, and certain franchisor internet ads, if license numbers are available on request</li>
  <li>Promotional items of small value, such as caps, T-shirts and uniforms</li>
  <li>Signs on or next to your permanent business location</li>
  <li>Third-party directory listings you don’t control and don’t promote</li>
</ul>

<h2>2. Service vehicles</h2>
<p>Every service vehicle used for the company’s plumbing work needs the company name and the RMP’s license number on <strong>both sides</strong>. The number must start with “M”, “MPL” or “RMP”, be on the body of the vehicle, in a contrasting colour, and be <strong>at least two inches high</strong>.</p>

<h2>3. Proposals, invoices and contracts</h2>
<p>The first page of every written or electronic proposal, invoice or contract for plumbing work must show, in <strong>at least 12-point font</strong>:</p>
<ol>
  <li>The RMP of record’s first and last name</li>
  <li>The RMP’s license number</li>
  <li>The phrase “regulated by the Texas State Board of Plumbing Examiners”</li>
  <li>The Board’s mailing address, phone number and website</li>
</ol>
<p>The rule defines these documents broadly: written estimates, service and billing invoices, receipts and any document that sets the scope or cost of work count.</p>

<h2>Quick checklist</h2>
${table(
  ['Where', 'What to show', 'How to fix it fast'],
  [
    ['Website', 'RMP license number', 'Add it to the footer so it is on every page'],
    ['Business cards, flyers, coupons', 'RMP license number', 'Update the print template once'],
    ['Google Ads and social ads', 'RMP license number where the ad format allows it', 'Add it to the ad text or landing page'],
    ['Service vehicles', 'Company name and number (M, MPL or RMP), both sides, 2 inches or taller', 'Update vehicle lettering'],
    ['Proposals and invoices', 'RMP name and number, TSBPE phrase and contact details, 12-point font', 'Update your job software template'],
  ],
  'Where Texas plumbing companies show the RMP license number'
)}
<p>If you send texts to customers, such as ${link('/plumbers/missed-call-text-back/', 'missed-call text-back')} messages, adding the license number keeps them consistent with your other advertising.</p>

<h2>Make it part of your website build</h2>
<p>Most of this is a one-time fix. On every ${link('/plumbers/websites/', 'plumbing website we build')}, the license line goes in the footer so it shows on every page, and our free ${link('/free-audit/', 'missed-call and visibility audit')} checks whether your current site shows it.</p>
`,
  faqs: [
    { q: 'Does my Texas plumbing license number have to be on my website?', a: 'Texas rule 22 TAC §367.10 requires plumbing advertisements to state the RMP of record’s license number regardless of the type of media, so a website that promotes your services should show it. The footer is the simplest place.' },
    { q: 'What has to be on a Texas plumbing truck?', a: 'The company name and the RMP’s license number, preceded by M, MPL or RMP, on both sides of the vehicle, in a contrasting colour and at least two inches high.' },
    { q: 'What must a Texas plumbing invoice include?', a: 'On the first page, in at least 12-point font: the RMP’s first and last name, license number, the phrase “regulated by the Texas State Board of Plumbing Examiners” and the Board’s mailing address, phone number and website.' },
    { q: 'Are any ads exempt?', a: 'Yes, a few: ads with no visual part when licensing compliance is stated and the number is available on request, certain national TV and franchisor ads, small promotional items, signs at your business location and third-party listings you don’t control.' },
  ],
};
