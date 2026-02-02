import { test as baseTest, TestDetails } from '@playwright/test';


interface TestDataForOrder {
    username: string;
    password: string;
    productName: string;
}


export const customTest = baseTest.extend<{ testDataForOrder: TestDataForOrder }>(
    {
        testDataForOrder: {
            username: "test@stampli.com",
            password: "smth",
            productName: "test product"
        }
    }
)