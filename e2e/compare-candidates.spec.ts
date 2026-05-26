import { test, expect } from '@playwright/test';
import { loginAsMockUser } from './helpers/login';

test('Select candidates → compare: radar, verdicts and rubric breakdown', async ({
  page,
}) => {
  await loginAsMockUser(page);
  await page.goto('/challenges/c1');

  await expect(page.getByText('David Kim')).toBeVisible();

  const bar = page.getByRole('region', { name: 'Comparison selection' });
  await expect(bar).toBeHidden();

  await page
    .getByRole('checkbox', { name: 'Select David Kim for comparison' })
    .click();
  await expect(bar).toBeVisible();
  await expect(bar.getByRole('button', { name: /Compare/ })).toBeDisabled();

  // Two selected: Compare is enabled.
  await page
    .getByRole('checkbox', { name: 'Select John Smith for comparison' })
    .click();
  const compareButton = bar.getByRole('button', {
    name: 'Compare 2 candidates',
  });
  await expect(compareButton).toBeEnabled();

  await compareButton.click();

  await expect(page).toHaveURL(/\/challenges\/c1\/compare\?ids=/);
  await expect(
    page.getByRole('heading', { name: 'Comparing 2 candidates' }),
  ).toBeVisible();
  await expect(
    page.getByRole('img', { name: /Radar chart comparing rubric scores/ }),
  ).toBeVisible();

  // Both desktop legend and mobile ranking render a "Top" badge in the DOM
  // (one is display:none at any viewport); assert exactly one is visible.
  await expect(page.getByText('Top').filter({ visible: true })).toHaveCount(1);
  await expect(
    page.getByRole('heading', { name: 'Rubric breakdown' }),
  ).toBeVisible();

  await page.getByRole('button', { name: 'Bars' }).click();
  await expect(
    page.getByRole('heading', { name: 'Code Quality' }),
  ).toBeVisible();

  // Legend toggles a candidate off the radar.
  const davidLegend = page.getByRole('button', { name: /David Kim/ });
  await expect(davidLegend).toHaveAttribute('aria-pressed', 'true');
  await davidLegend.click();
  await expect(davidLegend).toHaveAttribute('aria-pressed', 'false');
  await expect(
    page.getByRole('img', {
      name: 'Radar chart comparing rubric scores for John Smith.',
    }),
  ).toBeVisible();

  await page
    .getByRole('link', { name: 'Back to Senior Frontend Engineer' })
    .click();
  await expect(page.locator('h2', { hasText: /Candidates/ })).toBeVisible();
});

test('Compare drills through to a candidate review', async ({ page }) => {
  await loginAsMockUser(page);
  await page.goto('/challenges/c1/compare?ids=%5B%22s-u3%22%2C%22s-u1%22%5D');

  await expect(
    page.getByRole('heading', { name: 'Comparing 2 candidates' }),
  ).toBeVisible();

  await page.getByRole('link', { name: 'Open full review' }).first().click();

  await expect(page).toHaveURL(/\/challenges\/c1\/compare\/submissions\/s-u3/);
  await expect(page.getByRole('dialog', { name: 'David Kim' })).toBeVisible();
});
