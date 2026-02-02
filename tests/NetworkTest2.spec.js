const { test } = require('@playwright/test');

test('Security test request intercept', async ({ page }) => {

    // login and reach orders page
    await page.goto('https://rahulshettyacademy.com/client/');

    await page.locator("#userEmail").fill("anshika@gmail.com");
    await page.locator("#userPassword").fill("Iamking@000");
    await page.locator("[value='Login']").click();
    await page.waitForLoadState('networkidle');
    await page.locator(".card-body b").first().waitFor();
    await page.locator("button[routerlink*='myorders']"), click();


    // тут мы говорим, что как только ты идешь по эой урле, хочешь передать ее серверу, то замени эту урлу на другой айди (тот которого нет у нашего кастомера, в этом суть теста)
    // and then we will receive response from server based on what we sent - our changed request
    await page.route("https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=*",

        route => route.continue({ url: 'https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=5434342112221111' })
    )

    await page.locator("button:has-text('View')").first().click();

    await expect(page.locator("p").last()).toHaveText("You are not authorize to view this order");

});