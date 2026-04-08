# TECHLARX — PROJECT MEMORY FILE
# Paste this at the top of ANY new Claude conversation for instant full context.
# Last updated: April 2026 | Version 2.0

---

## WHO I AM

**Haseeb** — full-stack JavaScript developer + agency owner.
Based in **Chicago, Illinois**. Also operate in **Mahabubnagar, Telangana, India**.
Current agency: **Growth Masala** (rebranding to Techlarx).
LLC: **HURM GLOBAL LLC** (Illinois, EIN 41-3391150).

**My stack:** Next.js 14, React, TypeScript, Tailwind, MongoDB, Vercel, Node.js, Python, Anthropic/OpenAI APIs, Claude Code in VS Code.
**I prefer:** Direct answers. Visual widgets over long prose. Code I can use immediately. Show options first, build after approval.

---

## THE PROJECT

Building the **Techlarx agency marketing website** from scratch.

### Brand identity
- **Name:** Techlarx
- **Domain:** techlarx.com
- **Tagline:** "Grow Through Technology"
- **Name meaning:** Tech (technology) + Lar (Latin Lares = guardian spirits protecting businesses) + X (exponential multiplier)
- **Positioning:** AI-powered digital agency that grows businesses through digital presence and technology
- **Markets:** International — Chicago USA + Mahabubnagar India + Middle East

### Services
1. Web Design & Development (Next.js, 7-day delivery)
2. SEO & Google Ranking (local SEO, Maps, organic)
3. AI Chatbots (24/7 lead capture, automated replies)
4. AI Automation (email, WhatsApp, lead nurturing)
5. Meta Ads (Facebook + Instagram, ROAS tracking)
6. Growth Packages (bundled: Web + SEO + Chatbot + Ads)

---

## DESIGN SYSTEM — LOCKED

### Palette: Pearl & Ink + Dark Chocolate

```
--color-bg:           #FAFAFA   Pearl white — page background
--color-surface:      #FFFFFF   Pure white — cards
--color-bg-warm:      #F5EDE8   Warm tinted — alternating sections
--color-dark:         #2C1810   Dark Chocolate — THE dark colour (CTA, footer, text)
--color-darker:       #1A0C07   Deeper chocolate — footer bg
--color-accent:       #C8A96E   Warm Gold — brand accent (9 uses ONLY)
--color-accent-hover: #B8975A   Gold hover
--color-accent-light: #FEF3C7   Gold tint — badge backgrounds
--color-text-secondary: #6B7280
--color-text-tertiary:  #9CA3AF
--color-border:         #E5E7EB
```

**Gold rule:** Used in exactly 9 places: X in logo, CTA buttons, section numbers, timeline path, card hover border, star ratings, arrow icons, globe markers, SEO status dot.

### Fonts — LOCKED
- **Headlines:** Clash Display (Fontshare — free), weight 700, tracking -0.03em
- **Body/UI:** Satoshi (Fontshare — free), weights 400/500/600
- **NEVER:** Inter, Roboto, Arial, system-ui for display text

### Design references
- **Apple.com** — cinematic breathing room, machined typography, dark/light section alternation
- **Hermès** — dark chocolate + gold palette, restraint as luxury
- **Linear.app** — precision spacing, earned scroll reveals

### Section background rhythm (Apple-style)
```
01 Nav:            transparent → warm frosted on scroll
02 Hero:           #FAFAFA (pearl)
03 Trust Bar:      #2C1810 (dark chocolate)
04 Problem/Sol:    #FAFAFA (pearl)
05 Services:       #FFFFFF (white)
06 How We Work:    #F5EDE8 (warm)
07 Portfolio:      #FFFFFF (white)
08 Testimonials:   #FAFAFA (pearl)
09 CTA:            #2C1810 (dark — only fully dark section)
10 Footer:         #1A0C07 (deeper chocolate)
```

---

## TECH STACK — LOCKED

```
Next.js 14 (App Router) + TypeScript (strict) + Tailwind CSS + shadcn/ui base
Fonts: Clash Display + Satoshi (both from Fontshare, loaded via next/font/local)
Animations: Framer Motion + GSAP + ScrollTrigger + Lenis (smooth scroll)
3D: Custom InteractiveGlobe (canvas) + Vanilla Tilt (service cards)
21st.dev: Marquee, NumberTicker, MagicCard, Ripple, AnimatedBeam
Carousel: Embla (testimonials)
Deploy: Vercel
```

---

## WEBSITE — 10 SECTIONS

```
01  Navigation        Fixed nav — logo, links, "Book a Call" (dark bg, white text)
02  Hero              Full viewport — headline, globe (gold), stat cards, spotlight
03  Trust Bar         Dark chocolate — scrolling platform logos
04  Problem/Solution  Pain points → stat counters — emotional hook
05  Services          6 cards — MagicCard 3D tilt, gold hover border
06  How We Work       5-step timeline — GSAP SVG path draws on scroll
07  Portfolio         Project cards — Intellident, Sri Vibha, Miswak demo
08  Testimonials      Embla carousel — gold stars, client quotes
09  CTA Section       Dark chocolate — "Book a Free Call" → Calendly, Ripple
10  Footer            Deeper chocolate — 4-col grid, social links
```

### Build order
```
Phase 1 (launch skeleton):  00 Setup → 01 Nav → 02 Hero → 09 CTA → 10 Footer
Phase 2 (persuaders):       03 TrustBar → 04 Problem → 05 Services → 06 HowWeWork
Phase 3 (social proof):     07 Portfolio → 08 Testimonials → 11 Performance
```

