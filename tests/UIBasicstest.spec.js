//  const {test, expect} = require('@playwright/test');

// test('First Playwright test - Browser Context', async ({browser}) => {
// // if we need some cookies, plugins, ... in browser
// const context = await browser.newContext();
// const page = await context.newPage();
// await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
// await expect(page).toHaveTitle("LoginPage Practise | Rahul Shetty Academy");

// });


// test.only('Second Playwright test', async ({page}) => {
// await page.goto("https://google.com");
// console.log(await page.title());
// });


// test('Some Playwright test - Browser Context', async ({browser}) => {
// if we need some cookies, plugins, ... in browser
// const context = await browser.newContext();
// const page = await context.newPage();
// await page.goto("https://rahulshettyacademy.com/loginpagePractise/");

// const userNameInput = page.locator("#username");
// const signInBtn = page.locator("#signInBtn");
// const cardTitles = page.locator(".card-body a");

// await userNameInput.fill("rahulshetty");
// await page.locator("[type='password']").fill("learning");
// await signInBtn.click();

// console.log(await page.locator("[style*='block']").textContent());

// const actualElement = await page.locator("[style*='block']");
// await expect(actualElement).toContainText("Incorrect");

// // clear field
// await userNameInput.fill("");
// await userNameInput.fill("rahulshettyacademy");

// await signInBtn.click();

// console.log(await page.locator(".card-body a").first().textContent());
// // console.log(await page.locator(".card-body a").nth(0).textContent());
// // console.log(await page.locator(".card-body a").last().textContent());

// const allTitles = await cardTitles.allTextContents();
// console.log(allTitles);

// });

// test('Second Playwright test', async ({page}) => {
// await page.goto("https://google.com");
// console.log(await page.title());
// await expect(page).toHaveTitle("Google");
// });
