# Dependency Updates Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Update outdated stable dependencies, validate the app with tests/build, and isolate major-version candidates for separate review.

**Architecture:** Update `package.json` and lockfile, then run `npm install`, followed by `npm run lint`, `npm run test`, and `npm run build`. Keep `prisma` and `vitest` major-version candidates in a separate validation pass unless requested.

**Tech Stack:** Next.js 16, React 19, Tailwind v4, Prisma 7, Vitest

**Spec:** `npm outdated` output plus repo test/build scripts

## Global Constraints
- Preserve working build and passing tests.
- Do not update major-release candidates unless explicitly included (`prisma` 8.0.0-rc.15, `vitest` 5.0.1).
- Run verification after dependency changes.
- Use `npm install` rather than manual lockfile edits.

---
### Task 1: Update stable patch/minor dependencies

**Files:**
- Modify: `package.json`
- Generated: `package-lock.json` or `node_modules` updates

**Interfaces:**
- Consumes: `npm outdated` results
- Produces: updated `package.json` with resolved versions

- [ ] **Step 1: Update package.json to latest stable versions**
```bash
npm install \
  @mdxeditor/editor@4.2.5 \
  @reactuses/core@6.5.9 \
  @supabase/supabase-js@2.116.0 \
  @tanstack/react-query@5.103.1 \
  @types/react@19.3.0 \
  @types/react-dom@19.3.0 \
  bun-types@1.4.2 \
  eslint@10.10.0 \
  eslint-config-next@16.3.5 \
  framer-motion@13.4.0 \
  jsdom@30.1.0 \
  lucide-react@1.47.0 \
  next@16.3.5 \
  next-intl@4.14.5 \
  react@19.3.0 \
  react-dom@19.3.0 \
  react-hook-form@7.88.0 \
  react-resizable-panels@4.12.4 \
  tailwind-merge@3.7.0 \
  zod@4.6.5
```

- [ ] **Step 2: Run lint and tests**

Run: `npm run lint && npm run test`
Expected: No new errors; tests pass.

- [ ] **Step 3: Commit**

```bash
git add package.json package-lock.json
git commit -m "chore(deps): update stable dependencies to latest patch/minor versions"
```

---
### Task 2: Validate build

**Files:**
- Modify: none

**Interfaces:**
- Consumes: updated `node_modules` and lockfile
- Produces: verified build status

- [ ] **Step 1: Build the application**

Run: `npm run build`
Expected: Build completes without dependency-related errors.

- [ ] **Step 2: Report status**

If build fails, capture failing package and stop; otherwise proceed to summary.
