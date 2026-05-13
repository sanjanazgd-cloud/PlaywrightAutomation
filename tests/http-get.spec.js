// author: SanjanaZ
const { test, expect } = require('@playwright/test');

// Simple HTTP GET using Playwright's APIRequestContext
test('HTTP GET using Playwright request', async ({ request }) => {
  const response = await request.get('https://example.com');
  console.log('Response status:', response.status());

  // Basic assertions
  expect(response.ok()).toBeTruthy();
  const body = await response.text();
  console.log('Response body length:', body.length);
});
