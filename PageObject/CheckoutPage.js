const { expect } = require('@playwright/test');

class CheckoutPage {

    constructor(page) {
        this.page = page;
        this.checkoutbtn = page.getByRole('button', { name: /checkout/i });
        this.CountryInput = page.getByPlaceholder("Select Country");
        this.indiaOption = page.getByRole("button", { name: "India" }).nth(1);
        //this.placeorderbtn = page.getByRole('button', { name: /Place Order/i });
        this.placeorderbtn = page.locator(".action__submit");
        this.orderIdLocator = page.locator('.em-spacer-1 .ng-star-inserted').first();
        this.cartProducts = page.locator(".cartSection h3");
        this.thankYouMessage = page.getByText("Thankyou for the order.");
    }

    async CheckoutProduct(country) {
        await this.page.waitForLoadState('networkidle');
        await this.checkoutbtn.waitFor({ state: 'visible' });
        await this.checkoutbtn.click();
        await this.page.locator(".payment").waitFor();
         await this.CountryInput.fill("");
        await this.CountryInput.pressSequentially(country);
         await this.page.locator(".ta-results").waitFor();
       
        /*await this.indiaOption.waitFor({
        state: "visible"
    });*/
        await this.indiaOption.click();
        await this.page.waitForTimeout(2000);
    }

    async VerifyProductDisplayed(productName) {
        await expect(this.cartProducts).toContainText(productName);
    }

    async PlaceOrder() {
    console.log("Checkout URL =", this.page.url());
   const button = this.page.locator(".action__submit");
   await button.waitFor({
        state: "visible",
        timeout: 15000
    });
     console.log("Button count:", await button.count());
    
    console.log(
        "Enabled:",
        await this.placeorderbtn.isEnabled()
    );
    await button.click();
    await this.page.waitForURL(/thanks|dashboard/i);
    console.log("After click URL:", this.page.url());

    
}
async VerifyOrderSuccess() {

    console.log("Current URL:", await this.page.url());

    const bodyText = await this.page.locator("body").textContent();

    console.log(bodyText);

    await expect(this.page.locator(".hero-primary")).toBeVisible();
}

   async OrderLocator() {

    await this.orderIdLocator.waitFor();

    const orderId = (await this.orderIdLocator.textContent())
        .replace(/\|/g, '')
        .trim();

    return orderId;
}
}

module.exports = { CheckoutPage };