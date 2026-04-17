# Resonant Studio — Component Inventory

Reusable components to build once and use across all pages.

## Layout
- `SiteHeader` — sticky nav with logo, 5 links, primary CTA; mobile hamburger → full-screen overlay
- `SiteFooter` — 4-column footer + disclosure strip
- `SkipToContent` — first focusable element, hidden until focus
- `Section` — wrapper with vertical spacing tokens, supports `variant: cream | charcoal | wood`
- `Container` — max-w-6xl / 7xl with responsive horizontal padding

## Navigation
- `NavLink` — active state with burnt orange underline
- `MobileNavOverlay` — full-screen, 56px row height, close on route change
- `StickyMobileCTA` — bottom-fixed primary CTA on `/book`

## Hero
- `HeroDark` — amp-cloth charcoal with noise texture, two-column layout
- `HeroCream` — warm cream, single-column centred
- `HeroWithImage` — split with studio photograph

## Content blocks
- `ProofStrip` — 4-item mono-label + display-md stat row
- `ThreeStep` — 3-column with `STEP 01 / 02 / 03` mono labels
- `JourneyTimeline` — horizontal (desktop) / vertical (mobile), 5 stages
- `FeatureCard` — icon + title + body, 3-up grid
- `PillarCard` — larger version of FeatureCard for values/approach
- `Gallery` — responsive grid with optional lightbox
- `StoryCard` — participant story card with optional Spotify embed
- `FAQAccordion` — accessible accordion with aria-expanded

## Forms
- `FormField` — label + input + helper + error, handles all states
- `FormSelect` — accessible custom select OR native select (preferred native)
- `FormTextarea` — with 500-char limit counter
- `FormCheckbox` — with visible label, 44px touch area
- `DiscoveryCallForm` — full discovery call form (see forms-and-crm.md)
- `LeadMagnetForm` — 3-field form (First name + Email + I am a)
- `ReferralForm` — support coordinator referral form
- `ContactForm` — short general enquiry
- `FormSuccess` — post-submit success state with mono label `THANK YOU`
- `FormError` — server error state with retry

## CTA blocks
- `CTASection` — full-width amp-cloth section with display-lg headline + primary CTA
- `InlineCTA` — single-line orange CTA card inside long-form content
- `LeadMagnetCard` — illustrated lead magnet card with inline form

## Media
- `StudioImage` — `<picture>` with WebP/AVIF + lazy loading + `--radius-lg`
- `SpotifyEmbed` — lazy-loaded iframe with skeleton placeholder
- `WaveformIllustration` — SVG fallback when no audio embed

## Utility
- `Badge` — small pill with mono label (e.g. `NDIS-ALIGNED`)
- `MonoLabel` — uppercase JetBrains Mono label component
- `Disclosure` — calm-tone notice block (not alert-red)
- `Icon` — Lucide SVG wrapper with `aria-hidden` or `aria-label`
