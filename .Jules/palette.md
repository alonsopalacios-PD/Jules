## 2025-05-15 - Text Contrast and SSR Feedback
**Learning:** The design system heavily used `text-gray-400` and `text-gray-300` for metadata and secondary text, which failed WCAG AA contrast standards on the `#fdfdfd` background. Upgrading to `text-gray-600` maintains the minimalist aesthetic while ensuring accessibility.
**Action:** Always verify contrast for secondary text; prefer `text-gray-600` or darker for small text.

**Learning:** In a minimalist SSR Astro project without a client-side framework, form submissions can feel "dead" or lead to duplicate clicks. A simple client-side script to disable the button and update text (e.g., 'Verificando...') provides immediate confirmation.
**Action:** Implement immediate button feedback for all server-side form submissions to enhance perceived performance and prevent double-posting.
