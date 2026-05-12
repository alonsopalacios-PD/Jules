## 2025-05-22 - Securing Astro SSR Authentication

**Vulnerability:** Hardcoded authentication password in `login.astro` and insecure session cookies lacking `httpOnly`, `secure`, and `sameSite` flags.

**Learning:** In Astro with SSR (specifically on Vercel), environment variables not prefixed with `VITE_` or `PUBLIC_` are not automatically exposed on `import.meta.env` in all contexts. To reliably access secrets in server-side entrypoints, it is safer to check both `import.meta.env.SECRET` and `process.env.SECRET`.

**Prevention:** Always use environment variables for secrets, even in small projects. When using Astro SSR, implement a robust fallback for environment variable access. Configure session cookies with `httpOnly: true`, `sameSite: 'lax'`, and `secure: import.meta.env.PROD` to mitigate XSS and session hijacking.
