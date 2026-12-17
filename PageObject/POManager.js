const {Loginpage}= require('./Loginpage');
const {DashboardPage}= require('./DashboardPage');
const {CheckoutPage} = require ('./CheckoutPage')
const {LoginPracticePage}= require('./LoginPracticePage');
const {PracticeShopPage}= require('./PracticeShopPage');

class POManager{

constructor(page){
    this.page=page;
    this.loginpage = new Loginpage(this.page);
    this.dashboardPage = new DashboardPage(this.page);
    this.checkoutpage = new CheckoutPage(this.page);
    this.loginPracticePage = new LoginPracticePage(this.page);
    this.practiceShopPage = new PracticeShopPage(this.page);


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
getCheckoutPage()
{
    // Return the checkout page object.
    return this.checkoutpage;
}
getLoginPracticePage()
{
    // Return the practice login page object.
    return this.loginPracticePage;
}
getPracticeShopPage()
{
    // Return the practice shop page object.
    return this.practiceShopPage;
}
}
 module.exports ={POManager};