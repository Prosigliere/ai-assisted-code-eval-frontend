import { test, expect } from '@playwright/test';
import { loginAsMockUser } from './helpers/login';

const POLL_INTERVAL_MS = 3_000;
const CHALLENGE_ID = 'c2';
const SUBMISSIONS_PATH = `/challenges/${CHALLENGE_ID}/submissions`;

test('Add candidate → polling drives in-progress to complete → drawer renders review', async ({
  page,
}) => {
  await loginAsMockUser(page);
  await page.goto(`/challenges/${CHALLENGE_ID}`);
  await expect(page.locator('h2', { hasText: /Candidates/ })).toBeVisible();

  await page.getByRole('link', { name: /add candidate/i }).click();
  const dialog = page.locator('[data-slot="dialog-content"]');
  await expect(dialog).toBeVisible();

  const candidateName = 'E2E Polling Candidate';
  await dialog.getByPlaceholder(/jane doe/i).fill(candidateName);
  await dialog
    .getByPlaceholder(/github\.com\/user/i)
    .fill('https://github.com/e2e/poll');

  const [createResponse] = await Promise.all([
    page.waitForResponse(
      (res) =>
        res.url().endsWith(SUBMISSIONS_PATH) &&
        res.request().method() === 'POST',
    ),
    dialog.getByRole('button', { name: /^add candidate$/i }).click(),
  ]);

  expect(createResponse.status()).toBe(201);
  const { id: submissionId } = (await createResponse.json()) as { id: string };
  expect(submissionId).toBeTruthy();

  const row = page.locator('li', { hasText: candidateName });
  await expect(row).toBeVisible({ timeout: 10_000 });

  // While the mock evaluates, the row's score pill shows a loading spinner
  // and the candidate name renders as a span (no review link yet).
  await expect(
    row.getByRole('status', { name: 'Loading' }).first(),
  ).toBeVisible();
  await expect(
    row.getByRole('link', { name: new RegExp(candidateName) }),
  ).toHaveCount(0);

  // Mock seed flips the submission to complete ~3s after POST; allow margin
  // for one or two polling cycles to pick it up.
  const candidateLink = row.getByRole('link', {
    name: new RegExp(candidateName),
  });
  await expect(candidateLink).toBeVisible({ timeout: POLL_INTERVAL_MS * 4 });
  await expect(row.getByRole('status', { name: 'Loading' })).toHaveCount(0);

  await candidateLink.click();
  await expect(page).toHaveURL(
    new RegExp(`/challenges/${CHALLENGE_ID}/submissions/${submissionId}`),
  );

  const drawer = page.getByRole('dialog', { name: candidateName });
  await expect(drawer).toBeVisible();
  await expect(drawer.getByRole('heading', { name: 'Summary' })).toBeVisible();
  await expect(
    drawer.getByRole('heading', { name: 'Rubric Scores' }),
  ).toBeVisible();
  await expect(
    drawer.getByRole('heading', { name: /Follow-up Questions/i }),
  ).toBeVisible();
});

test('Submissions list stops polling once every candidate is terminal', async ({
  page,
}) => {
  await loginAsMockUser(page);
  await page.goto(`/challenges/${CHALLENGE_ID}`);
  await expect(page.locator('h2', { hasText: /Candidates/ })).toBeVisible();

  await page.getByRole('link', { name: /add candidate/i }).click();
  const dialog = page.locator('[data-slot="dialog-content"]');
  await dialog.getByPlaceholder(/jane doe/i).fill('E2E Idle Candidate');
  await dialog
    .getByPlaceholder(/github\.com\/user/i)
    .fill('https://github.com/e2e/idle');
  await dialog.getByRole('button', { name: /^add candidate$/i }).click();

  const row = page.locator('li', { hasText: 'E2E Idle Candidate' });
  await expect(row).toBeVisible({ timeout: 10_000 });
  await expect(
    row.getByRole('link', { name: /E2E Idle Candidate/ }),
  ).toBeVisible({ timeout: POLL_INTERVAL_MS * 4 });
  await expect(row.getByRole('status', { name: 'Loading' })).toHaveCount(0);

  const listFetches: string[] = [];
  page.on('request', (req) => {
    const url = req.url();
    // Match GET /challenges/:id/submissions (the list endpoint), excluding
    // the per-submission detail endpoint /submissions/:id.
    if (
      req.method() === 'GET' &&
      url.includes(SUBMISSIONS_PATH) &&
      !/\/submissions\/[^/?]+(?:$|\?)/.test(url)
    ) {
      listFetches.push(url);
    }
  });

  // Wait long enough for at least one would-be polling cycle to fire.
  await page.waitForTimeout(POLL_INTERVAL_MS * 1.5);

  // Allow at most a single straggler refetch that started before the
  // last in-progress poll resolved as complete.
  expect(listFetches.length).toBeLessThanOrEqual(1);
});
