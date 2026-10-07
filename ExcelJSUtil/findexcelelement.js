const Exceljs = require('exceljs');

//async function writeExcel(searchtext,replaceText,change,filePath) {   //This is for change number in 3rd column

async function writeExcel(searchtext,replaceText,filePath) {
  const workbook = new Exceljs.Workbook();
  await workbook.xlsx.readFile(filePath);

  console.log('Sheets:', workbook.worksheets.map(ws => ws.name));
  const worksheet = workbook.getWorksheet(1);
  const output = await readExcel(worksheet,searchtext)
  readExcel(worksheet);
  //const cell = worksheet.getCell(output.row,output.column+change.colchange);//finding cell with 3rd column
  const cell = worksheet.getCell(output.row,output.column);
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
//writeExcel("Rabbit",350,{rowchange:0,colchange:2},"c:/Users/ashisshr/Documents/Playwright/ExcelJSUtil/Exceldownloadtest.xlsx");

writeExcel("Rabbit","Mango","c:/Users/ashisshr/Documents/Playwright/ExcelJSUtil/Exceldownloadtest.xlsx");