import { test } from '@playwright/test';
test('Task 1: Capture Login Page Screenshot', async ({ page }) => {
  
  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
  
  // Wait for the login button to ensure the page has finished rendering
  await page.waitForSelector('button[type="submit"]');
  
  // Take the screenshot and save it to the current folder
  await page.screenshot({ path: 'login-page.png' });
});