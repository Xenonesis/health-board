# Refactor Large Pages into Focused Components Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Refactor the 4 largest monolithic application pages (`src/app/doctors/[id]/page.tsx`, `src/app/contact/page.tsx`, `src/app/treatments/page.tsx`, `src/app/doctors/page.tsx`) into clean, modular, single-responsibility components with zero breakage of UI, state, interactions, or metadata, followed by sweeping cleanup of unused imports and dead files.

**Architecture:** Extract reusable and page-specific sub-components into dedicated directories (`src/components/doctor-profile/`, `src/components/contact/`, `src/components/treatments/`, `src/components/doctors/`). Each page root remains a clean orchestrator (<100 lines), while child components own their specific presentation, state, or client interactions.

**Tech Stack:** Next.js 15 (App Router, Server Components + Client Components), TypeScript, Tailwind CSS, Framer Motion, Lucide Icons, Vitest.

---

### Global Constraints
- Do NOT alter any visual layout, responsive styles, or UX animations.
- Preserve all Next.js Server Component capabilities (`generateMetadata`, async data loading, SSR) where applicable.
- Client interactive elements (`useComparisonStore`, `useQuoteStore`, forms, search filters) MUST have clear `'use client'` boundaries.
- Delete all unused imports, variables, and obsolete files created during refactoring.
- Verify each refactor with automated tests and type checks.

---

## Component Decomposition Map

### 1. Doctor Profile Page (`src/app/doctors/[id]/page.tsx` - 586 lines -> ~85 lines)
Extract to `src/components/doctor-profile/`:
- `doctor-hero-header.tsx`: Doctor avatar, experience badge, qualification, rating, contact quick actions.
- `doctor-bio-section.tsx`: Biography, clinical background paragraphs, qualification/department grid.
- `doctor-procedures-section.tsx`: Specialized procedures and clinical focus areas with checkmarks.
- `doctor-review-workflow.tsx`: 3-step transparent review process ("How Dr. X's Review Works").
- `doctor-sidebar.tsx`: Operating hospital affiliation card, patient satisfaction ratings, and related specialists links.

### 2. Contact Page (`src/app/contact/page.tsx` - 334 lines -> ~75 lines)
Extract to `src/components/contact/`:
- `contact-channels.tsx`: Direct WhatsApp desk, 24/7 Clinical Hotline, Email dossier, and HQ address cards.
- `contact-form.tsx`: Interactive contact inquiry form with validation, submit handling, and success state.

### 3. Treatments Page (`src/app/treatments/page.tsx` - 311 lines -> ~85 lines)
Extract to `src/components/treatments/`:
- `treatment-category-pills.tsx`: Category filter pills ('All', 'Cardiology', etc.) with count and selection state.
- `treatment-card.tsx`: Individual procedure card with image, dynamic currency price formatting, duration, and quote CTA.
- `treatment-search-bar.tsx`: Search input with reset and match count.

### 4. Doctors Directory Page (`src/app/doctors/page.tsx` - 304 lines -> ~80 lines)
Extract to `src/components/doctors/`:
- `doctor-filter-bar.tsx`: Search input, speciality pills, and filter indicators.
- `doctor-directory-card.tsx`: Card with doctor photo, hospital badge, experience, comparison toggle button, and profile link.

---

## Tasks

### Task 1: Refactor Doctor Profile Page (`src/app/doctors/[id]/page.tsx`)

**Files:**
- Create: `src/components/doctor-profile/doctor-hero-header.tsx`
- Create: `src/components/doctor-profile/doctor-bio-section.tsx`
- Create: `src/components/doctor-profile/doctor-procedures-section.tsx`
- Create: `src/components/doctor-profile/doctor-review-workflow.tsx`
- Create: `src/components/doctor-profile/doctor-sidebar.tsx`
- Modify: `src/app/doctors/[id]/page.tsx`

**Interfaces:**
- `Doctor` interface defined in shared types or local to component.
- Props: `doctor: Doctor`, `procedures: string[]`, `relatedDoctors: Doctor[]`.

- [ ] **Step 1: Create focused components in `src/components/doctor-profile/`**
  - Implement `doctor-hero-header.tsx`, `doctor-bio-section.tsx`, `doctor-procedures-section.tsx`, `doctor-review-workflow.tsx`, `doctor-sidebar.tsx`.
- [ ] **Step 2: Refactor `src/app/doctors/[id]/page.tsx` to compose new components**
  - Keep `generateMetadata` and async DB fetching in server page.
  - Remove all inline JSX blocks in favor of the focused components.
  - Delete all unused icon imports and dead variables.
