import { test, expect } from '@playwright/test';
import { loginAsMockUser } from './helpers/login';

test('Not-found: navigate to bogus challenge URL → graceful error, no white-screen', async ({
  page,
}) => {
  await loginAsMockUser(page);
  await page.goto('/challenges/nonexistent-id-12345');

  await expect(
    page
      .locator('h2, h1')
      .filter({ hasText: /something went wrong/i })
      .first(),
  ).toBeVisible({ timeout: 10_000 });

  const bodyText = await page.locator('body').textContent();
  expect(bodyText!.length).toBeGreaterThan(0);
});
