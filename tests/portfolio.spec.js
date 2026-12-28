import { test, expect } from '@playwright/test';

const URL = 'https://aabdquadri01.github.io/uzamo-dev-portfolio/';

test('loads cleanly and opens inquiry drawer', async ({ page }) => {
  const failedRequests = [];
  page.on('response', (res) => {
    if (res.status() >= 400) failedRequests.push(`${res.status()} ${res.url()}`);
  });

  await page.goto(URL, { waitUntil: 'networkidle' });
  expect(failedRequests).toEqual([]);

  await page.locator('#openInquiryBtn').click();
  await expect(page.locator('#inquiryDrawer')).toBeVisible();
});

test('inquiry form shows status feedback on submit', async ({ page }) => {
  await page.route('https://formspree.io/f/mzegayrg', async (route) => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({ ok: true }),
    });
  });

  await page.goto(URL, { waitUntil: 'networkidle' });
  await page.locator('#openInquiryBtn').click();

  await page.fill('#inquiryForm input[name="name"]', 'Test User');
  await page.click('#inquiryForm button[type="submit"]');

  await expect(page.locator('#inquiryStatus')).toContainText(/sent|drafted/i);
});
