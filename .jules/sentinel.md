# Sentinel Journal - Security Learnings

## 2025-05-14 - Hardcoded Authentication Secret
**Vulnerability:** A plain-text password ("ibiza2024") was hardcoded directly in the `login.astro` file for authentication.
**Learning:** Hardcoded secrets in source code are easily exposed through version control and can be difficult to rotate without code changes.
**Prevention:** Always use environment variables for secrets and provide a `.env.example` file for configuration.
