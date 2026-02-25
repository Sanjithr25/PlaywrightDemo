import { PIMlink } from "../pageobjects/Dashboardobjects";

export class Dashboard{
    constructor(page) {
        this.page = page;
    }
    async clickpim() {
        await this.page.getByRole("link", PIMlink).click();
    }

}