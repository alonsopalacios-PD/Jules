## 2024-05-14 - Hardcoded Password and Insecure Session Cookie
**Vulnerability:** The application had a hardcoded password `"ibiza2024"` in the login page and was using an insecure session cookie without `httpOnly`, `sameSite`, or `secure` flags.
**Learning:** Hardcoded credentials in source code are easily discoverable and difficult to rotate. Insecure cookies are vulnerable to XSS and CSRF attacks.
**Prevention:** Always use environment variables for secrets and configure session cookies with security best practices (`httpOnly`, `sameSite`, `secure`).
