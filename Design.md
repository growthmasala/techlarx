# DESIGN.md — Techlarx Visual Token Bible
# ═══════════════════════════════════════════════════════════════
# Compatible with: Claude Code · Stitch · Cursor · v0 · Lovable
# Format: VoltAgent/awesome-design-md standard
# ═══════════════════════════════════════════════════════════════
#
# HOW TO USE THIS FILE
# In Claude Code:   Read before every task. Every value here is LAW.
# In Stitch:        Upload this file. Add to every prompt:
#                   "Use DESIGN.md for ALL styling. Every value is mandatory."
# In Cursor:        Add to .cursorrules or drag into context.
#
# ═══════════════════════════════════════════════════════════════

---

## OVERVIEW

**Brand:** Techlarx — AI-powered digital growth agency
**Palette name:** Pearl & Ink + Dark Chocolate
**Aesthetic:** Luxury/refined — Rolex website meets Hermès packaging meets Linear.app precision
**Tone:** Restrained, confident, expensive without shouting
**One word:** Intentional

**Design references:**
- **Apple.com** — cinematic section breathing room, tight negative letter-spacing, sections alternating dark/light like film scenes
- **Hermès** — warm dark chocolate + gold palette. Restraint as a luxury signal.
- **Linear.app** — precision spacing, ultra-clean typography hierarchy
- **Rolex** — the dark background makes the gold the undisputed hero

