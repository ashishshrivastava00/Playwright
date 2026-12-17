import { Page,Locator } from "playwright";
class CheckoutPage {
        checkoutbtn: Locator;
        CountryInput: Locator;
        indiaOption: Locator;
        placorderbtn: Locator;
        orderIdLocator: Locator;
        page: Page;
    constructor(page: Page) {
        
        this.page = page;
        this.checkoutbtn = page.getByRole('button', { name: /checkout/i });
        this.CountryInput = page.getByPlaceholder("Select Country");
        this.indiaOption = page.getByRole("button", { name: 'India' }).nth(1);
        this.placorderbtn = page.getByText("Place Order ");
        this.orderIdLocator = this.page.locator('.em-spacer-1 .ng-star-inserted').first();
    }
    async CheckoutProduct(country: string) {
        // Step 1: Open the checkout page.
        await this.checkoutbtn.click();

        // Step 2: Enter the country and select India.
        await this.CountryInput.pressSequentially(country);
        await this.indiaOption.click();
        
    }
    async PlaceOrder() {
        // Step 1: Submit the order.
        await this.placorderbtn.click();
    }
    async OrderLocator() {
        // Step 1: Wait for the order ID to appear.
        await this.orderIdLocator.waitFor();

        // Step 2: Remove separators and return the clean order ID.
        const orderId = (await this.orderIdLocator.textContent())?.replace(/\|/g, '').trim();
        console.log(orderId);
        return orderId;
    }
}
export { CheckoutPage };