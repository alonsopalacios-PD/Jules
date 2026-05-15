## 2025-05-15 - Hardcoded Password and Insecure Cookie
**Vulnerability:** Found a hardcoded password "ibiza2024" in `src/pages/login.astro` and an insecurely configured session cookie.
**Learning:** Hardcoded credentials are a critical security risk and should always be replaced with environment variables. Cookies should include `httpOnly`, `secure`, and `sameSite` flags to mitigate XSS and CSRF.
**Prevention:** Use environment variables for all secrets and implement a secure cookie configuration by default.
