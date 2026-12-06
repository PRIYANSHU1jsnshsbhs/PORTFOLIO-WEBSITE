---
name: "Priyanshu Barik Portfolio"
description: "Editorial systems-dossier design system for a backend, full-stack, and post-quantum cryptography engineering portfolio."
colors:
  obsidian-canvas: "#09090b"
  graphite-surface: "#111113"
  zinc-elevated: "#18181b"
  hairline-border: "#27272a"
  strong-border: "#3f3f46"
  off-white-ink: "#fafafa"
  muted-zinc-ink: "#a1a1aa"
  signal-emerald-text: "#34d399"
  signal-emerald-fill: "#10b981"
  light-canvas: "#fafafa"
  light-surface: "#ffffff"
  light-border: "#e4e4e7"
  light-ink-secondary: "#52525b"
  light-emerald-text: "#047857"
typography:
  display:
    fontFamily: "Geist Variable, system-ui, sans-serif"
    fontSize: "3rem"
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: "-0.025em"
  headline:
    fontFamily: "Geist Variable, system-ui, sans-serif"
    fontSize: "1.875rem"
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: "-0.025em"
  title:
    fontFamily: "Geist Variable, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 600
    lineHeight: 1.35
    letterSpacing: "-0.025em"
  body:
    fontFamily: "Geist Variable, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: "0em"
  label:
    fontFamily: "JetBrains Mono Variable, ui-monospace, monospace"
    fontSize: "0.75rem"
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: "0.02em"
rounded:
  sm: "6px"
  md: "8px"
  lg: "12px"
  full: "9999px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "32px"
components:
  button-primary:
    backgroundColor: "{colors.off-white-ink}"
    textColor: "{colors.obsidian-canvas}"
    rounded: "{rounded.sm}"
    padding: "10px 16px"
  button-secondary:
    backgroundColor: "{colors.graphite-surface}"
    textColor: "{colors.off-white-ink}"
    rounded: "{rounded.sm}"
    padding: "10px 16px"
  tag-mono:
    backgroundColor: "{colors.obsidian-canvas}"
    textColor: "{colors.muted-zinc-ink}"
    rounded: "{rounded.sm}"
    padding: "4px 10px"
  card-dossier:
    backgroundColor: "{colors.graphite-surface}"
    textColor: "{colors.off-white-ink}"
    rounded: "{rounded.lg}"
    padding: "28px"
---

# Design System: Priyanshu Barik Portfolio

## Overview

**Creative North Star: "The Systems Dossier"**

This design system treats a personal engineering portfolio like precision technical documentation and production infrastructure telemetry. Rather than relying on marketing hero chrome, decorative gradients, or arbitrary skill progress bars, it establishes authority through crisp 1px architectural boundaries, disciplined emerald telemetry cues, tabular monospace metadata, and interactive protocol schematics.

Dark-first surfaces ground the interface for deep technical reading while preserving full light-mode token parity via CSS custom properties toggled on `<html>`. Motion stays understated and interruptible, honoring user reduced-motion preferences while keeping every surface immediately legible without scroll-gated visibility traps.

**Key Characteristics:**
- High-contrast obsidian and graphite layering bounded by 1px hairline borders instead of drop shadows.
- Restrained signal-emerald accent reserved strictly for active system indicators, verified credentials, protocol flows, and focused links.
- Dual-voice typography pairing geometric `Geist Variable` for narrative clarity with `JetBrains Mono Variable` for stack tokens, metrics, and dates.
- Flat, unnested container hierarchy using internal hairline dividers rather than cards inside cards.

## Colors

A disciplined dark-first neutral ramp (`#09090b` to `#fafafa`) paired with a single signal-emerald accent family (`#34d399` / `#10b981` in dark mode, `#047857` in light mode) and mirrored light-theme tokens.

### Primary
- **Signal Emerald Text** (`#34d399` dark / `#047857` light): Used for protocol highlights, role headlines, research venue accents, and verified credential badges where ≥4.5:1 text contrast is required.
- **Signal Emerald Fill** (`#10b981` dark / `#059669` light): Used for live system status dots, bullet markers, focus outlines, and SVG vector arrows—never as low-contrast white-text button fills.

### Neutral
- **Obsidian Canvas** (`#09090b` dark / `#fafafa` light): Root page background and inset tag/diagram wells.
- **Graphite Surface** (`#111113` dark / `#ffffff` light): Primary container surface for project case studies, the research spotlight, achievement bento tiles, and the skills matrix.
- **Zinc Elevated** (`#18181b` dark / `#f4f4f5` light): Interactive hover fill for secondary buttons, tabs, and mobile menu links.
- **Hairline Border** (`#27272a` dark / `#e4e4e7` light): Primary structural 1px boundary separating sections, cards, and table rows.
- **Strong Border** (`#3f3f46` dark / `#d4d4d8` light): Hover-state border emphasis and SVG schematic framing.
- **Off-White Ink** (`#fafafa` dark / `#09090b` light): Headings, primary button fills (dark mode), and emphasized tabular values.
- **Muted Zinc Ink** (`#a1a1aa` dark / `#52525b` light): Body prose, bullet copy, and secondary metadata, maintaining high WCAG AA legibility across both canvas and surface layers.

### Named Rules
**The One-Signal Accent Rule.** Emerald occupies less than 10% of any viewport, marking verified state, active protocol nodes, and key credentials rather than flooding backgrounds or gradients.

**The Single-Theme Parity Rule.** Every surface, border, and ink value resolves through `:root` and `html.light` CSS custom properties so dark and light modes share identical hierarchy and contrast guarantees.

## Typography

**Display Font:** `Geist Variable` (fallback `-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`)
**Body Font:** `Geist Variable`
**Label/Mono Font:** `JetBrains Mono Variable` (fallback `ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace`)

