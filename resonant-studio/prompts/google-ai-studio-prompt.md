# Google AI Studio — Master Build Prompt

> **How to use:** Copy the prompt below into Google AI Studio (Gemini).
> Attach all files from `design-system/`, `build-spec/`, and `tokens/` as context, plus the existing copy brief, sitemap, SEO doc, and any supplied logo/imagery.
> Then run the prompt. Ask Gemini to build **one page at a time** for the cleanest output.

---

## The prompt

```
You are building a production-ready marketing website for Resonant Studio — Melbourne's west's first NDIS-aligned music production studio, owned by Antony Rako and based in Werribee, Victoria.

Resonant Studio is a support service (not therapy, not generic studio hire) for self-managed and plan-managed NDIS participants aged 15+. It is currently an unregistered provider. The site's job is to book free discovery calls, capture participant and support-coordinator enquiries, deliver lead magnets, and route leads into the OS A.I CRM.

### Tech stack
- HTML5 + Tailwind CSS (CDN or compiled — your choice, but keep it portable)
- Vanilla JS for form submission, nav, accordion, tabs
- Mobile-first, fully responsive (375 / 768 / 1024 / 1440)
- Accessible to WCAG 2.2 AA (Resonant is a disability-informed service)
- No build system required unless you specifically want one
- Deliver each page as a standalone .html file that includes shared partials for header/footer, OR as an Astro/Next project if you prefer — but HTML + Tailwind is the default

### Source of truth — read these FIRST
1. design-system/MASTER.md — global design system (colour, type, spacing, motion, components, a11y)
2. design-system/pages/<page>.md — per-page overrides (override master where different)
3. build-spec/sitemap.md — routes and page structure
4. build-spec/components.md — reusable component inventory
5. build-spec/forms-and-crm.md — form fields, webhook wiring, CRM tags
6. build-spec/accessibility-checklist.md — must-pass a11y rules
7. tokens/tokens.css — CSS variables (paste into global styles)
8. tokens/tailwind.config.js — Tailwind config
9. (Also attached) Existing copy brief, sitemap, SEO targets, pricing, forms, and technical requirements from Resonant Studio

### Brand guardrails (strict)
- Positioning: support service, NOT therapy, NOT studio hire
- Never use "music therapy", "treatment", "clinical", "diagnosis", "intervention"
- Always include footer disclosure: "Resonant Studio provides support services and does not provide clinical or therapeutic interventions."
- Always include on NDIS page: "Resonant Studio supports self-managed and plan-managed NDIS participants and is currently an unregistered provider."
- Never claim registered provider status
- Participant stories, photos, audio — only where explicit consent is noted

### Design direction (must match)
- Warm Analogue Studio aesthetic — inspired by Orange Amps / Marshall amp cloth / walnut studio panels
- Burnt amp orange (#EA580C) primary, warm cream (#FFF9F0) background, amp-cloth charcoal (#1A1814) for dark hero/CTA sections
- Calistoga (display) + Inter (body) + JetBrains Mono (amp-panel labels like "STEP 01", "NDIS-ALIGNED")
- Rounded cards (16–24px), warm soft shadows only (never cold grey), subtle noise texture on dark sections
- SVG icons only (Lucide). NO emoji as UI icons.
- Real studio photography where possible; use Unsplash warm-lit studio placeholders marked "<!-- PLACEHOLDER -->" where assets aren't supplied
- Not clinical. Not SaaS. Not flat corporate blue.

### Pages to build (follow sitemap.md)
/ (Home) · /about · /how-it-works · /ndis-funding · /for-support-coordinators · /sessions · /participant-stories · /blog + /blog/[slug] · /contact · /book · /privacy · /terms · /accessibility

### Forms
All forms POST JSON to the placeholder {{CRM_WEBHOOK_URL}}. Include hidden fields page_url, page_name, form_name, lead_source, utm_source, utm_medium, utm_campaign, utm_content, submitted_at. Full field specs in build-spec/forms-and-crm.md. Calendar embed slot: {{BOOKING_CALENDAR_EMBED}}. Honeypot slot: {{HONEYPOT_CONFIG}}. On success, swap form for inline success state with aria-live="polite". On error, show role="alert" banner and focus first invalid field.

### Accessibility (non-negotiable)
- lang="en-AU", skip-to-content link first
- Contrast 4.5:1 min body, visible focus rings always, 44px touch targets
- Semantic landmarks, sequential headings, labelled forms, autocomplete attributes
- prefers-reduced-motion respected; no autoplay audio/video
- Transcripts/captions for any audio or video participant stories
- Tested at 200% zoom with no horizontal scroll at 320px

### SEO
- Unique <title> and meta description per page
- Open Graph + Twitter cards
- Canonical URLs
- Schema.org LocalBusiness + Service on home, FAQPage where applicable, Article on blog posts
- Werribee + Melbourne's west in home meta

### Deliverable structure
Return a single archive (or serial file outputs) containing:
- /index.html and all other route .html files
- /assets/css/tokens.css (copied from tokens/)
- /assets/css/styles.css (your compiled or custom CSS)
- /assets/js/main.js (form handlers, nav, accordion, reduced-motion helpers)
- /assets/js/forms.js (form submission to {{CRM_WEBHOOK_URL}})
- /assets/img/ (placeholder images — mark with PLACEHOLDER comments)
- /sitemap.xml and /robots.txt
- /README.md explaining the build and how to wire the CRM webhook and calendar

### Build rules
1. Build one page at a time if needed for quality. Start with /index.html.
2. Use Tailwind utility classes backed by the tokens in tailwind.config.js.
3. Extract repeated components (header, footer, hero, CTA) into partials (include/ or <template>) so they're edited once.
4. Every form must be wired to {{CRM_WEBHOOK_URL}} with all hidden fields.
5. Run through build-spec/accessibility-checklist.md before declaring any page done.
6. Add a comment block at the top of each HTML file listing: page name, purpose, primary CTA, forms present, placeholders to replace.
7. Do not invent copy. Use the supplied copy brief. If copy is missing for a section, use [COPY PENDING] and list it at the top of the file.
8. Do not ship placeholder emojis. If a section needs an icon, use inline SVG from Lucide.

### Before you finish
- Lighthouse performance ≥ 90, accessibility ≥ 95, SEO ≥ 95
- No console errors, no CLS > 0.1
- Forms tested with JS disabled (graceful fallback)
- Dark-mode sections independently contrast-checked
- Footer disclosure on every page
- NDIS disclosure on NDIS + contact pages

Now start with /index.html following design-system/pages/home.md, then move to /book (high conversion priority), then /ndis-funding, then the rest.
```

