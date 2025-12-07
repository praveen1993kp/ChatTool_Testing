import { test, expect } from '@playwright/test';

// Generated sample tests for https://example.com

test.describe('Example.com basic checks', () => {
  test('should display the expected heading', async ({ page }) => {
    await page.goto('https://example.com');
    const h1 = page.locator('h1');
    await expect(h1).toHaveText('Example Domain');
  });

  test('should contain a descriptive paragraph and link', async ({ page }) => {
    await page.goto('https://example.com');
    const p = page.locator('p');
    await expect(p).toContainText('illustrative examples');
    const link = page.locator('a');
    await expect(link).toHaveAttribute('href', 'https://www.iana.org/domains/example');
  });
});
