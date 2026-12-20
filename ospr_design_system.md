---
name: "OSPR — On Screen Pen / Ruler"
description: "Minimalist, precision-drafting navy-blue outline design system for the OSPR desktop screen annotation and measurement utility."
---

## Overview

OSPR (On Screen Pen / Ruler) is a minimal, 100% offline desktop overlay utility built with PySide6 and pynput. Its web presence and documentation follow a **Minimalist Technical** aesthetic: crisp `#FFFFFF` canvas surfaces, `#1E3A5F` navy-blue outline iconography, generous whitespace, and a structured grid that mirrors classic developer-tool landing pages and support centers while eliminating visual clutter.

The target audience—UI designers, engineers, educators, and technical presenters—expects clarity, speed, and zero-telemetry trustworthiness. Every surface, border, and typographic step conveys precision and quiet competence.

## Colors

The palette replaces warm consumer accents with OSPR's signature `#1E3A5F` navy-blue outline system on pure `#FFFFFF` and `#F8FAFC` surfaces.

- **Primary Brand Blue (`#1E3A5F`):** Used for primary CTA buttons (`Launch OSPR`, `Download OSPR`), active borders, the OSPR monitor-and-nib logo, the matching outline wordmark, and all 8 tool SVG icons.
- **Hover / Accent Blue (`#2B5082`):** Used for interactive button hover states and text links.
- **Soft Blue Tint (`#EBF1F8`):** Used for callout banners and subtle highlighted containers.
- **Canvas & Surfaces:** Pure `#FFFFFF` primary background, `#F8FAFC` subtle cards and footer surface, and `#CBD5E1` crisp 1px borders.
- **Typography:** `#0F172A` for headings, `#334155` for body copy, and `#64748B` for muted metadata and footer links.

```yaml
colors:
  primary: "#1E3A5F"
  on-primary: "#FFFFFF"
  primary-hover: "#2B5082"
  on-primary-hover: "#FFFFFF"
  primary-tint: "#EBF1F8"
  on-primary-tint: "#0F172A"
  surface: "#FFFFFF"
  on-surface: "#0F172A"
  surface-subtle: "#F8FAFC"
  on-surface-subtle: "#334155"
  on-surface-muted: "#64748B"
  border: "#CBD5E1"
  success: "#15803D"
  on-success: "#FFFFFF"
```

## Typography

A three-role technical pairing anchors the hierarchy: **Space Grotesk** for geometric headlines and display titles, **Instrument Sans** for highly legible body copy and navigation, and **Space Mono** for keyboard shortcuts (`F1`–`F4`, `Shift`), commands (`python run.py`, `pytest`), and pixel HUD readouts.

```yaml
typography:
  display-lg:
    fontFamily: "Space Grotesk"
    fontSize: 48px
    fontWeight: 700
    lineHeight: 56px
    letterSpacing: -0.75px
  display-lg-mobile:
    fontFamily: "Space Grotesk"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 38px
    letterSpacing: -0.5px
  headline-lg:
    fontFamily: "Space Grotesk"
    fontSize: 36px
    fontWeight: 700
    lineHeight: 44px
    letterSpacing: -0.5px
  headline-lg-mobile:
    fontFamily: "Space Grotesk"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 34px
    letterSpacing: -0.25px
  headline-md:
    fontFamily: "Space Grotesk"
    fontSize: 28px
    fontWeight: 600
    lineHeight: 36px
    letterSpacing: -0.25px
  headline-sm:
    fontFamily: "Space Grotesk"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: -0.1px
  title-lg:
    fontFamily: "Space Grotesk"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 26px
    letterSpacing: 0px
  title-md:
    fontFamily: "Instrument Sans"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0px
  title-sm:
    fontFamily: "Instrument Sans"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Instrument Sans"
    fontSize: 18px
    fontWeight: 400
    lineHeight: 28px
    letterSpacing: 0px
  body-md:
    fontFamily: "Instrument Sans"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Instrument Sans"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Instrument Sans"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0px
  label-md:
    fontFamily: "Instrument Sans"
    fontSize: 13px
    fontWeight: 500
    lineHeight: 18px
    letterSpacing: 0px
  label-sm:
    fontFamily: "Instrument Sans"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.1px
  mono-sm:
    fontFamily: "Space Mono"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 18px
    letterSpacing: 0px
```

## Layout & Spacing

Desktop screens use a centered **Fixed-Max-Width Grid** (`1200px` max content container) with a strict `4px` / `8px` spacing scale. Sections breathe generously (`64px`–`80px` vertical rhythm) while cards and toolbars use tight internal padding (`16px`–`24px`) so scannability remains high.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 64px
  page-margin: 32px
```

## Elevation & Depth

Hierarchy relies on **Low-Contrast Outlines** (`1px solid #CBD5E1`) and subtle tonal shifts (`#FFFFFF` → `#F8FAFC` → `#EBF1F8`) rather than heavy drop shadows. Only floating overlays—such as the bottom-center PIPA & PIPEDA privacy consent modal and the bottom-right floating action button—use a crisp `#1E3A5F` border paired with a soft ambient shadow to separate from scrolling page content.

## Shapes

Corners are crisp and technical: `6px` (`DEFAULT`) for buttons and inputs, `8px`–`12px` for cards, banners, and modals, and `9999px` (`full`) for the floating circular OSPR action button.

```yaml
rounded:
  sm: 4px
  DEFAULT: 6px
  md: 8px
  lg: 12px
  xl: 16px
  full: 9999px
```

## Motion & Micro-interaction

Interactions are immediate and mechanical, matching a desktop drawing utility. Button hover and border transitions complete in `120ms`, while modal disclosures and preference toggles settle in `200ms` with no decorative looping animations.

```yaml
motion:
  state-change:
    duration: 120ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 200ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 150ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

- **Tone of voice:** Direct, technical, and transparent. State what OSPR does in concrete terms (PySide6, pynput, HiDPI physical pixels, zero telemetry) without marketing fluff.
- **Capitalisation:** Title Case for product feature titles and navigation items; sentence case for body copy and privacy notices.
- **Action labels:** Clear verb-first labels (`Download OSPR`, `Launch OSPR`, `View on GitHub`, `Read Security Review`, `Accept All`, `Reject Non-Essential`).

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
- **Modal** → `@components/modal.html` — `modal-standard`, `modal-alert`, `modal-drawer`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
