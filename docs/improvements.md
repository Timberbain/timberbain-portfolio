# Improvements

Application improvement backlog — technical debt, refactoring opportunities, and feature ideas. Items are added here when spotted and approved by the user.

## Format

Each entry: what to improve, why it matters, and rough effort estimate.

---

### Self-host fonts with `next/font/local`

**What:** Replace `next/font/google` (Press Start 2P, Outfit, JetBrains Mono) in `app/layout.tsx` with font files in the repo loaded via `next/font/local`.

**Why:** `next build` currently downloads fonts from Google at build time, so builds fail offline, behind proxies, or in sandboxed agent environments. Self-hosting makes builds reproducible and removes an external dependency.

**Effort:** Small (~30 min). Download the woff2 files, update `layout.tsx`, verify typography is unchanged.
