## 2026-05-09 - [Image Loading Strategy for List Views]
**Learning:** In pages that render multiple large images (like a list of properties), applying a uniform loading strategy is sub-optimal. The first image often serves as the Largest Contentful Paint (LCP) element and should be prioritized.
**Action:** Use conditional props in Hero components to allow 'eager' loading and 'high' fetchpriority for the first instance on a page, while defaulting to 'lazy' for others.
