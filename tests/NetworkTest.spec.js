import { test, expect, request } from '@playwright/test';
const { APIUtils } = require('./utils/APIUtils');

const loginPayload = { userEmail: "anshika@gmail.com", userPassword: "Iamking@000" };
const orderPayload = { orders: [{ country: "India", productOrderedId: "XXX" }] };
const fakePayLoadOrders = { data: [], message: "No Orders" };
let response;



test.beforeAll(async () => {
    const apiContext = await request.newContext();
    const apiUtils = new APIUtils(apiContext, loginPayload);
    response = await apiUtils.createOrder(orderPayload);
});


// in this test we replced body in real sever response to our, that there are no orders
test('Place the order', async ({ page }) => {
    await page.addInitScript(value => {
        window.localStorage.setItem('token', value);
    }, response.token);

    await page.goto('https://rahulshettyacademy.com/client/');

    await page.route("https://rahulshettyacademy.com/api/ecom/order/get-order-of-customer/*",
        async route => {
            const response = await page.request.fetch(route.request);
            let body = JSON.stringify(fakePayLoadOrders);
            route.fulfill(
                {
                    response,
                    // воно візьме все що повернув справжній сервер, а от body замінить
                    body
                }
            )
        }
    )

    await page.locator("button[routerlink*='myorders']").click();
    await page.waitForResponse("https://rahulshettyacademy.com/api/ecom/order/get-order-of-customer/*");
    await page.locator(".mt-4").textContent();



});