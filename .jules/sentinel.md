## 2024-05-22 - Hardcoded Credentials in Authentication Logic
**Vulnerability:** The login page had a hardcoded password ("ibiza2024") used for authentication checks.
**Learning:** Hardcoding secrets directly in component files bypasses environment-based configuration and exposes sensitive data in version control.
**Prevention:** Always use environment variables for sensitive secrets and provide a .env.example for documentation.

## 2024-05-22 - Insecure Session Cookies
**Vulnerability:** Session cookies were set without security flags (httpOnly, sameSite, secure).
**Learning:** Default cookie settings in Astro do not automatically include security hardening flags, increasing risk of XSS-based session hijacking.
**Prevention:** Explicitly set httpOnly: true, sameSite: 'lax', and secure: import.meta.env.PROD when setting session cookies.
