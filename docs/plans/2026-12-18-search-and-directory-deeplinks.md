# Search & Directory Deep-Link Plan — 2026-12-18

## Reported symptoms
1. Header search bar: typing a doctor's name shows nothing useful.
2. Home "Popular Procedures" → `Cardiology · Top Doctors` opens `/doctors?speciality=Cardiology`, but the directory shows every doctor from every department.

## Root causes found
| # | Cause | Evidence |
|---|---|---|
| 1 | `db.procedure.findMany` ignores `where.OR`, so `/api/search?q=<doctor name>` still returns the first 8 alphabetical procedures. The palette renders procedures first, so a doctor query is buried under 8 unrelated procedures. `/api/procedures?q=` is equally broken. | `src/lib/db.ts:236-258`; `curl /api/search?q=Naresh` returned ABO transplant, ACL reconstruction… |
| 2 | Header mobile drawer "Quick Search" input writes to `mobileSearch` state that nothing reads, submits, or routes. Typing does nothing on mobile/tablet. | `src/components/mediserve/header.tsx:46, 580-600` |
| 3 | `/doctors` never reads `window.location.search`; `selectedSpeciality` is hard-coded to `'all'`. Every `?speciality=` deep link (Popular Procedures Top Doctors) is ignored. | `src/app/doctors/page.tsx:30-35` |
| 4 | Four DB doctor departments have no filter group (`ENT & Head-Neck Surgery` 68, `Gynecology & Obstetrics` 14, `Pulmonology` 10, `Rheumatology` 10), and `Fertility & IVF` procedures have no group at all. | `/api/doctors` distinct specialities |
| 5 | Hospitals directory matches `?speciality=` by raw substring only, so canonical `Orthopedics` misses `Orthopaedics` rows and `Bariatric Surgery` misses `Bariatric and …` rows. | `src/app/hospitals/page.tsx:120-122` |
| 6 | Palette uses `experienceYears` which the Doctor row does not have, procedure jump uses `?search=`. | `global-command-palette.tsx` |

## Changes
1. **DB adapter search**
   - Add `sanitizeSearchTerm` (strips `, ( ) " :` so a doctor name cannot break PostgREST `or()` syntax).
   - `procedure.findMany`: honour `where.OR` with `name/description/category ilike %term%`.
   - Apply the sanitizer in hospital and doctor `OR` branches too.
2. **Shared department resolver** (`src/lib/speciality-match.ts`)
   - Single `SPECIALTY_GROUPS` source with the four missing departments added.
   - `resolveSpecialtyGroupId(raw)` accepts group id, label, short label, canonical procedure category and UK/US spellings.
   - `matchesSpecialty(raw, text)` keyword matcher reused by hospitals.
3. **Doctors directory**
   - Read `?speciality=`, `?q=`, `?search=`, `?city=`, `?experience=`, `?sort=` on mount, resolve to filter state.
   - Write `?speciality=<group id>&q=<query>` back with `replaceState` (skipped until initial parse finishes) so filtered views are shareable.
   - Use shared groups; drop duplicated group definition from the filter bar.
4. **Hospitals directory**
   - Use `matchesSpecialty` for `selectedSpeciality`, normalise deep-linked value for the active chip.
5. **Popular Procedures links**
   - Top Doctors → resolved doctor group id (`/doctors?speciality=cardio`).
   - Top Hospitals → canonical procedure department.
   - Procedure title → `/treatments?q=<name>`.
6. **Global Command Palette**
   - Listen for `open-command-palette` with `detail.query` to accept a prefilled query from the mobile drawer.
   - Doctor subtitle reads `experience`; procedure jump uses `/treatments?q=`.
   - Show an explicit error/retry state when `/api/search` fails instead of a misleading "No matches".
7. **Header mobile drawer search**
   - Real `<form>` submit: Enter closes the drawer and opens the palette prefilled with the typed text; placeholder no longer claims a fixed 55+ count.

## Verification
- `tsc --noEmit`, `eslint` on touched files, `vitest` (new resolver test), `node scripts/e2e-suite.js`.
- API: `/api/search?q=Naresh` returns doctors only; `/api/search?q=knee` returns knee procedures; `/api/procedures?q=cardio` filtered.
- Browser: home → Popular Procedures `Top Doctors` → `/doctors?speciality=…` shows only that department and URL is canonical; header search typing `Naresh` lists `Dr. Naresh Trehan`; mobile drawer search Enter opens palette with results.
