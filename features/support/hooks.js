const playwright = require('@playwright/test');
const { Before, After, BeforeStep, AfterStep } = require('@cucumber/cucumber');
const { POManager } = require('../../pageobjects/POManager');

// before each test
// Before({ tags: "@test" }, async function () {
    Before(async function () {
        const browser = await playwright.chromium.launch({
            headless: false
        });
        const context = await browser.newContext();
        const page = await context.newPage();


        this.poManager = new POManager(page);

    });

    // before each step
    BeforeStep(function () {

    });

    // after each step
    AfterStep(async function ({ result }) {
        if (result.status === Status.FAILED) {
            await this.pag.screenshot({ path: 'screenshot1.png' });
        }
    });


    After(function () {
        console.log("Last step");
    })