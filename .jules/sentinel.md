# Sentinel's Journal

## 2025-05-14 - Hardcoded Password in Login Page
**Vulnerability:** A plaintext password "ibiza2024" was hardcoded directly in the `src/pages/login.astro` file.
**Learning:** Hardcoding secrets makes them visible to anyone with access to the codebase and prevents easy rotation of credentials.
**Prevention:** Always use environment variables for secrets and passwords. Implement checks to ensure these variables are present at runtime.
