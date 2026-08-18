# Premium Medical UI/UX Design Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Implement the "Warm Editorial & Tactile Paper Sanctuary" design system across the entire MediserveIndia platform, upgrading colors, typography, layout rhythm, 8-state interactions, and the 4-step medical inquiry flow while strictly eliminating all AI-slop anti-patterns.

**Architecture:** A locked OKLCH token engine (`tokens.css`) bridges into Tailwind CSS v4 variables (`src/app/globals.css`). Section wrapper supports asymmetric 60/40 layouts. Components strictly consume semantic custom properties (`var(--color-primary)`, `var(--color-paper)`), enforce 100% Roman headings, tabular monospace data formatting, and 8 interactive states with tactile spring transitions.

**Tech Stack:** Next.js 16 (App Router), React 19, TypeScript 5, Tailwind CSS v4, Radix UI, Lucide Icons, Vitest, Testing Library.

## Global Constraints

- **Palette**: Canvas `#FBF9F5` (L 98.2%), Parchment `#FFFFFF` (L 100%), Deep Espresso Ink `#1A1612` (L 16.5%), Terracotta Coral `#D9482B` (L 56.5%), Botanical Sage `#1E4332` (L 38.0%), Champagne Gold `#D4AF37`. Zero purple-to-blue neon gradients or multi-hue glow orbs.
- **Typography**: 2+1 Rule (`Outfit`/`Plus Jakarta Sans` Display, `Geist Sans`/`Inter` Body, `Geist Mono` Tabular). 100% Roman headings (`font-style: normal;` zero italic display words).
- **Responsive Floor**: Verified across 320px, 375px, 414px, 768px, 1024px, 1440px with root `overflow-x: clip` and zero two-line button text.
- **Microinteractions**: 8-state interactive compliance (Default, Hover -1px, Focus-Visible instant ring, Active +1px, Disabled 0.55 opacity, Loading spinner, Error crimson border, Success check). Zero `hover:scale-105` bouncing.
- **Honest Proof**: No fabricated statistics. Anchored on verifiable facts: NABH & JCI accreditation, < 24h SLA, 0 patient advisory fees.

---

### Task 1: Token Engine & CSS Infrastructure

**Files:**
- Create: `tokens.css`
- Modify: `src/app/globals.css`
- Test: `src/components/lyfboat/section-wrapper.test.tsx`

**Interfaces:**
- Consumes: None (root design token source)
- Produces: CSS custom properties (`--color-canvas`, `--color-paper`, `--color-primary`, `--color-sage`, `--color-ink`, `--color-border`, `--font-display`, `--font-body`, `--font-mono`)

- [ ] **Step 1: Write and verify `tokens.css`**

Ensure `tokens.css` contains all OKLCH colors, 4-point spacing scale (`--space-3xs` to `--space-5xl`), radii (`--radius-xs` to `--radius-full`), warm shadow tokens, and easing curves for both Light and Dark themes.

- [ ] **Step 2: Update `src/app/globals.css`**

Import `tokens.css` at the top, map `--color-*` variables in `@theme inline`, enforce `overflow-x: clip` on `html, body`, apply 100% Roman headings rule (`h1, h2, h3, h4, h5, h6 { font-style: normal; }`), and declare tactile utilities (`.shadow-warm-card`, `.highlight-marker`, `.drawn-underline`, `.scrollbar-medical`).

- [ ] **Step 3: Run existing unit tests**

Run: `npx vitest run src/components/lyfboat/section-wrapper.test.tsx`  
Expected: PASS (5/5 tests passing)

- [ ] **Step 4: Commit**

```bash
git add tokens.css src/app/globals.css
git commit -m "feat(tokens): wire master OKLCH token engine and global typography rules"
```

---

### Task 2: Chrome & Layout Navigation

**Files:**
- Modify: `src/components/lyfboat/top-bar.tsx`
- Modify: `src/components/lyfboat/header.tsx`
- Modify: `src/components/lyfboat/footer.tsx`
- Modify: `src/components/lyfboat/section-wrapper.tsx`
- Test: `src/components/lyfboat/section-wrapper.test.tsx`

**Interfaces:**
- Consumes: `tokens.css` custom properties, `navItems` from `@/components/lyfboat/data/navigation`, `footerColumns` from `@/components/lyfboat/data/footer-links`
- Produces: `TopBar`, `Header`, `Footer`, `SectionWrapper` components

- [ ] **Step 1: Refactor `top-bar.tsx`**

Implement direct international hotline (`+91 981 014 7453`), NABH & JCI partner accreditation badge, 24/7 care desk indicator, and multilingual currency switcher (`EN | عربي | USD $`).

- [ ] **Step 2: Refactor `header.tsx` with N1b SaaS Three-Section Nav**

Build brand wordmark with live NABH green dot, clinical treatments mega-menu with keyboard accessibility, direct WhatsApp Concierge pill button (`bg-emerald-700`), and Free Doctor Opinion CTA (`bg-primary`).

