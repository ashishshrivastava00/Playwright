class DashboardPage {
  constructor(page) {
    this.page = page;
  this.products = page.locator('.card-body');
  this.producttext= page.locator('.card-body b').first();
  this.Cartbtn = page.getByRole("listitem").getByRole('button', { name: /Cart/i });

  }
    async waitForPageLoaded() {
    // Step 1: Wait for the dashboard network activity to finish.
    await this.page.waitForLoadState('networkidle');

    // Step 2: Wait until the first product is visible.
    await this.products.first().waitFor({
        state: 'visible',
        timeout: 10000
    });
  }
  async SearchProduct(productName){
    // Step 1: Wait for the dashboard products to load.
    await this.page.waitForLoadState('networkidle');
    await this.products.first().waitFor({ state: 'visible' });

    // Step 2: Count all available products.
    const count = await this.products.count();
    console.log("Total products:", count);

    // Step 3: Search each product for the requested name.
    for (let i = 0; i < count; i++) {
        const title = await this.products.nth(i).locator('b').textContent();
        console.log(`Product ${i}: ${title}`);
    
        if (title?.trim().toLowerCase() === productName.trim().toLowerCase()) {
          // Step 4: Add the matching product to the cart.
          console.log("Product matched");
            await this.products.nth(i).getByRole('button', { name: /Add To Cart/i }).click();
             console.log("Before click");
                   console.log("After click");
                   console.log("Waiting for toast");

                // Step 5: Wait until the cart confirmation toast appears.
                await this.page.locator("#toast-container").waitFor({state: "visible",timeout: 15000 });

                 console.log("Toast appeared");
            return;    
        
        
    }

    }
    throw new Error(`Product "${productName}" was not found on the dashboard`);
  }
  async NavigateToCart()
  {
    // Step 1: Open the cart page.
    await this.Cartbtn.click();
  }
  }
module.exports = {DashboardPage};