const { test, expect } = require('@playwright/test');

test.use({ ignoreHTTPSErrors: true });

test('Open Petal Health staging', async ({ page }) => {
  console.log('➡️ Going to staging site…');

  await page.goto('https://app.stg35.stg.petal-health.com', {
    waitUntil: 'domcontentloaded',
    timeout: 60000
  });

  const title = await page.title();
  console.log('Page title:: ', title);

  expect(title).toContain('Petal Health');
});
