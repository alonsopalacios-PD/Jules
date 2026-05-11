## 2026-05-11 - Hardcoded Credentials and Insecure Session Cookies
**Vulnerability:** A plain-text password ("ibiza2024") was hardcoded in the login page, and the session cookie lacked critical security flags.
**Learning:** Hardcoding credentials during development is a common but dangerous pattern. Additionally, default cookie settings in many frameworks (like Astro) may not include `httpOnly` or `secure` flags, increasing the risk of XSS-based session hijacking.
**Prevention:** Always use environment variables for secrets from the start. Implement a check for the existence of these variables to prevent silent failures. Explicitly set `httpOnly`, `sameSite`, and `secure` flags on all sensitive cookies.
