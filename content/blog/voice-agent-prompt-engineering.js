import { callout, link, table } from '../../scripts/lib/content-helpers.js';

export default {
  slug: 'voice-agent-prompt-engineering',
  title: 'Voice Agent Prompt Engineering: A Practical Guide With 3 Before/After Examples',
  metaTitle: 'Voice Agent Prompt Engineering Guide + Examples | Voxilai',
  description: 'How to write prompts for AI voice agents: structure, speech-friendly tone, conversation flow, tool instructions, guardrails and hand-offs. With template.',
  category: 'AI Calling Bots',
  author: 'abdul-moeez',
  date: '2026-10-08',
  updated: '2026-12-05',
  keywords: ['voice agent prompt engineering', 'voice agent prompt', 'AI phone agent prompt', 'Vapi prompt', 'Retell AI prompt', 'system prompt for voice AI'],
  excerpt: 'Prompts for phone agents are different from chatbot prompts. Callers can’t scroll back, interrupt mid-sentence and expect short answers. Here’s how to write prompts that work out loud.',
  takeaways: [
    'Structure every prompt the same way: role, goal, tone, knowledge, flow, tools, hand-offs and rules.',
    'Write for the ear: one or two short sentences per turn, no lists, no URLs, no long numbers read in one go.',
    'Tell the agent exactly when and how to use each tool, and what to do when a tool fails.',
    'Guardrails and hand-off rules are as important as the happy path.',
    'Test with realistic, messy calls and change one thing at a time.',
  ],
  services: ['ai-voice-agents', 'vapi-ai-integration', 'retell-ai-setup', 'ai-receptionist'],
  related: ['how-to-build-an-ai-voice-agent', 'vapi-ai-review', 'retell-ai-review'],
  body: `
<p>Voice agent prompt engineering is the work of writing the instructions an AI phone agent follows on every call, so it sounds natural, stays accurate and knows when to pass the caller to a person. The system prompt is the instruction manual for your AI voice agent. It decides how the agent greets callers, what it asks, what it knows, when it books and when it hands off. Most voice agents that sound robotic, ramble or make things up have a prompt problem, not a technology problem. This guide covers how to write prompts that work on real phone calls, with three before-and-after examples.</p>

${callout('Quick answer', 'Good voice agent prompt engineering means writing for the ear: short turns, one question at a time, no lists or links read aloud. Structure the prompt into clear sections (role, goal, tone, knowledge, call flow, tools, hand-offs and rules), say exactly when each tool is used and what to do if it fails, and test with messy, realistic calls, changing one thing at a time.')}


<h2>Why voice prompts are different from chat prompts</h2>
${table(
  ['', 'Chat', 'Voice'],
  [
    ['Reply length', 'A paragraph is fine', 'One or two short sentences'],
    ['Lists and links', 'Easy to read', 'Impossible to follow by ear'],
    ['Interruptions', 'Rare', 'Constant; the agent must stop and listen'],
    ['Numbers and spellings', 'Shown exactly', 'Must be read slowly and confirmed'],
    ['Silence', 'Normal', 'Feels broken after a second or two'],
  ],
  'Chat vs voice prompt differences'
)}
<p>Everything in a voice prompt should push the agent toward short, conversational turns that end with a clear question or confirmation.</p>

<h2>The structure we use</h2>
<p>We write every production prompt in the same eight sections. Consistent structure makes prompts easier to debug and update.</p>
<ol>
  <li><strong>Role:</strong> who the agent is and which business it represents.</li>
  <li><strong>Goal:</strong> the single outcome it works toward on every call.</li>
  <li><strong>Tone and speech style:</strong> personality and rules for speaking.</li>
  <li><strong>Knowledge:</strong> the facts it may use, and what to do when it doesn’t know.</li>
  <li><strong>Conversation flow:</strong> the steps of a typical call.</li>
  <li><strong>Tools:</strong> when and how to use each one.</li>
  <li><strong>Hand-off rules:</strong> when to transfer or take a message.</li>
  <li><strong>Guardrails:</strong> what it must never do.</li>
</ol>
<p>Our free ${link('/resources/ai-agent-prompt-generator/', 'AI agent prompt generator')} produces a draft in exactly this structure from a few details about your business.</p>

<h2>1. Role and goal</h2>
<p>Be specific. “You are a helpful assistant” gives the model nothing to work with. Compare:</p>
${callout('Better', '“You are Ava, the phone receptionist for BrightSpark Plumbing in Austin, Texas. Your goal is to book the caller into the right service appointment, or take an urgent message if it is an emergency.”', '#1d8fe1')}

<h2>2. Tone and speech style</h2>
<p>Describe the personality, then add concrete speaking rules:</p>
<ul>
  <li>Speak in short sentences; never more than two before pausing.</li>
  <li>Ask one question at a time.</li>
  <li>Never read lists of more than two options; offer two times, not five.</li>
  <li>Don’t read URLs or email addresses aloud; offer to text them instead.</li>
  <li>Read phone numbers in groups and confirm them back.</li>
  <li>Use the caller’s name once you know it, but not in every sentence.</li>
</ul>

<h2>3. Knowledge and honesty</h2>
<p>List the facts the agent may use, such as services, hours, service area and price ranges, or point it to a knowledge base. Then add the most important rule in any business prompt: <strong>if the answer isn’t in your knowledge, say you don’t know and offer to take a message.</strong> Agents that guess prices or policies create real problems.</p>

<h2>4. Conversation flow</h2>
<p>Write the typical call as numbered steps, but tell the agent to adapt: skip questions already answered, and follow the caller if they jump ahead. For example: greet, understand the need, collect address and urgency, offer two available times, confirm details, explain what happens next.</p>

<h2>5. Tool instructions</h2>
<p>Tools are where agents most often go wrong. For each tool, state:</p>
<ul>
  <li><strong>When to call it:</strong> “Call check_availability only after you know the service type and the caller’s preferred day.”</li>
  <li><strong>What to say while waiting:</strong> “Say ‘Let me check that for you’ before calling the tool.”</li>
  <li><strong>How to use the result:</strong> “Offer the two earliest times returned.”</li>
  <li><strong>What to do on failure:</strong> “If the tool returns an error or no slots, apologize and offer to take a message for a callback.”</li>
</ul>

<h2>6. Hand-off rules</h2>
<p>Be explicit about when a human takes over: emergencies, safety issues, complaints, legal or medical questions, pricing exceptions and any direct request for a person. Specify the transfer number and what to say before transferring, and what to do if nobody answers.</p>

<h2>7. Guardrails</h2>
<ul>
  <li>Answer honestly if asked whether you’re an AI.</li>
  <li>Never give medical, legal or financial advice.</li>
  <li>Never collect card numbers or sensitive data without a secure process.</li>
  <li>Never promise discounts, refunds or exceptions.</li>
  <li>Stay on topic; politely redirect unrelated requests.</li>
</ul>

<h2>Three before-and-after prompt examples</h2>
<p>The prompts below are illustrative examples we wrote for this guide, not copies of client prompts. Each “before” shows a common weak pattern; each “after” applies the rules above. Recordings of each version will be added below them.</p>

<h3>Example 1: Greeting and speaking style (plumbing company)</h3>
<p><strong>Before</strong></p>
<pre><code>You are a helpful AI assistant for a plumbing company. Greet the caller
warmly, introduce the company and all of our services, and help them
with whatever they need. Be professional and thorough.</code></pre>
<p><strong>After</strong></p>
<pre><code>You are Ava, the phone receptionist for BrightSpark Plumbing in Austin.
Greeting: "BrightSpark Plumbing, this is Ava. How can I help?"
Speak in one or two short sentences, then stop and listen.
Ask one question at a time.
Never list more than two options in one turn.
If the caller interrupts, stop talking and answer what they said.</code></pre>
<p><strong>Why it is better:</strong> “thorough” and “introduce all of our services” push the agent into a long opening that callers talk over. The new version gives an exact greeting under ten words and concrete speaking rules.</p>

<h3>Example 2: Booking with a calendar tool (clinic front desk)</h3>
<p><strong>Before</strong></p>
<pre><code>Use the calendar tool to book appointments for callers.</code></pre>
<p><strong>After</strong></p>
<pre><code>Booking:
1. First confirm the visit type (new patient, check-up or follow-up)
   and the caller's preferred day.
2. Say "Let me check what we have," then call check_availability.
3. Offer the two earliest times returned. Say times as words:
   "Tuesday at two thirty," never "14:30".
4. When the caller picks one, call book_appointment, then repeat the
   day, time and their name back to confirm.
5. If check_availability fails or returns nothing, say "I can't see
   the diary right now. Can I take your number so the team can call
   you back today?" and collect name and number.
You only handle booking, rescheduling and general questions about
opening hours and location. For anything about symptoms or treatment,
offer to pass a message to the clinic team.</code></pre>
<p><strong>Why it is better:</strong> the short version leaves the agent to guess when to check the calendar, so it often calls the tool before it knows what to book, reads out every slot, or goes silent when the tool fails. The new version sets the order, the words to say while waiting and a fallback.</p>

<h3>Example 3: Emergencies and hand-off (HVAC company, after hours)</h3>
<p><strong>Before</strong></p>
<pre><code>Transfer the call to a human if needed.</code></pre>
<p><strong>After</strong></p>
<pre><code>Transfer straight away, without asking more questions, if the caller
mentions: a gas smell, carbon monoxide alarm, smoke, sparks, or no heat
with elderly people or babies in the home.
Before transferring, say: "That sounds urgent. I'm connecting you to our
on-call technician now." Then transfer to the on-call number.
If there is a gas smell, first tell the caller to leave the building
and call the gas company's emergency line from outside.
If the transfer is not answered, say: "I couldn't reach them, but I've
sent your details as urgent. They will call you back." Then send the
urgent message with name, address, phone and the problem.
Also transfer during business hours if the caller asks for a person
twice, or is upset.</code></pre>
<p><strong>Why it is better:</strong> “if needed” forces the agent to decide what counts as urgent, mid-call. The new version names the triggers, the words to say, the safety step and what happens if nobody picks up.</p>

<h2>Common prompt mistakes</h2>
${table(
  ['Mistake', 'What happens', 'Fix'],
  [
    ['Prompt is a wall of text', 'The agent ignores important rules', 'Use clear sections and short bullet rules'],
    ['No “I don’t know” rule', 'The agent invents prices or policies', 'Explicitly require it to admit gaps'],
    ['Lists read aloud', 'Callers get lost', 'Limit options to two per turn'],
    ['Vague tool instructions', 'Tools are called too early or not at all', 'Define timing, inputs and failure handling'],
    ['Long greeting', 'Callers interrupt or hang up', 'Keep it under about ten words'],
    ['Changing many things at once', 'Impossible to know what helped', 'Change one section per test round'],
  ],
  'Common voice agent prompt mistakes'
)}

<h2>Testing your prompt</h2>
<p>Run scripted calls covering the happy path, interruptions, mumbled answers, off-topic questions, angry callers and tool failures. Score each call against your goal and note exactly where it went wrong. Change one thing, re-run the same calls and compare. For more on the full build process, see ${link('/blog/how-to-build-an-ai-voice-agent/', 'how to build an AI voice agent')}, and for ready-made examples, our ${link('/resources/ai-voice-agent-scripts/', 'voice agent script templates')}.</p>

<h2>Platform notes</h2>
<p>The principles apply on every platform, but details differ. On ${link('/blog/retell-ai-review/', 'Retell AI')}, conversation-flow agents let you split long prompts into nodes, which helps with predictable calls. On ${link('/blog/vapi-ai-review/', 'Vapi')}, tools and multi-assistant setups let you keep each prompt focused on one job. In GoHighLevel, keep prompts concise and lean on your knowledge base for facts.</p>
`,
  faqs: [
    { q: 'What is voice agent prompt engineering?', a: 'It is the practice of writing and testing the instructions an AI phone agent follows: who it is, what it is trying to achieve, how it speaks, when it uses tools and when it hands the call to a person.' },
    { q: 'How is prompt engineering for voice agents different from chatbots?', a: 'Callers cannot scroll back or skim, so voice prompts need shorter turns, one question at a time, numbers read slowly, and no lists, links or email addresses read aloud.' },
    { q: 'How do I test a voice agent prompt before going live?', a: 'Run the same set of scripted test calls after every change: an easy booking, interruptions, unclear answers, an angry caller, an off-topic question and a tool failure. Change one section at a time so you know what made the difference.' },
    { q: 'Should I use one big prompt or a conversation flow for my voice agent?', a: 'Use a single prompt for open-ended calls such as general questions, and a step-by-step conversation flow when the order matters, such as booking or intake. Many production agents combine both.' },
    { q: 'How long should a voice agent prompt be?', a: 'Long enough to cover role, flow, tools, hand-offs and rules, usually a few hundred to a thousand words. Move detailed facts into a knowledge base rather than the prompt.' },
    { q: 'Should I write the prompt in first or second person?', a: 'Second person (“You are…”) is the most common and works well. Consistency matters more than the choice.' },
    { q: 'How do I stop my voice agent from talking too much?', a: 'Add explicit rules: maximum two sentences per turn, one question at a time, no lists or URLs read aloud, and end each turn with a question or confirmation.' },
    { q: 'Can I use the same prompt for chat and voice?', a: 'Use the same knowledge and rules, but adapt the speech-style section. Voice needs shorter turns and different handling of numbers, links and lists.' },
  ],
};
