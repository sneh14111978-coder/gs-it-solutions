/**
 * Centralized placeholder copy. Swap anything here and the whole site updates.
 * Icon fields are Lucide icon names resolved in src/components/icons.tsx.
 */

export const site = {
  name: "Pearly",
  tagline: "The AI front desk for orthodontic clinics",
  description:
    "Pearly answers every call in your clinic's voice, 24/7, and books straight into your practice-management system. More consults, fewer voicemails.",
  url: (process.env.NEXT_PUBLIC_SITE_URL || (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000")),
  email: "hello@pearly.example",
  phone: "+1 (555) 010-0199",
  address: "100 Placeholder Ave, Suite 4, Springfield, USA",
  agency: "Studio Placeholder",
  agencyUrl: "https://agency.example",
  niche: "orthodontic clinics",
  nicheSingular: "orthodontic clinic",
  contactNoun: "patient",
  system: "practice-management system",
  themeColor: "#FF4B2B",
} as const;

export const nav = [
  { label: "Product", href: "#product" },
  { label: "How it works", href: "#how-it-works" },
  { label: "Results", href: "#results" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
] as const;

export const cta = {
  primary: "Book a demo",
  secondary: "See how it works",
  sample: "Hear a sample call",
} as const;

export const hero = {
  headline: { before: "Never miss a ", emphasis: "patient", after: " call again." },
  sub: "Pearly answers every call in your clinic's own voice, day or night, and books consults straight into your practice-management system. Your front desk finally gets a lunch break.",
  trust: ["Setup in 48 hours", "HIPAA-ready", "No contracts"],
  transcript: [
    { who: "caller", text: "Hi, I'd like to book a consult for my daughter. She's 13 and needs braces." },
    { who: "pearly", text: "Happy to help! Dr. Rivera has Thursday at 4:30 PM or Friday at 9:00 AM. Which suits you?" },
    { who: "caller", text: "Thursday works. Do you take Delta insurance?" },
    { who: "pearly", text: "We do. I've booked Thursday at 4:30 PM and sent a text with the details. See you then!" },
  ],
  chips: { answered: "Answered in 2s", booked: "Booked · Thu 4:30 PM" },
} as const;

export const stats = [
  { value: 63, suffix: "%", label: "fewer missed calls", note: "across pilot clinics" },
  { value: 41, prefix: "+", label: "extra bookings per month", note: "median per location" },
  { value: 2, suffix: "s", label: "average answer time", note: "every hour of every day" },
] as const;

export const problems = {
  eyebrow: "Life without it",
  title: "Every missed call is a *consult* someone else books.",
  description: "Your team is great. Your phones just ring at the worst possible times.",
  items: [
    {
      title: "The lunch-hour black hole",
      text: "Noon to 2 PM, the phones ring and nobody is free. Those callers book with whoever picks up.",
      icon: "PhoneMissed",
      stat: "1 in 3 calls",
      statNote: "goes unanswered at midday",
    },
    {
      title: "Voicemail is where leads go to die",
      text: "After 5 PM most callers won't leave a message. They just dial the next clinic on the list.",
      icon: "Voicemail",
      stat: "80% hang up",
      statNote: "rather than leave a message",
    },
    {
      title: "A front desk doing six jobs",
      text: "Check-ins, insurance, payments, and a ringing phone. Something always has to give.",
      icon: "Layers",
      stat: "6 tasks",
      statNote: "competing for one pair of hands",
    },
  ],
} as const;

export const howItWorks = {
  eyebrow: "How it works",
  title: "Live in 48 hours. No *IT* project.",
  description: "We do the heavy lifting. You approve the voice and the rules, then bookings start landing.",
  steps: [
    {
      icon: "Plug",
      title: "Connect your calendar",
      text: "Link your practice-management system in about ten minutes. We map your appointment types and providers for you.",
    },
    {
      icon: "SlidersHorizontal",
      title: "Customize your assistant",
      text: "Pick a voice, set your hours, add insurance answers and tell it when to hand a call to a human.",
    },
    {
      icon: "CalendarCheck",
      title: "Watch bookings arrive",
      text: "New consults appear on your calendar with a summary, a transcript and a confirmation text already sent.",
    },
  ],
  video: {
    title: "Two-minute product tour",
    src: "/media/demo.mp4",
    poster: "/media/poster.svg",
    fallback: "Your demo video goes here. Drop an MP4 at /public/media/demo.mp4 and it will play.",
  },
} as const;

export const features = {
  eyebrow: "Product",
  title: "Everything a great front desk does. *Minus* the hold music.",
  items: [
    {
      icon: "PhoneCall",
      title: "24/7 answering",
      text: "Nights, weekends, lunch breaks and snow days. Every call picked up in under three seconds.",
    },
    {
      icon: "CalendarCheck",
      title: "Direct appointment booking",
      text: "Pearly reads your real availability and books the right appointment type with the right provider.",
    },
    {
      icon: "ShieldCheck",
      title: "Insurance and FAQ answers",
      text: "Accepted plans, financing, first-visit prep and parking. Answers come from your content, never guesses.",
    },
    {
      icon: "Languages",
      title: "Multilingual",
      text: "Speaks English, Spanish, Portuguese and 25 more languages, switching mid-call if the caller does.",
    },
    {
      icon: "MessageSquareText",
      title: "SMS follow-up",
      text: "Instant confirmations, reminders and a gentle nudge when a caller drops off before booking.",
    },
    {
      icon: "LayoutDashboard",
      title: "Call summaries dashboard",
      text: "Every call summarized, tagged and searchable. Urgent ones are flagged for your team first.",
    },
  ],
} as const;

export const showcase = {
  eyebrow: "Inside the product",
  title: "One dashboard. *Zero* mystery.",
  description: "See what callers asked, what got booked and what needs a human.",
  tabs: [
    { id: "calls", label: "Calls", icon: "PhoneCall" },
    { id: "calendar", label: "Calendar", icon: "CalendarDays" },
    { id: "insights", label: "Insights", icon: "BarChart3" },
  ],
  calls: [
    { name: "Maya Thompson", summary: "Consult for 13-year-old daughter. Asked about Delta coverage.", time: "9:42 AM", dur: "2:11", status: "Booked" },
    { name: "Daniel Okafor", summary: "Broken wire on retainer. Needs same-day visit.", time: "9:18 AM", dur: "1:36", status: "Urgent" },
    { name: "Priya Raman", summary: "Reschedule adjustment visit from Tuesday to Friday.", time: "8:55 AM", dur: "1:02", status: "Rescheduled" },
    { name: "Luis Fernández", summary: "Asked about Invisalign pricing and payment plans (Spanish).", time: "8:21 AM", dur: "3:07", status: "Booked" },
    { name: "Hannah Weiss", summary: "Parent calling after hours about braces tightness.", time: "7:48 PM", dur: "1:24", status: "Follow-up" },
  ],
  calendar: {
    days: ["Mon", "Tue", "Wed", "Thu", "Fri"],
    hours: ["9 AM", "10 AM", "11 AM", "1 PM", "2 PM", "3 PM"],
    // [dayIndex, hourIndex, label, bookedByPearly]
    slots: [
      [0, 0, "Consult", true],
      [0, 2, "Adjustment", false],
      [0, 4, "Consult", true],
      [1, 1, "Records", false],
      [1, 3, "Consult", true],
      [2, 0, "Adjustment", false],
      [2, 2, "Consult", true],
      [2, 5, "Debond", false],
      [3, 1, "Consult", true],
      [3, 4, "Consult", true],
      [4, 0, "Consult", true],
      [4, 2, "Adjustment", false],
      [4, 3, "Consult", true],
    ],
  },
  insights: {
    kpis: [
      { label: "Calls answered", value: "1,284", delta: "+12%" },
      { label: "Consults booked", value: "187", delta: "+34%" },
      { label: "After-hours calls", value: "312", delta: "24%" },
    ],
    bars: [42, 55, 48, 66, 72, 60, 84, 78, 92, 88, 101, 96],
    barLabels: ["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"],
    barTitle: "Consults booked per month",
  },
} as const;

export const roi = {
  eyebrow: "Results",
  title: "Run the numbers. *Then* decide.",
  description: "Move the sliders to match your clinic. We'll estimate what missed calls are costing you each month.",
  fields: {
    calls: { label: "Inbound calls per month", min: 100, max: 3000, step: 50, initial: 600 },
    missed: { label: "Calls that go unanswered", min: 5, max: 60, step: 1, initial: 28, unit: "%" },
    value: { label: "Value of a new patient", min: 500, max: 8000, step: 100, initial: 4500, unit: "$" },
  },
  // Assumptions used by the calculator. Edit to match your real data.
  assumptions: {
    newPatientShare: 0.25, // share of missed calls that are new-patient inquiries
    recoveryRate: 0.85, // share of those Pearly answers and engages
    conversionRate: 0.25, // share of engaged inquiries that start treatment
    comparePlanPrice: 449, // Growth plan monthly price, for the multiple
  },
  disclaimer:
    "Estimates only. Based on illustrative assumptions (25% of missed calls are new-patient inquiries, 85% recovered, 25% start treatment). Your results will vary.",
} as const;

export const testimonials = {
  eyebrow: "Kind words",
  title: "Front desks *love* it. Doctors too.",
  items: [
    {
      quote: "We stopped dreading Monday mornings. The weekend voicemail pile is just gone, and the calendar is full.",
      name: "Dr. Elena Rivera",
      role: "Orthodontist & Owner",
      clinic: "Rivera Smiles",
    },
    {
      quote: "Pearly handles insurance questions better than my new hires did. My team now focuses on patients in the chair.",
      name: "Marcus Bell",
      role: "Practice Manager",
      clinic: "Bell & Park Orthodontics",
    },
    {
      quote: "Setup took two days. By the second week it had booked more consults than our paid ads that month.",
      name: "Dr. Aisha Khan",
      role: "Partner",
      clinic: "Brightline Orthodontics",
    },
  ],
} as const;

export const pricing = {
  eyebrow: "Pricing",
  title: "Pays for itself with *one* new patient.",
  description: "Flat monthly plans. No contracts. Cancel any time.",
  annualBadge: "2 months free",
  tiers: [
    {
      id: "starter",
      name: "Starter",
      blurb: "For single-chair practices getting started.",
      monthly: 249,
      unit: "/month",
      cta: "Start with Starter",
      highlight: false,
      features: ["Up to 300 calls/month", "24/7 answering", "Appointment booking", "SMS confirmations", "Email support"],
    },
    {
      id: "growth",
      name: "Growth",
      blurb: "Our most popular plan for busy clinics.",
      monthly: 449,
      unit: "/month",
      cta: "Book a Growth demo",
      highlight: true,
      badge: "Most popular",
      features: [
        "Up to 1,200 calls/month",
        "Everything in Starter",
        "Insurance & FAQ answers",
        "Multilingual (28 languages)",
        "Call summaries dashboard",
        "Priority support",
      ],
    },
    {
      id: "multi",
      name: "Multi-location",
      blurb: "For groups and DSOs with several offices.",
      monthly: 899,
      unit: "/month",
      from: true,
      cta: "Talk to sales",
      highlight: false,
      features: [
        "Up to 5 locations included",
        "Everything in Growth",
        "Centralized reporting",
        "Custom voice & routing rules",
        "Dedicated success manager",
      ],
    },
  ],
  footnote: "Prices in USD. Annual plans are billed once per year.",
} as const;

export const faq = {
  eyebrow: "FAQ",
  title: "Good questions. *Straight* answers.",
  items: [
    {
      q: "Which systems does Pearly integrate with?",
      a: "Pearly connects to the most common orthodontic and dental practice-management systems and to Google or Microsoft calendars. If you use something unusual, we can build the connection during onboarding at no extra cost.",
    },
    {
      q: "Is it secure and compliant?",
      a: "Calls and data are encrypted in transit and at rest, access is role-based, and we sign a Business Associate Agreement on request. We never use your patient data to train public models.",
    },
    {
      q: "How accurate is it?",
      a: "Pearly only answers from the information you approve and hands off to your team whenever it is unsure. Every call has a transcript and summary, so you can audit it any time.",
    },
    {
      q: "How long does setup take?",
      a: "Most clinics are live within 48 hours. Connecting your calendar takes about ten minutes; the rest is approving your voice, hours and rules.",
    },
    {
      q: "Can I cancel any time?",
      a: "Yes. There are no contracts. Monthly plans can be cancelled at any time and annual plans can be cancelled at renewal, with a prorated refund in the first 30 days.",
    },
    {
      q: "Which languages does it speak?",
      a: "28 languages at launch, including Spanish, Portuguese, Mandarin, Arabic and Hindi. Pearly detects the caller's language and switches automatically.",
    },
    {
      q: "What happens when someone needs a human?",
      a: "You choose the rules: emergencies, billing disputes or any caller who asks for a person can be transferred live to your team or flagged for a priority callback.",
    },
  ],
} as const;

export const leadForm = {
  eyebrow: "Let's talk",
  title: "Tell us a little. We'll do the *rest*.",
  description: "Four quick questions. We reply within one business day, usually sooner.",
  intents: [
    { value: "demo", label: "I want a demo" },
    { value: "partner", label: "I'm interested in partnering" },
  ],
  steps: [
    { label: "What brings you here?", helper: "Pick one and we'll point you to the right person." },
    { label: "What's your name?", helper: "First name is fine." },
    { label: "And your email?", helper: "We'll only use it to reply. No newsletters." },
    { label: "Anything else?", helper: "Clinic name, number of locations, current phone setup. Ctrl/⌘ + Enter to send." },
  ],
  consent: "I agree to Pearly storing my details so they can reply to this message.",
  captchaNotice: "Protected by Cloudflare Turnstile. Cloudflare's privacy policy and terms apply.",
  success: {
    title: "You're on our list!",
    text: "Thanks! A real human will email you within one business day. In the meantime, go enjoy the quiet phones.",
  },
  error: "Something went wrong sending that. Please try again or email us directly.",
} as const;

export const marquee = ["More bookings", "Fewer voicemails", "Happier front desks", "Fuller calendars"] as const;

export const footer = {
  blurb: "The AI front desk for orthodontic clinics. Never miss a patient call again.",
  columns: [
    {
      title: "Navigation",
      links: [
        { label: "Product", href: "/#product" },
        { label: "How it works", href: "/#how-it-works" },
        { label: "Results", href: "/#results" },
        { label: "Pricing", href: "/#pricing" },
        { label: "FAQ", href: "/#faq" },
      ],
    },
    {
      title: "Legal",
      links: [
        { label: "Privacy policy", href: "/privacy" },
        { label: "Terms of service", href: "/terms" },
      ],
    },
  ],
  social: [
    { label: "LinkedIn", href: "https://linkedin.com/company/placeholder", icon: "linkedin" },
    { label: "X", href: "https://x.com/placeholder", icon: "x" },
    { label: "Instagram", href: "https://instagram.com/placeholder", icon: "instagram" },
    { label: "YouTube", href: "https://youtube.com/@placeholder", icon: "youtube" },
  ],
} as const;

export const legal = {
  updated: "November 2026",
  privacy: [
    ["Overview", "GS IT SOLUTIONS ('we', 'us', or 'our') is committed to protecting your privacy. This policy describes how we collect, use, and protect your personal information when you visit our website or contact us."],
    ["Information we collect", "We collect the details you submit in our contact and inquiry forms (name, email, message) and, with your consent, anonymous analytics about how our website is used."],
    ["How we use it", "We use your details strictly to respond to your technical hardware inquiries, service quotes, and support requests. We do not sell or share personal information with third parties."],
    ["Cookies", "Strictly necessary cookies are always on. Analytics and preference cookies are only set if you opt in. You can change your choice at any time using the Cookie settings link in the footer."],
    ["Contact", "Questions? Email info@gsitsolutions.in or visit our shop at FF-5, Block-B, Sundaram Bunglows, Science City Rd, Sola, Ahmedabad."],
  ],
  terms: [
    ["Overview", "These Terms of Service govern your use of the GS IT SOLUTIONS website. By accessing or browsing this site, you agree to these terms."],
    ["Use of the site", "You may browse this site for lawful purposes. All product specifications, prices, turnaround times, and warranty terms reflect our shop policies in Sola, Ahmedabad and are subject to component availability."],
    ["Service Estimates", "Repair estimates and diagnostic timelines provided on the website or via WhatsApp are based on initial inspections and may be refined upon physical board evaluation."],
    ["Contact", "Questions? Email info@gsitsolutions.in or call +91 83200 99540."],
  ],
} as const;
