import { test, expect } from '@playwright/test';
import { loginAsMockUser } from './helpers/login';

test('Browse → drill in: challenges list → open a challenge → submissions table visible', async ({
  page,
}) => {
  await loginAsMockUser(page);
  await page.goto('/challenges');

  await expect(
    page.locator('h1', { hasText: 'Code Challenges' }),
  ).toBeVisible();

  await expect(page.getByText('Senior Frontend Engineer')).toBeVisible();

  await page.getByText('Senior Frontend Engineer').click();

  await expect(page.locator('h2', { hasText: /Candidates/ })).toBeVisible();
  await expect(page.getByText('John Smith')).toBeVisible();
});

test('Hover-prefetched challenge → click reuses cache (no submissions refetch, no empty-state flicker)', async ({
  page,
}) => {
  await loginAsMockUser(page);

  const submissionsListRequests: string[] = [];
  const submissionsListPattern = /\/challenges\/[^/]+\/submissions(\?|$)/;
  page.on('request', (req) => {
    if (req.method() === 'GET' && submissionsListPattern.test(req.url())) {
      submissionsListRequests.push(req.url());
    }
  });

  await page.goto('/challenges');
  const card = page.getByRole('link', { name: /Senior Frontend Engineer/ });
  await expect(card).toBeVisible();

  await card.hover();
  await page.waitForResponse(
    (res) =>
      submissionsListPattern.test(res.url()) &&
      res.request().method() === 'GET' &&
      res.status() === 200,
  );
  const requestsAfterPrefetch = submissionsListRequests.length;
  expect(requestsAfterPrefetch).toBe(1);

  await card.click();

  await expect(page.getByText('John Smith')).toBeVisible();
  await expect(page.getByText('No submissions yet')).toBeHidden();

  expect(submissionsListRequests).toHaveLength(requestsAfterPrefetch);
});
