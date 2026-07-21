# Full System & Project Update Plan

## Context

User requested updating everything in the project and system to its latest version. An audit was performed revealing:

- 52 npm packages were already updated to latest semver (via `bun update`)
- 12 packages have major version bumps remaining
- Go tools need updating
- Python has broken dependencies (system Kali tools — risky to touch)
- OS, Node, Bun, Docker, Git are already current

## Approval Required

This plan requires your approval because it involves:

- **Major version bumps** (breaking changes) for 12 npm packages
- **Go tool binary updates** (harmless)
- The major bumps may require code adjustments afterward

## Files to Modify

| File | Change |
|---|---|
| `package.json` | Bump 12 package versions to latest major |
| `bun.lock` | Auto-updated by `bun install` |

## Packages to Bump (Major Version)

### Dependencies

| Package | Current | Latest | Risk |
|---|---|---|---|
| `@mdxeditor/editor` | 3.55.0 | 4.1.0 | Medium — new major may have API changes |
| `@prisma/client` | 6.19.3 | 7.9.0 | High — Prisma 7 breaking changes |
| `lucide-react` | 0.525.0 | 1.25.0 | Low — icon library, mostly additive |
| `prisma` | 6.19.3 | 7.9.0 | High — CLI companion to client |
| `react-day-picker` | 9.14.0 | 10.0.1 | Medium — new major, date picker API |
| `react-resizable-panels` | 3.0.6 | 4.12.2 | Medium — panel layout API changes |
| `react-syntax-highlighter` | 15.6.6 | 16.1.1 | Low — mostly additive |
| `recharts` | 2.15.4 | 3.10.0 | High — charting library major rewrite |
| `sharp` | 0.34.5 | 0.35.3 | Low — image processing, semver-major but stable |
| `uuid` | 11.1.1 | 14.0.1 | Low — utility, should be compatible |

### Dev Dependencies

| Package | Current | Latest | Risk |
|---|---|---|---|
| `eslint` | 9.39.5 | 10.7.0 | High — ESLint 10 breaking config changes |
| `typescript` | 5.9.3 | 7.0.2 | High — TS 7 has breaking type changes |

## Steps

- [x] **Step 1**: Run `bun update` — **Done** (52 packages updated within semver)
- [ ] **Step 2**: Edit `package.json` — bump 12 packages to latest major versions
- [ ] **Step 3**: Run `bun install` to resolve and lock new versions
- [ ] **Step 4**: Run `bun run build` to check for compilation errors
- [ ] **Step 5**: Fix any TypeScript/ESLint/API breakage from major bumps
- [ ] **Step 6**: Update Go tools — `go install` latest versions of security tools
- [ ] **Step 7**: Verify project starts and runs correctly

## Verification

- `bun run build` succeeds with zero errors
- `bun run lint` passes
- Project starts on dev server without runtime errors
- `go version` and key Go tools work

## Packages NOT Updated (at latest already)

All @dnd-kit, @tanstack/react-table, class-variance-authority, clsx, cmdk, embla-carousel-react, input-otp, next-themes, react-markdown, sonner, tailwindcss-animate, vaul, z-ai-web-dev-sdk, tw-animate-css, @types/react-dom — confirmed at latest via npm registry.

## Skipped (already current or too risky)

- **OS (Kali Rolling)** — no apt upgrades available
- **Node.js v26.3.0** — latest
- **Bun v1.3.14** — latest
- **Docker 28.5.2** — latest
- **Git 2.53.0** — latest
- **Python system packages** — 13+ broken dependency conflicts; fixing one Kali tool breaks another. Skip unless user explicitly requests.
