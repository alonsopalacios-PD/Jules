# Sentinel's Journal - Critical Security Learnings

## 2025-05-15 - Hardcoded Credentials in Source Code
**Vulnerability:** A plain-text password ("ibiza2024") was hardcoded directly in the `src/pages/login.astro` file to authenticate users.
**Learning:** Hardcoding secrets makes them easily discoverable by anyone with access to the source code and complicates rotation. The application also lacked basic cookie security flags (httpOnly, secure), leaving sessions vulnerable.
**Prevention:** Always use environment variables for secrets (`import.meta.env` or `process.env`). Enforce secure cookie attributes (`httpOnly`, `secure`, `sameSite`) by default for all session-related cookies.
