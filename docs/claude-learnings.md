# Claude Learnings

Codebase gotchas, non-obvious patterns, and tooling quirks discovered while working in this repo. For Claude's self-improvement — how to work more efficiently here.

## Format

Each entry: what was discovered, why it matters, and what to do about it.

---

### Build fetches Google Fonts from Turbopack (Rust), bypassing env proxies

`app/layout.tsx` uses `next/font/google`, so `next build` downloads fonts at build time. Turbopack does the fetch natively and ignores `HTTPS_PROXY` / `NODE_USE_ENV_PROXY`, so builds fail with "Failed to fetch Press Start 2P" behind a filtering proxy or sandbox. Run the build with direct network access (or self-host fonts via `next/font/local`).

### `next dev` (16.5+) auto-writes `AGENTS.md`

Next.js 16.5 creates/restores a managed `AGENTS.md` at the repo root on `next dev` (see `node_modules/next/dist/server/lib/generate-agent-files.js`). Deleting it just recreates it; either commit it or add it to `.gitignore`.

### Prettier 3.10 inlines comment-only object literals

`const x = {\n  /* comment */\n};` gets collapsed to `{/* comment */}` on one line. Avoid placeholder-comment-only objects.
