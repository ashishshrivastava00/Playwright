class PracticeShopPage {
  constructor(page) {
    this.page = page;
    this.iphoneX = page.getByRole('link', { name: 'iphone X', exact: true });
  }

  async waitForPageLoaded() {
    // Step 1: Wait until login redirects to the practice shop page.
    await this.page.waitForURL(
      'https://rahulshettyacademy.com/angularpractice/shop',
    );
  }
}

module.exports = { PracticeShopPage };
