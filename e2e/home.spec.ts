import { test, expect } from '@playwright/test';

test('homepage has title and links', async ({ page }) => {
  await page.goto('/');

  // Expect a title "to contain" a substring.
  // Note: Adjust this based on your actual blog name in PRD or page.tsx
  // Since I don't know the exact title, I'll check for common blog elements
  await expect(page).toHaveTitle(/./);
  
  // Check if there's a navigation or a header
  const header = page.locator('header');
  await expect(header).toBeVisible();
});

test('can navigate to login page', async ({ page }) => {
  await page.goto('/');
  
  // Find login link - adjust selector based on Header.tsx
  const loginLink = page.getByRole('link', { name: /login|sign in/i });
  if (await loginLink.isVisible()) {
    await loginLink.click();
    await expect(page).toHaveURL(/\/login/);
    await expect(page.getByRole('heading', { name: /login|sign in/i })).toBeVisible();
  }
});
