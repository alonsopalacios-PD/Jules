## 2025-01-24 - Multi-domain Asset Prioritization
**Learning:** When images are served from a specific external Azure CDN (`plstaticserviceaccount-lvs-wcp-euwe-g8bceahmfxd3gdaa.z01.azurefd.net`) different from the main application domain, `preconnect` hints are critical to eliminate DNS/TCP/TLS latency before the LCP image request is even discovered in the HTML.
**Action:** Identify external asset domains and add `preconnect` hints in `Layout.astro` for any domain serving LCP-critical content.
