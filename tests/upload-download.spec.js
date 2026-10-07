const Exceljs = require('exceljs');    //Add dependency in package.json then run npm install on project level
const {test,expect}= require('@playwright/test');
const path = require('path');

async function writeExcel(searchtext,replaceText,change,filePath) {   //This is for change number in 3rd column


  const workbook = new Exceljs.Workbook();
  await workbook.xlsx.readFile(filePath);

  console.log('Sheets:', workbook.worksheets.map(ws => ws.name));
  const worksheet = workbook.getWorksheet(1);
  const output = await readExcel(worksheet,searchtext)
  readExcel(worksheet);
  const cell = worksheet.getCell(output.row,output.column+change.colchange);//finding cell with 3rd column
  cell.value = replaceText;
  await workbook.xlsx.writeFile(filePath);
}

async function readExcel(worksheet, searchText) {
  const output = { row:1, column:1 };
  worksheet.eachRow((row, rowNumber) => {
    console.log(`Row ${rowNumber}`);
    row.eachCell((cell, colNumber) => {
        console.log(cell.value);
      if (cell.value === searchText)
      {
       output.row= rowNumber;
        output.column=colNumber;
      }
    });
  });
  return output;
}
//this will update 3rd column with new price

test('upload download excel validation', async ({ page }) => {

  const textsearch = "Mango";
  const updatedPrice = '350';
await page.goto('https://rahulshettyacademy.com/upload-download-test/index.html');
const downloadPromise = page.waitForEvent('download');
await page.getByRole('button',{name:'Download'}).click();
const download = await downloadPromise;
const filePath = path.join(process.cwd(), 'download.xlsx');
await download.saveAs(filePath);
await console.log(filePath);
await writeExcel(textsearch,updatedPrice,{rowchange:0,colchange:2},filePath);
await page.locator("#fileinput").click();
//setInputfile method when your component input type is file
await page.locator("#fileinput").setInputFiles(filePath);
const textlocation = page.getByText(textsearch);
const ROW =  page.getByRole('row', { has: textlocation });
await expect(ROW.getByRole('cell').nth(3)).toContainText(updatedPrice);
});

