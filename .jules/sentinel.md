# Sentinel Security Journal

## 2025-02-12 - Hardcoded Authentication Credentials
**Vulnerability:** The application used a hardcoded string ("ibiza2024") for password authentication in `src/pages/login.astro`.
**Learning:** Hardcoded credentials are easily discoverable in the source code and cannot be easily rotated without a code change and deployment.
**Prevention:** Always use environment variables for secrets and sensitive configuration.

## 2025-02-12 - Insecure Session Cookie Configuration
**Vulnerability:** The `auth_session` cookie was missing critical security flags (`httpOnly`, `sameSite`, `secure`).
**Learning:** Without `httpOnly`, the session cookie is accessible via JavaScript (XSS risk). Without `secure` and `sameSite`, it is more vulnerable to interception and CSRF.
**Prevention:** Use `httpOnly: true`, `sameSite: 'lax'` (or 'strict'), and `secure: true` (in production) for all session-related cookies.
