// ═══════════════════════════════════════════════════════════════
// ALL COPY AND DATA — never hardcode strings in components
// ═══════════════════════════════════════════════════════════════

export const SITE = {
  name: "Techlarx",
  tagline: "Grow Through Technology",
  domain: "techlarx.com",
  description:
    "AI-powered digital agency. Web Design, SEO, AI Chatbots, Automation, Meta Ads — everything your business needs to dominate online.",
}

export const NAV_LINKS = [
  { label: "Home", href: "#hero" },
  { label: "Services", href: "#services" },
  { label: "Work", href: "#portfolio" },
  { label: "About", href: "#how-we-work" },
  { label: "Contact", href: "#contact" },
]

export const SOCIAL_LINKS = [
  { label: "Instagram", href: "#", icon: "instagram" },
  { label: "LinkedIn", href: "#", icon: "linkedin" },
  { label: "WhatsApp", href: "#", icon: "whatsapp" },
]

export const CONTACT = {
  email: "hello@techlarx.com",
  whatsapp: "#", // TODO: Add WhatsApp number
  calendly: "#", // TODO: Add Calendly link
  instagram: "#", // TODO: Add Instagram handle
  linkedin: "#", // TODO: Add LinkedIn page
}

export const STATS = [
  { value: 50, suffix: "+", label: "Businesses Grown" },
  { value: 340, suffix: "%", label: "Avg Traffic Growth" },
  { value: 98, suffix: "%", label: "Client Retention" },
  { value: 7, suffix: " days", label: "Avg Website Delivery" },
]

export const SERVICES = [
  {
    icon: "🌐",
    title: "Web Design & Development",
    desc: "Fast, modern websites in Next.js. Single-page and multipage. Mobile-first, SEO-ready, 7-day delivery.",
    highlight: "7-day delivery",
  },
  {
    icon: "🔍",
    title: "SEO & Google Ranking",
    desc: "Local SEO, Google Maps ranking, on-page optimisation, content that drives organic traffic.",
    highlight: "Page 1 results",
  },
  {
    icon: "🤖",
    title: "AI Chatbots",
    desc: "24/7 automated lead capture, customer support, appointment booking. Never miss a lead again.",
    highlight: "24/7 automation",
  },
  {
    icon: "⚙️",
    title: "AI Automation",
    desc: "Email sequences, WhatsApp follow-ups, CRM updates, lead nurturing. Your business runs itself.",
    highlight: "Zero manual work",
  },
  {
    icon: "📱",
    title: "Meta Ads",
    desc: "Facebook and Instagram campaigns that convert. Audience research, creative, targeting, weekly reports.",
    highlight: "Performance-based",
  },
  {
    icon: "📦",
    title: "Growth Packages",
    desc: "Web + SEO + AI Chatbot + Ads bundled. One team, one invoice, exponential results.",
    highlight: "Best value",
  },
]

export const PROCESS_STEPS = [
  {
    num: "01",
    title: "Discovery",
    desc: "We audit your digital presence and understand your business, goals, and competitors.",
  },
  {
    num: "02",
    title: "Strategy",
    desc: "We design a growth roadmap: which services, which order, what results to expect.",
  },
  {
    num: "03",
    title: "Build",
    desc: "Our team builds your website, sets up AI tools, and creates your campaigns — fast.",
  },
  {
    num: "04",
    title: "Launch",
    desc: "We go live together. Onboarding, training, and a launch checklist so nothing is missed.",
  },
  {
    num: "05",
    title: "Grow",
    desc: "Monthly reporting, optimisation, and scaling what works. We never stop improving.",
  },
]

export const PROJECTS = [
  {
    client: "Intellident Dental Clinic",
    location: "Mahabubnagar, India",
    services: ["Web Design", "SEO", "AI Chatbot"],
    result: "+340% organic traffic in 60 days",
    image: "/images/intellident.jpg",
    liveUrl: "#",
    industry: "Healthcare",
  },
  {
    client: "Sri Vibha Dental Clinic",
    location: "Mahabubnagar, India",
    services: ["Web Design", "Meta Ads"],
    result: "28 new patient enquiries — month 1",
    image: "/images/vibha.jpg",
    liveUrl: "#",
    industry: "Healthcare",
  },
  {
    client: "Miswak Dental Chicago",
    location: "Chicago, IL",
    services: ["AI Chatbot", "Web Design"],
    result: "Live demo — AI handling 50+ queries/day",
    image: "/images/miswak.jpg",
    liveUrl: "#",
    industry: "Healthcare",
  },
]