- [ ] **Step 3: Refactor `footer.tsx` with Ft1 Mast-Headed / Ft5 Statement**

Add bold editorial closing statement (*"Get an Expert Medical Opinion in 24 Hours"*), verified clinical network badges (JCI, NABH, ISO, HIPAA), 24/7 hotline numbers, and clear healthcare disclaimers.

- [ ] **Step 4: Refactor `section-wrapper.tsx`**

Add support for `align?: 'center' | 'left' | 'split'` and `action?: ReactNode` to enable asymmetric section headers while maintaining semantic background variants.

- [ ] **Step 5: Run tests to verify**

Run: `npx vitest run src/components/lyfboat/section-wrapper.test.tsx`  
Expected: PASS

- [ ] **Step 6: Commit**

```bash
git add src/components/lyfboat/top-bar.tsx src/components/lyfboat/header.tsx src/components/lyfboat/footer.tsx src/components/lyfboat/section-wrapper.tsx
git commit -m "feat(chrome): implement N1b three-section nav, top-bar, and masthead footer"
```

---

### Task 3: Homepage Hero & Search Concierge

**Files:**
- Modify: `src/components/lyfboat/hero.tsx`
- Modify: `src/components/lyfboat/hero-search.tsx`
- Modify: `src/components/lyfboat/hero-stats.tsx`
- Test: `npm run test`

**Interfaces:**
- Consumes: `useQuoteStore` from `@/lib/quote-store`, `/api/search`
- Produces: `Hero`, `HeroSearch`, `HeroStats` components

- [ ] **Step 1: Rebuild `hero.tsx` with 60/40 Asymmetric Concierge Split**

Left column (60%): Trust pill, 100% Roman headline with drawn terracotta underline, lede paragraph, unified search hub, and 3 verifiable bullet proof anchors.  
Right column (40%): Tactile "Live Case Coordinator Card" with real-time status (`Dr. Ananya & Patient Desk Online`), `< 24h SLA` badge, benchmark price cards (CABG, TKR), and direct WhatsApp button.

- [ ] **Step 2: Refactor `hero-search.tsx`**

Style category tabs (`Procedures`, `Hospitals`, `Doctors`), input bar with search icon, live dropdown results with rating badges, and quick-filter pills.

- [ ] **Step 3: Refactor `hero-stats.tsx`**

Replace invented counts with honest verifiable anchors: `NABH & JCI Accredited Hospital Network`, `< 24h Review SLA`, `Zero Platform Fees`, `24/7 Care Desk`.

- [ ] **Step 4: Run unit tests**

Run: `npm run test`  
Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add src/components/lyfboat/hero.tsx src/components/lyfboat/hero-search.tsx src/components/lyfboat/hero-stats.tsx
git commit -m "feat(hero): implement 60/40 asymmetric concierge hero with live coordinator card"
```

---

### Task 4: Procedure Directory & Care Journey Protocol

**Files:**
- Modify: `src/components/lyfboat/popular-procedures.tsx`
- Modify: `src/components/lyfboat/how-it-works.tsx`
- Modify: `src/components/lyfboat/why-use-lyfboat.tsx`
- Test: `npm run test`

**Interfaces:**
- Consumes: `/api/procedures` endpoint, `useQuoteStore`
- Produces: `PopularProcedures`, `HowItWorks`, `WhyUseLyfboat` components

- [ ] **Step 1: Redesign `popular-procedures.tsx` as F3 Tabular Specimen Matrix**

Add split header with custom quote link, speciality category pills, and procedure cards with indicative starting price in ₹ / $, hospital stay duration, and destination cities.

- [ ] **Step 2: Redesign `how-it-works.tsx` as 4-Stage Care Journey**

Implement 4 sequential stages: 01 Report Intake → 02 Doctor Panel Review (<24h SLA) → 03 Medical Visa & Logistics → 04 Bedside Care & Recovery. Include reassurance dispatch card.

- [ ] **Step 3: Redesign `why-use-lyfboat.tsx` as Asymmetric Clinical Bento Matrix**

Replace 3-column icon grid with 4 asymmetric pillar cards: NABH/JCI Accreditation Standards (7 cols), <24h Doctor Review (5 cols), Medical Visa Protocol (6 cols), and Dedicated Human Coordinator (6 cols).

- [ ] **Step 4: Run unit tests**

Run: `npm run test`  
Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add src/components/lyfboat/popular-procedures.tsx src/components/lyfboat/how-it-works.tsx src/components/lyfboat/why-use-lyfboat.tsx
git commit -m "feat(sections): implement procedure tabular matrix, care protocol, and bento pillars"
```

---

### Task 5: Cost Engine Workbench & Clinical Testimonials

**Files:**
- Modify: `src/components/lyfboat/cost-calculator.tsx`
- Modify: `src/components/lyfboat/calculator-form.tsx`
- Modify: `src/components/lyfboat/cost-result-panel.tsx`
- Modify: `src/components/lyfboat/testimonials.tsx`
- Test: `npm run test`

