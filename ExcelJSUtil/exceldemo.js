const Exceljs = require('exceljs');

async function excelTest() {
  const workbook = new Exceljs.Workbook();
  await workbook.xlsx.readFile('c:/Users/ashisshr/Documents/Playwright/ExcelJSUtil/Exceldownloadtest.xlsx');

  console.log('Sheets:', workbook.worksheets.map(ws => ws.name));
  const worksheet = workbook.getWorksheet(1);
  worksheet.eachRow((row, rowNumber) => {
    console.log(`Row ${rowNumber}`);
    row.eachCell((cell, colNumber) => {
      console.log(`Column ${colNumber}: ${cell.value}`);
    });
  });
}

excelTest();

