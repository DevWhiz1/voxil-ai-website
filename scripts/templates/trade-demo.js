// Trade-page sections from the audit plan (Dec 18 2026): a sample call
// transcript (clearly labeled as a demo with a test caller) and an "emergency
// rules you control" table. Every trade gets its own calls and triggers.
import { dataTable, sectionHead } from '../lib/ui.js';

export const TRADE_DEMOS = {
  plumbers: {
    business: 'Sample Plumbing Co.',
    title: 'A leaking water heater at 9 p.m.',
    lines: [
      ['ai', 'Thanks for calling Sample Plumbing Co. I’m the AI assistant. What’s going on?'],
      ['caller', 'My water heater is leaking all over the garage floor.'],
      ['ai', 'Sorry to hear that. Is water still running right now, and can you reach the shutoff valve on the cold line above the heater?'],
      ['caller', 'It’s dripping steadily. I can see the valve.'],
      ['ai', 'Turn that valve clockwise until it stops, and switch the heater off. What’s the service address?'],
      ['caller', '412 Pine Street.'],
      ['ai', 'Thanks. I’m alerting our on-call plumber now. They’ll call you back within a few minutes to confirm the visit.'],
    ],
    owner: 'URGENT. Water heater leaking, 412 Pine St. Caller shut off the cold supply. Callback requested now.',
    rules: [
      ['Active flooding or a burst pipe', 'Walks the caller to the main shutoff', 'Calls and texts your on-call plumber'],
      ['Sewage backing up', 'Tells the caller to stop running water', 'Calls and texts your on-call plumber'],
      ['No water at all', 'Takes the address and how long it has been off', 'Texts the on-call plumber, books first slot'],
      ['Gas smell', 'Tells them to leave and call the gas company or 911 from outside', 'Calls your on-call phone right away'],
    ],
  },
  hvac: {
    business: 'Sample Heating & Air',
    title: 'No heat at 2 a.m.',
    lines: [
      ['ai', 'Thanks for calling Sample Heating & Air. I’m the AI assistant. How can I help?'],
      ['caller', 'Our furnace stopped and the house is getting cold. My mother lives with us.'],
      ['ai', 'I’m sorry. Is the thermostat set to heat, and is anyone in the home unwell or elderly?'],
      ['caller', 'Yes it’s on heat, and my mother is 84.'],
      ['ai', 'Thank you. Do you have a carbon monoxide alarm sounding, or smell gas?'],
      ['caller', 'No, nothing like that.'],
      ['ai', 'Understood. I’m flagging this as urgent for our on-call technician, who will call you back shortly. What’s the address?'],
    ],
    owner: 'URGENT. No heat, elderly occupant, no CO alarm or gas smell. Callback requested now.',
    rules: [
      ['No heat with a vulnerable occupant', 'Asks about age and health, checks thermostat basics', 'Calls your on-call technician'],
      ['No cooling during extreme heat', 'Asks who is home and how hot it is inside', 'Texts the on-call tech, books first slot'],
      ['Carbon monoxide alarm sounding', 'Tells them to get everyone outside and call 911', 'Calls your on-call phone right away'],
      ['Gas smell', 'Tells them to leave and call the gas company or 911 from outside', 'Calls your on-call phone right away'],
    ],
  },
  electricians: {
    business: 'Sample Electric',
    title: 'Half the house lost power',
    lines: [
      ['ai', 'Thanks for calling Sample Electric. I’m the AI assistant. What’s happening?'],
      ['caller', 'Half our outlets stopped working after a pop in the kitchen.'],
      ['ai', 'Do you smell burning or see smoke or scorch marks anywhere?'],
      ['caller', 'No smell, nothing visible.'],
      ['ai', 'Good. Please don’t reset the breaker more than once. Is anything essential, like a fridge or medical device, without power?'],
      ['caller', 'Just the fridge.'],
      ['ai', 'I can book an electrician for 8:00 AM tomorrow, or flag it for a callback tonight. Which would you prefer?'],
    ],
    owner: 'Partial outage after a pop in the kitchen. No burning smell. Fridge out. Booked tomorrow 8:00 AM.',
    rules: [
      ['Burning smell or smoke', 'Tells them to leave and call 911 if there is smoke', 'Calls your on-call electrician'],
      ['Sparking outlet or panel', 'Tells them not to touch it and to stay clear', 'Calls your on-call electrician'],
      ['Downed or damaged service line', 'Tells them to stay away and call the utility', 'Texts you, books a follow-up visit'],
      ['Full power loss', 'Asks if neighbors have power, checks for medical needs', 'Texts the on-call electrician'],
    ],
  },
  roofers: {
    business: 'Sample Roofing',
    title: 'A leak during a storm',
    lines: [
      ['ai', 'Thanks for calling Sample Roofing. I’m the AI assistant. How can I help?'],
      ['caller', 'Water is coming through the bedroom ceiling since the storm started.'],
      ['ai', 'Sorry about that. Is the ceiling sagging, or is water near any lights or outlets?'],
      ['caller', 'It’s dripping, not sagging. No lights there.'],
      ['ai', 'Put a bucket under it and move anything valuable. Is it safe to stay in the room?'],
      ['caller', 'Yes.'],
      ['ai', 'I’ll book an inspection for tomorrow at 9:00 AM and flag it for a tarp if needed. What’s the address?'],
    ],
    owner: 'Storm leak, bedroom ceiling, dripping, not sagging. Inspection booked tomorrow 9:00 AM, possible tarp.',
    rules: [
      ['Active leak during a storm', 'Checks for sagging ceilings and water near electrics', 'Texts your crew lead, books first inspection'],
      ['Tree or debris on the roof', 'Tells them to stay out of rooms under the damage', 'Calls your on-call phone'],
      ['Hail or wind damage after a storm', 'Takes the address and what they can see from the ground', 'Books an inspection, adds to the storm list'],
      ['Insurance adjuster visit', 'Books the inspection to match the adjuster’s time', 'Texts you the appointment'],
    ],
  },
};

