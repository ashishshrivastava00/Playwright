class DashboardPage {
  constructor(page) {
    this.page = page;
  this.products = page.locator('.card-body');
  this.producttext= page.locator('.card-body b').first();
  this.Cartbtn = page.getByRole("listitem").getByRole('button', { name: /Cart/i });

  }
    async waitForPageLoaded() {
    await this.page.waitForLoadState('networkidle');
    await this.products.first().waitFor({
        state: 'visible',
        timeout: 10000
    });
  }
  async SearchProduct(productName){
  
    await this.page.waitForLoadState('networkidle');
    await this.products.first().waitFor({ state: 'visible' });
    const count = await this.products.count();
    console.log("Total products:", count);
    //console.log("Current URL:", await this.page.url());
    for (let i = 0; i < count; i++) {
        const title = await this.products.nth(i).locator('b').textContent();
        console.log(`Product ${i}: ${title}`);
    
        if (title?.trim().toLowerCase() === productName.trim().toLowerCase()) {
          console.log("Product matched");
            await this.products.nth(i).getByRole('button', { name: /Add To Cart/i }).click();
            //await this.page.locator('#toast-container').waitFor();
             console.log("Before click");
            /* await this.products
                .nth(i)
                .locator("text= Add To Cart")
                .click(); */
                   console.log("After click");
                   console.log("Waiting for toast");
                await this.page.locator("#toast-container").waitFor({state: "visible",timeout: 15000 });

                 console.log("Toast appeared");
            return;    
        
        
    }

    }
    throw new Error(`Product "${productName}" was not found on the dashboard`);
  }
  async NavigateToCart()
  {
    await this.Cartbtn.click();
  }
  }
module.exports = {DashboardPage};