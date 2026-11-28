/**
 * Google Apps Script nhận lead từ form trên web Legacy 89, ghi vào Google Sheet.
 * Cách cài đặt: xem hướng dẫn trong README.md cùng thư mục này.
 */

const SHEET_NAME = "Leads";

function doPost(e) {
  const sheet = getOrCreateSheet();
  const data = JSON.parse(e.postData.contents);

  sheet.appendRow([
    new Date(),
    data.name || "",
    data.phone || "",
    data.productType || "",
    data.sourcePage || "",
  ]);

  return ContentService
    .createTextOutput(JSON.stringify({ result: "success" }))
    .setMimeType(ContentService.MimeType.JSON);
}

function getOrCreateSheet() {
  const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = spreadsheet.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = spreadsheet.insertSheet(SHEET_NAME);
    sheet.appendRow(["Thời gian", "Họ và tên", "Số điện thoại", "Loại nhà quan tâm", "Trang nguồn"]);
  }
  return sheet;
}
