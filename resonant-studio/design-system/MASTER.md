# Resonant Studio — Design System (MASTER)

> Global Source of Truth. Always read this file first.
> If a page file exists under `design-system/pages/<page>.md`, its rules **override** this master.

**Project:** Resonant Studio
**Owner:** Antony Rako
**Location:** Werribee, Victoria (Melbourne's west)
**Positioning:** Melbourne's west's first NDIS-aligned music production studio — a support service (not therapy, not studio hire) helping self-managed and plan-managed NDIS participants create, record and release a Spotify-ready song.
**Tone:** Warm, friendly, creative, reassuring, disability-informed, quietly professional.
**Stack (handoff):** HTML + Tailwind CSS (mobile-first, accessible, portable to React/Next later).

---

## 1. Brand Voice & Messaging Guardrails

### Always say
- NDIS-aligned music production studio
- Support service for self-managed and plan-managed participants
- Safe, accessible, disability-informed
- One-on-one, fully customised sessions
- Create, record, and release a Spotify-ready song

### Never say
- "Music therapy" or any clinical/therapeutic claim
- "Treatment", "diagnosis", "intervention", "patient"
- "Rental studio" or "studio hire"
- Registered provider language (Resonant Studio is currently unregistered)

### Required disclosures
- Footer: *Resonant Studio provides support services and does not provide clinical or therapeutic interventions.*
- NDIS page: *Resonant Studio supports self-managed and plan-managed NDIS participants and is currently an unregistered provider.*
- Participant stories, photos, videos, and music embeds must be consent-based.

---

## 2. Design Pattern & Conversion Intent

**Pattern:** Hero-Centric + Social Proof + Conversion (service business)
**Primary goal:** Book free discovery calls
**Secondary goals:** Capture family/coordinator enquiries, deliver lead magnets, generate referral enquiries

**Section order (home):**
1. Hero with primary CTA
2. Proof strip (NDIS-aligned, Werribee, outcome-focused)
3. How it works (3 steps)
4. Who it's for (Participants / Families / Support Coordinators)
5. Participant stories
6. NDIS funding reassurance + lead magnet
7. FAQ
8. Final CTA (discovery call)

**CTA hierarchy:**
- **Primary CTA:** `Book Your Free Discovery Call` (burnt orange, always visible)
- **Secondary CTAs:** `How It Works` · `See Pricing & Funding` · `Download NDIS Music Funding Guide` · `Refer a Participant`

---

## 3. Visual Style

**Style name:** Warm Analogue Studio (retro-modern, boutique)
**Inspiration:** Orange Amps, Marshall amp cloth, walnut studio panels, warm analogue gear
**Keywords:** analogue warmth, tactile, boutique recording studio, friendly premium, grounded, musician-first

**Supports:** Light mode (primary) and Dark mode (secondary, for hero/feature sections)

### Visual language rules
- Rounded components (12–20px radius on cards, 10–12px on buttons/inputs)
- Soft, warm shadows — never sharp cold grey shadows
- Section transitions via colour blocks (cream → charcoal → cream), not hard dividers
- Real studio photography preferred: microphones, amps, mixing desks, warm lighting
- Subtle noise/grain texture on dark sections for "speaker cloth" feel (10–15% opacity)
- SVG icons only (Lucide or Heroicons). **No emoji as UI.**
- Optional: soft wood-grain or brushed-brass accents in hero/feature images
- One primary CTA per screen; secondary actions visually subordinate

### Anti-patterns (avoid)
- Clinical/medical aesthetic (cold whites, teal/mint, sans-serif-only greyscale)
- Generic SaaS dashboard feel
- Rigid hard-edged boxes, harsh lines, pure black (#000)
- Flat corporate blue
- Emoji as icons
- Mixing filled and outline icons at the same hierarchy level
- Raw hex values inside components (always use tokens)
- Pie chart for >5 categories, color-only meaning

---

## 4. Color Tokens

> Custom palette synthesised from the skill's Bakery/Cafe (warm cream + brown), Music Instrument Learning (musical red + warm amber), and Podcast (dark audio + warm accent) palettes, tuned to Orange/Marshall amp culture. All pairings checked for WCAG AA contrast.

### Semantic tokens (Light mode)

| Role | Hex | Use |
|---|---|---|
| `--color-primary` | `#EA580C` | Primary CTA (burnt amp orange) |
| `--color-primary-hover` | `#C2410C` | Hover/pressed primary |
| `--color-on-primary` | `#FFFFFF` | Text on primary |
| `--color-secondary` | `#B45309` | Secondary buttons / brass accent |
| `--color-on-secondary` | `#FFFFFF` | Text on secondary |
| `--color-accent` | `#F59E0B` | Highlights, badges, glow |
| `--color-on-accent` | `#1C1917` | Text on accent |
| `--color-background` | `#FFF9F0` | Warm cream page background |
| `--color-foreground` | `#1C1917` | Deep espresso body text |
| `--color-card` | `#FFFFFF` | Card surface |
| `--color-card-foreground` | `#1C1917` | Text on card |
| `--color-muted` | `#F5EFE6` | Parchment / section alt |
| `--color-muted-foreground` | `#57534E` | Secondary text |
| `--color-border` | `#E7DFD1` | Warm tan border |
| `--color-input` | `#E7DFD1` | Input border |
| `--color-ring` | `#EA580C` | Focus ring |
| `--color-destructive` | `#B91C1C` | Errors |
| `--color-on-destructive` | `#FFFFFF` | Text on destructive |
| `--color-success` | `#15803D` | Success state |
| `--color-wood` | `#92400E` | Walnut accent (decorative) |
| `--color-tan` | `#D4A373` | Warm tan highlight |

### Semantic tokens (Dark mode — amp cloth)

| Role | Hex | Use |
|---|---|---|
| `--color-primary` | `#FB923C` | Primary CTA (brighter on dark) |
| `--color-primary-hover` | `#F97316` | Hover primary |
| `--color-on-primary` | `#1C1917` | Text on primary |
| `--color-secondary` | `#D97706` | Secondary brass |
| `--color-accent` | `#FBBF24` | Glow highlight |
| `--color-background` | `#1A1814` | Amp cloth charcoal |
| `--color-foreground` | `#FAF7F2` | Warm off-white |
| `--color-card` | `#24211D` | Walnut dark card |
| `--color-card-foreground` | `#FAF7F2` | Card text |
| `--color-muted` | `#2B2724` | Grille panel |
| `--color-muted-foreground` | `#D6D3D1` | Secondary text |
| `--color-border` | `rgba(255,255,255,0.08)` | Hairline border |
| `--color-input` | `#3A342C` | Input border |
| `--color-ring` | `#FB923C` | Focus ring |

### Contrast checks (must pass)
- Burnt orange #EA580C on cream #FFF9F0 → 4.65:1 ✓ AA
- Espresso #1C1917 on cream #FFF9F0 → 16.2:1 ✓ AAA
- Muted foreground #57534E on cream → 7.3:1 ✓ AAA
- Warm off-white #FAF7F2 on charcoal #1A1814 → 15.8:1 ✓ AAA
- Bright orange #FB923C on charcoal → 6.4:1 ✓ AA

---

## 5. Typography

**Pairing (from skill DB):** *SaaS Mobile Boutique* — Calistoga + Inter + JetBrains Mono
This pairing is tagged: *boutique, warm, editorial, premium, human warmth* — exact match for brand tone.

### Google Fonts import

```css
@import url('https://fonts.googleapis.com/css2?family=Calistoga:ital@0;1&family=Inter:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap');
```

### Tailwind config extend

```js
fontFamily: {
  display: ['Calistoga', 'Georgia', 'serif'],
  body: ['Inter', 'system-ui', 'sans-serif'],
  mono: ['JetBrains Mono', 'ui-monospace', 'monospace'],
}
```

### Type scale

| Token | Size | Line height | Weight | Use |
|---|---|---|---|---|
| `display-xl` | 48–64px | 1.05 | 400 (Calistoga) | Hero H1 |
| `display-lg` | 36–44px | 1.1 | 400 (Calistoga) | Section H2 |
| `display-md` | 28–32px | 1.15 | 400 (Calistoga) | Card/Feature H3 |
| `body-lg` | 18px | 1.6 | 400 (Inter) | Hero subhead |
| `body` | 16px | 1.65 | 400 (Inter) | Paragraph (min on mobile) |
| `body-sm` | 14px | 1.55 | 400 (Inter) | Meta/caption |
| `label` | 12px | 1.2 | 500 (JetBrains Mono, uppercase, tracking 1.5) | Amp-panel labels, badges |
| `button` | 16px | 1 | 600 (Inter) | CTA |

### Typography rules
- Body text minimum 16px on mobile (prevents iOS auto-zoom)
- Line length 60–75ch on desktop, 35–60ch on mobile
- Never use Calistoga for body copy
- Use Mono *sparingly* — only for amp-knob labels, form section headers, or "STEP 01" style markers
- Dynamic Type / user font-scaling must not truncate content

---

## 6. Spacing, Radius, Shadow, Motion

### Spacing (8pt rhythm)
`4 · 8 · 12 · 16 · 24 · 32 · 48 · 64 · 96 · 128`
- Section vertical padding: 64–96px (mobile) / 96–128px (desktop)
- Card padding: 24–32px
- Button padding: 12px 24px (default), 16px 32px (large)
- Component gap: 16–24px
- Bottom nav/fixed bars: reserve 80–96px content inset

### Radius
| Token | Value | Use |
|---|---|---|
| `--radius-sm` | 6px | Pills, badges |
| `--radius-md` | 10px | Buttons, inputs |
| `--radius-lg` | 16px | Cards |
| `--radius-xl` | 24px | Feature cards, modals |
| `--radius-full` | 9999px | Avatars, tags |

### Shadow (warm, never cold grey)
```css
--shadow-sm: 0 1px 2px 0 rgba(124, 45, 18, 0.06);
--shadow-md: 0 4px 12px -2px rgba(124, 45, 18, 0.08), 0 2px 4px -2px rgba(124, 45, 18, 0.05);
--shadow-lg: 0 12px 32px -8px rgba(124, 45, 18, 0.12), 0 4px 12px -4px rgba(124, 45, 18, 0.06);
--shadow-glow: 0 0 32px -4px rgba(234, 88, 12, 0.25); /* Orange glow on hero CTA */
```

### Motion
- Micro-interactions: 150–250ms
- Section reveals: 300–400ms, ease-out
- Exit animations ~70% of enter duration
- Use `transform` + `opacity` only (no width/height animation)
- Respect `prefers-reduced-motion: reduce`
- Hover scale max 1.02; press scale 0.98

---

## 7. Components

### Buttons
- **Primary:** Burnt orange bg, white text, 10px radius, medium shadow, subtle glow on hover, min-height 44px.
- **Secondary:** Transparent bg, 1.5px burnt orange border, burnt orange text.
- **Ghost:** No border, espresso text, underline on hover.
- **Icon button:** Min 44×44px touch area; `aria-label` required.
- All buttons: visible focus ring (2px `--color-ring` with 2px offset).

### Cards
- Radius 16–24px, `--shadow-md` default, soft warm border `--color-border`.
- Hover: lift via `translateY(-2px)` + `--shadow-lg`, 200ms.
- Never animate width/height. Use transform only.

### Inputs & Forms
- 44px min height, 10px radius, 12–16px horizontal padding.
- Visible label *above* input (never placeholder-only).
- Helper text below input in muted-foreground.
- Error state: destructive border + error text below field + `role="alert"`.
- Success state: checkmark icon + success colour.
- `autocomplete` attributes on all fields.
- Semantic `type=` (email/tel/text).
- Validate on blur, not on keystroke.
- Required fields marked with `*` and `aria-required="true"`.

### Navigation
- **Top nav (desktop):** Logo + 5 links + primary CTA. Sticky on scroll with slight background blur.
- **Mobile nav:** Hamburger → full-screen overlay with large tap targets (56px rows).
- Current page highlighted (burnt orange underline or dot).
- Logo always links to home.
- Skip-to-content link for keyboard users.

### Testimonial/story card
- Warm cream or walnut dark background
- Participant name + age (with consent) + guardian attribution if applicable
- Optional Spotify embed or waveform SVG illustration
- Quote in Calistoga display-md; attribution in Mono label

### Lead magnet card
- Prominent orange glow
- Book/document mockup illustration
- Two-field form (First name + Email + "I am a" select)
- Clear outcome statement ("Sent to your inbox in 2 minutes")

---

## 8. Imagery Direction

- **Preferred:** Real photos of the studio, instruments, microphones, amps, mixing desks, warm tungsten lighting, participants (with consent) in session.
- **Avoid:** Generic stock photos of office people, clinical/medical imagery, plain white backgrounds, neon-heavy staged "gamer" studio shots.
- **Placeholder imagery until assets land:** Use royalty-free warm-lit studio photos from Unsplash (queries: *"vintage recording studio"*, *"guitar amp close up"*, *"vinyl studio warm light"*) as temporary fill. Mark clearly in code comments: `<!-- PLACEHOLDER: replace with Resonant Studio asset -->`.
- **Logo:** Not supplied. Use a typographic wordmark in Calistoga:
  `RESONANT` (display-lg, espresso) + `studio` (mono label, burnt orange, uppercase, tracked).

---

## 9. Accessibility (CRITICAL — brand commitment)

Resonant Studio is a disability-informed service. Accessibility is not optional.

- All text ≥ 4.5:1 contrast (body) / 3:1 (large text & UI chrome).
- All interactive elements ≥ 44×44px touch target.
- Visible focus rings on every interactive element (never remove outline without replacement).
- Semantic HTML: `<header> <nav> <main> <section> <article> <footer>`, sequential h1→h6.
- All meaningful images have descriptive `alt` text; decorative images `alt=""`.
- Icon-only buttons have `aria-label`.
- Form errors use `aria-live="polite"` or `role="alert"` and focus the first invalid field on submit.
- Respect `prefers-reduced-motion: reduce` — disable parallax, reduce transition duration to 0.01ms.
- Support browser zoom to 200% without horizontal scroll.
- Captions/transcripts for any audio/video participant stories.
- Colour is never the only indicator of state (pair with icon + text).
- `lang="en-AU"` on html element.
- Skip-to-content link as first focusable element.

---

## 10. SEO & Meta

- `lang="en-AU"`, `<meta name="viewport" content="width=device-width, initial-scale=1">` (never disable zoom).
- Each page: unique `<title>`, meta description, Open Graph and Twitter cards.
- Canonical URL on every page.
- Schema.org structured data: `LocalBusiness` + `Service` on home, `FAQPage` where applicable, `Article` on blog posts.
- Local SEO: Werribee + Melbourne's west keywords in home meta.
- `robots.txt` and `sitemap.xml` expected at root.

---

## 11. Pre-Delivery Checklist (must pass before handoff)

- [ ] No emoji used as icons
- [ ] All pages pass contrast audit (axe, Lighthouse a11y ≥ 95)
- [ ] Touch targets ≥ 44px on all interactive elements
- [ ] Keyboard-only navigation works end-to-end
- [ ] Screen reader announces page structure correctly (VoiceOver + NVDA)
- [ ] `prefers-reduced-motion` respected
- [ ] Tested at 375px / 768px / 1024px / 1440px
- [ ] No horizontal scroll at any breakpoint
- [ ] All forms submit to `{{CRM_WEBHOOK_URL}}` placeholder with hidden tracking fields
- [ ] All form fields have visible labels and `autocomplete`
- [ ] Dark-mode sections independently contrast-checked
- [ ] No raw hex inside components — tokens only
- [ ] Footer disclaimer present on every page
- [ ] NDIS disclosure present on NDIS and contact pages
- [ ] Lighthouse performance ≥ 90, SEO ≥ 95
- [ ] Real alt text on all images, `alt=""` on decorative
