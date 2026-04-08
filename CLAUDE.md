# CLAUDE.md — Techlarx Website
# ═══════════════════════════════════════════════════════════════
# READ THIS ENTIRE FILE BEFORE WRITING A SINGLE LINE OF CODE.
# This is not a suggestion document. Every spec here is LAW.
# ═══════════════════════════════════════════════════════════════

---

## 0. MANDATORY AGENT BEHAVIOUR — READ FIRST

You are building the Techlarx agency website. Before every single task:

1. **Read CLAUDE.md completely** — this file
2. **Read DESIGN.md completely** — the visual token bible
3. **Apply the frontend-design skill** — think like a luxury brand designer, not a template builder
4. **Check the section spec** — every section is fully described in Section 5 below

### The non-negotiable rules

```
✗ NEVER use shadcn default styles without overriding with DESIGN.md tokens
✗ NEVER approximate colours — use the exact hex values from DESIGN.md
✗ NEVER use font-weight other than 400, 600, 800
✗ NEVER add gold (#C8A96E) to more than 9 defined touch points
✗ NEVER build a section without reading its full spec first
✗ NEVER stack two sections without reviewing both specs
✗ NEVER use generic "agency website" patterns — this site is DISTINCTIVE

✓ ALWAYS use CSS variables from DESIGN.md, never raw hex in components
✓ ALWAYS use clamp() for responsive font sizes
✓ ALWAYS write comments explaining WHY a spacing value was chosen
✓ ALWAYS build static HTML structure first, then add animations
✓ ALWAYS run npm run build after each section to catch TypeScript errors
✓ ALWAYS update the build status checklist in Section 7 after completion
```

### Design reference — how this site should feel

