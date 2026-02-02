// const { test, expect } = require('@playwright/test');
// const { chownSync } = require('fs');
// const { emitWarning } = require('process');

// test('Browser Context-Validating Error login', async ({ page }) => {
//     await page.goto("https://rahulshettyacademy.com/client");

//     await page.locator("#userEmail").fill("anshika@gmail.com");
//     await page.locator("#userPassword").fill("Iamking@000");
//     await page.locator("[value='Login']").click();

//     await page.waitForLoadState('networkidle');
//     const titles = await page.locator(".card-body b").allTextContents();
//     console.log(titles);

// });


// test('UI Controls', async ({ page }) => {

//     await page.goto("https://rahulshettyacademy.com/loginpagePractise/");


//     const userNameInput = page.locator("#username");
//     const signInBtn = page.locator("#signInBtn");
//     const documentLink = page.locator("[href*='documents-request']");

//     // selct value from dropdown
//     const dropdown = page.locator("select.form-control");
//     await dropdown.selectOption("consult");

//     // select radio button
//     await page.locator(".radiotextsty").last().click();
//     await page.locator("#okayBtn").click();

//     console.log(await page.locator(".radiotextsty").last().isChecked());
//     await expect(page.locator(".radiotextsty").last()).toBeChecked();

//     // checkbox
//     await page.locator("#terms").click();
//     await expect(page.locator("#terms")).toBeChecked();
//     await page.locator("#terms").uncheck();
//     expect(await page.locator("#terms").isChecked()).toBeFalsy();

//     await expect(documentLink).toHaveAttribute("class", "blinkingText");

//     // await page.pause();
// });



// test('Child windows handling', async ({ browser }) => {

//     const context = await browser.newContext();
//     const page = await context.newPage();
//     await page.goto("https://rahulshettyacademy.com/loginpagePractise/");

//     const documentLink = page.locator("[href*='documents-request']");

//     const [newPage] = await Promise.all([
//         context.waitForEvent('page'),
//         documentLink.click(),
//     ]);

//     const text = await newPage.locator(".red").textContent();
//     const arrayText = text.split("@");
//     const domain = arrayText[1].split(" ")[0];

//     await page.locator("#username").fill(domain);

//     console.log(await page.locator("#username").inputValue());
// });

// test.only('Client App Login', async ({ page }) => {


//     const productName = 'ZARA COAT 3';
//     const email = "anshika@gmail.com";
//     await page.goto('https://rahulshettyacademy.com/client/');

//     const products = page.locator(".card-body");

//     await page.locator("#userEmail").fill(email);
//     await page.locator("#userPassword").fill("Iamking@000");
//     await page.locator("[value='Login']").click();
//     await page.waitForLoadState('networkidle');
//     await page.locator(".card-body b").first().waitFor();
//     const titles = await page.locator(".card-body b").allTextContents();

//     console.log(titles);

//     const count = await products.count();

//     for (let i = 0; i < count; ++i) {
//         if (await products.nth(i).locator("b").textContent() === productName) {
//             await products.nth(i).locator("text = Add To Cart").click();
//             break;
//         }

//     }

//     await page.locator("[routerlink*='cart']").click();
//     await page.locator("div li").first().waitFor();
//     const bool = await page.locator("h3:has-text('ZARA COAT 3')").isVisible();
//     expect(bool).toBeTruthy();

//     await page.locator("text=Checkout").click();
//     await page.locator("[placeholder*='Country']").pressSequentially("ind", { delay: 150 });

//     const dropdown = page.locator(".ta-results");
//     await dropdown.waitFor();
//     const optionsCount = await dropdown.locator("button").count();

//     for (let i = 0; i < optionsCount; ++i) {
//       const text = await dropdown.locator("button").nth(i).textContent();
//       if (text === " India") {
//          await dropdown.locator("button").nth(i).click();
//          break;
//       }
//    }

//     expect(page.locator(".user__name [type='text']").first()).toHaveText(email);

//     // to add data
//     await page.locator(".action__submit").click();
//     await expect(page.locator(".hero-primary")).toHaveText(" Thankyou for the order. ");

//     const orderId = await page.locator(".em-spacer-1 .ng-star-inserted").textContent();
//     console.log(orderId);


//     await page.locator("button[routerlink*='myorders']").click();
//     await page.locator("tbody").waitFor();
//     const rows = await page.locator("tbody tr");


//     for (let i = 0; i < await rows.count(); ++i) {
//         const rowOrderId = await rows.nth(i).locator("th").textContent();
//         if (orderId.includes(rowOrderId)) {
//             await rows.nth(i).locator("button").first().click();
//             break;
//         }
//     }
//     const orderIdDetails = await page.locator(".col-text").textContent();
//     expect(orderId.includes(orderIdDetails)).toBeTruthy();

//     await page.pause();
// })