// Voxilai YouTube Shorts embedded on the site (https://www.youtube.com/@voxilai).
// Titles are rewritten for search (no hashtags); descriptions come from the
// YouTube descriptions. uploadDate and duration are taken from YouTube.
// Every video is a real build recorded on screen; `steps` lists what it shows,
// taken from the YouTube description, and is printed under single embeds.
// Reference a video by key: heroVideo: { key }, post.video, industry videos.
export const VIDEOS = {
  'ai-receptionist-ghl': {
    id: 'CcyG2uvJQTk',
    title: 'How to Build an AI Receptionist in GoHighLevel That Never Misses a Call',
    short: 'AI receptionist that books calls 24/7',
    description:
      'Step by step: build an AI receptionist in GoHighLevel Voice AI. Pick a natural voice, add appointment booking, connect your calendar and send an SMS confirmation. It answers every call 24/7, books the job into your calendar and texts the caller a confirmation.',
    uploadDate: '2026-12-06T01:08:42-08:00',
    duration: 'PT50S',
    steps: [
      "Open Voice AI in GoHighLevel",
      "Create a custom agent",
      "Pick a natural voice and write the welcome message",
      "Add the appointment booking action",
      "Connect the calendar",
      "Add an SMS confirmation for the caller",
      "Publish, so it answers every call 24/7",
    ],
    href: '/services/ai-receptionist/',
  },
  'missed-call-text-back': {
    id: 'Kc-peIGjHcs',
    title: 'Missed Call Text Back in GoHighLevel, Step by Step',
    short: 'Text back every missed call in seconds',
    description:
      'Most callers don’t leave a voicemail, they call a competitor. This GoHighLevel setup texts every missed caller back in seconds, tags the contact, and either creates an opportunity or alerts the owner to call back. Ideal for HVAC, plumbing, roofing, clinics, med spas and home service businesses.',
    uploadDate: '2026-12-07T08:58:38-08:00',
    duration: 'PT52S',
    steps: [
      "Create a new automation from scratch",
      "Trigger it from call details",
      "Only act on calls that were busy, unanswered or cancelled",
      "Send an instant text back to the caller",
      "Tag the contact as a missed call",
      "Wait until the contact replies",
      "Create a sales opportunity, or alert the owner to call back",
    ],
    href: '/blog/gohighlevel-missed-call-text-back/',
  },
  'conversation-ai-booking': {
    id: 'y6zK5b1Fe5M',
    title: 'GoHighLevel Conversation AI That Books Your Leads While You Sleep',
    short: 'AI that replies to leads and books them 24/7',
    description:
      'GoHighLevel Conversation AI replies on SMS, Facebook, Instagram and website chat, answers questions and books appointments into your calendar, 24/7. Full setup, step by step, with real screenshots.',
    uploadDate: '2026-12-05T02:41:39-08:00',
    duration: 'PT50S',
    steps: [
      "Conversation AI set up to reply on SMS, Facebook, Instagram and website chat",
      "It answers the questions leads ask most",
      "It books appointments straight into your calendar, 24/7",
    ],
    href: '/blog/gohighlevel-conversation-ai-setup/',
  },
  'google-reviews-autopilot': {
    id: 'wJBu4dnFrZ8',
    title: 'Get Google Reviews on Autopilot With GoHighLevel',
    short: 'More Google reviews, on autopilot',
    description:
      'Set up GoHighLevel to send a review request automatically after every appointment, then turn on Reviews AI so every review gets a reply. Real screenshots, every step.',
    uploadDate: '2026-12-05T00:14:58-08:00',
    duration: 'PT51S',
    steps: [
      "Build an automation that runs after every appointment",
      "Send the review request automatically",
      "Turn on Reviews AI so every review gets a reply",
    ],
    href: '/industries/home-services/',
  },
  'construction-ghl-system': {
    id: 'FHDnGeS0DWM',
    title: 'The Complete GoHighLevel System We Built for a Construction Company',
    short: 'Full GoHighLevel build for a construction company',
    description:
      'A real, complete system Voxilai built for a construction company: a 12-stage pipeline, instant email and SMS to every Facebook lead, AI that reads replies and sends a booking link, automatic calls and follow-ups, an AI receptionist that books site visits, reminders, review requests, a nurture email, a lead funnel and a full website.',
    uploadDate: '2026-12-06T01:53:34-08:00',
    duration: 'PT1M7S',
    steps: [
      "A 12-stage pipeline, from new lead to retention and referral",
      "Instant email and SMS to every Facebook lead",
      "AI that reads each reply and sends a booking link or a survey",
      "An automatic call, a voicemail and a next-day follow-up for leads who don't reply",
      "An AI receptionist that answers calls 24/7 and books site visits",
      "Reminders, no-show follow-ups and review requests on autopilot",
      "A weekly nurture email for leads that aren't ready",
      "A lead funnel and full website",
    ],
    href: '/services/ghl-setup/',
  },
  'complete-system': {
    id: 'RbzS9NG-Is4',
    title: 'The Complete Digital System for Home Service Businesses',
    short: 'One connected system, from first search to five-star review',
    description:
      "Are you a home service business that's missing jobs? Voxilai builds and runs one connected system for you: a website that gets calls, Google visibility and ads, a 24/7 AI receptionist, one CRM, automatic follow-up and reviews, past customer campaigns and a monthly report.",
    uploadDate: '2026-12-09T03:51:57-08:00',
    duration: 'PT1M28S',
    steps: [
      'A website that gets calls',
      'Google visibility and ads',
      'A 24/7 AI receptionist',
      'One CRM for every lead',
      'Automatic follow-up and review requests',
      'Past customer campaigns',
      'A monthly report',
    ],
    href: '/',
  },
};

// Home page order.
export const HOME_VIDEOS = ['ai-receptionist-ghl', 'missed-call-text-back', 'conversation-ai-booking', 'google-reviews-autopilot', 'construction-ghl-system'];