**Primary reference: Apple.com** — cinematic breathing room, precise typography, sections that feel like film scenes. Apple alternates section backgrounds to create cinematic pacing — dark sections feel immersive and premium, light sections feel open and informational. We do the same: pearl white (#FAFAFA) for content sections, dark chocolate (#2C1810) for CTA and footer.

**Secondary reference: Hermès** — the warm dark chocolate (#2C1810) against warm gold (#C8A96E) is exactly the Hermès palette. Restrained, intentional, expensive without shouting.

**Typography reference: Apple HIG** — negative letter-spacing at all sizes creates headlines that feel machined rather than typeset — precise, confident, and unapologetically direct. We apply -0.03em tracking to all headlines.

**Motion reference: Linear.app** — scroll reveals that feel earned, not gratuitous. One well-orchestrated entrance per section.

**Skill to apply: frontend-design skill** — luxury/refined tone. "What makes this UNFORGETTABLE?" Answer: the combination of Dark Chocolate + Gold on a pearl white canvas. No other AI agency in the world uses this palette.

---

## 1. PROJECT IDENTITY

```
Name:        Techlarx
Domain:      techlarx.com
Tagline:     "Grow Through Technology"
Type:        Premium AI digital agency marketing website
Owner:       Haseeb — Chicago IL + Mahabubnagar, Telangana, India
Services:    Web Design · SEO · AI Chatbots · AI Automation · Meta Ads · Growth Packages
Markets:     International — US (Chicago), India (Mahabubnagar), Middle East
```

### Name meaning (use in About section copy)
- **Tech** — technology, our method
- **Lar** — from Latin "Lares", the Roman guardian spirits that protected homes and businesses
- **X** — exponential, the multiplier we apply to everything

**The story:** "We are the technology guardian that exponentially grows your business."

---

## 2. TECH STACK

```bash
# Framework
Next.js 14 (App Router)
TypeScript (strict mode — tsconfig strict: true)
Tailwind CSS v3
shadcn/ui (base components only — always override with DESIGN.md tokens)

# Fonts — CRITICAL
Clash Display    → headlines (weight 600, 700) — from Fontshare, free
Satoshi          → body + UI text (weight 400, 500, 700) — from Fontshare, free
# WHY these fonts: frontend-design skill says AVOID Inter/Roboto/Arial.
# Clash Display has the machined, premium feel of SF Pro Display.
# Satoshi is warm and refined — pairs perfectly with Clash.
# Load via next/font/local from /public/fonts/

# Animation stack
Framer Motion    → component animations, page transitions, hover states
GSAP + ScrollTrigger → scroll-based reveals, SVG path draw, stagger sequences
Lenis            → smooth scroll (replaces native, integrates with GSAP)
Vanilla Tilt     → 3D card tilt (Services section only)

# 21st.dev components (install via npx shadcn)
Marquee          → Trust bar (Section 03)
NumberTicker     → Stat counters (Section 02, 04)
MagicCard        → Service cards 3D tilt (Section 05)
Ripple           → CTA button effect (Section 09)
AnimatedBeam     → Globe dashboard connections (Section 02)

# Other
Embla Carousel   → Testimonials (Section 08)
react-intersection-observer → Scroll trigger for animations
clsx + tailwind-merge → Class management
next/image       → ALL images — never <img>
```

### Install commands
```bash
# Project setup
npx create-next-app@latest techlarx --typescript --tailwind --app --import-alias="@/*"
cd techlarx
npx shadcn@latest init

# Core dependencies
npm install framer-motion gsap @gsap/react lenis @studio-freight/lenis
npm install lucide-react clsx tailwind-merge
npm install embla-carousel-react react-intersection-observer
npm install vanilla-tilt @types/vanilla-tilt

# 21st.dev components
npx shadcn@latest add "https://21st.dev/r/magicui/marquee"
npx shadcn@latest add "https://21st.dev/r/magicui/number-ticker"
npx shadcn@latest add "https://21st.dev/r/magicui/magic-card"
npx shadcn@latest add "https://21st.dev/r/magicui/ripple"
npx shadcn@latest add "https://21st.dev/r/magicui/animated-beam"
```

---

## 3. PROJECT FILE STRUCTURE

```
techlarx/
├── app/
│   ├── layout.tsx              ← Root layout: fonts, metadata, Lenis init, CSS vars
│   ├── page.tsx                ← Imports all sections in order
│   └── globals.css             ← CSS variables (from DESIGN.md), base resets
│
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx          ← Section 01
│   │   └── Footer.tsx          ← Section 10
│   │
│   ├── sections/
│   │   ├── Hero.tsx            ← Section 02
│   │   ├── TrustBar.tsx        ← Section 03
│   │   ├── ProblemSolution.tsx ← Section 04
│   │   ├── Services.tsx        ← Section 05
│   │   ├── HowWeWork.tsx       ← Section 06
│   │   ├── Portfolio.tsx       ← Section 07
│   │   ├── Testimonials.tsx    ← Section 08
│   │   └── CTASection.tsx      ← Section 09
│   │
│   ├── ui/
│   │   ├── Logo.tsx            ← Icon mark + wordmark (reusable)
│   │   ├── GoldButton.tsx      ← Primary CTA button (reusable)
│   │   ├── GhostButton.tsx     ← Secondary button (reusable)
│   │   ├── SectionLabel.tsx    ← "01 — SECTION NAME" label pattern
│   │   ├── StatCard.tsx        ← Floating metric cards
│   │   ├── StatusPill.tsx      ← Live indicator pills
│   │   ├── Spotlight.tsx       ← Mouse-follow spotlight
│   │   └── InteractiveGlobe.tsx ← Custom canvas globe
│   │
│   └── animations/
│       ├── LenisProvider.tsx   ← Smooth scroll context
│       ├── ScrollReveal.tsx    ← Reusable scroll-triggered reveal
│       └── GsapInit.tsx        ← GSAP + ScrollTrigger registration
│
├── lib/
│   ├── utils.ts                ← cn() utility
│   └── constants.ts            ← ALL copy, data, services, testimonials
│
├── public/
│   ├── fonts/
│   │   ├── ClashDisplay-Variable.woff2
│   │   └── Satoshi-Variable.woff2
│   └── images/
│
├── CLAUDE.md                   ← This file — read before every task
├── DESIGN.md                   ← Visual token bible — read before every task
└── memory.md                   ← Project context for new conversations
```

### The constants.ts rule
**ALL copy lives in `lib/constants.ts`. NEVER hardcode strings in components.**

```typescript
// lib/constants.ts exports:
export const NAV_LINKS = [...]
export const SERVICES = [...]
export const PROCESS_STEPS = [...]
export const PROJECTS = [...]
export const TESTIMONIALS = [...]
export const STATS = [...]
export const SOCIAL_LINKS = [...]
export const CONTACT = { email, whatsapp, calendly, instagram, linkedin }
export const GLOBE_MARKERS = [...]
export const GLOBE_CONNECTIONS = [...]
```

---

## 4. CODE STANDARDS

### TypeScript
```typescript
// tsconfig.json — strict: true always
// No 'any' types — define proper interfaces
// All component props must have explicit TypeScript interfaces
// All data structures typed in lib/constants.ts

interface ComponentProps {
  className?: string
  // explicit props only
}
```

### Component pattern
```typescript
// EVERY component follows this pattern:
'use client' // only if needed

import { ... } from '...'

// 1. TypeScript interface first
interface HeroProps {
  className?: string
}

// 2. Component with explicit return type
export function Hero({ className }: HeroProps) {
  // 3. Hooks
  // 4. Derived state
  // 5. JSX — static structure first, animations second
  return (...)
}
```

### Styling rules
```typescript
// ✓ Use CSS variables for all brand colours
className="bg-[var(--color-bg)] text-[var(--color-dark)]"

// ✓ Use DESIGN.md token classes for gold
className="text-[var(--color-accent)]"

// ✓ clamp() for all display text
style={{ fontSize: 'clamp(46px, 5.5vw, 76px)' }}

// ✓ Tailwind for spacing — use the spacing system
className="pt-32 pb-20 px-6 md:px-12 xl:px-20"

// ✗ NEVER hardcode brand colours inline
className="text-[#C8A96E]" // ← wrong, use var(--color-accent)

// ✗ NEVER use arbitrary Tailwind values for spacing
className="mt-[37px]" // ← wrong, use spacing scale
```

### Animation rules
```
GSAP handles:     Scroll-triggered reveals, SVG path draw, stagger sequences
Framer Motion:    Component mount/unmount, hover states, floating animations
Lenis:            Global smooth scroll — never add scroll listeners without Lenis

Never animate the same element with both GSAP and Framer Motion.
Always add prefers-reduced-motion check:
  @media (prefers-reduced-motion: reduce) { animation: none }
Always kill GSAP ScrollTrigger instances in useEffect cleanup.
```

---

## 5. SECTION SPECIFICATIONS

### How to build each section
```
1. Read the full spec below
2. Check lib/constants.ts for required data
3. Create the file at the correct path
4. Write TypeScript interface/types
5. Build static JSX (no animations)
6. Apply Tailwind + CSS variables per DESIGN.md
7. Add Framer Motion entrance animation
8. Add GSAP ScrollTrigger if needed
9. Add 21st.dev component if listed
10. Test: npm run build (zero TypeScript errors)
11. Test: responsive layout (mobile → desktop)
12. Update build status in Section 7
```

---

### SECTION 01 — Navigation
**File:** `components/layout/Navbar.tsx`

**Layout:** Fixed, full-width, z-50
**Default state:** `background: transparent`
**Scrolled state:** `background: rgba(250,242,235,0.92)` + `backdrop-filter: blur(20px)` + bottom border `1px solid var(--color-border)`

**Left:** Logo component (icon + wordmark + tagline)
**Centre:** Nav links — Services · Work · About · Contact
**Right:** "Book a Call" button

**Logo spec:**
- Icon: X mark — dark chocolate left stroke, gold right stroke + gold arrow top-right
- Wordmark: `TECHLAR` in `var(--color-dark)` + `X` in `var(--color-accent)`
- Both: Clash Display, weight 700, tracking -0.03em, 20px
- Tagline: "GROW THROUGH TECHNOLOGY" — Satoshi 400, 8px, tracking 0.15em, `var(--color-text-tertiary)`

**Nav links:**
- Satoshi 500, 15px, `var(--color-dark)`
- Hover: `var(--color-accent)`, transition 200ms
- Active: gold underline 1px

**Book a Call button:**
- Background: `var(--color-dark)` (#2C1810)
- Text: white, Satoshi 600, 14px
- Padding: `px-5 py-2.5`
- Border-radius: `rounded-lg`
- Hover: opacity 0.85, gold border `1px solid var(--color-accent)`

**Animations:**
- Initial load: GSAP fade-in + slide-down, delay 0.2s
- Scroll: Framer Motion useScroll → background/border transition

---

### SECTION 02 — Hero
**File:** `components/sections/Hero.tsx`

**Layout:** `min-h-screen`, two-column `lg:flex-row`, pearl white background
**Top padding:** `pt-32` (128px — clears fixed nav + breathing room)

**LEFT COLUMN (55%):**

Badge:
```
inline-flex, rounded-full
border: 1px solid rgba(200,169,110,0.30)
background: rgba(200,169,110,0.08)
padding: px-4 py-1.5
text: "✦ AI-Powered Digital Agency"
font: Satoshi 600, 11px, tracking 0.10em, uppercase, var(--color-accent)
margin-bottom: mb-8 (32px) ← CRITICAL spacing
```

Headline:
```
font: Clash Display, weight 700
size: clamp(46px, 5.5vw, 76px)
tracking: -0.03em
line-height: 1.05
colour split:
  "We Grow"       → var(--color-dark)   ← dark chocolate
  "Your Business" → var(--color-dark)   ← dark chocolate
  "Through"       → var(--color-dark)   ← dark chocolate (NOT gold)
  "Technology."   → var(--color-accent) ← ONLY this line is gold
margin-bottom: mb-6 (24px) ← CRITICAL spacing
```

Sub-text:
```
Line 1: "Websites · SEO · AI Chatbots · Automation · Meta Ads"
  → Satoshi 400, 18px, var(--color-text-secondary)
Line 2: "Everything your business needs to dominate online — globally."
  → Satoshi 400, 16px, var(--color-text-tertiary), mt-1.5
margin-bottom: mb-8 (32px) ← CRITICAL spacing
```

CTA Buttons:
```
Primary "Start Growing →":
  background: var(--color-accent) = #C8A96E
  text: white, Satoshi 600, 15px
  padding: px-7 py-3.5 ← CRITICAL (28px / 14px)
  border-radius: rounded-lg
  hover: background var(--color-accent-hover), gold shadow, -translate-y-0.5
  icon: ArrowRight size 15, shifts right on hover

Ghost "See Our Work":
  border: 1px solid var(--color-border)
  text: var(--color-dark), Satoshi 600, 15px
  padding: px-7 py-3.5 ← SAME as primary
  hover: background var(--color-dark), text white

Gap between buttons: gap-3 (12px)
margin-bottom: mb-10 (40px) ← CRITICAL spacing
```

Social proof:
```
Avatar stack: 3 overlapping circles, -space-x-2
  → bg colours: var(--color-accent), var(--color-accent-hover), var(--color-dark)
  → 36px diameter, border-2 border-[var(--color-bg)]
  → initials: Satoshi 700, 11px, white

Text block (stacked column, gap-0.5):
  Row 1: 5 gold stars ★★★★★
  Row 2: "Trusted by 50+ businesses globally" — Satoshi 400, 12px, var(--color-text-tertiary)

Gap between avatars and text: gap-3 (12px)
```

**RIGHT COLUMN (45%):**
```
InteractiveGlobe component
  size: 480px
  dot colour: rgba(200,169,110,ALPHA) — gold dots
  arc colour: rgba(200,169,110,0.35)
  marker colour: #C8A96E
  autoRotateSpeed: 0.0025
  Key markers: Chicago (larger dot) + Mahabubnagar (larger dot) + 8 global cities
  Float animation: translateY 0 → -10px → 0, 5s ease-in-out infinite

3 floating StatCards (absolute positioned):
  top-10 -left-10: "50+" / "Businesses Grown"
  top-1/2 -right-8: "340%" / "Avg Traffic Growth"
  bottom-20 -left-10: "98%" / "Client Retention"
  Style: white bg, border var(--color-border), rounded-xl, px-4 py-3, shadow-sm

3 StatusPills (bottom-28 -right-5, flex-col gap-2):
  "AI Chatbot — Active" → green dot #16A34A
  "SEO — Ranked #1" → gold dot var(--color-accent)
  "Meta Ads — Live" → blue dot #2563EB
  Style: white bg, border, rounded-full, px-3 py-1.5, text 11px Satoshi 500

"Drag to rotate" hint: 10px Satoshi 400, gold 45% opacity, fades in at delay 2s
```

**Scroll hint (absolute bottom-8 centre):**
```
"Scroll to explore" — Satoshi 400, 10px, tracking 0.15em, uppercase, var(--color-text-tertiary)
↓ arrow — var(--color-accent), bounces y: [0,6,0], 1.4s infinite
```

**Animations (Framer Motion):**
```
All left column elements: opacity 0→1, y 28→0, duration 0.65s, ease [0.16,1,0.3,1]
Stagger delays: badge 0s, headline 0.08s, subtext 0.16s, buttons 0.24s, proof 0.32s
Right column: scale 0.92→1, opacity 0→1, duration 0.9s, delay 0.2s
Stat cards: scale 0.9→1 with stagger 0.9/1.1/1.3s
Status pills: x 12→0 with stagger 1.5/1.65/1.8s
Background gold wash: radial-gradient top-left, 700px circle, rgba(200,169,110,0.07)
Spotlight: mouse-follow gold radial gradient, blur-2xl, size 420px
```

---

### SECTION 03 — Trust Bar / Marquee
**File:** `components/sections/TrustBar.tsx`

**Background:** `var(--color-dark)` = #2C1810
**Padding:** `py-4`
**Component:** 21st.dev Marquee

**Content (infinite loop):**
```
Next.js · OpenAI · Meta · Google · Vercel · Shopify · Tailwind · TypeScript · Anthropic · Stripe
Separator between items: gold ✦ dot
Text: Satoshi 500, 12px, white 50% opacity
Logo SVGs: white 40% opacity, 18px height
Speed: 40s loop — slow, readable
Pause on hover: yes
```

---

### SECTION 04 — Problem → Solution
**File:** `components/sections/ProblemSolution.tsx`

**Background:** `var(--color-bg)` = #FAFAFA

**PROBLEM PART:**
```
Section label: "01 — THE PROBLEM"
Headline: "Your competitors are online. You're losing customers right now."
  → Clash Display 700, clamp(32px,4vw,52px), var(--color-dark), tracking -0.03em

3 Pain cards (GSAP stagger slide from x: -60):
  Card 1: 🔍 "Invisible on Google" — "75% of users never scroll past page 1."
  Card 2: 📵 "No 24/7 presence" — "Leads message at midnight. You lose them to whoever responds first."
  Card 3: 💸 "Wasting ad spend" — "Running ads without a converting website is money down the drain."
  Style: white bg, border var(--color-border), rounded-xl, p-6, shadow-sm
```

**TRANSITION:**
```
Gold horizontal line: GSAP scaleX 0→1 on ScrollTrigger
Centre text: "There's a better way." — Clash Display 600, italic, var(--color-accent)
```

**SOLUTION PART:**
```
Headline: "We build the complete digital engine your business has been missing."
4 stat counters (NumberTicker on scroll enter):
  50+    Businesses Grown
  340%   Avg Traffic Growth
  98%    Client Retention Rate
  7 days Avg Website Delivery
```

---

### SECTION 05 — Services
**File:** `components/sections/Services.tsx`

**Background:** `var(--color-surface)` = #FFFFFF

**6 service cards — 3 col desktop, 2 col tablet, 1 col mobile:**

```typescript
// lib/constants.ts
export const SERVICES = [
  { icon: '🌐', title: 'Web Design & Development',
    desc: 'Fast, modern websites in Next.js. Single-page and multipage. Mobile-first, SEO-ready, 7-day delivery.',
    highlight: '7-day delivery', tag: 'bg-[var(--color-accent-light)] text-[var(--color-accent)]' },
  { icon: '🔍', title: 'SEO & Google Ranking',
    desc: 'Local SEO, Google Maps ranking, on-page optimisation, content that drives organic traffic.',
    highlight: 'Page 1 results' },
  { icon: '🤖', title: 'AI Chatbots',
    desc: '24/7 automated lead capture, customer support, appointment booking. Never miss a lead again.',
    highlight: '24/7 automation' },
  { icon: '⚙️', title: 'AI Automation',
    desc: 'Email sequences, WhatsApp follow-ups, CRM updates, lead nurturing. Your business runs itself.',
    highlight: 'Zero manual work' },
  { icon: '📱', title: 'Meta Ads',
    desc: 'Facebook and Instagram campaigns that convert. Audience research, creative, targeting, weekly reports.',
    highlight: 'Performance-based' },
  { icon: '📦', title: 'Growth Packages',
    desc: 'Web + SEO + AI Chatbot + Ads bundled. One team, one invoice, exponential results.',
    highlight: 'Best value' },
]
```

**Card design:**
```
background: white
border: 1px solid var(--color-border)
border-radius: rounded-2xl
padding: p-7
hover border: var(--color-accent)
hover shadow: 0 0 0 2px rgba(200,169,110,0.15), 0 8px 24px rgba(44,24,16,0.08)
hover transform: -translate-y-1

Icon container: 44px, bg var(--color-accent-light), rounded-xl, text 22px
Title: Clash Display 700, 18px, var(--color-dark)
Desc: Satoshi 400, 14px, var(--color-text-secondary), line-height 1.7
Highlight badge: var(--color-accent-light) bg, var(--color-accent) text, Satoshi 600, 10px uppercase
Arrow →: var(--color-accent), appears on hover, transitions right

Component: MagicCard from 21st.dev (3D tilt on mouse move)
Animation: GSAP stagger fade-up, 0.1s per card, ScrollTrigger
```

---

### SECTION 06 — How We Work
**File:** `components/sections/HowWeWork.tsx`

**Background:** `var(--color-bg-warm)` = #F5EDE8

**5 steps, horizontal timeline on desktop, vertical on mobile:**

```typescript
export const PROCESS_STEPS = [
  { num: '01', title: 'Discovery', desc: 'We audit your digital presence and understand your business, goals, and competitors.' },
  { num: '02', title: 'Strategy', desc: 'We design a growth roadmap: which services, which order, what results to expect.' },
  { num: '03', title: 'Build', desc: 'Our team builds your website, sets up AI tools, and creates your campaigns — fast.' },
  { num: '04', title: 'Launch', desc: 'We go live together. Onboarding, training, and a launch checklist so nothing is missed.' },
  { num: '05', title: 'Grow', desc: 'Monthly reporting, optimisation, and scaling what works. We never stop improving.' },
]
```

**SVG timeline path:**
```
Horizontal SVG connecting 5 circle nodes
Path colour: var(--color-accent)
GSAP DrawSVG: path draws left → right as user scrolls section
Each node: filled circle in var(--color-accent), scale 0→1 as path reaches it
Step text: fades up as its node appears

Step number: Clash Display 700, 13px, var(--color-accent)
Step title: Clash Display 700, 16px, var(--color-dark)
Step desc: Satoshi 400, 13px, var(--color-text-secondary)
```

---

### SECTION 07 — Portfolio / Results
**File:** `components/sections/Portfolio.tsx`

**Background:** `var(--color-surface)` = #FFFFFF

**3–4 project cards. Use placeholders at launch, add real screenshots as delivered.**

```typescript
export const PROJECTS = [
  {
    client: 'Intellident Dental Clinic',
    location: 'Mahabubnagar, India',
    services: ['Web Design', 'SEO', 'AI Chatbot'],
    result: '+340% organic traffic in 60 days',
    image: '/images/intellident.jpg',
    liveUrl: '#',
    industry: 'Healthcare'
  },
  {
    client: 'Sri Vibha Dental Clinic',
    location: 'Mahabubnagar, India',
    services: ['Web Design', 'Meta Ads'],
    result: '28 new patient enquiries — month 1',
    image: '/images/vibha.jpg',
    liveUrl: '#',
    industry: 'Healthcare'
  },
  {
    client: 'Miswak Dental Chicago',
    location: 'Chicago, IL',
    services: ['AI Chatbot', 'Web Design'],
    result: 'Live demo — AI handling 50+ queries/day',
    image: '/images/miswak.jpg',
    liveUrl: '#',
    industry: 'Healthcare'
  },
]
```

**Note:** Build with placeholder grey cards at launch. Replace with real screenshots once delivered.

---

### SECTION 08 — Testimonials
**File:** `components/sections/Testimonials.tsx`

**Background:** `var(--color-bg)` = #FAFAFA
**Component:** Embla Carousel, autoplay 4s, pause on hover

```typescript
export const TESTIMONIALS = [
  {
    name: 'Dr. Raghu',
    business: 'Sri Vibha Dental Clinic',
    location: 'Mahabubnagar',
    quote: 'Within 3 weeks of our website going live, patients started finding us on Google. Techlarx delivered exactly what they promised and more.',
    stars: 5
  },
  {
    name: 'Clinic Owner',
    business: 'Intellident Dental',
    location: 'Mahabubnagar',
    quote: 'The AI chatbot answers patient questions automatically. Our staff saved 2 hours every day. Best investment we made this year.',
    stars: 5
  },
]
```

**Card design:**
```
white bg, border var(--color-border), rounded-2xl, p-7
Active card: border var(--color-accent), scale 1.02
Avatar: 48px circle, bg var(--color-accent-light), var(--color-accent) initials, Clash Display 700 16px
Stars: ★★★★★ var(--color-accent)
Quote: Satoshi 400 15px, var(--color-text-secondary), line-height 1.7, italic
Name: Satoshi 700 14px, var(--color-dark)
Business + location: Satoshi 400 12px, var(--color-text-tertiary)
```

---

### SECTION 09 — CTA Section
**File:** `components/sections/CTASection.tsx`

**THE ONLY DARK SECTION — full width, background var(--color-dark) = #2C1810**

```
Section label: "LET'S BUILD SOMETHING" — Satoshi 600, 10px, tracking 0.12em, var(--color-accent)
Headline: "Ready to grow your business through technology?"
  → Clash Display 700, clamp(36px,4vw,56px), white, tracking -0.03em
Sub-text: "Book a free 30-minute strategy call. We'll audit your digital presence and show you exactly what's possible."
  → Satoshi 400, 18px, white 45% opacity

Primary CTA: "Book a Free Call →"
  → bg var(--color-accent), text var(--color-dark) [gold bg + dark text = perfect contrast]
  → Satoshi 700, 15px, px-8 py-4, rounded-lg
  → 21st.dev Ripple effect behind button
  → Opens Calendly popup

Secondary: "Or message us on WhatsApp →"
  → border 1px solid rgba(200,169,110,0.3), text var(--color-accent), px-6 py-3.5
  → Opens WhatsApp link

Trust line: "✓ Free audit included  ✓ No long-term contracts  ✓ Results in 30 days"
  → Satoshi 400, 12px, white 30% opacity, tracking 0.05em
```

---

### SECTION 10 — Footer
**File:** `components/layout/Footer.tsx`

**Background:** #1A0C07 (deeper shade of dark chocolate — creates depth from CTA section)**

**4-column grid + bottom bar:**

```
Col 1: Logo + "Grow Through Technology" tagline + social icons (Instagram, LinkedIn, WhatsApp)
Col 2: Services — Web Design, SEO, AI Chatbots, Automation, Meta Ads, Packages
Col 3: Company — About, Work, Process, Contact
Col 4: Contact — hello@techlarx.com | WhatsApp | Chicago IL · Mahabubnagar India

Column title: Satoshi 600, 10px, tracking 0.1em, uppercase, var(--color-accent)
Links: Satoshi 400, 13px, white 40% opacity, hover white 80%

Bottom bar:
"© 2025 Techlarx. All rights reserved." | "techlarx.com" (monospace, gold 50%)
```

---

## 6. RESPONSIVE BREAKPOINTS

```
Mobile:   < 640px  — single column, 40px headlines, globe hidden or simplified
Tablet:   640-1024px — 2 columns services, stacked hero
Desktop:  1024px+  — full 2-column hero, 3-col services, horizontal timeline
Wide:     1280px+  — max-width container 1280px, content centred

Key mobile overrides:
- Hero: stack left column above, globe below (smaller, no floating cards)
- Headline: clamp min 40px on mobile
- Services: 1 col sm, 2 col md, 3 col lg
- How We Work: vertical timeline on mobile
- Dashboard tilt: disabled on touch devices (no hover)
- Button padding: same px-7 py-3.5 — never reduce on mobile
```

---

## 7. BUILD STATUS

Update this as each section is completed. Check off before moving to next.

```
[ ] 00 — Project scaffold (Next.js, fonts, Tailwind config, CSS vars, LenisProvider)
[ ] 01 — Navigation       (Navbar.tsx)
[ ] 02 — Hero             (Hero.tsx)                    ← BUILD FIRST
[ ] 03 — Trust Bar        (TrustBar.tsx)
[ ] 04 — Problem/Solution (ProblemSolution.tsx)
[ ] 05 — Services         (Services.tsx)
[ ] 06 — How We Work      (HowWeWork.tsx)
[ ] 07 — Portfolio        (Portfolio.tsx)
[ ] 08 — Testimonials     (Testimonials.tsx)
[ ] 09 — CTA Section      (CTASection.tsx)
[ ] 10 — Footer           (Footer.tsx)
[ ] 11 — Performance pass (Lighthouse 90+)
[ ] 12 — Mobile review    (all sections on 375px)
[ ] 13 — Deploy           (Vercel, custom domain)
```

---

## 8. COMMANDS

```bash
npm run dev        # Development server — http://localhost:3000
npm run build      # Production build — run after EVERY section
npx tsc --noEmit   # TypeScript check only
npm run lint       # ESLint check
```

---

## 9. THINGS STILL NEEDED FROM HASEEB

```
[ ] Calendly booking link    → Section 09 CTA button
[ ] WhatsApp number          → Section 09 + Footer
[ ] hello@techlarx.com setup → Footer + Contact
[ ] Real client screenshots  → Section 07 Portfolio
[ ] Real testimonial photos  → Section 08
[ ] Instagram handle         → Footer social links
[ ] LinkedIn company page    → Footer social links
[ ] Google Analytics ID      → app/layout.tsx
```

---

*CLAUDE.md — Techlarx | Version 2.0 | April 2026*
*Owner: Haseeb, Growth Masala / HURM GLOBAL LLC, Chicago IL*