## 2026-05-11 - LCP Optimization and Tiered Image Loading
**Learning:** In Astro SSR sites with many large images (like a property selection gallery), the first image often defines the Largest Contentful Paint (LCP). Browser connection overhead to external CDNs and competing resource downloads for below-the-fold images can significantly delay LCP.
**Action:**
1. Use `<link rel="preconnect">` for external image CDNs in the Layout head.
2. Implement tiered loading: use `fetchpriority="high"` and `loading="eager"` for the first hero image.
3. Explicitly set `loading="lazy"` and `decoding="async"` for all other images to prevent them from blocking the main thread or competing for bandwidth.
4. Ensure Hero components default to `loading="eager"` and `decoding="async"` as per project convention.
