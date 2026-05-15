import { test, expect } from '@playwright/test';

test('performance attributes are correctly applied', async ({ page }) => {
  // Navigate to a selection page
  await page.goto('http://localhost:4321/selections/2024-05-22');

  // Verify the first hero image has the correct attributes
  const firstHeroImage = page.locator('article').first().locator('section img');
  await expect(firstHeroImage).toHaveAttribute('loading', 'eager');
  await expect(firstHeroImage).toHaveAttribute('fetchpriority', 'high');
  await expect(firstHeroImage).toHaveAttribute('decoding', 'async');

  // Verify subsequent hero images (if any) have the correct attributes
  const articles = await page.locator('article').all();
  if (articles.length > 1) {
    for (let i = 1; i < articles.length; i++) {
      const subsequentHeroImage = page.locator('article').nth(i).locator('section img');
      await expect(subsequentHeroImage).toHaveAttribute('loading', 'lazy');
      await expect(subsequentHeroImage).toHaveAttribute('fetchpriority', 'auto');
      await expect(subsequentHeroImage).toHaveAttribute('decoding', 'async');
    }
  }

  // Verify gallery images have the correct attributes
  const galleryImages = page.locator('section.px-6.pb-24 img');
  const count = await galleryImages.count();
  for (let i = 0; i < count; i++) {
    await expect(galleryImages.nth(i)).toHaveAttribute('loading', 'lazy');
    await expect(galleryImages.nth(i)).toHaveAttribute('decoding', 'async');
  }

  // Verify resource hint
  const preconnect = page.locator('link[rel="preconnect"][href="https://plstaticserviceaccount-lvs-wcp-euwe-g8bceahmfxd3gdaa.z01.azurefd.net"]');
  await expect(preconnect).toBeAttached();
});
