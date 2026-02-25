import { username, password, submitButton } from "../pageobjects/Loginobjects";

export class Loginpage {
    
    constructor(page) {
        this.page = page;
    }

    async navigatetoLogin() {
        await this.page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
    }

    async enterUsername() {
        await this.page.locator(username).fill("Admin");
    }

    async enterPassword() {
        await this.page.locator(password).fill("admin123");
    }   

    async clickLogin() {
        await this.page.locator(submitButton).click();
    }
}