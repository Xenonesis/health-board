# Design System: MediserveIndia (Inspired by Letters.app)
*“Patients, not Paperwork” — Humanized Medical Modernism & Editorial Paper Sanctuary*

---

## 1. Visual Theme & Atmosphere

- **Atmosphere**: *Warm Paper Sanctuary & Editorial Precision* — Replaces the cold, sterile, corporate-blue aesthetic of traditional medical portals with the warm, humanized, tactile reassurance of high-grade editorial stationery. Distressed international patients are greeted not by intimidating clinical software, but by an inviting, calm, thoughtfully crafted document concierge.
- **Density**: *Balanced Daily App* (Score: 5/10). Generous touch targets (min 44px–48px), expansive line-heights, and clear visual breathing zones prevent cognitive exhaustion.
- **Variance**: *Offset Asymmetric* (Score: 7/10). Asymmetric layouts pairing warm editorial typography on the left with tactile document cards, live report previews, and floating reassurance badges on the right.
- **Motion**: *Fluid & Tactile* (Score: 5/10). Spring physics (`stiffness: 140, damping: 20`) with smooth document-unfolding transitions and subtle micro-feedback.

---

## 2. Color Palette & Functional Roles

| Token Name | Hex Code / RGB | Role & Application |
|---|---|---|
| **Canvas Warm Linen** | `#FBF9F5` (Oatmeal Cream) | Primary page canvas background surface |
| **Parchment White** | `#FFFFFF` | Elevated document cards, intake containers, modals |
| **Oatmeal Tint** | `#F2EFE9` / `#EDE9E1` | Pill badges, secondary containers, inactive states |
| **Deep Espresso Ink** | `#1E1A14` / `#23201B` | Primary headings, prominent labels, deep text (never `#000000`) |
| **Muted Stone / Taupe** | `#6E675F` / `#847D75` | Helper descriptions, timestamps, inactive icons |
| **Warm Whisper Border** | `#EFECE6` / `rgba(30,26,20,0.08)` | 1px delicate structural dividers and container borders |
| **Terracotta Coral (Accent)** | `#E85D42` / `#DE5238` | Primary CTAs, active recording pills, milestone rings |
| **Coral Blush Soft** | `#FFF5F2` | Active field highlights, selected item cards |
| **Botanical Sage / Forest** | `#2D5A43` / `#366A50` | Security badges, HIPAA/NABH compliance, WhatsApp CTA |
| **Highlighter Sunbeam** | `#FEF08A` / `#FDE047` | Organic editorial emphasis highlights on key phrases |
| **Crimson Notice** | `#DC2626` | Inline field error messages, document removal actions |

---

## 3. Typographic Architecture

- **Primary Display Headings**: `Open Runde` / `Outfit` / `Geist Sans` (Rounded geometric terminals, `font-bold` / `font-semibold`, tracking `-0.03em`, relaxed leading `1.15–1.25`, balanced text wrapping).
- **Body & Controls**: `Inter` / `Geist Sans` (14px–16px, relaxed line-height `1.65`, color `#23201B`, maximum line width `65ch`).
- **Metadata & Technical Details**: `Fragment Mono` / `Geist Mono` (`font-variant-numeric: tabular-nums`, letter-spacing `+0.04em`, uppercase tracking for reference codes `MSI-2026-XXXXXX`, file sizes `3.4 MB`, and countdown timers).
- **Editorial Script Accent**: `The Doctor` / Modern script / Italic serif accents for humanized signatures (e.g. *“Patients, not Paperwork”*, *“Free Doctor Opinion”*).

---

## 4. Component Stylings & Interaction Rules

### A. Buttons & Interactive Controls
- **Primary Coral Action**:
  - Background: Terracotta Coral (`#E85D42`), text: `#FFFFFF`.
  - Radius: Pill `rounded-full` or generous `rounded-2xl` (16px–24px).
  - Height: `48px` (`h-12`) with `px-7`.
  - Shadow: Soft warm drop shadow (`0 10px 24px -6px rgba(232, 93, 66, 0.28)`).
  - Tactile Feedback: `active:scale-[0.98] active:translate-y-[1px]`.
