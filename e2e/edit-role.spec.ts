import { test, expect } from '@playwright/test';
import { loginAsMockUser } from './helpers/login';

test('Edit user role: admin promotes a member to admin', async ({ page }) => {
  await loginAsMockUser(page);
  await page.goto('/users');

  await expect(page.locator('h1', { hasText: 'Manage users' })).toBeVisible();

  const roleSelect = page.getByRole('combobox', {
    name: 'Role for Maria Santos',
  });
  await expect(roleSelect).toHaveText(/member/i);

  await roleSelect.click();
  await page.getByRole('option', { name: 'Admin' }).click();

  await expect(page.getByText('Maria Santos is now Admin')).toBeVisible();
  await expect(roleSelect).toHaveText(/admin/i);
});

test('Edit user role: own role selector is disabled', async ({ page }) => {
  await loginAsMockUser(page);
  await page.goto('/users');

  // The mock resolves the current user to the seeded admin (Admin / u1).
  await expect(
    page.getByRole('combobox', { name: 'Role for Admin' }),
  ).toBeDisabled();
});
