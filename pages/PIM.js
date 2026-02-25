import { Addemployeebutton } from "../pageobjects/PIMobjects";

export class PIM {
    constructor(page) {
        this.page = page;
    }
    async addEmployee() {
        await this.page.getByRole("button", Addemployeebutton).click();
    }

}