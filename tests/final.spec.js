import { test, expect } from '@playwright/test';
import { Loginactions } from '../actions/Loginactions';
import { Dashboardactions } from '../actions/Dashboardactions';
import { PIMactions } from '../actions/PIMactions';
import { AddEmployeeactions } from '../actions/AddEmployeeactions';

test('Task 2: Navigate to Add Employee Page', async ({ page }) => {
    // 1. Login to the application
    const loginactions = new Loginactions(page);
    await loginactions.login();

    // 2. Click on PIM in the dashboard
    const dashboardactions = new Dashboardactions(page);
    await dashboardactions.clickpim();

    // 3. Click on Add Employee in the PIM menu
    const pimactions = new PIMactions(page);
    await pimactions.navigatetoAddEmployee();

    // 4. Verify that the Add Employee page is displayed
    await expect(page).toHaveURL(/addEmployee/, { timeout: 30000 });

    //instantiate add employee actions
    const addEmployeeactions = new AddEmployeeactions(page);
    await addEmployeeactions.fillEmployeeDetails();

});

