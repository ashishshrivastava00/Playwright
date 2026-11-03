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
  
    await this.producttext.waitFor();
    await this.products.first().waitFor();
    const count = await this.products.count();
    for (let i = 0; i < count; i++) {
        const title = await this.products.nth(i).locator('b').textContent();
        console.log(title);
        if (title?.trim() === productName) {
            await this.products.nth(i).getByRole('button', { name: /Add To Cart/i }).click();
            await this.page.locator('#toast-container').waitFor();
            return;    
        }
    }



  }
  async NavigateToCart()
  {
    await this.Cartbtn.click();
  }
}
module.exports = {DashboardPage};