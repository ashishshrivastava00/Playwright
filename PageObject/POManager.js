const {Loginpage}= require('./Loginpage');
const {DashboardPage}= require('./DashboardPage');

class POManager{

constructor(page){
    this.page=page;
    this.loginpage = new Loginpage(this.page);
    this.dashboardPage = new DashboardPage(this.page);


}
getLoginPage()
{
    return this.loginpage;
}

getDashboardPage()
{
    return this.dashboardPage;
}

}
 module.exports ={POManager};