- **Secondary / Outline Action**:
  - Background: `#FFFFFF` or `#F2EFE9`, text `#1E1A14`, border `1px solid #E4DFD7`.
  - Radius: `rounded-full`.
  - Hover: Background `#EDE9E1`.
- **WhatsApp Direct Action**:
  - Background: Botanical Sage/Emerald (`#2D5A43` / `#059669`), text `#FFFFFF`, `rounded-full` or `rounded-2xl`.

### B. Cards & Document Containers
- **Border Radius**: Generous `rounded-3xl` (24px–32px) on main cards; `rounded-2xl` (16px) on inner items.
- **Borders**: 1px subtle warm border (`#EFECE6`).
- **Shadows**: Deep whispering shadow (`0 20px 48px -12px rgba(30, 26, 20, 0.06)`).
- **Padding**: Generous `p-6` to `p-10` creating expansive breathing space.

### C. Form Fields & Inputs
- **Label**: Positioned above input in Deep Espresso (`#1E1A14`), `font-semibold`, `text-xs` (13px).
- **Input Surface**: Clean Parchment White (`#FFFFFF`), border `1px solid #E2DDD5`, height `48px` (`h-12`), `rounded-xl` (12px–14px).
- **Focus Ring**: `focus-visible:ring-2 focus-visible:ring-[#E85D42] focus-visible:ring-offset-2 focus-visible:border-transparent`.
- **Error State**: Inline text below input in `#DC2626`, `aria-live="polite"`.

### D. File Uploader & Medical Reports
- **Dropzone**: Warm dashed border (`2px dashed #D8D2C7`), background `#FAF8F4` transitioning to `#FFF5F2` on drag over.
- **Uploaded Document Chips**: `rounded-2xl`, white surface with warm shadow, file type indicator (PDF in coral red, Image in botanical sage), tabular byte sizes (`tabular-nums`), and instant remove button.

### E. Milestone Stepper & Badges
- **Pill Badges**: `rounded-full`, background `#F2EFE9`, text `#6E675F` (active: background `#FFF5F2`, text `#E85D42`, border `1px solid rgba(232,93,66,0.2)`).
- **Step Navigation**: Clean numbered milestones (`1. Personal`, `2. Medical`, `3. Reports`, `4. Review`) with `aria-current="step"`.

---

## 5. Layout & Responsive Principles

- **Desktop (>= 1024px)**: 60/40 Asymmetric split layout.
  - Left Pane (60%): Focused 4-step intake document flow.
  - Right Pane (40%): Sticky patient reassurance card, doctor concierge guarantee, and direct WhatsApp channel.
- **Mobile (< 768px)**: Single column collapse with 44px+ touch targets and zero horizontal scroll.
- **Container**: Contained at `max-w-6xl` (1152px) with `px-4 sm:px-6 lg:px-8`.

---

## 6. Motion & Tactile Physics

- **Spring Physics**: `stiffness: 140, damping: 20` for fluid step transitions.
- **Cascade Reveals**: Staggered fade-up (`opacity: 0 -> 1`, `translateY: 8px -> 0px`, duration `250ms`).
- **Hardware Acceleration**: Only animate `transform` and `opacity`.

---

## 7. Anti-Patterns (Strictly Banned)

- ❌ **No Cold Tech Blues**: Banned harsh corporate hexes like `#0066FF`, `#0000FF`, or sterile `#F3F4F6`.
- ❌ **No Pure Black**: Never use `#000000`; use Deep Espresso Ink (`#1E1A14`).
- ❌ **No Neon or Purple AI Glows**: Banned purple/violet gradients and high-saturation outer glows.
- ❌ **No Tiny Sharp Corners**: Banned small 2px–4px radius; use warm 16px–32px geometry.
- ❌ **No Generic Stock AI Copy**: Banned clichés like *"Elevate your care"*, *"Next-Gen healthcare"*.
- ❌ **No Unsubstantiated Claims**: Banned *"100% cure guaranteed"*, *"Best hospital in the world"*.
- ❌ **No Blocking Paste**: Pasting is always enabled across all form inputs.
