# Participant Stories — Page Overrides

## Purpose
Social proof. Show the work. Make the outcome tangible through real stories and released music.

## Sections
1. Hero: *"Real participants. Real songs."*
2. Story grid — 6–9 story cards (2 cols tablet, 3 cols desktop, 1 col mobile)
3. Featured story (large card with longer quote + Spotify embed)
4. CTA: Book Your Free Discovery Call

## Story card
- Warm cream or walnut dark bg (alternating)
- Participant first name + age + optional role ("Guardian of...")
- Short quote in Calistoga display-md
- Spotify embed (iframe) OR waveform illustration if no release yet
- Mono label footer: `RELEASED · [YEAR]` or `IN PROGRESS`
- Lazy-loaded embeds to protect performance

## Consent rules (strict)
- No participant name, photo, quote, or Spotify embed without written consent
- First names only (or pseudonym on request)
- Every card must have a source-of-consent reference in the CMS/data file

## Deviations from Master
- Cards use slightly larger radius (20px) and warmer shadow
- Spotify embeds must be wrapped in `loading="lazy"` iframes and respect reduced-motion
