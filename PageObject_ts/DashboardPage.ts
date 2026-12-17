import { Page,Locator } from "playwright";
export class DashboardPage {
  page: Page;
  products: Locator;
  producttext: Locator;
  Cartbtn: Locator;

  constructor(page: Page) {
    this.page = page;
  this.products = page.locator('.card-body');
  this.producttext = page.locator('.card-body b').first();
  this.Cartbtn = page.getByRole("listitem").getByRole('button', { name: /Cart/i });

  }
  async SearchProduct(productName: string) {
    // Step 1: Wait for the first product to be available.
    await this.producttext;
    await this.products.first().waitFor();

    // Step 2: Count all available products.
    const count = await this.products.count();

    // Step 3: Search each product for the requested name.
    for (let i = 0; i < count; i++) {
        const title = await this.products.nth(i).locator('b').textContent();
        console.log(title);
        if (title && title.trim() === productName) {
            // Step 4: Add the matching product to the cart.
            await this.products.nth(i).getByRole('button', { name: /Add To Cart/i }).click();

            // Step 5: Wait until the cart confirmation toast appears.
            await this.page.locator('#toast-container').waitFor();
            return;    
        }
    }



  }
  async NavigateToCart()
  {
    // Step 1: Open the cart page.
    await this.Cartbtn.click();
  }
}
