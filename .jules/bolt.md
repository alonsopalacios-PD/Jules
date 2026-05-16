## 2025-05-15 - LCP Optimization via Tiered Image Loading in Loops
**Learning:** In Astro collections or loops, blanket lazy-loading is detrimental to LCP if the first item is above-the-fold. Conversely, blanket eager loading hurts performance by over-prioritizing off-screen assets.
**Action:** Always implement tiered loading in loops: pass `fetchpriority="high"` and `loading="eager"` to the first item (index 0) and default to `lazy` for the rest.
