import { expect, test } from '@playwright/test';

test.describe('Offer Site home anchors', () => {
  test('IndexPage exposes #problem, #offers, and #cases', async ({ page }) => {
    await page.goto('/');

    await expect(page.locator('#problem')).toBeVisible();
    await expect(page.locator('#offers')).toBeVisible();
    await expect(page.locator('#cases')).toBeVisible();
  });

  test('hash links land on the offer sections', async ({ page }) => {
    for (const id of ['problem', 'offers', 'cases'] as const) {
      await page.goto(`/#${id}`);
      await expect(page.locator(`#${id}`)).toBeInViewport();
    }
  });
});
