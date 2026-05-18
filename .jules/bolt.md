# Bolt's Performance Journal ⚡

## 2026-05-18 - Tiered Loading for LCP Optimization
**Learning:** In SSR list pages (like property selections), loading all images with default settings causes bandwidth contention, delaying the Largest Contentful Paint (LCP). Even if the first image is above the fold, browser heuristic-based prioritization might not be aggressive enough.
**Action:** Always implement tiered loading for lists: the first item (likely LCP) must have `loading="eager"` and `fetchpriority="high"`. Subsequent items must use `loading="lazy"`. Combined with `decoding="async"`, this ensures the main thread stays responsive while the most critical asset is prioritized.
