---
name: metriport-design
description: Use this skill to generate well-branded interfaces and assets for Metriport — the open-source universal API for healthcare data. A sci-fi, minimalist re-skin (monochrome surfaces, violet accent, Space Grotesk + DM Mono + Roboto) suited for marketing pages, dashboards, slide decks, prototypes, and quick mocks.
user-invocable: true
---

Read the `README.md` file within this skill, and explore the other available files.

## What's here

- `README.md` — full brand context: content fundamentals (voice, tone, casing), visual foundations (color, type, spacing, motion, surfaces, cards, layout), and iconography rules.
- `colors_and_type.css` — every design token: colors, type ramp, spacing, radii, shadows, motion, semantic CSS variables for headings/body/labels, and base component classes (`.btn`, `.btn-primary`, `.btn-secondary`, `.input`, `.badge`, `.card`).
- `assets/` — logo mark + wordmark (light + dark variants), schematic network illustration, brand SVGs.
- `preview/` — single-purpose cards used in the design-system view. Each is a short, self-contained HTML demonstration of one token group or component pattern. Useful as direct copy-paste when building a new screen.
- `ui_kits/marketing/` — full marketing-site recreation (nav, hero, feature splits, code sample, testimonial, footer). Read `index.html` to see the assembled page; lift individual JSX components for prototypes.
- `ui_kits/dashboard/` — provider dashboard recreation (top bar, side rail, patient list, patient detail with tabs, developers/API-keys view). Click-through interactive prototype.

## How to use

If creating visual artifacts (slides, mocks, throwaway prototypes, etc):
1. **Always start by importing `colors_and_type.css`** — it sets the type families, base sizes, and CSS variables. Without it, everything will look wrong.
2. **Copy assets out of `assets/`** into your output project rather than referencing across folders.
3. **Use the component classes** from `colors_and_type.css` first (`.btn`, `.badge`, `.card`, `.input`) before writing custom CSS.
4. **Stay monochrome.** Black/gray surfaces, white text. Use violet (`--accent`, `#8B5CF6`) only for primary CTAs, focused elements, and key data callouts — one purple thing per region.
5. **Type discipline:** Space Grotesk for everything display/heading (with tight `-0.02em` tracking), Roboto for body, DM Mono for labels/breadcrumbs/code (uppercase + `0.08em` tracking for eyebrow labels).
6. **Sharp corners on data; soft corners on cards.** Tables = radius 0. Buttons/inputs = radius 4. Cards = radius 8.
7. **No emoji in product UI.** Emoji are acceptable in marketing/dev-rel copy only (⭐, 🚀, 🤘 sparingly). Use Lucide icons at 1.5 stroke for everything else.
8. **Pixel/editorial graphics** are part of the system — see `preview/graphic-*.html` for pixel hearts, regional pixel maps, dot-matrix heatgrids, ECG traces, and editorial radial bursts. Copy these treatments for headers and decorative panels.

If working on production code:
1. Treat `colors_and_type.css` as the single source of truth for tokens; in a real codebase port the `:root` block into your theme system.
2. The UI-kit JSX components are cosmetic — they show the visual language, not production architecture. Re-implement using your component library, but match the exact spacing, type, and color choices.

If invoked without other guidance:
Ask the user what they want to build or design (deck? web page? dashboard mock? landing page? throwaway prototype?), ask 4–10 targeted questions about the surface, audience, content, and degree of variation, then act as an expert designer and output an HTML artifact or production code as appropriate.

## Voice cheat sheet

- Direct, confident, technical. Plain-spoken about hard things.
- Sentence case for everything; Title Case only for proper nouns; ALL CAPS only for mono labels.
- "You" addresses the reader. "We" is Metriport.
- Concrete numbers > adjectives. "300M+ patients", "seconds, not weeks", "FHIR R4".
- Avoid: "revolutionary", "disruptive", "synergy", "harnessing AI".

## Color quick reference

- Surface (dark): `#0A0A0B` (page) · `#111114` (panel) · `#17171C` (raised)
- Surface (light): `#FFFFFF` · `#F7F7F8` · `#EDEDEF`
- Accent: `#8B5CF6` (default) · `#A78BFA` (hover) · `#6D28D9` (pressed)
- Semantic: `#34D399` success · `#FBBF24` warn · `#F87171` danger · `#60A5FA` info
