import { Loginpage } from "../pages/Loginpage";     

export class Loginactions {
    constructor(page) {
        this.loginpage = new Loginpage(page);
    }

    async login() {
        await this.loginpage.navigatetoLogin();
        await this.loginpage.enterUsername();
        await this.loginpage.enterPassword();
        await this.loginpage.clickLogin();
    }
}