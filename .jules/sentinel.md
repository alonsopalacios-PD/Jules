## 2026-05-08 - Hardcoded Site Password
**Vulnerability:** A site-wide access password ("ibiza2024") was hardcoded directly in the `login.astro` page.
**Learning:** Hardcoded secrets in client-side or server-side source files are easily exposed via source control and can be difficult to rotate.
**Prevention:** Always use environment variables for secrets, even for simple authentication gates. Document required variables in a `.env.example` file.
