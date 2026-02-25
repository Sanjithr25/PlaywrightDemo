import { Dashboard } from "../pages/Dashboard"; 

export class Dashboardactions {
    constructor(page) {
        this.dashboard = new Dashboard(page);
    }

    async clickpim() {
        await this.dashboard.clickpim();
    }

}