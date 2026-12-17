//const {Loginpage}= require('./Loginpage');
import{Loginpage} from './Loginpage';
//const {DashboardPage}= require('./DashboardPage');
import {DashboardPage} from './DashboardPage';
import { Page } from 'playwright';

export class POManager{
loginpage: InstanceType<typeof Loginpage>;
dashboardPage:DashboardPage;
page:Page;
constructor(page:Page){
    this.page=page;
    this.loginpage = new Loginpage(this.page);
    this.dashboardPage = new DashboardPage(this.page);


}
getLoginPage()
{
    // Return the client login page object.
    return this.loginpage;
}

getDashboardPage()
{
    // Return the dashboard page object.
    return this.dashboardPage;
}

}
