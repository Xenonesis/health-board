# MediserveIndia — Medical Tourism Advisory Platform

> **A Next.js 16 platform** that helps patients find, compare, and connect with accredited hospitals and doctors in India. Public intake, patient case tracking, and a staffed CRM back office — English and Hindi.

---

## Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Architecture](#architecture)
- [Getting Started](#getting-started)
- [Project Structure](#project-structure)
- [Database & Storage](#database--storage)
- [API Reference](#api-reference)
- [Component Library](#component-library)
- [State Management](#state-management)
- [Internationalization](#internationalization)
- [Security Model](#security-model)
- [Performance & Tooling](#performance--tooling)
- [Deployment](#deployment)
- [Contributing](#contributing)

---

## Overview

MediserveIndia is a medical advisory and facilitation platform. It connects patients with verified, accredited hospitals and doctors at no cost to the patient; revenue comes from partner hospitals when a case converts.

Two audiences:

1. **International patients** seeking affordable treatment in India
2. **Indian patients** looking for accessible care with transparent pricing

### Core value propositions

- **Price transparency** — itemized treatment costs across hospitals and destinations
- **Quality assurance** — JCI/NABH-accredited hospital listings
- **Zero cost to patients** — advisory and comparison are free
- **24/7 coordination** — WhatsApp-desk patient support
- **Fast turnaround** — surgeon opinions and cost estimates within 24 hours

---

## Features

### Patient-facing

| Feature | Description | Component |
|---------|-------------|-----------|
| **Tabbed search** | Search procedures, hospitals, doctors with autocomplete | `hero-search.tsx` |
| **Package comparison** | Dual-currency procedure benchmark cards with quote hand-off | `compare-packages-section.tsx` |
| **Cost calculator** | Itemized treatment + stay + companion + logistics breakdown | `cost-calculator.tsx` |
| **Cost comparison chart** | Recharts visualization across destinations | `cost-comparison-chart.tsx` |
| **Hospital comparison** | Compare up to 3 hospitals via a global drawer | `comparison-drawer.tsx` |
| **Doctor comparison** | Compare up to 3 doctors in the same drawer (tabbed) | `comparison-drawer.tsx` |
| **Patient reviews** | Filter by treatment, submit reviews, upvote helpful | `patient-reviews.tsx` |
| **Testimonials carousel** | Auto-advancing patient stories | `testimonials.tsx` |
| **Doctor discovery** | Specialists by category with profiles | `top-specialities.tsx` |
| **Treatments catalog** | Category-filtered procedure grid with search | `treatments/` |
| **Hospitals directory** | Faceted hospital listing with compare toggles | `app/hospitals/page.tsx` |
| **Doctors directory** | Pagination, grid/list views, multi-facet filters | `doctors/` |
| **Searchable FAQ** | Accordion with search and category filters | `faq-section.tsx` |
| **Quote modal** | Global lead-capture dialog, prefillable by procedure | `quote-modal.tsx` |
| **Global command palette** | Cmd/Ctrl-K navigation and actions | `global-command-palette.tsx` |
| **Medical inquiry intake** | 4-step intake (personal → clinical → reports → consent) | `medical-inquiry/` |
| **Case status tracker** | Public reference-number lookup | `case-tracker-view.tsx` |
| **Patient portal** | Authenticated dashboard with case history | `portal/` |
| **Dark mode** | System-aware theme toggle | `theme-provider.tsx` |
| **Currency switch** | USD/INR toggle persisted across sessions | `currency-store.ts` |

### Business & staff (protected)

| Feature | Route |
|---------|-------|
| **Admin dashboard** — pipeline stats, funnel, top countries/specialties/hospitals, recent leads | `/admin` |
| **Lead CRM** — searchable, status-filtered, paginated inquiry table + detail view with report downloads | `/admin/leads`, `/admin/leads/[id]` |
| **Patients** — inquiries projected into patient records | `/admin/patients` |
| **Treatments CMS** — create/edit/delete procedures | `/admin/treatments` |
| **Hospitals CMS** — create/edit/delete hospital records | `/admin/hospitals` |
| **Doctors CMS** — create/edit/delete doctor records | `/admin/doctors` |
| **Article CMS** — create/edit/delete blog articles (MDX editor) | `/admin/cms` |
| **Settings** — platform, currency, notification, security defaults | `/admin/settings` |

---

## Tech Stack

### Frontend

| Technology | Purpose |
|-----------|---------|
| **Next.js 16** (App Router, Turbopack) | Server components, streaming, route handlers |
| **React 19** | UI runtime |
| **TypeScript 6** | Strict types across the codebase |
| **Tailwind CSS 4** | Utility CSS with `@theme` and PostCSS plugin |
| **shadcn/ui (new-york)** | 50+ Radix-based primitives, `neutral` base, CSS variables |
| **Framer Motion 14** | Micro-interactions, page/section transitions |
| **Recharts 3** | Cost comparison charts |
| **next-intl 4** | English + Hindi messages |
| **next-themes** | Dark/light mode |
| **TanStack Table 9 / React Query 5** | Table primitives and server-state hooks |
| **react-hook-form + Zod 4** | Forms and schema validation |
| **MDXEditor** | Article authoring in the CMS |
| **dnd-kit** | Drag-and-drop ordering |
| **date-fns, embla-carousel, cmdk, sonner, vaul** | Dates, carousels, command palette, toasts, drawers |

### Backend & data

| Technology | Purpose |
|-----------|---------|
| **Next.js Route Handlers** | REST endpoints under `src/app/api/**` |
| **PostgreSQL** via **Supabase** | Primary data store (`@supabase/supabase-js`) |
| **SQLite** (`better-sqlite3`) | Embedded fallback at `db/custom.db` |
| **Prisma 8** | Schema source of truth; client generated to `src/generated/prisma` |
| **Zustand 5** | Client state (quote, compare, currency) |
| **Zod 4** | Intake validation (`src/lib/inquiry-schema.ts`) |
| **HMAC-signed sessions** | Admin and patient cookies, `node:crypto` + Web Crypto |

### Developer experience

| Tool | Purpose |
|------|---------|
| **Bun** | Runtime, package manager, lockfile (`bun.lock`) |
| **Vitest 5 + Testing Library + jsdom** | Unit and component tests |
| **ESLint 10** (`eslint-config-next`) | Linting |
| **Turbopack** | Dev and build bundler (`turbopack.root` pinned in `next.config.ts`) |

---

## Architecture

### Request flow

```mermaid
flowchart TD
  B[Browser] -->|HTTP JSON| H[Next.js Route Handlers src/app/api]
  H --> D[db adapter src/lib/db.ts]
  D -->|primary| S[Supabase PostgreSQL]
  D -->|fallback / offline| Q[SQLite db/custom.db]
  D -->|articles only| F[fallbackArticles src/lib/articles-data.ts]
  B -->|HMAC cookie| A[Admin /auth]
  B -->|HMAC cookie| P[Patient /portal]
```

### Database adapter

`src/lib/db.ts` exports a single `db` object that mirrors the Prisma surface used by the app
(`hospital`, `doctor`, `procedure`, `article`, `destination`, `testimonial`, `patientReview`,
`quoteRequest`, `medicalInquiry`, `medicalReport`) with `findMany`, `findUnique`/`findFirst`,
`create`, `update`, `delete`, `deleteMany`, `count`.

Per call it tries Supabase first; on error or empty result it falls back to `better-sqlite3`
(`db/custom.db`), lazily required. Articles additionally merge the static
`fallbackArticles` catalog, deduplicated by normalized title.

> JSON-string columns (`Hospital.specialities`, `Procedure.destinations`) are parsed on read by
> `parseSpecialities` / `parseStringArray`.

### Component architecture

```
Page (app/**/page.tsx)
└── Section
    ├── SectionWrapper (bg, container, badge, heading, decorative blobs)
    │   ├── sub-components (pure presentational)
    │   └── SkeletonCard while loading
    └── useApi<T> for JSON fetches
```

- `SectionWrapper` — shared section chrome with `white | sky | dark | slate | slate-reverse | slate-solid` variants; used by landing sections.
- `useApi<T>(url, deps)` — fetch + loading + error + unmount cancellation.
- `SkeletonCard` — `card | doctor | list-item` placeholders with `count` / `gridCols`.

---

## Getting Started

### Prerequisites

- **Bun** 1.3+ (Node 20+ works but Bun is the supported path)
- A Supabase project (URL + anon/publishable key) **or** the checked-in SQLite file for local-only runs

### Installation

```bash
git clone https://github.com/Xenonesis/health-board.git
cd health-board
bun install

# Prisma client → src/generated/prisma
bun run db:generate

# Optional: apply schema to the configured DATABASE_URL (Supabase)
bun run db:push

# Optional: seed hospitals, doctors, procedures, articles, destinations, testimonials
bun prisma/seed.ts
bun prisma/seed-reviews.ts

bun run dev        # http://localhost:3000
```

### Scripts

| Script | Description |
|--------|-------------|
| `bun run dev` | `next dev -p 3000` |
| `bun run build` | `next build` + `scripts/copy-standalone.js` (copies `public/` and `.next/static` into `.next/standalone`) |
| `bun run start` | `node .next/standalone/server.js` |
| `bun run lint` | `eslint .` |
| `bun test` | `vitest run` |
| `bun run test:watch` | `vitest` |
| `bun run db:generate` | `prisma generate` |
| `bun run db:push` | `prisma db push --accept-data-loss` |
| `bun run db:migrate` | `prisma migrate dev` |
| `bun run db:reset` | `prisma migrate reset` |

### Environment variables

`.env.example` is the reference; `.env.local` is git-ignored.

```env
# Primary Postgres (Supabase transaction pooler or direct connection)
DATABASE_URL="postgresql://postgres:[PASSWORD]@db.[REF].supabase.co:5432/postgres"
DIRECT_URL="postgresql://postgres:[PASSWORD]@db.[REF].supabase.co:5432/postgres"

# Supabase client
NEXT_PUBLIC_SUPABASE_URL="https://[REF].supabase.co"
NEXT_PUBLIC_SUPABASE_ANON_KEY="[ANON_KEY]"
SUPABASE_SERVICE_ROLE_KEY="[SERVICE_ROLE_KEY]"

# Admin
ADMIN_USERNAME=admin
ADMIN_EMAIL=admin@mediserveindia.com
ADMIN_PASSWORD=MediserveAdmin@2026
ADMIN_SESSION_SECRET="[random-32b]"

# Patient portal
PATIENT_SESSION_SECRET="[random-32b]"

# App
NEXT_PUBLIC_APP_URL="http://localhost:3000"
```

Without Supabase env vars the app falls back to `db/custom.db` for all reads. Demo patient login
(`patient@mediserveindia.com` / `MSI-2026-100001`) is synthesized when no matching inquiry exists.

---

## Project Structure

```
health-board/
├── bun.lock / package.json
├── next.config.ts            # standalone (non-Vercel), next-intl plugin, security headers, sharp
├── proxy.ts                  # edge proxy: HSTS, CSP (enforced in prod), frame/referrer policies
├── Caddyfile                 # :81 reverse proxy → :3000 with X-TransformPort routing
├── components.json           # shadcn new-york / neutral / lucide
├── prisma/
│   ├── schema.prisma         # 10 models, postgresql datasource, prisma-client generator
│   ├── seed.ts               # hospitals, doctors, procedures, articles, destinations, testimonials
│   ├── seed-reviews.ts       # patient reviews
│   └── fix-images.ts         # image URL migration
├── db/
│   ├── custom.db             # SQLite fallback (git-ignored)
│   └── system-settings.json  # admin settings store
├── storage/medical-reports/  # private uploads (outside public/)
├── messages/                 # en.json, hi.json
├── scripts/                  # copy-standalone.js, seed helpers, e2e-suite.js
├── public/                   # hero imagery, logos, favicons, site.webmanifest, robots.txt
├── src/
│   ├── app/
│   │   ├── layout.tsx        # fonts (Inter / Inconsolata / Playfair Display), providers, metadata
│   │   ├── page.tsx          # landing composition
│   │   ├── sitemap.ts        # static pages + article URLs
│   │   ├── api/              # route handlers (below)
│   │   ├── admin/            # dashboard, leads, patients, treatments, hospitals, doctors, cms, settings, login
│   │   ├── portal/           # patient dashboard, login, signup → /medical-inquiry, status
│   │   ├── medical-inquiry/  # 4-step intake
│   │   ├── hospitals/ doctors/ treatments/ blog/ about/ contact/ cost-calculator/
│   │   └── pulse-fit/        # secondary demo surface
│   ├── components/
│   │   ├── mediserve/        # landing sections, header/footer, quote modal, comparison drawer, charts
│   │   ├── admin/            # dashboard, navbar, leads table/detail, managers (cms/doctors/hospitals/patients/settings/treatments)
│   │   ├── portal/           # patient navbar, dashboard, case tracker
│   │   ├── medical-inquiry/  # 4 steps, form fields, progress, trust sidebar, container
│   │   ├── treatments/ doctors/ doctor-profile/ contact/
│   │   ├── ui/               # 50+ shadcn primitives + brand-logo, pulse-fit hero, demo
│   │   └── theme-provider.tsx
│   ├── lib/
│   │   ├── db.ts             # Supabase → SQLite → static fallback adapter
│   │   ├── supabase.ts       # anon + service-role clients
│   │   ├── auth.ts           # admin HMAC sessions + credential check
│   │   ├── patient-auth.ts   # patient HMAC sessions
│   │   ├── inquiry-schema.ts # Zod steps, file limits, reference generator, WhatsApp link
│   │   ├── compare-store.ts / comparison-store.ts / currency-store.ts / quote-store.ts
│   │   ├── articles-data.ts / country-data.ts / types.ts / utils.ts
│   │   └── hooks/use-api.ts
│   ├── i18n/                 # routing.ts (en, hi, as-needed), request.ts
│   ├── hooks/                # use-mobile, use-toast
│   └── generated/prisma/     # generated client
├── messages/{en,hi}.json
├── supabase/                 # supabase-schema.sql, backup SQL
└── *.md                      # README, PRD, DESIGN, PLAN, worklog, designplan
```

---

## Database & Storage

Prisma schema: `prisma/schema.prisma` (datasource `postgresql`, generator output
`src/generated/prisma`). Ten models:

### Hospital
`id`, `name`, `location`, `country`, `image`, `description`, `rating` (4.5), `reviews`,
`accredited` (true), `featured` (false), `specialities` (JSON string array), timestamps.

### Doctor
`id`, `name`, `speciality`, `hospital`, `location`, `image`, `experience` (10), `rating`,
`reviews`, `qualifications`, `about`, timestamps.

### Procedure
`id`, `name`, `category`, `description`, `image`, `icon`, `startingPrice`, `inrPrice?`,
`priceCurrency` ("INR"), `destinations` (JSON string array), `duration`, timestamps.

### Article
`id`, `title`, `excerpt`, `content`, `image`, `category`, `author`, `publishedAt`, `readTime` (5), timestamps.

### Testimonial
`id`, `patientName`, `country`, `flag`, `treatment`, `hospital`, `image`, `rating` (5), `content`, timestamps.

### PatientReview
`id`, `patientName`, `country`, `treatment`, `hospital`, `rating` (5), `title`, `content`,
`helpful` (0), `verified` (false), timestamps.

### QuoteRequest
`id`, `name`, `email`, `phone`, `country`, `procedure`, `message`, `status` ("new"), timestamps.

### Destination
`id`, `name`, `country`, `currency` ("INR"), `image`, `description`, `hospitals`, `treatments`, timestamps.

### MedicalInquiry
Rich intake record with unique `referenceNumber` (`MSI-YYYY-XXXXXX`), patient demographics
(`patientName`, `email`, `phone`, `whatsapp`, `country`, `city?`, `age`, `gender`), clinical
section (`treatmentId?`, `treatmentName`, `treatmentOther?`, `diagnosis`, `medicalHistory?`,
`currentCondition?`), preferences (`preferredHospitalId?`, `preferredHospitalName?`,
`preferredCity?`, `travelTimeline?`, `additionalNotes?`), workflow (`status` = "New",
`assignedTo?`, `staffNotes?`, `nextFollowUpAt?`), relation `reports MedicalReport[]`, timestamps.

`InquiryStatus` (in `src/lib/types.ts`): `New`, `Contacted`, `Reports Pending`, `Reports Received`,
`Under Review`, `Hospital Coordination`, `Treatment Proposal Shared`, `Follow-up`, `Converted`,
`Lost`, `Closed`.

### MedicalReport
`id`, `inquiryId` (cascade delete), `fileName`, `storagePath`, `fileType`, `fileSize`, `createdAt`.

### Uploads

`POST /api/upload` accepts multipart `file`, enforces 10 MB and
`application/pdf | image/jpeg | image/png`, renames to `Date.now()_<uuid>.<ext>`, and writes to
`storage/medical-reports/` (never `public/`). Downloads are streamed only through
`GET /api/inquiries/[id]/reports/[reportId]` to authenticated staff or the owning patient.

---

## API Reference

All handlers live in `src/app/api/**/route.ts`. Dynamic params are `Promise`-wrapped (Next 16).

### Public

| Method | Path | Notes |
|--------|------|-------|
| GET | `/api` | Health ping (`{ message: "Hello, world!" }`) |
| GET | `/api/hospitals` | `featured`, `country`, `q`, `limit` → `{ hospitals }` |
| GET | `/api/doctors` | `speciality`, `q`, `limit` → `{ doctors }` |
| GET | `/api/doctors/[id]` | Single doctor or 404 |
| GET | `/api/procedures` | `category`, `featured`, `q`, `limit` → `{ procedures }` |
| GET | `/api/articles` | `category`, `limit` → `{ articles }` |
| GET | `/api/articles/[id]` | `{ article }` or 404 |
| GET | `/api/destinations` | `{ destinations }` |
| GET | `/api/testimonials` | `{ testimonials }` |
| GET | `/api/reviews` | `treatment`, `hospital`, `limit` → `{ reviews, summary }` |
| POST | `/api/reviews` | `{ patientName, country, treatment, hospital, rating, title, content }` |
| PATCH | `/api/reviews?id=<id>` | Increment `helpful` |
| GET/POST | `/api/cost-calculator` | GET params `procedureId, destination, roomType, companions, days, currency`; POST same as JSON body → itemized `{ breakdown, total, currency, procedure, destination, ... }` |
| POST | `/api/quote` | `{ name, email, phone, country, procedure, message }` → `{ success, id, message }` |
| GET | `/api/quote` | Recent quotes (**admin session required**) |
| GET | `/api/search` | `q`, `type` = `all | procedure | hospital | doctor` |
| POST | `/api/newsletter` | `{ email }` |
| POST | `/api/upload` | Multipart `file` (10 MB, PDF/JPG/PNG) → `{ success, file }` |
| POST | `/api/inquiries` | Validated 4-step intake → `{ inquiry: { id, referenceNumber, ... }, message }` |
| GET | `/api/patient/inquiry/[reference]` | Public case lookup by reference / id / email → sanitized `case` |
| POST | `/api/patient/auth/login` | `{ identifier }` (reference or email) → patient cookie |
| POST | `/api/patient/auth/logout` | Clears patient cookie |
| GET | `/api/patient/dashboard` | Inquiries for the patient session |

### Admin (session required)

| Method | Path | Notes |
|--------|------|-------|
| POST | `/api/admin/auth/login` | `{ identifier, password, rememberMe }` → admin cookie |
| POST | `/api/admin/auth/logout` | Clears admin cookie |
| GET | `/api/admin/auth/me` | Current session payload |
| GET | `/api/admin/stats` | Dashboard: counts, status funnel, countries, specialties, hospitals, monthly trends, recent leads |
| GET/POST | `/api/admin/treatments` · `/api/admin/treatments/[id]` (GET/PUT/DELETE) | Procedures |
| GET/POST | `/api/admin/hospitals` · `/api/admin/hospitals/[id]` (GET/PUT/DELETE) | Hospitals |
| GET/POST | `/api/admin/doctors` · `/api/admin/doctors/[id]` (GET/PUT/DELETE) | Doctors |
| GET/POST | `/api/admin/cms` · `/api/admin/cms/[id]` (GET/PUT/DELETE) | Articles |
| GET | `/api/admin/patients` | `status` filter → patient records |
| GET/POST | `/api/admin/settings` | `db/system-settings.json` (defaults: platform, currency, notifications, security) |
| GET | `/api/inquiries` | `search`, `status`, `page`, `limit` (50) → `{ inquiries, pagination }` |
| GET | `/api/inquiries/[id]` | Single inquiry + reports (admin or owning patient) |
| PATCH | `/api/inquiries/[id]` | `{ status?, assignedTo?, staffNotes?, nextFollowUpAt? }` |
| GET | `/api/inquiries/[id]/reports/[reportId]` | Private report download |

---

## Component Library

### Shared infrastructure

**`SectionWrapper`** — section chrome (`variant`: `white | sky | dark | slate | slate-reverse | slate-solid`, `decorated` blobs, `badge`, `badgeIcon`, `title`, `description`).

```tsx
<SectionWrapper id="faq" badge="FAQ" badgeIcon={<HelpCircle />} title="Questions?" variant="white">
  {children}
</SectionWrapper>
```

**`useApi<T>(url, deps)`**

```tsx
const { data, loading, error } = useApi<{ hospitals: Hospital[] }>('/api/hospitals?limit=4')
```

**`SkeletonCard`** — `<SkeletonCard count={4} variant="card" gridCols="grid-cols-4" />`
(`card | doctor | list-item`).

### shadcn/ui (50+)

`Accordion`, `AlertDialog`, `Alert`, `AspectRatio`, `Avatar`, `Badge`, `Breadcrumb`, `Button`,
`Calendar`, `Card`, `Carousel`, `Chart`, `Checkbox`, `Collapsible`, `Command`, `ContextMenu`,
`Dialog`, `Drawer`, `DropdownMenu`, `Form`, `HoverCard`, `InputOTP`, `Input`, `Label`, `Menubar`,
`NavigationMenu`, `Pagination`, `Popover`, `Progress`, `RadioGroup`, `Resizable`, `ScrollArea`,
`Select`, `Separator`, `Sheet`, `Sidebar`, `Skeleton`, `Slider`, `Sonner`, `Switch`, `Table`,
`Tabs`, `Textarea`, `Toast`, `Toaster`, `Toggle`, `ToggleGroup`, `Tooltip` — plus project-specific
`BrandLogo` / `BrandWordmark`, `PulseFitHero`, and demo surfaces.

---

## State Management

All client stores are Zustand (`src/lib/`):

### `useQuoteStore` (`quote-store.ts`)

```ts
const { isOpen, prefillProcedure, openModal, closeModal } = useQuoteStore()
openModal('Knee Replacement')
```

### `useComparisonStore` (`comparison-store.ts`)

Hospitals and doctors, max 3 each, persisted, with a global drawer (`isModalOpen`, `activeType`).

```ts
const { hospitals, doctors, toggleHospital, toggleDoctor, openComparison, closeComparison } =
  useComparisonStore()
toggleHospital({ id, name, location, country, ... })
```

> `compare-store.ts` + `comparison-table.tsx` remain for the featured-hospital card grid; the
> directory and drawer flows use `comparison-store.ts`. Both cap selection at 3.

### `useCurrencyStore` (`currency-store.ts`)

Persisted `USD | INR` toggle (default `USD`), consumed by pricing components and the admin/portal bars.

### `useCompareStore` (`compare-store.ts`)

Legacy panel store still wired into `comparison-table.tsx`.

---

## Internationalization

- Routes: `src/i18n/routing.ts` — `locales: ['en', 'hi']`, `defaultLocale: 'en'`, `localePrefix: 'as-needed'`.
- Request config: `src/i18n/request.ts` (auto-discovered by `createNextIntlPlugin()`).
- Provider: `NextIntlClientProvider` in `src/app/layout.tsx`; `<html lang>` follows `getLocale()`.
- Messages: `messages/en.json`, `messages/hi.json` — grouped by `nav`, `hero`, `quote`, `cost`,
  `howItWorks`, `faq`, `footer`, `common`.

There is no middleware-based locale negotiation; locale comes from next-intl's request config.
Adding a language = add `messages/{locale}.json` + register in `routing.ts`.

---

## Security model

### Admin sessions

- Credential check against `ADMIN_USERNAME` / `ADMIN_EMAIL` + `ADMIN_PASSWORD`
  (default `admin` / `admin@mediserveindia.com` / `MediserveAdmin@2026` — **override in production**).
- Token: `base64url(header).base64url(payload).base64url(HMAC-SHA256)` with
  `ADMIN_SESSION_SECRET`; verified with `crypto.timingSafeEqual`; expiry enforced (`exp`).
- Cookie `mediserve_admin_session`: `httpOnly`, `sameSite: lax`, `secure` in production,
  `maxAge` = 30 days with "remember me" else 24 hours.
- Pages under `/admin/**` redirect to `/admin/login`; APIs return 401 without a valid session.

### Patient sessions

- Login by case reference (`MSI-...`) or email against `medicalInquiry`.
- Token signed with `PATIENT_SESSION_SECRET`; cookie `mediserve_patient_session`
  (httpOnly, 30 days). `/portal` guards on `getPatientSession()`.

### Transport & browser hardening

- `next.config.ts` headers: `X-Content-Type-Options: nosniff`, `X-Frame-Options: SAMEORIGIN`,
  `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy` (camera/mic off).
- `proxy.ts` adds HSTS, stricter `X-Frame-Options: DENY`, and CSP (enforced in production,
  report-only in dev).
- Uploads: MIME + size allow-list, UUID names, private storage outside `public/`.

---

## Performance & tooling

- **Turbopack** with pinned `turbopack.root`; standalone output except on Vercel
  (`VERCEL` / `NEXT_PUBLIC_VERCEL_ENV` detection).
- **Fonts** — `next/font/google` Inter (sans), Inconsolata (mono), Playfair Display (serif),
  `display: swap`, CSS variables `--font-inter` / `--font-mono` / `--font-serif`.
- **Images** — `next/image` with `sharp`; remote patterns open to `https://**`.
- **Data** — client components fetch via `useApi`; server components render shells and metadata.
  Prisma/Supabase clients are singletons; the SQLite handle is lazily created and reused.
- **Static generation** — `sitemap.ts` emits static pages plus article URLs; landing sections are
  code-split per component.
- **Tests** — `src/lib/auth.test.ts`, `src/lib/inquiry-schema.test.ts`, `src/lib/utils.test.ts`,
  `src/components/mediserve/section-wrapper.test.tsx`,
  `src/components/medical-inquiry/medical-inquiry-container.test.tsx` (`bun test`).

---

## Deployment

### Local / Node / Docker (standalone)

```bash
bun run build      # next build + copy public/ and static/ into .next/standalone
bun run start      # node .next/standalone/server.js
```

Docker sketch:

```dockerfile
FROM oven/bun:1 AS builder
WORKDIR /app
COPY package.json bun.lock ./
RUN bun install
COPY . .
RUN bun run build

FROM oven/bun:1 AS runner
WORKDIR /app
COPY --from=builder /app/.next/standalone ./
COPY --from=builder /app/.next/static ./.next/static
COPY --from=builder /app/public ./public
EXPOSE 3000
CMD ["bun", "server.js"]
```

### Vercel

Set `DATABASE_URL`, `DIRECT_URL`, Supabase keys, `ADMIN_*`, `PATIENT_SESSION_SECRET`.
`next.config.ts` drops `output: "standalone"` automatically on Vercel.

### Reverse proxy

`Caddyfile` terminates on `:81`, forwards to `:3000`, and honors `?XTransformPort=` for
multi-port local routing. In production place behind TLS with HSTS at the edge.

---

## Contributing

- **TypeScript strict** — avoid `any` in new code (existing `db.ts` uses narrow `any` at the
  adapter boundary).
- **Functional components + hooks**, named exports for sections, co-located sub-components.
- **Tailwind utilities** — custom CSS confined to `globals.css` (theme tokens, animations).
- **New section**: add under `src/components/mediserve/`, compose with `SectionWrapper`, load with
  `useApi`, placeholder with `SkeletonCard`, then wire into `src/app/page.tsx`.
- **Before PR**: `bun run lint`, `bun test`, `bun run build`.

---

Built for patients worldwide · MediserveIndia, New Delhi, India