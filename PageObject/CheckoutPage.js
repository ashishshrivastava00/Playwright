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
        // Step 1: Wait for the cart page to finish loading.
        await this.page.waitForLoadState('networkidle');

        // Step 2: Open the checkout page.
        await this.checkoutbtn.waitFor({ state: 'visible' });
        await this.checkoutbtn.click();

        // Step 3: Enter the country in the payment form.
        await this.page.locator(".payment").waitFor();
         await this.CountryInput.fill("");
        await this.CountryInput.pressSequentially(country);
         await this.page.locator(".ta-results").waitFor();
       
        // Step 4: Select India from the country suggestions.
        await this.indiaOption.click();

        // Step 5: Allow the selected country to be applied.
        await this.page.waitForTimeout(2000);
    }

    async VerifyProductDisplayed(productName) {
        // Step 1: Confirm the cart contains the requested product.
        await expect(this.cartProducts).toContainText(productName);
    }

    async PlaceOrder() {
    // Step 1: Confirm the checkout page URL.
    console.log("Checkout URL =", this.page.url());
   const button = this.page.locator(".action__submit");

   // Step 2: Wait until the place-order button is visible.
   await button.waitFor({
        state: "visible",
        timeout: 15000
    });
     console.log("Button count:", await button.count());
    
    console.log(
        "Enabled:",
        await this.placeorderbtn.isEnabled()
    );

    // Step 3: Submit the order.
    await button.click();

    // Step 4: Wait for the order confirmation page.
    await this.page.waitForURL(/thanks|dashboard/i);
    console.log("After click URL:", this.page.url());

    
}
async VerifyOrderSuccess() {

    // Step 1: Capture the current confirmation page URL.
    console.log("Current URL:", await this.page.url());

    // Step 2: Read the page body for diagnostics.
    const bodyText = await this.page.locator("body").textContent();

    console.log(bodyText);

    // Step 3: Confirm the order-success heading is visible.
    await expect(this.page.locator(".hero-primary")).toBeVisible();
}

   async OrderLocator() {

    // Step 1: Wait for the order ID to appear.
    await this.orderIdLocator.waitFor();

    // Step 2: Remove separators and return the clean order ID.
    const orderId = (await this.orderIdLocator.textContent())
        .replace(/\|/g, '')
        .trim();

    return orderId;
}
}

module.exports = { CheckoutPage };