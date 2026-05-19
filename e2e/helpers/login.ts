import type { Page } from '@playwright/test';

const MOCK_TOKEN =
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJ1LTEiLCJlbWFpbCI6ImFkbWluQGV4YW1wbGUuY29tIn0.mock';

export async function loginAsMockUser(page: Page) {
  await page.goto('/');
  await page.evaluate((token) => {
    localStorage.setItem('auth_token', token);
  }, MOCK_TOKEN);
}
