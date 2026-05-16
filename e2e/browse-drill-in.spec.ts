import { test, expect } from '@playwright/test';

test('Browse → drill in: challenges list → open a challenge → submissions table visible', async ({
  page,
}) => {
  await page.goto('/challenges');

  await expect(page.locator('h1', { hasText: 'Code Challenges' })).toBeVisible();

  await expect(page.getByText('Senior Frontend Engineer')).toBeVisible();

  await page.getByText('Senior Frontend Engineer').click();

  await expect(page.locator('h2', { hasText: /Candidates/ })).toBeVisible();
  await expect(page.getByText('John Smith')).toBeVisible();
});