- [ ] **Step 3: Verify page builds and test suite passes**
  - Run `npx vitest run src/lib/`
  - Verify route loads via headless test or curl.
- [ ] **Step 4: Commit**
  - `git commit -m "refactor(doctors): decompose doctor profile page into focused components"`

---

### Task 2: Refactor Contact Page (`src/app/contact/page.tsx`)

**Files:**
- Create: `src/components/contact/contact-channels.tsx`
- Create: `src/components/contact/contact-form.tsx`
- Modify: `src/app/contact/page.tsx`

**Interfaces:**
- `contact-channels.tsx`: Static presentation for WhatsApp, Hotline, Email, HQ.
- `contact-form.tsx`: Client form component managing `formData`, `handleSubmit`, `submitting`, and `submitted` states.

- [ ] **Step 1: Create `src/components/contact/contact-channels.tsx`**
  - Extract the WhatsApp, phone hotline, email, and headquarters cards.
- [ ] **Step 2: Create `src/components/contact/contact-form.tsx`**
  - Move stateful form handling and success notification into this client component.
- [ ] **Step 3: Simplify `src/app/contact/page.tsx`**
  - Compose header hero, `ContactChannels`, and `ContactForm`.
  - Clean up unused Lucide icons and variables.
- [ ] **Step 4: Verify contact page rendering and interactions**
- [ ] **Step 5: Commit**
  - `git commit -m "refactor(contact): split contact page into channels and client form components"`

---

### Task 3: Refactor Treatments Directory Page (`src/app/treatments/page.tsx`)

**Files:**
- Create: `src/components/treatments/treatment-category-pills.tsx`
- Create: `src/components/treatments/treatment-card.tsx`
- Create: `src/components/treatments/treatment-search-bar.tsx`
- Modify: `src/app/treatments/page.tsx`

**Interfaces:**
- `Procedure` interface.
- `TreatmentCardProps = { procedure: Procedure; onGetQuote: (name: string) => void }`.
- `TreatmentCategoryPillsProps = { categories: string[]; activeCategory: string; onSelectCategory: (cat: string) => void }`.

- [ ] **Step 1: Create `treatment-category-pills.tsx` and `treatment-search-bar.tsx`**
- [ ] **Step 2: Create `treatment-card.tsx`**
  - Encapsulate price formatting, badges, tags, and quote modal trigger.
- [ ] **Step 3: Update `src/app/treatments/page.tsx`**
  - Streamline page orchestrator, cleanly delegate rendering to child components.
  - Delete unused imports.
- [ ] **Step 4: Verify test suite and page render**
- [ ] **Step 5: Commit**
  - `git commit -m "refactor(treatments): modularize treatment catalog and card components"`

---

### Task 4: Refactor Doctors Directory Page (`src/app/doctors/page.tsx`)

**Files:**
- Create: `src/components/doctors/doctor-filter-bar.tsx`
- Create: `src/components/doctors/doctor-directory-card.tsx`
- Modify: `src/app/doctors/page.tsx`

**Interfaces:**
- `DoctorDirectoryCardProps = { doctor: Doctor; isCompared: boolean; onToggleCompare: (doc: Doctor) => void }`.
- `DoctorFilterBarProps = { search: string; onSearchChange: (val: string) => void; specialities: string[]; selectedSpeciality: string; onSelectSpeciality: (spec: string) => void; }`.

- [ ] **Step 1: Create `doctor-filter-bar.tsx` and `doctor-directory-card.tsx`**
- [ ] **Step 2: Update `src/app/doctors/page.tsx`**
  - Wire up state cleanly with child components.
  - Remove redundant icon imports and orphaned code.
- [ ] **Step 3: Verify comparison toggle and search filters work seamlessly**
- [ ] **Step 4: Commit**
  - `git commit -m "refactor(doctors): decompose doctor directory into filter bar and card components"`

---

### Task 5: Sweep & Clean Unused Imports, Files & Lint Audit

**Files:**
- Audit all files modified in Tasks 1-4.
- Remove any orphan files or dead components.

- [ ] **Step 1: Run unused import and dead code sweep across newly created and modified files**
- [ ] **Step 2: Run test suite to verify 0 regressions**
- [ ] **Step 3: Smoke test application routes in browser (`/doctors`, `/doctors/[id]`, `/treatments`, `/contact`)**
- [ ] **Step 4: Final commit and push**
  - `git commit -m "chore: clean up unused imports and verify component modularization"`
