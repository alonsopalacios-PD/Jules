## 2025-05-22 - Improved Contrast Standards for Light Backgrounds
**Learning:** The initial design system used `text-gray-400` and `text-gray-300` for metadata and labels on white/light-gray backgrounds, which fail WCAG AA contrast standards (ratio < 4.5:1). `text-gray-600` is the minimum requirement for these elements to ensure readability and accessibility.
**Action:** Always audit `text-gray` usage on light backgrounds and prefer `text-gray-600` or darker for any informative text.
