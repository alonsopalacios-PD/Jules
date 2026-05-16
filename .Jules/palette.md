## 2026-05-16 - Login Page Accessibility and Feedback
**Learning:** For SSR form submission feedback, use a client-side script to handle the 'submit' event, disable the button, and update its text (e.g., 'Verificando...') to provide immediate confirmation and prevent duplicate submissions. Also, ensure login forms use proper ARIA attributes (`aria-describedby`, `aria-invalid`) to link error messages to inputs.
**Action:** Implement client-side submission feedback and ARIA-enhanced error handling in `src/pages/login.astro`.
