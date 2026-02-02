import { expect, type Locator, type Page } from '@playwright/test';


class CartPage {

    page: Page;
    cartProducts: Locator;

    constructor(page: any) {
        this.page = page;
        this.cartProducts = page.locator("div li").first();

    }

    getProductLocator(productName) {
        return this.page.locator("h3:has-text('" + productName + "')");
    }


}

module.exports = { CartPage }