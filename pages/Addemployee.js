import { firstname, lastname, savebutton } from '../pageobjects/Addemployeeobjects';

export class Addemployee {
    constructor(page) {
        this.page = page;
    }
    async fillFirstName() {
        await this.page.locator(firstname).fill("Rohit");
    }

    async fillLastName() {
        await this.page.locator(lastname).fill("Sanjith");
    }

    async getEmployeeId() {
        return await this.page.getByRole('textbox').nth(4).inputValue();
    }

    async clickSave() {
        await this.page.getByRole('button', savebutton).click();
    }

}