### Current build status
```
[ ] 00 — Project scaffold
[ ] 01 — Navigation
[ ] 02 — Hero          ← START HERE
[ ] 03 — Trust Bar
[ ] 04 — Problem/Solution
[ ] 05 — Services
[ ] 06 — How We Work
[ ] 07 — Portfolio
[ ] 08 — Testimonials
[ ] 09 — CTA Section
[ ] 10 — Footer
```

---

## CRITICAL SPACING VALUES (fixes all previous bugs)

```
pt-32          Hero top padding (128px — clears nav + breathing room)
mb-8 (32px)    Badge → Headline gap
mb-6 (24px)    Headline → Sub-text gap
mb-8 (32px)    Sub-text → Buttons gap
mb-10 (40px)   Buttons → Social proof gap
py-3.5 px-7    Button padding (ALWAYS — never reduce)
gap-3          Between buttons (12px)
gap-3          Avatars → proof text (12px)
```

---

## HERO SECTION — FULL SPEC

**Left column (55%):**
```
[Gold pill badge] ✦ AI-Powered Digital Agency  → mb-8 below

[Headline — Clash Display 700, clamp(46px,5.5vw,76px), tracking -0.03em]
We Grow           → #2C1810 (dark chocolate)
Your Business     → #2C1810 (dark chocolate)
Through           → #2C1810 (dark chocolate) ← NOT GOLD
Technology.       → #C8A96E (gold)           ← ONLY this line
→ mb-6 below

[Sub-text — Satoshi 400]
"Websites · SEO · AI Chatbots · Automation · Meta Ads" → 18px #6B7280
"Everything your business needs to dominate online — globally." → 16px #9CA3AF
→ mb-8 below

[CTAs — both px-7 py-3.5]
"Start Growing →"  → bg #C8A96E, text #2C1810, Satoshi 600
"See Our Work"     → border #E5E7EB, text #2C1810, hover fills dark
→ mb-10 below

[Social proof — gap-3 between avatars and text column]
3 overlapping avatars (gold/gold-hover/dark-chocolate bg)
Stars ★★★★★ in gold
"Trusted by 50+ businesses globally" — 12px #9CA3AF
```

**Right column (45%):**
```
InteractiveGlobe — gold dots, auto-rotates, Chicago + Mahabubnagar are key markers
Float animation: y[0,-10,0] 5s infinite
3 floating StatCards: "50+" businesses / "340%" traffic / "98%" retention
3 StatusPills: AI Chatbot (green) / SEO #1 (gold) / Meta Ads (blue)
Mouse-follow Spotlight: gold radial, blur-2xl, 420px
```

---

## FILE STRUCTURE

```
techlarx/
├── app/layout.tsx           Fonts (Clash + Satoshi), CSS vars, Lenis
├── app/page.tsx             All sections imported
├── app/globals.css          CSS variables from DESIGN.md
├── components/layout/       Navbar.tsx, Footer.tsx
├── components/sections/     Hero, TrustBar, ProblemSolution, Services,
│                            HowWeWork, Portfolio, Testimonials, CTASection
├── components/ui/           Logo, GoldButton, GhostButton, SectionLabel,
│                            StatCard, StatusPill, Spotlight, InteractiveGlobe
├── components/animations/   LenisProvider, ScrollReveal, GsapInit
├── lib/constants.ts         ALL copy — never hardcode in components
├── lib/utils.ts             cn() utility
├── public/fonts/            ClashDisplay-Variable.woff2, Satoshi-Variable.woff2
├── CLAUDE.md                Full technical spec (read before every task)
├── DESIGN.md                Visual token bible (read before every task)
└── memory.md                This file
```

---

## KEY PROMPT TO PASTE IN CLAUDE CODE

```
Read CLAUDE.md and DESIGN.md completely before writing any code.
Apply the frontend-design skill: luxury/refined tone.
Design references: Apple.com (cinematic spacing) + Hermès (dark chocolate + gold palette).
Every colour, spacing, and font value in DESIGN.md is a HARD REQUIREMENT.
Use CSS variables, never hardcoded hex.
Clash Display 700 for all headlines.
Satoshi for all body/UI text.
Button padding: py-3.5 px-7 always.
Gold (#C8A96E) in exactly 9 approved places only.
Build static structure first, then animations.
Run npm run build after each section.
Now build:
```

---

## ACTIVE PROSPECTS (for portfolio section)

- **Sri Vibha Dental Clinic** — Dr. Raghu, Mahabubnagar
- **Intellident Dental Clinic** — Mahabubnagar
- **Miswak Dental** — Chicago (live AI chatbot demo on Vercel)

---

## OTHER PROJECTS (context)

- **BookTurfNow** — box cricket booking SaaS, Next.js 14, MongoDB, Firebase OTP
- **ZakatEasy.org** — Islamic Zakat calculator, vanilla HTML/CSS/JS, Netlify
- **Growth Masala 19-agent pipeline** — Claude Code agent system for client websites
- **AI Review Management** — QR code → AI Google review draft → auto reply

---

## STILL NEEDED

```
[ ] Calendly booking link
[ ] WhatsApp number
[ ] hello@techlarx.com setup
[ ] Real client screenshots (portfolio)
[ ] Real testimonial photos
[ ] Instagram + LinkedIn accounts @techlarx
[ ] Google Analytics ID
```

---

*memory.md — Techlarx | Version 2.0 | April 2026*
*Owner: Haseeb | Growth Masala / HURM GLOBAL LLC | Chicago IL*