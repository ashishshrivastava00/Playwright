const {Loginpage}= require('./Loginpage');
const {DashboardPage}= require('./DashboardPage');
const {CheckoutPage} = require ('./CheckoutPage')

class POManager{

constructor(page){
    this.page=page;
    this.loginpage = new Loginpage(this.page);
    this.dashboardPage = new DashboardPage(this.page);
    this.checkoutpage = new CheckoutPage(this.page);


}
getLoginPage()
{
    return this.loginpage;
}

getDashboardPage()
{
    return this.dashboardPage;
}
getCheckoutPage()
{
    return this.checkoutpage;
}
}
 module.exports ={POManager};