**Interfaces:**
- Consumes: `/api/procedures`, `/api/testimonials`, `useQuoteStore`
- Produces: `CostCalculator`, `Testimonials` components

- [ ] **Step 1: Refactor `cost-calculator.tsx`, `calculator-form.tsx`, `cost-result-panel.tsx`**

Upgrade input form with currency toggle (`INR ₹` / `USD $`), procedure select, destination country buttons, room category selectors, stay duration slider, and live itemized breakdown panel (surgery, room, companions, airport transfer).

- [ ] **Step 2: Refactor `testimonials.tsx`**

Implement authentic pull-quote format with patient diagnosis tags, hospital provenance, origin country flag, and verification badge.

- [ ] **Step 3: Run unit tests**

Run: `npm run test`  
Expected: PASS

- [ ] **Step 4: Commit**

```bash
git add src/components/lyfboat/cost-calculator.tsx src/components/lyfboat/calculator-form.tsx src/components/lyfboat/cost-result-panel.tsx src/components/lyfboat/testimonials.tsx
git commit -m "feat(workbench): upgrade cost calculator engine and clinical patient testimonials"
```

---

### Task 6: Medical Inquiry Funnel (`/medical-inquiry`)

**Files:**
- Modify: `src/components/medical-inquiry/medical-inquiry-container.tsx`
- Modify: `src/components/medical-inquiry/inquiry-progress.tsx`
- Modify: `src/components/medical-inquiry/trust-sidebar.tsx`
- Modify: `src/components/medical-inquiry/steps/step-1-personal.tsx`
- Modify: `src/components/medical-inquiry/steps/step-2-medical.tsx`
- Modify: `src/components/medical-inquiry/steps/step-3-reports.tsx`
- Modify: `src/components/medical-inquiry/steps/step-4-review.tsx`
- Modify: `src/components/medical-inquiry/form-fields/file-dropzone.tsx`
- Modify: `src/components/medical-inquiry/step-success.tsx`
- Test: `src/components/medical-inquiry/medical-inquiry-container.test.tsx`

**Interfaces:**
- Consumes: `/api/inquiries`, `/api/inquiries/upload`, `InquiryFormData`
- Produces: `MedicalInquiryContainer`, `InquiryProgress`, `TrustSidebar`, `Step1Personal`, `Step2Medical`, `Step3Reports`, `Step4Review`, `StepSuccess`

- [ ] **Step 1: Refactor `inquiry-progress.tsx` and `trust-sidebar.tsx`**

Add responsive milestone step pills (`1. Personal`, `2. Medical`, `3. Reports`, `4. Review`), mobile progress bar, 24/7 WhatsApp concierge card, and confidential healthcare data assurance card.

- [ ] **Step 2: Polish Step 1 & Step 2 Forms**

Implement 1-click Phone/WhatsApp sync, country picker, age/gender pills, searchable treatment selector, diagnosis textarea, and travel timeline buttons.

- [ ] **Step 3: Refactor `file-dropzone.tsx` & Step 3**

Support PDF/JPG/PNG dropzone (max 10MB per file), upload progress, document chips with format badges, and explicit optional notice (*"Share scans on WhatsApp later"*).

- [ ] **Step 4: Refactor Step 4 Review & `step-success.tsx`**

Render high-density summary dossier with 1-click step edit jumps, medical consent checkbox, monospace case reference ID (`MSI-2026-XXXXX`), and pre-filled WhatsApp coordinator handover link.

- [ ] **Step 5: Run unit tests**

Run: `npm run test`  
Expected: PASS (all tests passing)

- [ ] **Step 6: Commit**

```bash
git add src/components/medical-inquiry/
git commit -m "feat(inquiry): polish 4-step medical inquiry funnel, dropzone, and success handover"
```

---

### Task 7: Full Test Suite, Production Build & Slop-Test Audit

**Files:**
- Modify: `src/app/page.tsx`
- Modify: `docs/superpowers/specs/2026-08-18-premium-medical-design.md`

- [ ] **Step 1: Run complete Vitest suite**

Run: `npm run test`  
Expected: 25/25 tests passing across all test files.

- [ ] **Step 2: Run Next.js production build**

Run: `npm run build`  
Expected: Production build compiles successfully in < 10s with zero route errors.

- [ ] **Step 3: Final 58-gate Slop-Test compliance audit**

Verify:
1. Zero purple/neon gradients (warm linen canvas `#FBF9F5` enforced).
2. Zero italic headings (`font-style: normal` across all `h1`-`h6`).
3. Zero invented metrics (NABH/JCI verified facts only).
4. Zero two-line wrapping buttons across mobile viewports (320px–414px).
5. Root `overflow-x: clip` prevents horizontal scroll.

- [ ] **Step 4: Commit**

```bash
git add .
git commit -m "chore(release): complete premium medical UI/UX implementation and verification"
```

---
*MediserveIndia Implementation Plan · Hallmark Architecture Standard v1.0.0*
