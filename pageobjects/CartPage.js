class CartPage {

    constructor(page) {
        this.page = page;

    }

    getProductLocator(productName) {
        return this.page.locator("h3:has-text('" + productName + "')");
    }


}

module.exports = { CartPage }