class DashboardPage {
  constructor(page) {
    this.page = page;
  this.products = page.locator('.card-body');
  this.producttext= page.locator('.card-body b').first().waitFor();
  this.Cartbtn = page.getByRole("listitem").getByRole('button', { name: /Cart/i });

  }
  async SearchProduct(productName){
  
    await this.producttext;
    await this.products.first().waitFor();
    const count = await this.products.count();
    for (let i = 0; i < count; i++) {
        const title = await this.products.nth(i).locator('b').textContent();
        console.log(title);
        if (title && title.trim() && title?.toLowerCase() === productName) {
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