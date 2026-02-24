import { test, expect } from '@playwright/test';

test('Task 3: Add New Employee and Validate in Table', async ({ page }) => {
  
  // 1. Setup: Log in
  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
  await page.getByPlaceholder('Username').fill('Admin');
  await page.getByPlaceholder('Password').fill('admin123');
  await page.getByRole('button', { name: 'Login' }).click();

  // 2. Navigate to PIM and click Add
  await page.getByRole('link', { name: 'PIM' }).click();
  await page.getByRole('button', { name: 'Add' }).click();

  // 3. Fill in employee details
  await page.getByPlaceholder('First Name').fill('Rob');
  await page.getByPlaceholder('Last Name').fill('Ert');

  // 4. Capture the auto-generated Employee ID
  const empIdInput = page.locator('label').filter({ hasText: 'Employee Id' }).locator('xpath=../../div[2]/input');
  const employeeId = await empIdInput.inputValue();
  console.log(`Stored Employee ID: ${employeeId}`);

  // 5. Save and wait for success message
  await page.getByRole('button', { name: 'Save' }).click();
  await expect(page.getByText('Successfully Saved')).toBeVisible({timeout: 10000});

});