**Character:** Geometric, crisp, and engineered for dense technical scanning without visual fatigue; monospace is reserved exclusively for real technical artifacts (stack tags, dates, CGPA/ratings, and protocol labels).

### Hierarchy
- **Display** (`600`, `2.25rem` mobile / `3rem` desktop, `1.15` line-height, `-0.025em` tracking): Page hero name (`Priyanshu Barik`).
- **Headline** (`600`, `1.5rem`–`1.875rem`, `1.25` line-height, `-0.025em` tracking): Section titles (`Featured Engineering Projects`, `Research & Publications`, etc.) with balanced wrapping.
- **Title** (`600`, `1.125rem`–`1.25rem`, `1.35` line-height): Case study titles, paper title, and education institution heading.
- **Body** (`400`, `0.875rem`–`1rem`, `1.6` line-height): Narrative descriptions constrained to `65ch–72ch` with `text-wrap: pretty`.
- **Label** (`500`, `0.75rem` minimum, `1.4` line-height): Monospace stack badges, dates, metric keys, and tabular credentials (`tabular-nums`).

### Named Rules
**The Direct Heading Rule.** Section headings stand on their own weight without uppercase eyebrow kickers or decorative `01 / 02` prefixes.

**The Twelve-Pixel Floor Rule.** No rendered UI label or monospace metadata drops below `12px` (`0.75rem`).

## Layout

Centered single-column container (`max-w-6xl`, `1152px`) with responsive horizontal gutters (`16px` mobile, `24px` tablet, `32px` desktop) and section-level vertical rhythm (`py-16 sm:py-20`) separated by full-bleed `1px` horizontal rules. Hero (`lg:grid-cols-12`, 7:5 split) pairs narrative credentials with the interactive System Topology module; Achievements uses a balanced 3-column bento (`md:grid-cols-3`, two `col-span-2` + two `col-span-1` cards) leaving zero orphan cells; Technical Skills renders as a 12-column key-value matrix (`3:9` split) with hairline row dividers.

## Elevation & Depth

This system uses **no box shadows**. Depth and separation are communicated exclusively through tonal surface stepping (`--bg-canvas` `#09090b` vs. `--bg-surface` `#111113`) paired with crisp `1px` borders (`--border-subtle`, shifting to `--border-strong` on hover).

### Named Rules
**The Border-Only Elevation Rule.** Every container declares elevation once via a `1px` border; shadow halos and neon glows are never combined with borders.

## Shapes

Controlled, architectural geometry: `12px` (`rounded-xl`) on primary section containers (case studies, research panel, skills table, contact card), `8px` (`rounded-lg`) on the quick-stats grid and schematic boxes, `6px` (`rounded-md`) on interactive buttons, nav controls, location metadata badge, and stack badges, and `9999px` (`rounded-full`) strictly on tiny live indicator dots.

## Components

### Buttons
- **Shape:** `6px` radius (`rounded-md`).
- **Primary:** High-contrast inverted ink (`--cta-bg` `#fafafa` with `--cta-ink` `#09090b` in dark mode; `#09090b` with `#fafafa` in light mode), `10px 16px` padding, `0.875rem` medium weight.
- **Hover / Focus:** Smooth background shift (`--cta-hover`) and `2px` `--accent-solid` focus ring with `2px` offset.
- **Secondary:** `--bg-surface` fill with `1px` `--border-subtle`, transitioning border to `--border-strong` and fill to `--bg-subtle` on hover.

### Chips
- **Style:** `--bg-canvas` inset fill, `1px` `--border-subtle`, `4px 10px` padding, `6px` radius, `JetBrains Mono Variable` `12px`.
- **State:** Static informational tokens for tech stacks and coursework; emerald-tinted variant (`--accent-tint` + `--accent-border`) for verified honors and research role badges.

### Cards / Containers
- **Corner Style:** `12px` (`rounded-xl`).
- **Background:** `--bg-surface` (`#111113` dark / `#ffffff` light).
- **Shadow Strategy:** None (1px hairline border elevation only).
- **Border:** `1px solid var(--border-subtle)`, deepening to `var(--border-strong)` on hover.
- **Internal Padding:** `20px` mobile / `28px` desktop (`p-5 sm:p-7`), with internal regions separated by `1px` horizontal borders instead of nested cards.

### Navigation
- Sticky `56px` (`h-14`) single-row topbar with `28px` portrait mark (`DP.jpeg`), 6 anchor links (`Projects`, `Research`, `Achievements`, `Skills`, `Education`, `Contact`), Resume button, Light/Dark toggle, and accessible mobile drawer (`md:hidden`).

### System Topology Panel
- Interactive 3-tab architectural inspector (`Spatial API`, `E2EE Chat`, `PQC BFT`) rendered as a single flat `12px` container split by internal `1px` dividers, showing live 3-step request/cryptographic pipelines without nested borders.

## Do's and Don'ts

### Do:
- **Do** keep all project, research, achievement, and skill data centralized in `src/data/portfolio.js`.
- **Do** use `tabular-nums` on all metrics, timelines, CGPA figures, and ratings.
- **Do** pair `1px` borders with tonal canvas/surface shifts (`#09090b` vs. `#111113`) for clean hierarchy.
- **Do** keep every section visible by default (`opacity: 1`) without scroll-gated entrance traps.

### Don't:
- **Don't** add eyebrow kickers above section headings or decorative section numbers (`01 / 02`).
- **Don't** nest rounded bordered cards inside other rounded bordered cards; use hairline dividers instead.
- **Don't** use skill progress bars, gradient text, neon box-shadow glows, or CSS grid-line page backgrounds.
- **Don't** drop text sizes below `12px` (`0.75rem`).
