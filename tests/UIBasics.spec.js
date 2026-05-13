// author: SanjanaZ
const { test } = require('@playwright/test');

test('UI Basics browser', async ({browser}) => 
{
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto('https://rahulshettyacademy.com');
});

test('UI Basics page', async ({page}) => 
{
    await page.goto('https://rahulshettyacademy.com/');
});