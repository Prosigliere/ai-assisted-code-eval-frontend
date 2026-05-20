import { test, expect } from '@playwright/test';
import { loginAsMockUser } from './helpers/login';

test('Validation guardrail: submit empty create-challenge form → inline errors', async ({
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

  await dialog.getByRole('button', { name: /^create$/i }).click();

  await expect(dialog.getByText(/name is required/i)).toBeVisible();
  await expect(dialog.getByText(/must be a valid url/i)).toBeVisible();

  await expect(dialog).toBeVisible();
});