export const tradeDemoSections = (key, accent = '#0769b4') => {
  const d = TRADE_DEMOS[key];
  if (!d) return '';
  return `
    <section class="section-soft section-pad section-seam" id="sample-call">
      <div class="main-container relative z-10">
        <div class="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
          <div>
            ${sectionHead({ eyebrowText: 'Sample call', dot: accent, title: d.title, lead: `A demo call with a test caller to ${d.business}, a sample business. Your version uses your prices, service area and rules.` })}
            <ol data-reveal class="transcript" aria-label="Demo call transcript">
              ${d.lines.map(([who, text]) => `<li class="transcript__line transcript__line--${who}"><span class="transcript__who">${who === 'ai' ? 'AI' : 'Caller'}</span><p>${text}</p></li>`).join('')}
            </ol>
          </div>
          <div class="lg:pt-24">
            <div data-reveal class="owner-sms">
              <p class="owner-sms__label">Text you get on your phone</p>
              <p class="owner-sms__bubble">${d.owner}</p>
              <p class="owner-sms__note">Sent the moment the call ends. The full conversation is saved in your CRM.</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="section-base section-pad section-seam" id="emergency-rules">
      <div class="main-container relative z-10">
        <div class="mx-auto max-w-5xl">
          ${sectionHead({ eyebrowText: 'You stay in control', dot: accent, title: 'Emergency rules you set', lead: 'You decide what counts as an emergency and who gets woken up. These are common starting points. The AI never diagnoses danger; it gives basic safety steps and gets a person involved.' })}
          ${dataTable({ caption: 'Example emergency rules', head: ['Trigger', 'What the AI does', 'Who gets alerted'], rows: d.rules })}
        </div>
      </div>
    </section>`;
};
