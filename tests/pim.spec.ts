import { test, expect } from '@playwright/test';

test('Task 2: Navigate to PIM and Validate', async ({ page }) => {
  
  // 1. Setup: We must log in first to reach the PIM menu
  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
  await page.getByPlaceholder('Username').fill('Admin');
  await page.getByPlaceholder('Password').fill('admin123');
  await page.getByRole('button', { name: 'Login' }).click();

  // 2. Action: Click the PIM menu
  await page.getByRole('link', { name: 'PIM' }).click();
  
  // 3. Validation: Verify the PIM heading is visible on the page
  await expect(page.getByRole('heading', { name: 'PIM' })).toBeVisible();
});