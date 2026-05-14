## 2025-05-14 - Contrast and Form Accessibility
**Learning:** Tailwind's 'text-gray-400' fails WCAG AA contrast on the app's white background (#fdfdfd). Additionally, standard HTML forms in this project lack screen reader support for error states and password manager hints.
**Action:** Use 'text-gray-600' for subtext and labels. Always apply 'aria-invalid', 'aria-describedby', and 'role="alert"' for error feedback, and 'autocomplete' for credential fields.
