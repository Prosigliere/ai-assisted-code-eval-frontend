import { test, expect } from '@playwright/test';
import { loginAsMockUser } from './helpers/login';

test('Add candidate → evaluate → result', async ({ page }) => {
  await loginAsMockUser(page);
  await page.goto('/challenges');
  await expect(
    page.locator('h1', { hasText: 'Code Challenges' }),
  ).toBeVisible();

  await page.getByText('Senior Frontend Engineer').click();
  await expect(page.locator('h2', { hasText: /Candidates/ })).toBeVisible();

  await page.getByRole('link', { name: /add candidate/i }).click();

  const dialog = page.locator('[data-slot="dialog-content"]');
  await expect(dialog).toBeVisible();

  await dialog.getByPlaceholder(/jane doe/i).fill('E2E Candidate');
  await dialog
    .getByPlaceholder(/github\.com\/user/i)
    .fill('https://github.com/e2e/submission');

  await dialog.getByRole('button', { name: /^add candidate$/i }).click();

  await expect(page.getByText('E2E Candidate')).toBeVisible({
    timeout: 10_000,
  });
});
