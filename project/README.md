# Metriport Design System

A sci-fi, minimalistic design system for **Metriport** — the open-source, universal API for healthcare data. Comprehensive patient medical records, delivered in seconds, not weeks.

> ⚠️ **Heads-up on brand fidelity:** Metriport's real public site uses a different visual language (lime/green accents, sans-serif type). This design system is built to the user's explicit direction: **Space Grotesk** + **DM Mono** + **Roboto**, in a sci-fi monochrome palette with **purple** accents. Treat this as a re-skin / alternate identity, not a recreation of the live Metriport.com brand. Source material referenced: [metriport.com](https://www.metriport.com), [github.com/metriport/metriport](https://github.com/metriport/metriport), [Y Combinator profile](https://www.ycombinator.com/companies/metriport).

---

## What Metriport is

Metriport is **"Plaid for healthcare"** — one open-source API that aggregates fragmented patient medical data from Health Information Exchanges (HIEs), EHRs, pharmacies, and labs across the U.S. 300M+ patient records. FHIR R4, C-CDA, and PDF formats. HIPAA + SOC 2 Type 2 compliant.

Two surfaces define the product:

1. **Medical API** — Developer-first FHIR-native API. SDKs, webhooks, sandbox, docs.
2. **Provider Dashboard** — No-code interface for clinical staff to search, retrieve, and review patient records, with AI-powered Medical Record Summaries.

A separate **marketing website** (metriport.com) carries the brand outward — homepage, product pages, docs landing, about, contact.

## Audience

- **Developers** at digital health startups (the primary buyer for the API)
- **Clinical operations / providers** (the primary buyer for the Dashboard)
- **Healthtech executives** evaluating interoperability infrastructure

## Brand pillars

- **Open-source > black box.** Externally auditable, self-hostable, no vendor lock-in. ("Immortal code, not our business.")
- **Speed.** Records in **seconds**, not weeks.
- **Developer-friendly.** Single API, SDKs, FHIR-native, sandbox-ready in minutes.
- **Comprehensive.** 300M+ patients, one connector to thousands of sources.
- **Trustworthy.** HIPAA + SOC 2 Type 2, transparent code, real-time accuracy.

---

## Index

Files at the root of this design system:

| File | What's in it |
|---|---|
| `README.md` | This file. Brand context, content + visual foundations, iconography. |
| `SKILL.md` | Agent Skill manifest — drop this folder into Claude Code as a skill. |
| `colors_and_type.css` | All design tokens — colors, type ramp, spacing, radii, shadows, semantic vars. |
| `fonts/` | Webfont references (Google Fonts CDN — see notes). |
| `assets/` | Logos, marks, icons, illustrative SVGs, hero images. |
| `preview/` | The cards that render in the Design System tab. |
| `ui_kits/marketing/` | Marketing site UI kit — homepage, product page, components. |
| `ui_kits/dashboard/` | Provider dashboard UI kit — patient list, record view, components. |

---

## Content Fundamentals

How Metriport writes.

### Voice

**Direct, confident, technical, developer-empathetic.** Talks to builders like a builder. Skips marketing fluff in favor of concrete capabilities and numbers (300M+ patients, FHIR R4, seconds-not-weeks). Open-source ethos seeps into the tone — transparency, no black boxes, anti-gatekeeping.

### Tone

- **Confident, never hyperbolic.** "Get comprehensive patient medical data in seconds, not weeks." — a clean promise, not a slogan.
- **Plain-spoken about hard things.** "Reliance on archaic methods is still the norm: typically, you or your provider need to call the facilities where you've previously received treatment, just to have them send your records via fax (yep, fax)."
- **A little playful** in dev-facing copy. Emoji are sparingly deployed: 🤘 in the quickstart, ⭐ when asking for a GitHub star, 🚀 in launch posts. **Never in product UI** — only marketing/dev-rel.

### Casing

- **Sentence case** for everything. Headlines, buttons, nav. ("Book demo", "View docs", "Generate API key".)
- **Title Case** only for proper nouns: *Medical API*, *Provider Dashboard*, *Medical Record Summary*, *FHIR Converter*, *Patient*, *Facility* (capitalized when referring to API resources).
- All-caps reserved for monospace labels (DM Mono) — `STATUS`, `API KEY`, `SANDBOX`, `LIVE`.

### Person

- **You** addresses the reader/developer/customer. ("Get up and running within minutes.")
- **We / our** for Metriport. ("We build and manage these complex integrations, saving you years of engineering efforts.")
- **They / their** for patients and providers being described.

### Emoji & symbols

- ⭐ 🚀 🤘 🛸 💪 🙏 in marketing + Twitter + docs intros, very sparingly.
- **Bullets:** `•` in marketing prose, plain `-` in docs.
- **Em-dashes** are heavily used — they pace the writing and create the conversational rhythm.

### Examples of on-brand copy

- "Get comprehensive patient medical data in seconds, not weeks."
- "Comprehensive patient data at the point-of-care, via a modern FHIR-native API."
- "No more blackboxes."
- "Rely on our immortal code, not our business."
- "Integrate once with our single API to get the data you need to grow and scale quickly."
- "No engineering required."

### What to avoid

- Buzzwords ("synergy", "leverage" — but they do say "leverage", so okay sparingly)
- "Revolutionary", "disruptive", "game-changing"
- Hyperbolic AI hype — Metriport mentions AI Medical Record Summaries as a feature, never as the headline
- Vague "solutions" / "platforms" language without naming what the thing does

---

## Visual Foundations

The sci-fi-minimalist re-skin — confident dark UI, generous whitespace, mono labels, single-color accent.

### Color

**Monochromatic spine + purple accent.** Everything is built on a black-to-white grayscale ramp; **purple is reserved for CTAs, focus states, and key data highlights.** Never decorative gradients.

- **Surface palette:** `--bg-0` true black (#0A0A0B), `--bg-1` near-black panel, `--bg-2` slightly raised, `--bg-3` hover/active. Light mode mirrors: `--paper-0` off-white through `--paper-3`.
- **Foreground:** `--fg-1` primary text (near-white in dark, near-black in light), `--fg-2` secondary (~70% opacity), `--fg-3` tertiary/muted (~45%), `--fg-4` disabled (~25%).
- **Accent:** `--accent` `#8B5CF6` (violet) for primary CTAs and active states. `--accent-bright` `#A78BFA` for hover. `--accent-dim` `#6D28D9` for press. Use it like a laser pointer — one purple thing per screen region.
- **Semantic:** `--success` (cool green), `--warn` (amber), `--danger` (red), `--info` (cyan). Used only for status badges, never as backgrounds.

### Typography

- **Display + headings:** **Space Grotesk** — weights 500/600/700. Tight tracking on display sizes (-0.02em), normal on H4+.
- **Body:** **Roboto** — weights 400/500. Roboto reads neutrally and pairs cleanly with Space Grotesk's geometric warmth.
- **Labels, breadcrumbs, code, data:** **DM Mono** — weight 400/500. Uppercase + letter-spaced (`0.08em`) for eyebrow labels. Lowercase for code and inline data.

Type scale (rem, base 16): `display 4rem → h1 3rem → h2 2.25rem → h3 1.625rem → h4 1.25rem → body 1rem → small 0.875rem → micro 0.75rem`.

### Spacing & layout

- **8px base unit.** Spacing tokens: 4, 8, 12, 16, 20, 24, 32, 48, 64, 96, 128.
- **Generous gutters.** Marketing sections use 96–128px vertical rhythm. Dashboard density is tighter — 16–24px between panel rows.
- **Hard grid:** 12-column on marketing, 8-column on dashboard, all with a 24px gutter and 1440px max-width container.
- **Fixed top nav** (60px high) and **collapsible left rail** in the dashboard. No floating elements except modals.

### Backgrounds

- **Flat color first.** True black or off-white. No gradients on hero backgrounds.
- **Subtle grid overlay** at 4–8% opacity is the one allowed texture — reinforces the "instrument panel" feeling.
- **No stock imagery.** Product visuals are UI screenshots, code blocks, or schematic diagrams (line-art).
- **Full-bleed allowed** in marketing hero only; everything else respects the container.

### Animation

- **Restrained, fast, linear-ish.** Default duration 120ms, easing `cubic-bezier(0.2, 0, 0.2, 1)` (light material-style ease-out).
- **Fades, never bounces.** No springs, no elastic.
- **Hover transitions** ≤ 100ms.
- **Loading states:** a single subtle pulse (no skeletons longer than 800ms).
- **Page transitions:** none — fast cuts.

### Hover & press states

- **Buttons:** primary hovers to `--accent-bright` (lighter); secondary hovers swap bg from transparent to `--bg-2`. Press scales down to 98% with a 60ms transition.
- **Links:** underline appears on hover (1px offset 3px), color stays unchanged.
- **List rows / cards:** background steps up by one tier (`--bg-1` → `--bg-2`).
- **Focus rings:** 2px `--accent` outline, 2px offset, never removed.

### Borders & dividers

- **1px hairlines** at `--border-1` (10% white in dark / 8% black in light).
- **2px** only on focused/active inputs.
- **No rounded everything.** Default radius: `4px` (inputs, buttons, badges). `8px` for cards. `12px` for modals. `0` (sharp) for code blocks and tabular data containers — reinforces the technical feel.

### Shadows

- **Almost none in dark mode.** Surfaces are differentiated by background-color stepping, not shadow.
- **Light mode** uses two shadow tokens: `--shadow-sm` (0 1px 2px rgba(0,0,0,0.04)) and `--shadow-md` (0 4px 16px rgba(0,0,0,0.06)). Soft, almost flat.
- **No inner shadows.** No neumorphism. No glow effects.

### Transparency & blur

- **Modal scrims:** `rgba(0,0,0,0.6)` over content, no blur (blur eats perf and feels iOS-y, not sci-fi).
- **Sticky nav** at scroll: solid `--bg-0` with hairline divider, NOT translucent.
- **Glass surfaces** are explicitly avoided.

### Imagery & illustration

- **Schematic / wireframe line-art** in `--accent` or `--fg-2` over flat backgrounds.
- **UI screenshots** rendered with a 1px `--border-1` and 8px radius.
- **Cool, neutral color cast** when imagery is unavoidable.
- **No people photography.** No stock illustrations of doctors. The product talks about data, not bedside scenes.

### Cards

- **Dark mode card:** `--bg-1` background, no border, no shadow — relies on contrast with `--bg-0` page.
- **Light mode card:** `--paper-0` background, `1px solid --border-1`, no shadow (or `--shadow-sm` if elevation needed).
- **8px radius, 24px padding default.**
- Optional accent: a 2px purple top-border on featured cards.

### Layout rules

- **Top nav fixed.** Dashboard sidebar collapsible but not floating.
- **One CTA per fold.** The purple button is loud — don't make it compete with itself.
- **Data tables** use sharp corners (`radius: 0`), DM Mono in cells where the value is technical (IDs, dates, statuses), Roboto where it's prose (patient names).
- **Hard alignment.** Numbers right-aligned, labels left-aligned, no centered text outside hero displays.

---

## Iconography

**Lucide** is the chosen icon system. Lucide's clean 1.5px stroke, 24px grid, geometric clarity matches the sci-fi minimalist direction — and it's permissively licensed and CDN-available, which means no font shipping headaches.

- **Stroke width:** `1.5` (default) — never fill icons, never mix stroke widths.
- **Size:** 16 (inline, in dense rows), 20 (default UI), 24 (nav), 32+ (feature illustrations only).
- **Color:** inherits `currentColor`. Default `--fg-2`; active states pick up `--accent`.
- **Loading:** import from CDN via `<script src="https://unpkg.com/lucide@latest"></script>` or use `<i data-lucide="activity">` markup.

**No emoji in product UI.** Emoji are allowed in marketing copy (⭐ on the GitHub callout, 🚀 in launch banners) but never as a substitute for an icon in a button, nav, or label.

**Unicode characters** used: `•` (bullet), `—` (em-dash), `→` (arrow in CTAs like "Read more →"), `↗` (external link).

**Logo:** A custom "M" mark + Metriport wordmark in `assets/`. The real Metriport logo is trademarked; the marks here are a re-imagined sci-fi treatment, not the production logo. Substitute the official asset when handing off to engineering.

---

## Font substitution notes

All three typefaces are **Google Fonts**, loaded via CDN. No local TTFs are bundled (Google Fonts handles versioning, subsetting, and `font-display: swap` better than self-hosting at this fidelity). If self-hosting is needed for SLA / offline use, download from:

- Space Grotesk → https://fonts.google.com/specimen/Space+Grotesk
- DM Mono → https://fonts.google.com/specimen/DM+Mono
- Roboto → https://fonts.google.com/specimen/Roboto

> 🚩 **Original brief said "Space Gortesk"** — interpreted as **Space Grotesk** (Google Fonts). Let me know if you meant a different family.
