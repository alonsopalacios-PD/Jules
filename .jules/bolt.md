## 2025-05-24 - Tiered Loading for LCP Optimization in Astro
**Learning:** In SSR pages rendering lists of content-heavy components (like property listings), the first item often contains the LCP candidate. Applying `fetchpriority="high"` and `loading="eager"` only to the first item while lazy-loading subsequent ones significantly improves LCP without bloating the initial critical path.
**Action:** Always implement a `priority` or `index` prop in hero-style components to allow the parent page to orchestrate tiered loading logic.

## 2025-05-24 - Repository Noise and Lockfiles
**Learning:** Even when instructed to use `pnpm`, if the repository uses `package-lock.json`, the generated `pnpm-lock.yaml` is considered noise and should not be committed to avoid obscuring actual code changes.
**Action:** Verify and remove development-specific artifacts (logs, secondary lockfiles) before requesting code review.
