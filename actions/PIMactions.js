import {PIM} from "../pages/PIM";

export class PIMactions {
    constructor(page) {
        this.pim = new PIM(page);
    }

    async navigatetoAddEmployee() {
        await this.pim.addEmployee();
    }


}