import { Addemployee } from "../pages/Addemployee";

export class AddEmployeeactions {
    constructor(page) {
        this.addemployee = new Addemployee(page);
    }

    async fillEmployeeDetails() {
        await this.addemployee.fillFirstName();
        await this.addemployee.fillLastName();
        await this.addemployee.clickSave();
    }
}