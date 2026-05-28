// const { test, expect } = require('@playwright/test');

// test('Basic Login Test', async ({ page }) => {

//   // Open application
//   await page.goto('https://example.com/login');

//   // Enter username
//   await page.fill('#username', 'testuser');

//   // Enter password
//   await page.fill('#password', 'Test@123');

//   // Click login button
//   await page.click('#loginButton');

//   // Verify successful login
//   await expect(page).toHaveURL(/dashboard/);

//   // Verify dashboard element is visible
//   await expect(page.locator('text=Welcome')).toBeVisible();

// });

const { test, expect } = require("@playwright/test");
const { attachment } = require("allure-js-commons");

test("Basic login test", async ({ page }) => {
  await page.goto(
    "https://opensource-demo.orangehrmlive.com/web/index.php/auth/login"
  );

  const screenshot = await page.screenshot();

  await attachment(
    "Home Page Screenshot",
    screenshot,
    "image/png"
  );
});