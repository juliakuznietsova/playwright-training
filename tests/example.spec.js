// @ts-check
import { test, expect } from '@playwright/test';

// now tests will be run not in sequence (default), but in parallel
test.describe.configure({ mode: 'parallel' })

// if we have dependent tests - if 1st fails then next tests will be skipped, no need to run them
// test.describe.configure({ mode: 'serial' })

// to run all tests with tag @Web --> npx playwright test --grep @Web
test('@Web has title', async ({ page }) => {
    await page.goto('https://playwright.dev/');

    // Expect a title "to contain" a substring.
    await expect(page).toHaveTitle(/Playwright/);
});

test('get started link', async ({ page }) => {
    await page.goto('https://playwright.dev/');

    // Click the get started link.
    await page.getByRole('link', { name: 'Get started' }).click();

    // Expects page to have a heading with the name of Installation.
    await expect(page.getByRole('heading', { name: 'Installation' })).toBeVisible();
});
