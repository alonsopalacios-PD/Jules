## 2025-05-22 - Hardcoded Authentication Secret and Insecure Cookies
**Vulnerability:** A hardcoded password was used directly in the login logic, and the session cookie lacked essential security flags (httpOnly, secure, sameSite).
**Learning:** Hardcoded secrets are easily discoverable and difficult to rotate. Insecure cookies are vulnerable to XSS and CSRF.
**Prevention:** Always use environment variables for secrets. Implement strict security flags on all sensitive cookies. Add configuration checks to ensure required environment variables are present before proceeding with authentication.