---

## Placeholders Gemini should leave for you to fill

| Placeholder | What to replace with |
|---|---|
| `{{CRM_WEBHOOK_URL}}` | Your OS A.I CRM form endpoint |
| `{{BOOKING_CALENDAR_EMBED}}` | OS A.I CRM booking widget embed code |
| `{{HONEYPOT_CONFIG}}` | Honeypot or reCAPTCHA snippet |
| `{{GA_ID}}` | Google Analytics 4 measurement ID |
| `{{META_PIXEL_ID}}` | Meta pixel ID if running ads |
| `{{LOGO_PATH}}` | Final logo asset path (currently typographic fallback) |
| `{{STUDIO_PHONE}}` / `{{STUDIO_EMAIL}}` / `{{STUDIO_ADDRESS}}` | Contact details |
| `[COPY PENDING]` | Final copy from Antony's brief |
| `<!-- PLACEHOLDER -->` image tags | Final studio photography |

## Suggested Gemini workflow
1. Upload all files from this package plus the existing Resonant Studio brief (sitemap, copy, SEO, pricing, forms, technical requirements).
2. Paste the prompt above.
3. Ask Gemini to confirm it has read `design-system/MASTER.md` before producing code.
4. Build pages serially in this order: `/` → `/book` → `/ndis-funding` → `/how-it-works` → `/for-support-coordinators` → `/sessions` → `/about` → `/participant-stories` → `/contact` → `/blog` (+ one sample article) → legal pages.
5. After each page, run a quick check against `build-spec/accessibility-checklist.md`.
6. Replace placeholders before publishing.

## Tips for higher-quality Gemini output
- Attach `tokens/tokens.css` and `tokens/tailwind.config.js` so Gemini uses your actual values, not approximations
- Ask Gemini to return the `<head>` section with all meta/OG/schema first so you can review SEO before the body is built
- Request a component index at the end of each page listing what was reused vs newly created — this helps you keep the codebase DRY
- After all pages are built, ask Gemini to extract shared partials (`<header>`, `<footer>`, hero, CTA) into a `/partials/` folder
