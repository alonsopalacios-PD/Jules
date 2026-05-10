# Bolt's Performance Journal

## 2025-05-10 - Tiered Image Loading Pattern for Astro List Pages
**Learning:** In pages that render a list of media-heavy components (like property listings), the first item usually contains the LCP element. Defaulting "Hero" components to lazy loading or failing to explicitly prioritize the first instance negatively impacts LCP. Additionally, `decoding="sync"` on LCP elements is often less desirable than `async` to avoid main-thread jank, even if it might slightly speed up the very first paint.
**Action:** Implement a tiered loading strategy where the first item in a loop receives `loading="eager"` and `fetchpriority="high"`, while subsequent items are `lazy`. Ensure "Hero" components default to `eager` loading as they are typically top-of-page elements.
