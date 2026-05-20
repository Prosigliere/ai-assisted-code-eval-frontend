import { test, expect } from '@playwright/test';
import { stubGoogleIdentityServices } from './helpers/google-stub';

test.describe('Google sign-in', () => {
  test('login page shows only a Google sign-in button (no password, no register)', async ({
    page,
  }) => {
    await stubGoogleIdentityServices(page);
    await page.goto('/login');

    await expect(page.locator('input[type="password"]')).toHaveCount(0);
    await expect(page.locator('input[type="email"]')).toHaveCount(0);
    await expect(page.getByRole('link', { name: /register/i })).toHaveCount(0);
    await expect(page.getByTestId('google-signin-stub')).toBeVisible();
  });

  test('completing Google sign-in stores a token and lands on /challenges', async ({
    page,
  }) => {
    await stubGoogleIdentityServices(page);

    await page.goto('/login');
    await page.getByTestId('google-signin-stub').click();

    await expect(page).toHaveURL(/\/challenges/);
    const token = await page.evaluate(() => localStorage.getItem('auth_token'));
    expect(token).toBeTruthy();
  });

  test('unauthenticated access to /challenges redirects to /login', async ({
    page,
  }) => {
    await page.goto('/challenges');

    await expect(page).toHaveURL(/\/login/);
  });

  test('non-prosigliere.com account is rejected with a clear error', async ({
    page,
  }) => {
    // JWT-shaped credential whose payload has no `hd` claim — i.e. a
    // personal Gmail account. The mock /auth/google handler mirrors the
    // backend and returns 401 in this case.
    const header = btoa('{"alg":"none","typ":"JWT"}');
    const payload = btoa(
      '{"email":"intern@gmail.com","email_verified":true,"sub":"42"}',
    );
    const personalAccountCredential = `${header}.${payload}.sig`;

    await stubGoogleIdentityServices(page, personalAccountCredential);

    await page.goto('/login');
    await page.getByTestId('google-signin-stub').click();

    await expect(
      page.getByText(/not authorized to access this application/i),
    ).toBeVisible();
    await expect(page).toHaveURL(/\/login/);
    const token = await page.evaluate(() => localStorage.getItem('auth_token'));
    expect(token).toBeNull();
  });
});