export const TESTIMONIALS = [
  {
    name: "Dr. Raghu",
    business: "Sri Vibha Dental Clinic",
    location: "Mahabubnagar",
    quote:
      "Within 3 weeks of our website going live, patients started finding us on Google. Techlarx delivered exactly what they promised and more.",
    stars: 5,
  },
  {
    name: "Clinic Owner",
    business: "Intellident Dental",
    location: "Mahabubnagar",
    quote:
      "The AI chatbot answers patient questions automatically. Our staff saved 2 hours every day. Best investment we made this year.",
    stars: 5,
  },
]

export const TRUST_BAR_ITEMS = [
  "Next.js",
  "OpenAI",
  "Meta",
  "Google",
  "Vercel",
  "Shopify",
  "Tailwind",
  "TypeScript",
  "Anthropic",
  "Stripe",
]

export const PAIN_POINTS = [
  {
    icon: "🔍",
    title: "Invisible on Google",
    desc: "75% of users never scroll past page 1.",
  },
  {
    icon: "📵",
    title: "No 24/7 presence",
    desc: "Leads message at midnight. You lose them to whoever responds first.",
  },
  {
    icon: "💸",
    title: "Wasting ad spend",
    desc: "Running ads without a converting website is money down the drain.",
  },
]

export const GLOBE_MARKERS = [
  { lat: 41.85, lng: -87.65, label: "Chicago", isKey: true },
  { lat: 16.73, lng: 77.98, label: "Mahabubnagar", isKey: true },
  { lat: 51.51, lng: -0.13, label: "London", isKey: false },
  { lat: 25.2, lng: 55.27, label: "Dubai", isKey: false },
  { lat: 1.35, lng: 103.82, label: "Singapore", isKey: false },
  { lat: 19.08, lng: 72.88, label: "Mumbai", isKey: false },
  { lat: 40.71, lng: -74.01, label: "New York", isKey: false },
  { lat: 28.61, lng: 77.21, label: "Delhi", isKey: false },
  { lat: -33.87, lng: 151.21, label: "Sydney", isKey: false },
  { lat: 48.86, lng: 2.35, label: "Paris", isKey: false },
]

export const GLOBE_CONNECTIONS: { from: [number, number]; to: [number, number] }[] = [
  { from: [41.85, -87.65], to: [51.51, -0.13] },     // Chicago → London
  { from: [41.85, -87.65], to: [40.71, -74.01] },     // Chicago → New York
  { from: [41.85, -87.65], to: [16.73, 77.98] },      // Chicago → Mahabubnagar
  { from: [16.73, 77.98], to: [25.2, 55.27] },        // Mahabubnagar → Dubai
  { from: [16.73, 77.98], to: [19.08, 72.88] },       // Mahabubnagar → Mumbai
  { from: [16.73, 77.98], to: [28.61, 77.21] },       // Mahabubnagar → Delhi
  { from: [51.51, -0.13], to: [48.86, 2.35] },        // London → Paris
  { from: [51.51, -0.13], to: [25.2, 55.27] },        // London → Dubai
  { from: [25.2, 55.27], to: [1.35, 103.82] },        // Dubai → Singapore
  { from: [1.35, 103.82], to: [-33.87, 151.21] },     // Singapore → Sydney
]

export const FOOTER_LINKS = {
  services: [
    { label: "Web Design", href: "#services" },
    { label: "SEO", href: "#services" },
    { label: "AI Chatbots", href: "#services" },
    { label: "Automation", href: "#services" },
    { label: "Meta Ads", href: "#services" },
    { label: "Packages", href: "#services" },
  ],
  company: [
    { label: "About", href: "#how-we-work" },
    { label: "Work", href: "#portfolio" },
    { label: "Process", href: "#how-we-work" },
    { label: "Contact", href: "#contact" },
  ],
}
