## 2025-05-14 - Tiered LCP Optimization for Dynamic Property Lists
**Learning:** In pages that render multiple high-impact images (like a property selection list), applying `loading="eager"` and `fetchpriority="high"` to all of them can saturate the network and delay LCP. A tiered approach based on the item index ensures the first (likely visible) image is prioritized.
**Action:** Use the `index` in `.map()` loops to conditionally apply LCP-priority attributes to the first item and lazy-loading to subsequent items.
