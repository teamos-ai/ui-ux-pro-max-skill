# Resonant Studio — Accessibility Checklist

Resonant Studio is a disability-informed service. Accessibility is a brand commitment, not a checkbox. This checklist must pass before handoff.

## WCAG 2.2 Level AA (target) — plus selected AAA

### Perceivable
- [ ] All text ≥ 4.5:1 contrast (body); ≥ 3:1 (large text & UI chrome)
- [ ] All meaningful images have descriptive `alt`
- [ ] Decorative images have `alt=""` and `aria-hidden="true"` where appropriate
- [ ] Colour is never the sole indicator of state (icon + text + colour)
- [ ] Site supports 200% zoom with no loss of content or horizontal scroll
- [ ] Media (participant stories) has captions and/or transcripts
- [ ] No autoplaying audio/video
- [ ] Content reflows at 320px width without horizontal scroll

### Operable
- [ ] All interactive elements keyboard-reachable
- [ ] Tab order matches visual order
- [ ] Visible focus indicators (2px ring, `--color-ring`, 2px offset) — never removed
- [ ] Skip-to-content link is first focusable element
- [ ] Touch targets ≥ 44×44px on all interactive elements
- [ ] No keyboard traps (modals have Escape to close + focus management)
- [ ] `prefers-reduced-motion: reduce` disables parallax/scroll animations
- [ ] Accordion, modal, tabs have correct ARIA patterns
- [ ] Form validation errors move focus to first invalid field

### Understandable
- [ ] `lang="en-AU"` on `<html>`
- [ ] Page titles unique and descriptive
- [ ] Heading hierarchy h1 → h6, no skipping levels
- [ ] Form fields have visible labels (not placeholder-only)
- [ ] Form errors identified in text, not colour alone
- [ ] Form errors located near the field with `aria-describedby`
- [ ] Helper text persistent, not just on-focus
- [ ] Autocomplete attributes on identifying fields
- [ ] Plain-English NDIS content (avoid jargon without definition)

### Robust
- [ ] Semantic HTML: `<header> <nav> <main> <section> <article> <aside> <footer>`
- [ ] Landmarks labelled if duplicated (`aria-labelledby`)
- [ ] Icon-only buttons have `aria-label`
- [ ] Live regions (`aria-live="polite"` for toasts, `role="alert"` for errors)
- [ ] No duplicate IDs on a page
- [ ] `role="list"` / `role="listitem"` not over-applied
- [ ] Valid HTML (no orphan tags)

## Assistive tech testing
- [ ] VoiceOver (iOS + macOS) — all pages navigate correctly
- [ ] NVDA (Windows) — forms and nav announce correctly
- [ ] TalkBack (Android) — mobile flows work
- [ ] Dragon NaturallySpeaking — voice activation of interactive elements (optional but recommended)

## Tooling
- [ ] Lighthouse accessibility ≥ 95
- [ ] axe-core clean on all pages
- [ ] WAVE errors = 0
- [ ] Keyboard-only walkthrough recorded as part of QA

## Studio-specific
- [ ] Studio address page includes parking + public transport + wheelchair access info
- [ ] All participant stories include source-of-consent reference
- [ ] Spotify embeds are lazy-loaded and do not autoplay
- [ ] Contact page supports `tel:` and `mailto:` with prefilled subjects
- [ ] Plain-language NDIS funding page reviewed for reading-age (aim Flesch-Kincaid ≤ Grade 8)
