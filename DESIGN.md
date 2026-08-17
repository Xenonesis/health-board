# Design System: MediserveIndia Patient Inquiry & Intake System

## 1. Visual Theme & Atmosphere
- **Atmosphere**: *Clinical Clarity & Warm Sanctuary* — an interface engineered to inspire deep trust and calm reassurance in distressed international patients navigating life-altering medical decisions in India.
- **Density**: *Balanced Daily App* (Score: 5/10). Spacious input hitboxes (min 44px), relaxed line-heights, and distinct visual breathing zones prevent cognitive overload.
- **Variance**: *Offset Asymmetric* (Score: 6/10). Desktop utilizes a 60/40 asymmetric layout pairing a focused 4-step intake card on the left with a dedicated medical reassurance & 24/7 WhatsApp assistance sidebar on the right. Mobile collapses seamlessly to a single column with sticky bottom progression.
- **Motion**: *Fluid & Restrained* (Score: 4/10). Subtle spring physics (`stiffness: 120, damping: 22`) for step transitions. No excessive glows, bouncing arrows, or distracting novelty effects.

## 2. Color Palette & Functional Roles
- **Canvas Off-White** (`#F8FAFC`, Slate-50) — Page background surface.
- **Surface Pure White** (`#FFFFFF`) — Form containers, modals, and dropdown surfaces.
- **Deep Slate / Charcoal Ink** (`#0F172A`, Slate-900) — Primary typography, headings, labels.
- **Muted Steel** (`#475569`, Slate-600) — Secondary text, field descriptions, metadata.
- **Whisper Border** (`#E2E8F0`, Slate-200 / Slate-800 dark) — Subtle 1px structural container and input dividers.
- **Medical Cerulean Accent** (`#0284C7`, Sky-600) — Single primary accent for CTAs, active milestone rings, and focus rings (saturation < 80%).
- **Deep Azure Hover** (`#0369A1`, Sky-700) — Tactile active states.
- **Pale Ice Tint** (`#F0F9FF`, Sky-50 / Sky-950 dark) — Active pill fills, trust cards.
- **Clinical Emerald** (`#059669`, Emerald-600) — WhatsApp CTA button, verified report badges.
- **Crimson Alert** (`#DC2626`, Red-600) — Inline validation errors, remove document actions.

## 3. Typographic Architecture
- **Display & Headings**: `Geist Sans`, track-tight (`tracking-tight`), weight-driven hierarchy (`font-semibold` / `font-bold`), balanced wrapping (`text-wrap: balance`).
- **Body & Labels**: `Geist Sans`, `text-sm` (14px) / `text-base` (16px), relaxed leading (1.6), max 65 characters per line (`max-w-prose`).
- **Monospace**: `Geist Mono` (`font-variant-numeric: tabular-nums`) for Inquiry Reference codes (`MSI-2026-XXXXXX`), file sizes (`3.4 MB`), and character limits.
- **Banned Typography**: `Inter` is banned for high-trust medical identity. Generic serif fonts (`Times New Roman`, `Georgia`) are strictly banned.

## 4. Component Stylings
- **Buttons**: Flat tactile feel (`active:translate-y-[1px] active:scale-[0.99]`), no neon outer glow, explicit loading spinner with `"Submitting…"` label.
- **Cards**: Generous 1rem–1.5rem rounded corners (`rounded-2xl`), whisper diffused shadow, clear spatial boundaries.
- **Inputs & Textareas**: Explicit `<label>` association with `htmlFor`, helper text below label, inline error message in Red-600 with `aria-live="polite"`. Visible focus rings with `focus-visible:ring-2 focus-visible:ring-sky-600 focus-visible:ring-offset-2`.
- **File Uploader**: Keyboard-accessible drag-and-drop zone with instant file validation, tabular size indicators, progress states, and removal triggers.
- **Review Summary**: Segmented patient, medical, and document cards with individual `"Edit"` actions preserving draft state.
- **Confirmation Screen**: Inquiry reference badge with one-click clipboard copy, prefilled WhatsApp Click-to-Chat trigger, and next-steps guidance.

## 5. Layout & Responsive Principles
- **Container**: Max width 1152px (`max-w-6xl`) centered with responsive gutter padding (`px-4 sm:px-6 lg:px-8`).
- **Mobile (< 768px)**: Collapses to a single column with a compact step milestone indicator (`Step X of 4`) and touch targets >= 44px.
- **No Overlapping**: Strict spatial separation between all elements; zero absolute stacking hacks.
- **No Layout Shifts**: Skeletons and predetermined min-heights on dynamic treatment and hospital lists.

## 6. Motion & Interaction
- Smooth spring transitions between the 4 steps.
- Interruptible user transitions with `useTransition`.
- Hardware-accelerated transforms and opacity animations only (`transform`, `opacity`).

## 7. Anti-Patterns (Strictly Banned)
- ❌ No emojis anywhere in the interface.
- ❌ No AI purple or neon gradient buttons.
- ❌ No 3-column equal generic AI feature cards.
- ❌ No AI buzzwords ("Elevate", "Seamless", "Unleash", "Next-Gen").
- ❌ No fake medical claims ("100% cure guaranteed", "Best doctors in India").
- ❌ No blocking user paste into inputs.
- ❌ No pure `#000000` black text.
- ❌ No straight quotes or three-dot periods; use curly quotes and `…`.
