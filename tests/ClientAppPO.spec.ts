
import { chownSync } from 'fs';
import { emitWarning } from 'process';
import { test, expect } from '@playwright/test';
import { POManager } from "../pageobjects_ts/POManager";

import { customTest } from '../utils_ts/test-base';

// json -> string -> js object
const dataSet = JSON.parse(JSON.stringify(require("../utils_ts/placeorderTestData.json")));


// outline test
for (const data of dataSet) {
    test(`@Web Client App Login ${data.productName}`, async ({ page }) => {
        const poManager = new POManager(page);

        await page.goto('https://rahulshettyacademy.com/client/');

        const products = page.locator(".card-body");

        const loginPage = poManager.getLoginPage();
        await loginPage.goTo();
        await loginPage.validLogin(data.username, data.password);

        const dashboardPage = poManager.getDashboardPage();
        await dashboardPage.searchProductAddCart(data.productName);
        await dashboardPage.navigateToCart();

        await page.locator("div li").first().waitFor();
        const bool = await page.locator("h3:has-text('ZARA COAT 3')").isVisible();
        expect(bool).toBeTruthy();

        await page.locator("text=Checkout").click();
        await page.locator("[placeholder*='Country']").pressSequentially("ind", { delay: 150 });

        const dropdown = page.locator(".ta-results");
        await dropdown.waitFor();
        const optionsCount = await dropdown.locator("button").count();

        for (let i = 0; i < optionsCount; ++i) {
            const text = await dropdown.locator("button").nth(i).textContent();
            if (text === " India") {
                await dropdown.locator("button").nth(i).click();
                break;
            }
        }

        expect(page.locator(".user__name [type='text']").first()).toHaveText(data.username);

        // to add data
        await page.locator(".action__submit").click();
        await expect(page.locator(".hero-primary")).toHaveText(" Thankyou for the order. ");
        let orderId: any;
        orderId = await page.locator(".em-spacer-1 .ng-star-inserted").textContent();
        console.log(orderId);


        await page.locator("button[routerlink*='myorders']").click();
        await page.locator("tbody").waitFor();
        const rows = await page.locator("tbody tr");


        for (let i = 0; i < await rows.count(); ++i) {
            const rowOrderId = await rows.nth(i).locator("th").textContent();
            if (orderId.includes(rowOrderId)) {
                await rows.nth(i).locator("button").first().click();
                break;
            }
        }
        const orderIdDetails = await page.locator(".col-text").textContent();
        expect(orderId.includes(orderIdDetails)).toBeTruthy();

        await page.pause();
    })


    customTest("Client App Login", async ({ page, testDataForOrder }) => {
        const poManager = new POManager(page);

        await page.goto('https://rahulshettyacademy.com/client/');

        const products = page.locator(".card-body");

        const loginPage = poManager.getLoginPage();
        await loginPage.goTo();
        await loginPage.validLogin(testDataForOrder.username, testDataForOrder.password);

        const dashboardPage = poManager.getDashboardPage();
        await dashboardPage.searchProductAddCart(testDataForOrder.productName);
        await dashboardPage.navigateToCart();
    });
}