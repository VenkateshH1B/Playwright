# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: MAGP\login.spec.js >> Basic login test
- Location: MAGP\login.spec.js:27:1

# Error details

```
ReferenceError: allure is not defined
```

# Test source

```ts
  1  | // const { test, expect } = require('@playwright/test');
  2  | 
  3  | // test('Basic Login Test', async ({ page }) => {
  4  | 
  5  | //   // Open application
  6  | //   await page.goto('https://example.com/login');
  7  | 
  8  | //   // Enter username
  9  | //   await page.fill('#username', 'testuser');
  10 | 
  11 | //   // Enter password
  12 | //   await page.fill('#password', 'Test@123');
  13 | 
  14 | //   // Click login button
  15 | //   await page.click('#loginButton');
  16 | 
  17 | //   // Verify successful login
  18 | //   await expect(page).toHaveURL(/dashboard/);
  19 | 
  20 | //   // Verify dashboard element is visible
  21 | //   await expect(page.locator('text=Welcome')).toBeVisible();
  22 | 
  23 | // });
  24 | 
  25 | const { test, expect } = require("@playwright/test");
  26 | 
  27 | test("Basic login test", async ({ page }) => {
  28 |   // Open application
  29 |   await page.goto(
  30 |     "https://opensource-demo.orangehrmlive.com/web/index.php/auth/login",
  31 |   );
  32 |   const screenshot = await page.screenshot();
  33 | 
> 34 |   await allure.attachment("Home Page Screenshot", screenshot, "image/png");
     |   ^ ReferenceError: allure is not defined
  35 | });
  36 | 
```