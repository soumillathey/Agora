---
version: alpha
name: Anthropic
website: "https://www.anthropic.com"
description: >-
  Anthropic's design system runs a monochrome marketing surface — slate ink (#141413) on a warm ivory canvas (#faf9f5) — over a dormant 8-color accent palette (clay #d97757, fig #c46686, cactus #bcd1ca, sky #6a9bcc, heather, olive, manilla, kraft) that paints only on research, news, and Economic Index sub-pages. The system rests on a three-typeface stack: Anthropic Serif for 90px section displays and 24px body prose, Anthropic Sans bold for the impact hero and nav, and Anthropic Mono uppercase for eyebrow metadata. Pages alternate cream and full-bleed true-black bands; the wordmark replaces the letter "I" with a literal backslash glyph (ANTHROP\C). It reads as the antithesis of the cool-blue AI category — editorial, restrained, almost academic.

seo:
  title: "Anthropic Design System: Slate, Cream and Anthropic Serif"
  metaDescription: "Slate #141413 on cream, full-bleed black bands, Anthropic Serif, Sans and Mono, and 21 components for React, Next.js and AI tools like Claude or Cursor."
  highlights:
    - "Monochrome marketing surface — slate #141413 on cream #faf9f5 paints the homepage, with no chromatic CTA in sight"
    - "Dormant 8-color accent palette — clay #d97757, fig #c46686, cactus #bcd1ca, sky #6a9bcc and 4 more declared in :root but scoped to research and Economic Index sub-pages"
    - "Cream-and-black band rhythm — full-bleed cream sections alternate with full-bleed #000000 black sections, replacing the gradient heroes other AI brands lean on"
    - "Three-typeface stack — Anthropic Serif (90px section displays, 24px body), Anthropic Sans bold (impact hero, nav), Anthropic Mono uppercase (eyebrow metadata)"
    - "Backslash glyph wordmark — the letter I in ANTHROP\C is a literal `\\` character, codified across the brand"
  tags:
    - "AI & LLM Platforms"
  lastUpdated: "2026-05-12"
  author:
    name: "Dov Azencot"
    url: "https://x.com/dovazencot"
  opening: |
    Anthropic's corporate site is what an AI lab's identity looks like when it refuses every category convention. The homepage paints slate ink (#141413) on ivory cream (#faf9f5) and nothing else — no gradients, no brand purple, no signature blue. Where most AI companies signal authority with cool-blue depth and saturated CTAs, Anthropic signals it with monochrome restraint and a serif body face that reads more like a printed essay than a marketing surface.

    The system itself is richer than the front door suggests. Beyond the homepage's 6 painted colors, Anthropic declares 15 more on `:root` — including 8 muted accent swatches (clay, fig, cactus, sky, heather, olive, manilla, kraft) that surface only on research entries, the Economic Index dashboards, and news sub-pages. This DESIGN.md captures both layers: 21 color tokens, 11 typography levels split across three custom typefaces (Anthropic Serif, Sans, Mono), a 4-step radius scale, 8-step spacing rhythm, and 22 component definitions covering buttons, surfaces, nav, and the cream-to-black band alternation that paces every page.

    Feed the file to Claude, Cursor, or Copilot and the agent reproduces the editorial voice — black slate CTAs, ivory canvas, serif body prose, mono uppercase labels — rather than a generic AI-startup theme. Or use it as an audit: a benchmark for how much chromatic noise your own design system carries that Anthropic deliberately holds in reserve.
  related:
    - href: "/design"
      title: "Browse all design systems"
      description: "The full directory of DESIGN.md files on shadcn.io, with live mockups for each."
    - href: "https://www.anthropic.com"
      title: "Anthropic — official site"
      description: "The live source of this design system. Visit to see the cream-to-black band rhythm in motion."
    - href: "https://github.com/google-labs-code/design.md"
      title: "The DESIGN.md specification"
      description: "Google Labs' open spec for machine-readable design system files — the format this page is built on."
  questions:
    - id: "primary-color"
      title: "What is Anthropic's primary brand color?"
      answer: "The marketing homepage's primary is slate ink #141413 on ivory cream #faf9f5 — there's no chromatic CTA in the traditional sense. But Anthropic's full design system declares 8 accent swatches on `:root` that surface on research entries, the Economic Index, and news sub-pages: clay #d97757 (warm terracotta — the strongest chromatic accent), fig #c46686 (muted rose), cactus #bcd1ca (sage), sky #6a9bcc (mid-blue for AI-safety category tiles), plus deep #c6613f, olive, heather, and coral. The accent palette reads dustier than fully-saturated brand colors — restraint is the system position, even when chroma is allowed."
    - id: "typography"
      title: "What typography does Anthropic use, and what should I substitute?"
      answer: "Anthropic ships three custom typefaces. Anthropic Serif handles the 90px section displays AND the 24px body prose — using serif for body is the system's most distinctive typographic move. Anthropic Sans (regular for nav, bold for the impact hero) handles short-form chrome. Anthropic Mono in uppercase carries eyebrow metadata and timestamps. If the proprietary faces are unavailable, Georgia or Tiempos Text substitute for Anthropic Serif, Inter for Anthropic Sans, and JetBrains Mono for Anthropic Mono."
    - id: "surface-rhythm"
      title: "Why does the page alternate between cream and black?"
      answer: "Anthropic uses two full-bleed surface modes that swap section-to-section: cream #faf9f5 carries text-driven sections (hero, body prose, research entries), and true black #000000 carries the cinematic feature bands (Project Glasswing's hexagonal mesh illustration, model showcase cards). The contrast is the page's structural device — no gradients, no shadows, no decorative dividers. Each band swap signals a topic shift. The ivory-on-black inversion is the system's only visual flourish."
    - id: "logo-glyph"
      title: "Why is there a backslash in the Anthropic wordmark?"
      answer: "The letter I in ANTHROPIC is replaced with a literal `\\` character — the wordmark renders as ANTHROP\\C across every surface. It's a typographic mark, not a logo asset, so the slash inherits the same Anthropic Sans weight and color as the surrounding letters. The choice reads as code-adjacent (the backslash is the literal escape character in most programming languages), aligning the brand identity with software craft without leaning on the gradients or geometric marks of competitor AI brands."
    - id: "use-in-project"
      title: "Can I use this DESIGN.md to build my own React app?"
      answer: "Yes — drop the file into Claude, Cursor, or Copilot and ask for a page in Anthropic's style. The agent reproduces the monochrome chrome, the three-typeface stack, the cream-to-black band rhythm, and the serif-body editorial voice rather than a generic shadcn theme. Every hex value, font name, radius, and spacing is a quoted token you can paste into Tailwind config or CSS variables. The 8px primary radius and 16px secondary radius are the only two shape values you need."
    - id: "known-gaps"
      title: "What's not in this DESIGN.md?"
      answer: "Several things, by design. Anthropic Serif, Sans, and Mono are proprietary typefaces with no public web fonts — substitutes are recommended but not exact. Motion (the subtle hover lifts on cards, the staggered fade-in of section content) is not captured. Form validation states beyond focus are out of scope. Color usage on the research detail pages and the Economic Index dashboards diverges from this landing-page spec — those surfaces add chart palettes (data-viz blues, mint accents) not present on the marketing canvas."

colors:
  # Slate ink + cloud greys — the chrome that carries the marketing homepage
  ink: "#141413"
  ink-soft: "#3d3d3a"
  text-muted: "#5e5d59"
  text-secondary: "#b0aea5"
  text-tertiary: "#87867f"
  hairline: "#d1cfc5"
  # Cream canvas + warm neutrals — the surface ladder
  canvas: "#faf9f5"
  surface-secondary: "#f0eee6"
  surface-secondary-hover: "#e8e6dc"
  surface-warm: "#e3dacc"
  surface-manilla: "#ebdbbc"
  surface-kraft: "#d4a27f"
  # Accent swatches — present in :root but scoped to research/news/economic-index sub-pages
  accent-clay: "#d97757"
  accent-coral: "#ebcece"
  accent-fig: "#c46686"
  accent-cactus: "#bcd1ca"
  accent-olive: "#788c5d"
  accent-sky: "#6a9bcc"
  accent-heather: "#cbcadb"
  accent-deep: "#c6613f"
  # Inverse — for the full-bleed black bands
  inverse: "#000000"

typography:
  display-hero:
    fontFamily: '"Anthropic Sans", Arial, sans-serif'
    fontSize: 88px
    fontWeight: 700
    lineHeight: 1.05
    letterSpacing: -1.5px
  display-section:
    fontFamily: '"Anthropic Serif", Georgia, serif'
    fontSize: 90px
    fontWeight: 400
    lineHeight: 1.1
    letterSpacing: -0.5px
  display-md:
    fontFamily: '"Anthropic Serif", Georgia, serif'
    fontSize: 48px
    fontWeight: 400
    lineHeight: 1.15
    letterSpacing: -0.3px
  heading-md:
    fontFamily: '"Anthropic Sans", Arial, sans-serif'
    fontSize: 24px
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: 0
  body-lg:
    fontFamily: '"Anthropic Serif", Georgia, serif'
    fontSize: 24px
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: 0
  body-md:
    fontFamily: '"Anthropic Serif", Georgia, serif'
    fontSize: 18px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0
  body-sm:
    fontFamily: '"Anthropic Sans", Arial, sans-serif'
    fontSize: 15px
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: -0.04px
  nav-link:
    fontFamily: '"Anthropic Serif", Georgia, serif'
    fontSize: 20px
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: 0
  label:
    fontFamily: '"Anthropic Sans", Arial, sans-serif'
    fontSize: 12px
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: 0
  eyebrow:
    fontFamily: '"Anthropic Mono", "JetBrains Mono", monospace'
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: 0
    textTransform: uppercase
  button:
    fontFamily: '"Anthropic Serif", Georgia, serif'
    fontSize: 18px
    fontWeight: 600
    lineHeight: 1.4
    letterSpacing: 0

rounded:
  none: "0px"
  sm: "8px"
  md: "16px"
  lg: "24px"

spacing:
  xs: "4px"
  sm: "8px"
  md: "12px"
  base: "16px"
  lg: "24px"
  xl: "32px"
  2xl: "48px"
  3xl: "96px"

components:
  top-nav:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.nav-link}"
    padding: "16px 32px"
    height: "72px"
  nav-link:
    textColor: "{colors.ink}"
    typography: "{typography.nav-link}"
    padding: "8px 12px"
  nav-link-hover:
    textColor: "{colors.ink}"
    padding: "8px 12px"
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.canvas}"
    typography: "{typography.button}"
    rounded: "{rounded.md}"
    padding: "12px 24px"
    height: "44px"
  button-primary-hover:
    backgroundColor: "{colors.ink}"
    opacity: "0.9"
  button-secondary:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.button}"
    rounded: "{rounded.md}"
    padding: "12px 24px"
    border: "1px solid {colors.ink}"
    height: "44px"
  button-tertiary:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.button}"
    rounded: "{rounded.md}"
    padding: "12px 24px"
    border: "1px solid {colors.text-secondary}"
  card-cream:
    backgroundColor: "{colors.surface-secondary}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "32px"
    border: "1px solid {colors.surface-warm}"
  card-warm:
    backgroundColor: "{colors.surface-warm}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "32px"
  hero-band-cream:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    padding: "96px 32px"
  hero-band-black:
    backgroundColor: "{colors.inverse}"
    textColor: "{colors.canvas}"
    padding: "96px 32px"
  section-eyebrow:
    backgroundColor: "transparent"
    textColor: "{colors.text-secondary}"
    typography: "{typography.eyebrow}"
    padding: "0"
  hero-heading-sans:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.display-hero}"
    padding: "0"
  hero-heading-serif:
    backgroundColor: "transparent"
    textColor: "{colors.canvas}"
    typography: "{typography.display-section}"
    padding: "0"
  body-prose:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.body-lg}"
    padding: "0"
  link-inline:
    textColor: "{colors.ink}"
    typography: "{typography.body-md}"
    textDecoration: "underline"
  divider:
    backgroundColor: "{colors.text-secondary}"
    height: "1px"
    width: "100%"
  text-input:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.body-md}"
    rounded: "{rounded.sm}"
    padding: "12px 16px"
    border: "1px solid {colors.text-secondary}"
    height: "44px"
  text-input-focus:
    backgroundColor: "{colors.canvas}"
    border: "1px solid {colors.ink}"
  footer-band:
    backgroundColor: "{colors.inverse}"
    textColor: "{colors.canvas}"
    padding: "96px 32px"
  wordmark:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.display-hero}"
    padding: "0"
---