**Frontend-design skill direction:** Luxury/refined tone.
The unforgettable detail: Dark Chocolate (#2C1810) as the dark — not cold black.
Gold (#C8A96E) on Dark Chocolate reads warmer, richer, more exclusive than gold on black.

---

## 1. COLOUR SYSTEM

### CSS Variables — add to app/globals.css

```css
:root {
  /* ── Backgrounds ─────────────────────────────────── */
  --color-bg:          #FAFAFA;   /* Pearl white — primary page background */
  --color-surface:     #FFFFFF;   /* Pure white — cards, modals, inputs */
  --color-bg-warm:     #F5EDE8;   /* Warm tinted — alternating sections (How We Work) */

  /* ── Dark (THE signature colour) ────────────────── */
  --color-dark:        #2C1810;   /* Dark Chocolate — CTA, footer, nav bg, headlines */
  --color-darker:      #1A0C07;   /* Deeper chocolate — footer bg (depth from CTA) */

  /* ── Gold accent ─────────────────────────────────── */
  --color-accent:      #C8A96E;   /* Warm Gold — THE brand accent */
  --color-accent-hover:#B8975A;   /* Gold hover — buttons, interactive states */
  --color-accent-light:#FEF3C7;   /* Gold tint — badge backgrounds, icon containers */
  --color-accent-dim:  rgba(200, 169, 110, 0.08); /* Gold wash — badge bg */
  --color-accent-border: rgba(200, 169, 110, 0.30); /* Gold border — badges, pills */

  /* ── Text ────────────────────────────────────────── */
  --color-text-primary:   #2C1810; /* Same as --color-dark — headlines, body */
  --color-text-secondary: #6B7280; /* Muted grey — descriptions, sub-text */
  --color-text-tertiary:  #9CA3AF; /* Light grey — captions, hints, taglines */

  /* ── Borders ─────────────────────────────────────── */
  --color-border:       #E5E7EB;  /* Hairline grey — card borders, dividers */
  --color-border-hover: #D1D5DB;  /* Slightly darker — hover state borders */

  /* ── Semantic ─────────────────────────────────────── */
  --color-success:    #16A34A;   /* Green — live indicators, positive stats */
  --color-success-bg: #DCFCE7;   /* Green tint — success badge backgrounds */
  --color-info:       #2563EB;   /* Blue — Meta Ads pill, info states */
  --color-info-bg:    #DBEAFE;   /* Blue tint — info badge backgrounds */
}
```

### Colour token table

| Token | Hex | Role |
|-------|-----|------|
| `--color-bg` | `#FAFAFA` | Page background |
| `--color-surface` | `#FFFFFF` | Cards and surfaces |
| `--color-bg-warm` | `#F5EDE8` | Warm section bg |
| `--color-dark` | `#2C1810` | Dark Chocolate — dark sections + primary text |
| `--color-darker` | `#1A0C07` | Footer background |
| `--color-accent` | `#C8A96E` | Gold — used sparingly (9 touch points max) |
| `--color-accent-hover` | `#B8975A` | Gold hover |
| `--color-accent-light` | `#FEF3C7` | Gold tint for badges |
| `--color-text-secondary` | `#6B7280` | Body text |
| `--color-text-tertiary` | `#9CA3AF` | Hints and captions |
| `--color-border` | `#E5E7EB` | All borders |
| `--color-success` | `#16A34A` | Live / active states |
| `--color-info` | `#2563EB` | Info / Meta Ads |

### Gold application rules — THE MOST IMPORTANT RULE

Gold (`#C8A96E`) is used in EXACTLY these 9 places. Nowhere else.

1. The `X` letter in TECHLARX wordmark
2. Primary CTA button backgrounds
3. Section number labels (01, 02, 03...)
4. The SVG path line in How We Work timeline
5. Service card border + highlight badge on hover
6. Star ratings in testimonials
7. Arrow icon `→` on CTA buttons
8. Globe marker dots + arc connections
9. Active status pill dot (SEO)

**Gold is NEVER used as:** body text colour, large background fills, link underlines, decorative patterns, icon fills except the 9 above.

### Section background rhythm (Apple-style cinematic pacing)

```
Section 01 (Nav):              transparent → rgba(245,237,232,0.92) on scroll
Section 02 (Hero):             #FAFAFA (pearl white)
Section 03 (Trust Bar):        #2C1810 (dark chocolate)
Section 04 (Problem/Solution): #FAFAFA (pearl white)
Section 05 (Services):         #FFFFFF (pure white)
Section 06 (How We Work):      #F5EDE8 (warm tinted)
Section 07 (Portfolio):        #FFFFFF (pure white)
Section 08 (Testimonials):     #FAFAFA (pearl white)
Section 09 (CTA):              #2C1810 (dark chocolate) ← ONLY fully dark section
Section 10 (Footer):           #1A0C07 (deeper chocolate)
```

This alternation creates depth and pacing — just like Apple alternates black and #f5f5f7. Light sections feel open and informational. Dark sections feel immersive and premium.

---

## 2. TYPOGRAPHY

### Fonts — CRITICAL

**DO NOT use Inter, Roboto, Arial, or system fonts for display text.**
The frontend-design skill explicitly prohibits generic fonts. These are wrong for a luxury agency brand.

```css
/* Clash Display — headlines */
/* Download free from: https://www.fontshare.com/fonts/clash-display */
/* Variable font: weights 200–700 */
/* Use for: ALL headlines, section numbers, wordmark */

/* Satoshi — body + UI */
/* Download free from: https://www.fontshare.com/fonts/satoshi */
/* Variable font: weights 300–900 */
/* Use for: body text, nav links, buttons, captions, tags */
```

**Why Clash Display:** Similar optical precision to Apple's SF Pro Display. Tight letter-spacing at large sizes creates headlines that feel machined, not typeset — confident and premium. The geometric shapes pair beautifully with the X mark logo.

**Why Satoshi:** Warm, refined sans-serif. Never generic. Reads beautifully at small sizes — perfect for Satoshi 400 body text and Satoshi 600 UI labels.

### next/font setup

```typescript
// app/layout.tsx
import localFont from 'next/font/local'

const clashDisplay = localFont({
  src: [
    { path: '../public/fonts/ClashDisplay-Variable.woff2', weight: '200 700' }
  ],
  variable: '--font-clash',
  display: 'swap',
})

const satoshi = localFont({
  src: [
    { path: '../public/fonts/Satoshi-Variable.woff2', weight: '300 900' }
  ],
  variable: '--font-satoshi',
  display: 'swap',
})

// Apply: className={`${clashDisplay.variable} ${satoshi.variable}`}
```

### Tailwind config additions

```typescript
// tailwind.config.ts
fontFamily: {
  clash: ['var(--font-clash)', 'system-ui', 'sans-serif'],
  satoshi: ['var(--font-satoshi)', 'system-ui', 'sans-serif'],
},
```

### Type scale

| Token | Size | Font | Weight | Tracking | Line-height | Used for |
|-------|------|------|--------|----------|-------------|----------|
| Hero headline | `clamp(46px, 5.5vw, 76px)` | Clash Display | 700 | `-0.03em` | `1.05` | Hero H1 |
| Section headline | `clamp(36px, 4vw, 56px)` | Clash Display | 700 | `-0.03em` | `1.1` | Section H2 |
| Sub-headline | `clamp(24px, 3vw, 36px)` | Clash Display | 600 | `-0.02em` | `1.2` | Card headlines |
| Card title | `18px` | Clash Display | 700 | `-0.01em` | `1.3` | Service card titles |
| Body large | `18px` | Satoshi | 400 | `0` | `1.7` | Hero sub-text |
| Body | `15px` | Satoshi | 400 | `0` | `1.7` | Body copy |
| Body small | `13px` | Satoshi | 400 | `0` | `1.6` | Card descriptions |
| Button | `15px` | Satoshi | 600 | `0` | `1` | All buttons |
| Label | `11px` | Satoshi | 600 | `0.10em` | `1` | Badges, pills |
| Caption | `10px` | Satoshi | 500 | `0.12em` | `1` | Section labels (ALL CAPS) |
| Nav link | `15px` | Satoshi | 500 | `0` | `1` | Navigation |
| Tagline | `8px` | Satoshi | 400 | `0.15em` | `1` | Logo tagline |

### Headline rules (from Apple HIG + our spec)

```
✓ Always Clash Display for headlines
✓ Always font-weight 700 for main headlines (NEVER 800 with Clash Display — it's too heavy)
✓ Always tracking -0.03em for display sizes (creates the machined, Apple feeling)
✓ Always leading-[1.05] for hero, leading-[1.1] for section headlines
✓ Never use Clash Display for body text
✓ Never use tracking wider than 0 on headlines
```

---

## 3. SPACING

```css
/* Spacing scale — use only these values */
--space-1:  4px;    /* Tight micro gaps */
--space-2:  8px;    /* Component internal gaps */
--space-3:  12px;   /* Between related elements */
--space-4:  16px;   /* Standard gap */
--space-5:  20px;   /* Card internal padding (small) */
--space-6:  24px;   /* Headline → sub-text gap */
--space-8:  32px;   /* Sub-text → buttons gap, badge → headline gap */
--space-10: 40px;   /* Buttons → social proof gap */
--space-12: 48px;   /* Section sub-element spacing */
--space-16: 64px;   /* Section padding (min) */
--space-20: 80px;   /* Section padding (standard) */
--space-24: 96px;   /* Large section padding */
--space-32: 128px;  /* Hero top padding (clears fixed nav) */

/* Layout */
--container-max: 1280px;
--container-px-mobile:  24px;   /* px-6 */
--container-px-tablet:  48px;   /* md:px-12 */
--container-px-desktop: 80px;   /* xl:px-20 */
--section-py: clamp(64px, 8vw, 120px);
```

### Critical spacing values — NEVER deviate

These specific values solve the spacing bugs seen in previous builds:

| Element | Value | Tailwind | Why |
|---------|-------|---------|-----|
| Hero top padding | 128px | `pt-32` | Clears 64px fixed nav + 64px breathing room |
| Badge → Headline | 32px | `mb-8` | Prevents cramping — they look glued at less |
| Headline → Sub-text | 24px | `mb-6` | Visual separation of hierarchy levels |
| Sub-text → Buttons | 32px | `mb-8` | Breathing room before CTA |
| Buttons → Social proof | 40px | `mb-10` | Clear section separation |
| Button padding | 14px / 28px | `py-3.5 px-7` | Tappable, premium-feeling, never link-like |
| Gap between buttons | 12px | `gap-3` | Distinct but related |
| Avatar → proof text | 12px | `gap-3` | Comfortable reading gap |
| Section padding | `clamp(64px,8vw,120px)` | `py-section` | Cinematic breathing room |
| Card padding | 28px | `p-7` | Generous card interior |

---

## 4. BORDER RADIUS

```css
--radius-sm:   6px;      /* Tags, small pills */
--radius-md:   10px;     /* Small cards, inputs */
--radius-lg:   16px;     /* Standard cards */
--radius-xl:   20px;     /* Large cards, hero dashboard */
--radius-full: 9999px;   /* Badges, avatars, status pills */
```

---

## 5. SHADOWS

```css
/* All shadows use dark chocolate undertones — never cool grey */
--shadow-sm:   0 1px 3px rgba(44,24,16,0.06), 0 1px 2px rgba(44,24,16,0.04);
--shadow-md:   0 4px 16px rgba(44,24,16,0.06), 0 2px 6px rgba(44,24,16,0.04);
--shadow-lg:   0 10px 40px rgba(44,24,16,0.08), 0 4px 16px rgba(44,24,16,0.04);
--shadow-xl:   0 20px 60px rgba(44,24,16,0.10), 0 8px 24px rgba(44,24,16,0.06);

/* Gold glow — hover on primary CTA and active service cards */
--shadow-gold: 0 0 0 3px rgba(200,169,110,0.20), 0 4px 16px rgba(200,169,110,0.15);

/* Card float — hero stat cards and globe */
--shadow-float: 0 4px 16px rgba(44,24,16,0.06), 0 1px 4px rgba(44,24,16,0.04);
```

---

## 6. COMPONENT SPECIFICATIONS

### Primary Button (Gold CTA)

```css
background:    var(--color-accent);   /* #C8A96E */
color:         var(--color-dark);     /* #2C1810 — dark text on gold for contrast */
font-family:   var(--font-satoshi);
font-size:     15px;
font-weight:   600;
padding:       14px 28px;            /* py-3.5 px-7 — NEVER reduce */
border-radius: var(--radius-lg);     /* 16px */
border:        none;
transition:    all 0.2s ease;

/* Hover */
background:    var(--color-accent-hover);  /* #B8975A */
box-shadow:    var(--shadow-gold);
transform:     translateY(-1px);

/* Has gold → arrow icon, shifts 2px right on hover */
/* Optional: ShinyButton from 21st.dev for shimmer sweep */
```

**Critical:** Primary button text colour is `var(--color-dark)` (#2C1810) NOT white. Gold background + dark chocolate text = maximum contrast + palette cohesion.

### Ghost / Secondary Button

```css
background:    transparent;
color:         var(--color-dark);
font-family:   var(--font-satoshi);
font-size:     15px;
font-weight:   600;
padding:       14px 28px;            /* Same as primary — ALWAYS */
border-radius: var(--radius-lg);
border:        1px solid var(--color-border);
transition:    all 0.2s ease;

/* Hover */
background:    var(--color-dark);
color:         white;
border-color:  var(--color-dark);
```

### Gold Pill Badge (hero + section intros)

```css
display:       inline-flex;
align-items:   center;
gap:           8px;
border:        1px solid var(--color-accent-border);  /* rgba(200,169,110,0.30) */
background:    var(--color-accent-dim);               /* rgba(200,169,110,0.08) */
padding:       6px 16px;
border-radius: var(--radius-full);

/* Text */
color:         var(--color-accent);
font-family:   var(--font-satoshi);
font-size:     11px;
font-weight:   600;
letter-spacing: 0.10em;
text-transform: uppercase;
```

### Section Label (number + name)

```css
/* e.g. "01 — THE PROBLEM" */
display:    flex;
align-items: center;
gap:        12px;
margin-bottom: 16px;

.section-number {
  font-family:    var(--font-satoshi);
  font-size:      13px;
  font-weight:    700;
  color:          var(--color-accent);    /* Gold */
  letter-spacing: 0.05em;
}

.section-divider {
  width:      24px;
  height:     1px;
  background: var(--color-border);
}

.section-name {
  font-family:    var(--font-satoshi);
  font-size:      10px;
  font-weight:    600;
  color:          var(--color-text-tertiary);
  letter-spacing: 0.12em;
  text-transform: uppercase;
}
```

### Service Card

```css
background:    var(--color-surface);
border:        1px solid var(--color-border);
border-radius: var(--radius-xl);     /* 20px */
padding:       28px;
transition:    all 0.3s ease;

/* Icon container */
.icon-wrap {
  width: 44px; height: 44px;
  border-radius: var(--radius-lg);   /* 16px */
  background: var(--color-accent-light);  /* #FEF3C7 */
  display: flex; align-items: center; justify-content: center;
  font-size: 22px;
  margin-bottom: 16px;
}

/* Title */
font-family: var(--font-clash);
font-size:   18px;
font-weight: 700;
color:       var(--color-dark);
letter-spacing: -0.01em;
margin-bottom: 10px;

/* Description */
font-family:  var(--font-satoshi);
font-size:    14px;
font-weight:  400;
color:        var(--color-text-secondary);
line-height:  1.7;

/* Highlight badge */
background:   var(--color-accent-light);
color:        var(--color-accent);
font-family:  var(--font-satoshi);
font-size:    10px;
font-weight:  600;
letter-spacing: 0.04em;
text-transform: uppercase;
padding:      3px 10px;
border-radius: var(--radius-full);

/* Hover state */
border-color: var(--color-accent);
box-shadow:   var(--shadow-gold);
transform:    translateY(-2px);

/* Gold arrow → appears on hover */
color: var(--color-accent);
transition: transform 0.2s;
/* shifts x by 2px on hover */
```

### Navigation Bar

```css
/* Default */
position: fixed; top: 0; width: 100%; z-index: 50;
background: transparent;
padding: 20px 80px;
transition: all 0.3s ease;

/* Scrolled */
background: rgba(245, 237, 232, 0.92);   /* warm pearl — NOT cold rgba(250,250,250) */
backdrop-filter: blur(20px);
-webkit-backdrop-filter: blur(20px);
border-bottom: 1px solid var(--color-border);
padding: 14px 80px;

/* Nav link */
font-family: var(--font-satoshi);
font-size:   15px;
font-weight: 500;
color:       var(--color-dark);
transition:  color 0.2s;

/* Nav link hover */
color: var(--color-accent);

/* Book a Call button */
background:    var(--color-dark);    /* #2C1810 */
color:         white;
font-family:   var(--font-satoshi);
font-size:     14px;
font-weight:   600;
padding:       9px 22px;
border-radius: var(--radius-lg);
border:        1px solid transparent;
transition:    all 0.2s;

/* Book a Call hover */
background:   transparent;
color:        var(--color-dark);
border-color: var(--color-dark);
```

### Stat Card (floating, hero)

```css
background:    var(--color-surface);
border:        1px solid var(--color-border);
border-radius: var(--radius-xl);     /* 20px */
padding:       14px 16px;
box-shadow:    var(--shadow-float);
min-width:     130px;

.stat-value {
  font-family:    var(--font-clash);
  font-size:      22px;
  font-weight:    700;
  color:          var(--color-dark);
  letter-spacing: -0.02em;
  line-height:    1;
}

.stat-label {
  font-family:    var(--font-satoshi);
  font-size:      10px;
  font-weight:    500;
  color:          var(--color-text-tertiary);
  text-transform: uppercase;
  letter-spacing: 0.06em;
  margin-top:     4px;
}
```

### Status Pill (hero, active services)

```css
display:       inline-flex;
align-items:   center;
gap:           8px;
background:    var(--color-surface);
border:        1px solid var(--color-border);
border-radius: var(--radius-full);
padding:       5px 12px;
box-shadow:    var(--shadow-sm);

font-family:   var(--font-satoshi);
font-size:     11px;
font-weight:   500;
color:         var(--color-dark);
white-space:   nowrap;

.dot {
  width: 6px; height: 6px;
  border-radius: 50%;
  /* Active: #16A34A */
  /* Gold (SEO): var(--color-accent) */
  /* Info (Meta): #2563EB */
  animation: pulse 2s ease-in-out infinite;
}
```

### CTA Section (dark — Section 09)

```css
/* Section */
background: var(--color-dark);   /* #2C1810 */
padding:    var(--section-py) var(--container-px-desktop);

/* Primary button on dark — reversed colours */
background: var(--color-accent);   /* Gold */
color:      var(--color-dark);     /* Dark chocolate text on gold */
/* This is the only place where primary button uses gold bg + dark text */
/* On light backgrounds: gold bg + dark text */
/* On dark backgrounds: gold bg + dark text (same — always high contrast) */

/* Secondary on dark */
border:  1px solid rgba(200,169,110,0.30);
color:   var(--color-accent);
background: transparent;

/* Trust line */
color: rgba(255, 255, 255, 0.30);
font-family: var(--font-satoshi);
font-size: 12px;
letter-spacing: 0.05em;
```

---

## 7. ANIMATION SYSTEM

### Timing functions

```css
--ease-out-expo:  cubic-bezier(0.16, 1, 0.3, 1);    /* Primary — feels fast + luxurious */
--ease-out-quart: cubic-bezier(0.25, 1, 0.5, 1);    /* Secondary — slightly more linear */
--ease-in-out:    cubic-bezier(0.4, 0, 0.2, 1);     /* Loops — float animation */

/* Durations */
--dur-fast:   150ms;   /* Hover colour transitions */
--dur-normal: 250ms;   /* Hover transforms */
--dur-slow:   650ms;   /* Entrance animations */
--dur-slower: 900ms;   /* Section-level entrances */
```

### Entrance animation (all sections)

```typescript
// Standard entrance — use for every element that reveals on scroll
const fadeUp = {
  initial: { opacity: 0, y: 28 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.65, ease: [0.16, 1, 0.3, 1] }
}

// Stagger delays for left column elements:
// Badge:      delay 0s
// Headline:   delay 0.08s
// Sub-text:   delay 0.16s
// Buttons:    delay 0.24s
// Proof:      delay 0.32s

// Right column (globe/visual):
// Scale + opacity: 0.92→1, 0→1, duration 0.9s, delay 0.2s
```

### Float animation (hero globe)

```typescript
// Framer Motion
animate={{ y: [0, -10, 0] }}
transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
```

### Pulse animation (live dots)

```css
@keyframes pulse-dot {
  0%, 100% { opacity: 1; transform: scale(1); }
  50% { opacity: 0.5; transform: scale(0.85); }
}
/* duration: 2s, ease-in-out, infinite */
```

### Prefers-reduced-motion (ALWAYS include)

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}
```

---

## 8. GLOBE COMPONENT TOKENS

```typescript
// InteractiveGlobe props for Techlarx
dotColor:        "rgba(200, 169, 110, ALPHA)"  // Gold dots
arcColor:        "rgba(200, 169, 110, 0.35)"   // Gold connection arcs
markerColor:     "#C8A96E"                     // Gold city markers
autoRotateSpeed: 0.0025                        // Slow, premium rotation
bgGlow:          "rgba(200, 169, 110, 0.04)"   // Subtle gold glow behind globe

// Key markers (larger dot + bolder label)
KEY_CITIES = ['Chicago', 'Mahabubnagar']

// All markers
MARKERS = [
  { lat: 41.85, lng: -87.65, label: 'Chicago' },       // KEY
  { lat: 16.73, lng: 77.98,  label: 'Mahabubnagar' },  // KEY
  { lat: 51.51, lng: -0.13,  label: 'London' },
  { lat: 25.20, lng: 55.27,  label: 'Dubai' },
  { lat: 1.35,  lng: 103.82, label: 'Singapore' },
  { lat: 19.08, lng: 72.88,  label: 'Mumbai' },
  { lat: 40.71, lng: -74.01, label: 'New York' },
  { lat: 28.61, lng: 77.21,  label: 'Delhi' },
  { lat: -33.87,lng: 151.21, label: 'Sydney' },
  { lat: 48.86, lng: 2.35,   label: 'Paris' },
]
```

---

## 9. RESPONSIVE DESIGN TOKENS

```css
/* Container padding — responsive */
.container {
  max-width: var(--container-max);      /* 1280px */
  margin: 0 auto;
  padding-left:  var(--container-px-mobile);   /* 24px */
  padding-right: var(--container-px-mobile);
}

@media (min-width: 768px) {
  .container {
    padding-left:  var(--container-px-tablet);  /* 48px */
    padding-right: var(--container-px-tablet);
  }
}

@media (min-width: 1280px) {
  .container {
    padding-left:  var(--container-px-desktop); /* 80px */
    padding-right: var(--container-px-desktop);
  }
}

/* Mobile-specific overrides */
@media (max-width: 640px) {
  /* Hero headline: clamp minimum is 40px — never smaller */
  /* Buttons: same px-7 py-3.5 padding — never reduce on mobile */
  /* Services: 1 column */
  /* How We Work: vertical timeline */
  /* Globe: simplified, no floating stat cards */
}
```

---

## 10. HOW TO USE THIS FILE IN PROMPTS

### Stitch prompt prefix (paste at top of every prompt)
```
Read DESIGN.md completely before generating any code. Every colour, spacing value, font, and component specification is a MANDATORY requirement — not a suggestion. Do not use Tailwind defaults or shadcn styles that conflict with DESIGN.md. Use CSS variables from DESIGN.md, never hardcoded hex values. Gold (#C8A96E) appears in exactly 9 places — do not add it anywhere else. Headlines use Clash Display font-weight 700. Buttons must use padding py-3.5 px-7 minimum.
```

### Claude Code prompt prefix (paste at start of every VS Code session)
```
Read CLAUDE.md and DESIGN.md completely before writing any code. Apply the frontend-design skill with luxury/refined tone. Design reference: Apple.com (cinematic spacing) + Hermès (dark chocolate + gold). Every section has a full spec in CLAUDE.md Section 5 — read it before building. Build static structure first, animations second. Run npm run build after each section.
```

### Quick reference cheatsheet (for section-specific prompts)
```
Background alternation:  Pearl(#FAFAFA) → Dark(#2C1810) → Pearl → White → Warm(#F5EDE8) → White → Pearl → Dark
Primary text:            var(--color-dark) = #2C1810
Gold accent:             var(--color-accent) = #C8A96E (9 uses only)
Headline font:           Clash Display 700, -0.03em tracking
Body font:               Satoshi 400-600
Button padding:          py-3.5 px-7 (NEVER less)
Section top padding:     pt-32 (hero), pt-section (others)
Badge → Headline gap:    mb-8 (32px)
Subtext → Buttons gap:   mb-8 (32px)
Buttons → Proof gap:     mb-10 (40px)
```

---

*DESIGN.md — Techlarx Visual Token Bible*
*Palette: Pearl & Ink + Dark Chocolate (#2C1810)*
*Version 2.0 — April 2026*
*Compatible with: Claude Code · Stitch · Cursor · v0 · Lovable*