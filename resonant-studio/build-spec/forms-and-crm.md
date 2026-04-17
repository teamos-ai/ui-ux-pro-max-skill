# Resonant Studio — Forms & CRM Integration Spec

> Target CRM: **OS A.I CRM** (OS AI funnel + booking pipeline)
> All forms POST to a configurable endpoint. Use placeholder `{{CRM_WEBHOOK_URL}}` throughout the build.
> All forms must be accessible (labels, autocomplete, aria-live errors, focus management, 44px targets).

---

## 1. Discovery Call form (`/book` and hero CTAs)

**Form name:** `resonant_discovery_call`
**Endpoint:** `{{CRM_WEBHOOK_URL}}`
**Method:** `POST`
**Content-Type:** `application/json` (JSON preferred) or `multipart/form-data`
**Redirect after submit:** `/thank-you` OR inline success state (preferred)

### Visible fields

| Field | Name | Type | Autocomplete | Required | Notes |
|---|---|---|---|---|---|
| First name | `first_name` | text | `given-name` | ✓ | |
| Last name | `last_name` | text | `family-name` | ✓ | |
| Phone | `phone` | tel | `tel` | ✓ | AU format hint |
| Email | `email` | email | `email` | ✓ | |
| I am a | `role` | select | — | ✓ | Options: Participant / Guardian / Support Coordinator / Plan Manager |
| How did you hear about us? | `referral_source` | select | — | ✗ | Google / Social / Coordinator / Friend / Other |
| Tell us about the participant and their music interests | `participant_notes` | textarea | — | ✓ | 500 char limit |
| Preferred session availability | `availability` | select | — | ✗ | Weekday mornings / Weekday afternoons / After school / Saturdays / Flexible |
| NDIS plan type | `plan_type` | radio | — | ✓ | Self-managed / Plan-managed |
| I agree to be contacted about my enquiry | `consent` | checkbox | — | ✓ | `aria-required` |

### Hidden tracking fields (on every form)

| Name | Value source |
|---|---|
| `page_url` | `window.location.href` |
| `page_name` | Page slug (e.g. `book`, `home`) |
| `form_name` | `resonant_discovery_call` |
| `lead_source` | `website` |
| `utm_source` | Query param |
| `utm_medium` | Query param |
| `utm_campaign` | Query param |
| `utm_content` | Query param |
| `submitted_at` | ISO timestamp |

### CRM tags to apply
- `ndis-lead`
- One of: `participant` / `guardian` / `support-coordinator` / `plan-manager`
- `discovery-call-booked` (if calendar booking integrated) OR `discovery-call-requested`

### Pipeline stage
- `Enquiry` on submit
- `Discovery Call Booked` on calendar confirmation

---

## 2. Lead Magnet form — NDIS Music Funding Guide

**Form name:** `resonant_funding_guide`
**Delivery:** Email automation with PDF link (or tokenised download URL)

### Visible fields

| Field | Name | Type | Autocomplete | Required |
|---|---|---|---|---|
| First name | `first_name` | text | `given-name` | ✓ |
| Email | `email` | email | `email` | ✓ |
| I am a | `role` | select | — | ✓ |
| Consent to receive the guide + occasional emails | `consent` | checkbox | — | ✓ |

### CRM tags
- `ndis-lead`
- `funding-guide-download`
- Role tag (participant / guardian / support-coordinator / plan-manager)

---

## 3. Support Coordinator Referral form (`/for-support-coordinators`)

**Form name:** `resonant_referral`
**Endpoint:** `{{CRM_WEBHOOK_URL}}`

### Visible fields

| Field | Name | Type | Autocomplete | Required | Notes |
|---|---|---|---|---|---|
| First name | `first_name` | text | `given-name` | ✓ | |
| Last name | `last_name` | text | `family-name` | ✓ | |
| Organisation | `organisation` | text | `organization` | ✓ | |
| Phone | `phone` | tel | `tel` | ✓ | |
| Email | `email` | email | `email` | ✓ | |
| Participant name | `participant_name` | text | — | ✓ | |
| Participant goals / referral notes | `referral_notes` | textarea | — | ✓ | 1000 char |
| Plan type | `plan_type` | radio | — | ✓ | Self-managed / Plan-managed |
| Preferred contact method | `contact_method` | radio | — | ✓ | Phone / Email |
| Consent to share participant info | `consent` | checkbox | — | ✓ | |

### CRM tags
- `ndis-lead`
- `support-coordinator`
- `referral-submitted`

### Referral Pack download (optional additional lead magnet)
- Tag: `referral-pack-download`

---

## 4. General Contact form (`/contact`)

**Form name:** `resonant_contact`

| Field | Name | Type | Required |
|---|---|---|---|
| First name | `first_name` | text | ✓ |
| Email | `email` | email | ✓ |
| I am a | `role` | select | ✓ |
| Message | `message` | textarea | ✓ |

### CRM tags
- `ndis-lead`
- Role tag

---

## 5. CRM Pipeline Stages

1. **Enquiry** — form submitted
2. **Discovery Call Booked** — calendar event created
3. **Discovery Call Complete** — call conducted
4. **Session 1 Booked** — participant moving to paid work
5. **Active Client** — ongoing sessions
6. **Song Released** — Spotify release live
7. **Referral Requested** — asking for testimonial or referral

## 6. Automations to configure in OS A.I CRM

| Trigger | Action |
|---|---|
| Discovery Call form submitted | Send instant confirmation email + SMS + tag lead + push to pipeline `Enquiry` |
| Funding Guide form submitted | Send email with PDF + 3-email nurture sequence + tag `funding-guide-download` |
| Referral form submitted | Internal notify Antony + send confirmation to coordinator + tag `referral-submitted` |
| Contact form submitted | Send confirmation + internal notify Antony |
| Calendar booking made | Update pipeline to `Discovery Call Booked` + send reminders (24h, 1h prior) |
| No-show | Move to `Discovery Call Requested` + follow-up automation |

## 7. Calendar embed

- Preferred: OS A.I CRM calendar widget embed
- Placeholder in HTML: `{{BOOKING_CALENDAR_EMBED}}`
- Must work on mobile (no horizontal scroll)
- Must respect site colour tokens if theming is supported, or be wrapped in a neutral container with sufficient padding

## 8. Form implementation rules (handoff to Google AI Studio)

- All forms submit via `fetch()` with `Content-Type: application/json`
- On submit: disable button, show inline spinner, prevent double-submit
- Success: replace form with `FormSuccess` component (aria-live="polite")
- Error: show inline error banner (role="alert"), retain entered values
- Errors focused to first invalid field on submit validation failure
- Consent checkbox cannot be pre-checked
- reCAPTCHA / honeypot field recommended (placeholder `{{HONEYPOT_CONFIG}}`)
- All forms gracefully degrade if JS disabled (native form submission fallback)
