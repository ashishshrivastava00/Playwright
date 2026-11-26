class CheckoutPage {

    constructor(page) {
        this.page = page;
        this.checkoutbtn = page.getByRole('button', { name: /checkout/i });
        console.log("CheckoutButton =", this.checkoutbtn);
        this.CountryInput = page.getByPlaceholder("Select Country");
        this.indiaOption = page.getByRole("button", { name: 'India' }).nth(1);
        this.placorderbtn = page.getByText("Place Order ");
        this.orderIdLocator = this.page.locator('.em-spacer-1 .ng-star-inserted').first();
    }
    async CheckoutProduct(country) {
        await this.page.waitForLoadState('networkidle');
         await this.checkoutbtn.waitFor({
        state: 'visible'
    });
        await this.checkoutbtn.click();
        await this.CountryInput.pressSequentially(country);
        await this.indiaOption.click();
        
    }
    async PlaceOrder() {
        await this.placorderbtn.click();
    }
    async OrderLocator() {
        
        await this.orderIdLocator.waitFor();
        
        const orderId = (await this.orderIdLocator.textContent())?.replace(/\|/g, '').trim();
        console.log(orderId);
        return orderId;
    }
}
module.exports =  {CheckoutPage} ;