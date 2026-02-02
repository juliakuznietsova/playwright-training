const ExcelJS = require('exceljs');
const { test, expect } = require('@playwright/test');


async function writeExcelTest(searchText, replaceText, change, filePath) {



    const workbook = new ExcelJS.Workbook();
    await workbook.xlsx.readFile(filePath);
    const worksheet = workbook.getWorksheet('Sheet1');

    const output = await readExcel(worksheet, searchText);

    const cell = worksheet.getCell(output.row + change.rowChange, output.column + change.colChange);
    cell.value = replaceText;

    await workbook.xlsx.writeFilefilePath(filePath);
}


async function readExcel(worksheet, searchText) {
    let output = { row: -1, column: -1 };
    worksheet.eachRow((row, rowNumber) => {
        row.eachCell((cell, colNumber) => {
            if (cell.value === searchText) {
                output.row = rowNumber;
                output.column = colNumber;
            }

        })
    })

    return output;
}


test('Upload download excel validation', async ({ page }) => {
    const textSearch = 'Mango';
    const updateValue = '350';

    await page.goto("https://rahulshettyacademy.com/upload-download-test/index.html");
    const downloadPromise = page.waitForEvent('download');
    await page.getByRole('button', { name: 'Download' }).click();
    // wait when event /promise complete
    await downloadPromise;

    writeExcelTest(textSearch, 350, { rowChange: 0, colChange: 2 }, "/Users/xxcvb/xff/download.xlsx");

    await page.locator("#fileinput").click();
    // this selector page.locator("#fileinput") should have type = "file"
    await page.locator("fileinput").setInputFiles("/Users/xxcvb/xff/download.xlsx");

    const textLocator = page.getByText(textSearch);
    const desiredRow = await page.getByRole('row').filter({ has: textLocator });

    await expect(desiredRow.locator("#cell-4-undefined")).toContainText(updateValue);

})