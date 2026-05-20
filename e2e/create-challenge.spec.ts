import { test, expect } from '@playwright/test';
import { loginAsMockUser } from './helpers/login';

test('Create challenge journey: open dialog → fill form → submit → new card appears', async ({
  page,
}) => {
  await loginAsMockUser(page);
  await page.goto('/challenges');

  await expect(page.getByText('Senior Frontend Engineer')).toBeVisible({
    timeout: 15_000,
  });

  await page.getByText('Create challenge').first().click();

  const dialog = page.locator('[data-slot="dialog-content"]');
  await expect(dialog).toBeVisible();

  await dialog.getByPlaceholder(/senior frontend/i).fill('E2E Test Challenge');
  await dialog
    .getByPlaceholder(/describe the challenge/i)
    .fill('An E2E test challenge description');
  await dialog.getByPlaceholder(/frontend.*backend.*data/i).fill('Testing');
  await dialog
    .getByPlaceholder(/github\.com\/org\/challenge/i)
    .fill('https://github.com/test/e2e-repo');

  await dialog.getByRole('button', { name: /^create$/i }).click();

  await expect(
    page.locator('[data-slot="card-title"]', { hasText: 'E2E Test Challenge' }),
  ).toBeVisible({ timeout: 10_000 });
});
