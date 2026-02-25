import {test} from '@playwright/test';
import {Loginactions} from '../actions/Loginactions';

test('Task 1: Login to OrangeHRM', async ({ page }) => {
    // 1. Navigate to the login page
    const loginactions = new Loginactions(page);
    await loginactions.login();

    await expect(page).toHaveURL(/dashboard/, { timeout: 30000 });
});