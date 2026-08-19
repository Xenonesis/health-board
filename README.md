# MediserveIndia — Medical Tourism Advisory Platform

> **A Next.js-powered medical tourism platform** that helps patients find, compare, and connect with accredited hospitals and doctors in India and worldwide. Built with a focus on transparency, accessibility, and patient-centric design — supporting both English and Hindi.

---

## Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Architecture](#architecture)
- [Getting Started](#getting-started)
- [Project Structure](#project-structure)
- [Database Schema](#database-schema)
- [API Reference](#api-reference)
- [Component Library](#component-library)
- [State Management](#state-management)
- [Internationalization (i18n)](#internationalization-i18n)
- [Performance Optimizations](#performance-optimizations)
- [Deployment](#deployment)
- [Contributing](#contributing)
- [License](#license)

---

## Overview

MediserveIndia is a medical advisory and discount platform operating primarily in the medical tourism space. The platform serves two primary user groups:

1. **International patients** seeking affordable, high-quality medical treatment abroad (primarily in India)
2. **Indian patients** looking for accessible healthcare options with EMI facilities

The platform functions as an intermediary — connecting patients with verified, accredited hospitals and doctors without charging the patient any fee. Revenue is generated through commissions from partner hospitals when patients proceed with treatment.

### Core Value Propositions

- **Price Transparency** — Compare treatment costs across hospitals and destinations with a detailed breakdown
- **Quality Assurance** — All hospitals are NABH, JCI, or internationally accredited
- **Zero Cost to Patients** — All advisory and comparison services are free
- **24/7 Support** — Multilingual patient assistance available around the clock
- **Quick Turnaround** — Expert medical opinions and cost estimates within 24 hours

---

## Features

### Patient-Facing Features

| Feature | Description | Component |
|---------|-------------|-----------|
| **Smart Search** | Search across procedures, hospitals, and doctors with autocomplete suggestions | `HeroSearch` |
| **Cost Calculator** | Interactive tool to estimate treatment costs with real-time breakdowns | `CostCalculator` |
| **Hospital Comparison** | Side-by-side comparison of up to 3 hospitals with scoring | `CompareBar` / `ComparisonTable` |
| **Patient Reviews** | Browse and filter reviews by treatment; submit new reviews | `PatientReviews` |
| **Testimonials Carousel** | Auto-advancing patient success stories with navigation | `Testimonials` |
| **Doctor Discovery** | Browse specialists by category with detailed profiles | `TopSpecialities` |
| **FAQ with Search** | Filterable, searchable FAQ organized by category | `FAQSection` |
| **Quote Request** | Multi-entry-point modal for submitting treatment inquiries | `QuoteModal` |
| **Responsive Design** | Full mobile/desktop experience with collapsible navigation | `Header` / `Footer` |
| **Dark Mode** | Theme toggle with system preference detection | `ThemeProvider` |

### Business & Staff Features

- **Patient Case CRM** — Protected admin portal (`/admin/leads`) to manage incoming inquiries, clinical reports, and hospital quotes
- **Admin Authentication** — Secure HMAC-signed session cookies and protected routes (`/admin/login`)
  - **Admin ID**: `admin` or `admin@mediserveindia.com`
  - **Default Password**: `MediserveAdmin@2026`
- Lead generation through quote requests stored in Supabase / SQLite
- Patient review moderation with verification badges
- Featured hospital and procedure listings
- Multi-language support (English + Hindi)
- SEO optimization with structured metadata
- Performance tracking with analytics-ready architecture

---

## Tech Stack

### Frontend

| Technology | Purpose |
|-----------|---------|
| **Next.js 16** (App Router) | React framework with server components, streaming, and edge runtime |
| **React 19** | UI component library |
| **TypeScript 6** | Type safety across the entire codebase |
| **Tailwind CSS 4** | Utility-first CSS with `@theme` directives |
| **shadcn/ui** (Radix Primitives) | Accessible, unstyled UI components (40+ components) |
| **Framer Motion** | Animation library for micro-interactions |
| **Lucide React** | Consistent iconography throughout the UI |
| **Recharts** | Charting for cost comparison visualizations |
| **next-intl** | Internationalization framework |
| **next-themes** | Dark/light theme management |

### Backend & Data

| Technology | Purpose |
|-----------|---------|
| **Next.js API Routes** | Serverless API endpoints (RESTful) |
| **Prisma 7** | Type-safe ORM with auto-generated client |
| **SQLite** (better-sqlite3) | Embedded database — zero configuration, portable |
| **Zustand** | Lightweight client-side state management |
| **Zod** | Schema validation |

### Developer Experience

| Tool | Purpose |
|------|---------|
| **Bun** | JavaScript runtime, package manager, and test runner |
| **ESLint** | Code linting with Next.js config |
| **TypeScript 6** | Strict mode type checking |
| **tw-animate-css** | CSS animation utilities for Tailwind |

---

## Architecture

### Application Architecture

```
┌─────────────────────────────────────────────────────────┐
│                    Client (Browser)                      │
│─┐ ┌──────────┐ ┌──────────┐ ┌──────────┐  │
│  │  Next.js  │ │ Zustand  │ │ next-intl│ │next-themes│  │
│  │App Router │ │ Stores   │ │ i18n     │ │ Theme     │  │
│ ─┘ └──────────┘ └──────────┘ └──────────┘  │
│        │                                                │
│  ┌─────▼──────────────────────────────────────────┐     │
│  │         React Server / Client Components        │     │
│  │  ┌─────────┐ ┌──────────┐ ┌────────────────┐   │     │
│  │  │ Sections│ │ UI (shadn│ │ Shared Hooks    │   │     │
│  │  │ (mediserve)│ │  /radix) │ │ (useApi, etc.)  │   │     │
│  │  └─────────┘ └──────────┘ └ │
│  └────────────────────────────────────────────────┘     │
└──────────────────────────┬──────────────────────────────┘
                           │ HTTP / JSON
┌──────────────────────────▼──────────────────────────────┐
│                Next.js API Routes (serverless)           │
│  ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐   │
│  │/api/     │ │/api/     │ │/api/     │ │/api/     │   │
│  │hospitals │ │doctors   │ │procedures│ │quote     │   │
│  └──────────┘ └──────────┘ └──────────┘ └──────────┘   │
└──────────────────────────┬──────────────────────────────┘
                           │ Prisma ORM
┌──────────────────────────▼──────────────────────────────┐
│                    SQLite Database                        │
│  ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐   │
│  │ Hospitals│ │ Doctors  │ │Procedures│ │Quotes    │   │
│  │ Articles │ │Reviews   │ │Testimoni-│ │Destina-  │   │
│  │          │ │          │ │als       │ │tions     │   │
│  └──────────┘ └──────────┘ └──────────┘ └──────────┘   │
└─────────────────────────────────────────────────────────┘
```

### Component Architecture

Each landing page section follows a consistent pattern:

```
Section (parent component)
├── SectionWrapper (shared boilerplate: bg, container, heading)
│   ├── Sub-component 1 (extracted business logic)
│   ├── Sub-component 2
│   └── ...
└── Data from useApi<T> hook or inline fetch
```

This architecture enforces:
- **Separation of concerns**: Each file has a single responsibility
- **Reusability**: SectionWrapper, SkeletonCard, and useApi are shared across sections
- **Testability**: Pure presentational sub-components accept props only
- **Maintainability**: Component files average under 150 lines

---

## Getting Started

### Prerequisites

- **Bun** v1.3+ (recommended) or Node.js 20+
- Git

### Installation

```bash
# Clone the repository
git clone https://github.com/Xenonesis/health-board.git
cd health-board

# Install dependencies
bun install

# Set up the database (creates SQLite file + generates Prisma client)
bun run db:generate
bun run db:push

# Seed the database with sample data
bun prisma/seed.ts

# Start the development server
bun run dev
```

The app will be available at `http://localhost:3000`.

### Available Scripts

| Script | Description |
|--------|-------------|
| `bun run dev` | Start Next.js dev server (port 3000) with logging |
| `bun run build` | Build optimized production bundle + standalone output |
| `bun run start` | Start production server from standalone build |
| `bun run lint` | Run ESLint across the project |
| `bun run db:generate` | Regenerate Prisma client |
| `bun run db:push` | Push schema to SQLite (accept data loss) |
| `bun run db:migrate` | Run Prisma migrations in dev mode |
| `bun run db:reset` | Reset database via migration reset |

### Environment Variables

Create a `.env.local` file in the project root:

```env
# Database (SQLite — defaults work out of the box)
DATABASE_URL="file:./custom.db"

# Next.js
NEXT_PUBLIC_APP_URL="http://localhost:3000"
```

No external services are required for local development — the entire application runs with SQLite.

---

## Project Structure

```
mediserve/
├── db/                          # SQLite database files
│   └── custom.db
├── download/                    # Generated/build artifacts directory
│   └── README.md
├── examples/                    # Reference implementations
│   └── websocket/               # WebSocket chat server example
│       ├── server.ts            # Socket.IO server
│       └── frontend.tsx         # Chat client component
├── messages/                    # i18n message files
│   ├── en.json                  # English translations
│   └── hi.json                  # Hindi translationsी)
├── prisma/                      # Database schema and seeds.prisma            # 7 models: Hospital, Doctor, Procedure, etc.
│   ├── seed.ts                  # Full database seed script
│   ├── seed-reviews.ts          # Additional review seeding
│   └── fix-images.ts            # Image URL migration utility
├── public/                      # Static assets
│   ├── images/                  # Hero background, doctor portraits, CTAs
│   ├── logo.svg                 # Brand logo
│   └── favicon.ico
├── src/
│   ├── app/                     # Next.js App Router
│   │   ├── globals.css          # Tailwind + custom medical theme
│   │   ├── layout.tsx           # Root layout: fonts, providers, metadata
│   │   ├── page.tsx             # Landing page (composes all sections)
│   │   └── api/                 # REST API endpoints
│   │       ├── route.ts         # Health check (GET /api)
│   │       ├── articles/route.ts
│   │       ├── cost-calculator/route.ts
│   │       ├── destinations/route.ts
│   │       ├── doctors/route.ts
│   │       ├── hospitals/route.ts
│   │       ├── procedures/route.ts
│   │       ├── quote/route.ts
│   │       ├── reviews/route.ts
│   │       ├── search/route.ts
│   │       └── testimonials/route.ts
│   ├── components/
│   │   ├── mediserve/             # Domain-specific section components
│   │   │   ├── section-wrapper.tsx   # Shared section boilerplate
│   │   │   ├── skeleton-card.tsx     # Reusable loading skeletons
│   │   │   ├── header.tsx            # Responsive nav with mega-menu
│   │   │   ├── footer.tsx            # 6-column footer + newsletter CTA
│   │   │   ├── hero.tsx              # Hero section (composes sub-components)
│   │   │   ├── hero-search.tsx       # Tabbed search with autocomplete
│   │   │   ├── hero-trust-badges.tsx # Trust indicator badges
│   │   │   ├── hero-stats.tsx        # Animated counter stats
│   │   │   ├── popular-procedures.tsx# Category-filtered procedure grid
│   │   │   ├── how-it-works.tsx      # 5-step journey visualization
│   │   │   ├── featured-in.tsx       # Media logos bar
│   │   │   ├── testimonials.tsx      # Auto-advancing testimonial carousel
│   │   │   ├── featured-hospitals.tsx# Horizontally scrollable hospital cards
│   │   │   ├── cost-calculator.tsx   # Treatment cost estimator
│   │   │   ├── calculator-form.tsx   # Cost calculator input controls
│   │   │   ├── cost-result-panel.tsx # Cost breakdown display
│   │   │   ├── patient-reviews.tsx   # Review listing + submission
│   │   │   ├── review-card.tsx       # Individual review display
│   │   │   ├── review-form.tsx       # Review submission form
│   │   │   ├── review-sidebar.tsx    # Summary stats + filter
│   │   │   ├── accreditations.tsx    # Accreditation badges grid
│   │   │   ├── popular-destinations.tsx # Destination cards
│   │   │   ├── teleconsultation-cta.tsx  # Telemedicine CTA section
│   │   │   ├── why-use-mediserve.tsx   # Value proposition grid
│   │   │   ├── top-specialities.tsx  # Doctors + treatments tabbed section
│   │   │   ├── faq-section.tsx       # Searchable FAQ accordion
│   │   │   ├── recent-articles.tsx   # Blog article grid
│   │   │   ├── newsletter.tsx        # Email subscription form
│   │   │   ├── quote-modal.tsx       # Lead generation dialog
│   │   │   ├── quote-form.tsx        # Quote request form fields
│   │   │   ├── quote-success.tsx     # Post-submission success screen
│   │   │   ├── compare-hospitals.tsx # Compare button + floating bar
│   │   │   ├── comparison-table.tsx  # Side-by-side comparison table
│   │   │   ├── sticky-contact.tsx    # Fixed mobile contact button
│   │   │   ├── scroll-progress.tsx   # Reading progress indicator
│   │   │   ├── animated-counter.tsx  # Number animation utility
│   │   │   └── top-bar.tsx           # Top notification bar
│   │   ├── ui/                  # shadcn/ui primitives (40+ components)
│   │   └── theme-provider.tsx   # Dark mode provider wrapper
│   └── lib/                     # Shared utilities
│       ├── types.ts             # Canonical TypeScript interfaces
│       ├── utils.ts             # cn(), formatPrice(), formatPriceShort()
│       ├── db.ts                # Prisma client singleton
│       ├── quote-store.ts       # Zustand store for quote modal
│       ├── compare-store.ts     # Zustand store for hospital comparison
│       └── hooks/
│           └── use-api.ts       # Generic data-fetching hook
├── next.config.ts              # Next.js configuration
├── postcss.config.mjs          # PostCSS + Tailwind config
├── tsconfig.json               # TypeScript strict mode config
├── package.json                # Dependencies and scripts
└── README.md                   # This file
```

---

## Database Schema

The application uses **SQLite** via **Prisma 7** with 7 models:

### Hospital
Stores hospital profiles with accreditation status and specialities stored as a JSON string array.

| Field | Type | Description |
|-------|------|-------------|
| id | String (cuid) | Primary key |
| name | String | Hospital name |
| location | String | City/region |
| country | String | Country |
| rating | Float (default 4.5) | Average patient rating |
| reviews | Int | Review count |
| accredited | Boolean | JCI/NABH accreditation status |
| featured | Boolean | Featured listing flag |
| specialities | String (JSON) | Array of medical specialities |
| image | String | Photo URL |

### Doctor
Individual doctor profiles linked to hospitals.

| Field | Type | Description |
|-------|------|-------------|
| id | String (cuid) | Primary key |
| name | String | Doctor name |
| speciality | String | Medical speciality |
| hospital | String | Affiliated hospital name |
| location | String | Practice location |
| experience | Int (default 10) | Years of experience |
| rating | Float (default 4.5) | Patient rating |
| reviews | Int | Review count |
| qualifications | String | Degrees and certifications |
| about | String | Professional bio |
| image | String | Profile photo URL |

### Procedure
Medical procedures with pricing and destination availability.

| Field | Type | Description |
|-------|------|-------------|
| id | String (cuid) | Primary key |
| name | String | Procedure name |
| category | String | Medical category (Cardiology, Orthopedics, etc.) |
| startingPrice | Int | Base price in configured currency |
| inrPrice | Int? | Price in INR (optional override) |
| priceCurrency | String (default "INR") | Currency code |
| destinations | String (JSON) | Available destination countries |
| duration | String | Typical treatment duration |
| icon | String | Icon identifier for UI rendering |
| image | String | Procedure image |

### PatientReview
Patient-submitted reviews with helpfulness voting.

| Field | Type | Description |
|-------|------|-------------|
| id | String (cuid) | Primary key |
| patientName | String | Display name |
| country | String | Patient's home country |
| treatment | String | Treatment received |
| hospital | String | Hospital name |
| rating | Int (1-5) | Star rating |
| title | String | Review headline |
| content | String | Detailed review text |
| helpful | Int (default 0) | Helpfulness vote count |
| verified | Boolean (default false) | Verification status |

### Testimonial
Curated success stories displayed in the carousel.

| Field | Type | Description |
|-------|------|-------------|
| id | String (cuid) | Primary key |
| patientName | String | Display name |
| country | String | Home country |
| flag | String | Emoji flag |
| treatment | String | Treatment received |
| hospital | String | Hospital name |
| rating | Int (1-5) | Star rating |
| content | String | Testimonial text |
| image | String | Patient photo |

### Article
Knowledge center / blog content.

| Field | Type | Description |
|-------|------|-------------|
| id | String (cuid) | Primary key |
| title | String | Article headline |
| excerpt | String | Short summary |
| content | String | Full article body |
| category | String | Article category |
| author | String | Author name |
| publishedAt | DateTime | Publication date |
| readTime | Int (default 5) | Estimated reading time (minutes) |
| image | String | Featured image |

### QuoteRequest
Lead generation records from the quote modal.

| Field | Type | Description |
|-------|------|-------------|
| id | String (cuid) | Primary key |
| name | String | Patient name |
| email | String | Email address |
| phone | String | Phone number |
| country | String | Home country |
| procedure | String | Treatment of interest |
| message | String | Additional details |
| status | String (default "new") | Lead status (new, contacted, converted) |

### Destination
Medical tourism destination profiles.

| Field | Type | Description |
|-------|------|-------------|
| id | String (cuid) | Primary key |
| name | String | Destination name |
| country | String | Country |
| currency | String (default "INR") | Local currency |
| image | String | Photo URL |
| description | String | Brief overview |
| hospitals | Int | Number of partner hospitals |
| treatments | Int | Number of available treatments |

---

## API Reference

All API routes are server-rendered (dynamic) and return JSON responses.

### `GET /api/hospitals`
Fetch hospitals with optional filters.

**Query Parameters:**
| Param | Type | Description |
|-------|------|-------------|
| featured | `"true"` | Filter to featured hospitals only |
| country | string | Filter by country |
| q | string | Search by name, location, or description |
| limit | number | Maximum results |

**Response:** `{ hospitals: Hospital[] }`

**Example:** `/api/hospitals?featured=true&limit=4`

### `GET /api/doctors`
Fetch doctors filtered by speciality.

**Query Parameters:**
| Param | Type | Description |
|-------|------|-------------|
| speciality | string | Medical speciality filter |
| limit | number | Maximum results |

**Response:** `{ doctors: Doctor[] }`

### `GET /api/procedures`
Fetch procedures with optional filters.

**Query Parameters:**
| Param | Type | Description |
|-------|------|-------------|
| category | string | Filter by medical category |
| limit | number | Maximum results |

**Response:** `{ procedures: Procedure[] }`

### `GET /api/reviews`
Fetch patient reviews.

**Query Parameters:**
| Param | Type | Description |
|-------|------|-------------|
| treatment | string | Filter by treatment type |

**Response:** `{ reviews: Review[], summary: ReviewSummary }`

The response includes a `summary` object with `avgRating`, `total`, and `distribution` (percentage breakdown by star rating).

### `POST /api/reviews`
Submit a new patient review.
**Body:** `{ patientName, country, treatment, hospital, rating, title, content }`

### `PATCH /api/reviews?id=<id>`
Upvote a review as helpful (increments the helpful count).

### `GET /api/testimonials`
Fetch curated patient testimonials.

**Response:** `{ testimonials: Testimonial[] }`

### `GET /api/articles`
Fetch blog articles.

**Query Parameters:**
| Param | Type | Description |
|-------|------|-------------|
| category | string | Filter by category |
| limit | number | Maximum results |

### `GET /api/destinations`
Fetch medical tourism destinations.

**Response:** `{ destinations: Destination[] }`

### `GET /api/search`
Unified search across procedures, hospitals, and doctors.

**Query Parameters:**
| Param | Type | Description |
|-------|------|-------------|
| q | string | Search query |
| type | `"procedure"` \| `"hospital"` \| `"doctor"` | Search domain |

**Response:** `{ procedures?, hospitals?, doctors? }`

### `POST /api/cost-calculator`
Calculate estimated treatment cost based on parameters.

**Body:** `{ procedureId, destination, roomType, companions, days, currency }`

**Response:** `{ breakdown: { medical, accommodation, companions, logistics, discount }, total, currency, procedure, destination, ... }`

### `POST /api/quote`
Submit a new quote request (lead generation).

**Body:** `{ name, email, phone, country, procedure, message }`

**Response:** `{ success: true, id, message }`

### `GET /api/quote`
Fetch recent quote requests (admin).

---

## Component Library

### Shared Infrastructure Components

These components were created to eliminate boilerplate duplication across the landing page:

#### `SectionWrapper`
Provides consistent section layout (backgrounds, containers, headings) with 6 visual variants. Used by 9+ sections.

```tsx
<SectionWrapper
  id="section-id"
  badge="SECTION BADGE"
  badgeIcon={<Icon />}
  title="Section Heading"
  description="Section description text"
  variant="white"        // white | sky | dark | slate | slate-reverse | slate-solid
  decorated              // show decorative background blobs
>
  {children}
</SectionWrapper>
```

#### `useApi<T>` Hook
Generic data-fetching hook that centralizes the fetch/loading/error pattern. Automatically handles component unmount cancellation.

```tsx
const { data, loading, error } = useApi<{ items: Item[] }>('/api/items', [dependency])
```

#### `SkeletonCard`
Reusable loading placeholder with 3 visual variants. Accepts `count` and `gridCols` for layout.

```tsx
<SkeletonCard count={4} variant="card" gridCols="grid-cols-4" />
// variant: 'card' | 'doctor' | 'list-item'
```

### UI Primitives (shadcn/ui)

The project includes **40+ shadcn/ui components** built on Radix UI primitives, all accessible and theme-aware:

`Accordion`, `AlertDialog`, `Alert`, `Avatar`, `Badge`, `Breadcrumb`, `Button`, `Calendar`, `Card`, `Carousel`, `Chart`, `Checkbox`, `Collapsible`, `Command`, `ContextMenu`, `Dialog`, `Drawer`, `DropdownMenu`, `Form`, `HoverCard`, `InputOTP`, `Input`, `Label`, `Menubar`, `NavigationMenu`, `Pagination`, `Popover`, `Progress`, `RadioGroup`, `Resizable`, `ScrollArea`, `Select`, `Separator`, `Sheet`, `Sidebar`, `Skeleton`, `Slider`, `Sonner`, `Switch`, `Table`, `Tabs`, `Textarea`, `Toaster`, `Toast`, `ToggleGroup`, `Toggle`, `Tooltip`

---

## State Management

The application uses **Zustand** for client-side state management with two stores:

### `useQuoteStore`
Controls the global quote request modal — any component across the app can open the modal with an optional pre-filled procedure name.

```tsx
const { openModal, closeModal, isOpen, prefillProcedure } = useQuoteStore()
openModal('Knee Replacement') // Opens modal with procedure pre-selected
```

### `useCompareStore`
Manages the hospital comparison feature — users can select up to 3 hospitals and view a side-by-side comparison sheet.

```tsx
const { selected, toggle, clear, isPanelOpen, openPanel, closePanel } = useCompareStore()
toggle({ id, name, location, ... }) // Add/remove hospital from comparison
```

---

## Internationalization (i18n)

The application supports **English** and **Hindi** using the `next-intl` framework.

### Architecture

```
messages/
├── en.json     # English translations
└── hi.json     # Hindi translations (हिन्दी)

src/app/layout.tsx
  └── NextIntlClientProvider  # Wraps app with locale-aware provider
```

### Translation Structure

Messages are organized by feature domain:
- `nav` — Navigation labels
- `hero` — Hero section text
- `quote` — Quote modal labels and validation
- `cost` — Cost calculator labels
- `howItWorks` — Step labels
- `faq` — FAQ content
- `footer` — Footer content
- `common` — Shared strings (language toggle, contact)

### Adding a New Language

1. Create `messages/{locale}.json` with the same key structure
2. The locale is auto-detected via `next-intl`'s `getLocale()`
3. Language switcher in the footer toggles between available locales

---

## Performance Optimizations

### Build-Time Optimizations

- **Static Page Generation** — API routes are server-rendered on demand; landing page is statically generated where possible
- **Standalone Output** — `next build` produces a `.next/standalone/` directory with only necessary files for production
- **Image Uses `sharp` for automatic image resizing and format conversion

### Component-Level Optimizations

- **Code Splitting** — Each landing section is a separate component, enabling efficient chunk splitting
- **Lazy Loading** — Components below the fold load naturally via React's streaming SSR
- **useApi Hook** — Prevents memory leaks by canceling stale requests on unmount
- **Skeleton Loading** — Consistent loading states prevent layout shift (CLS)
- **Memoization** — `useMemo` for computed values (filtered lists, available destinations)
- **Callback Stability** — `useCallback` for event handlers passed to child components

### Asset Optimizations

- **Font Loading** — Geist font with `swap` display strategy prevents invisible text (FOIT)
- **CSS** — Tailwind's JIT compiler generates only used utility classes
- **SVG Icons** — Lucide icons are tree-shaken, importing only used icons
- **Background Images** — CSS gradients and decorative blobs use `blur-3xl` for performant visual effects

### Data-Fetching Optimizations

- **Server Components** — Layout and metadata are server-rendered where possible
- **API Routes** — Lightweight JSON responses without serialization overhead
- **Prisma Client** — Singleton pattern prevents multiple database connections

---

## Deployment

### Build for Production

```bash
bun run build
```

This produces a standalone deployment in `.next/standalone/`:
- Copy `public/` into `.next/standalone/`
- Copy `.next/static/` into `.next/standalone/.next/static/`
- Start with `bun .next/standalone/server.js`

### Docker Deployment

A minimal Dockerfile:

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

### Environment Variables for Production

```env
# Database (SQLite file path)
DATABASE_URL="file:./custom.db"

# Application URL
NEXT_PUBLIC_APP_URL="https://your-domain.com"

# Optional: Prisma debug logging
# PRISMA_LOG_LEVEL="info"
```

---

## Contributing

### Code Style

- **TypeScript strict mode** is enabled — avoid `any` types
- **Functional components** with hooks — no class components
- **Named exports** — prefer `export function ComponentName` over default exports
- **Co-located sub-components** — extracted pieces live in separate files within `src/components/mediserve/`
- **CSS** uses Tailwind utility classes — custom CSS only in `globals.css` for animations and medical theme

### Pull Request Process

1. Create a feature branch from `main`
2. Make changes with descriptive commit messages
3. Run `bun run build` to verify compilation
4. Run `bun run lint` to check for linting issues
5. Submit a pull request with a clear description of changes

### Adding a New Section

1. Create a new component file in `src/components/mediserve/`
2. Use `SectionWrapper` for consistent layout
3. Use `useApi<T>` for data fetching
4. Use `SkeletonCard` for loading states
5. Import shared types from `@/lib/types`
6. Add the component to `src/app/page.tsx`
7. Wire up any API routes in `src/app/api/`

---

## License

This project is licensed under the MIT License — see the [LICENSE](LICENSE) file for details.

---

<p align="center">
  Built with ❤️ for patients worldwide | MediserveIndia Technologies Pvt. Ltd.
  <br>
  New Delhi, India
</p>
