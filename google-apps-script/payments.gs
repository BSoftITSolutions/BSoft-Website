/**
 * BSoft — Payments handler (Google Apps Script)
 * Backs the multi-step PaymentButton on the website.
 *
 * Actions (POSTed as JSON):
 *   { action: 'create', refId, name, email, phone, college, degree, stream,
 *     projectTitle, proposedAmount, purpose, upiName }   -> writes a "Pending" row
 *   { action: 'update', refId, amountPaid, utr, fileName, mimeType, fileData }
 *                                                         -> saves screenshot + fills the row
 *
 * Email: when you manually type "Verified" in the Status column, onPaymentSheetEdit
 * emails the customer and stamps "Email Sent" (set the trigger up once — see README note).
 */

// ===== CONFIG =====
const FOLDER_ID = '1jLw_pPbugJHFmnB_n0tCJP3RIVHFc8_s';                 // Drive folder for screenshots
const SPREADSHEET_ID = '1It3AShPezMRLILsUtIujicl3bHpKDsOYxzuZDKtlwgQ'; // payments spreadsheet
const SHEET_NAME = 'Payments';
const COMPANY_NAME = 'BSoft IT Solutions';
const COMPANY_EMAIL = 'bsoftitsolutions@gmail.com';

// Column order lives here once. Reorder freely — everything references by name.
const COL = {
  refId: 'Reference ID',
  timestamp: 'Timestamp',
  name: 'Name',
  email: 'Email',
  phone: 'Phone',
  college: 'College/Institution',
  degree: 'Degree',
  stream: 'Stream',
  projectTitle: 'Project Title',
  proposedAmount: 'Proposed Amount',
  amountPaid: 'Amount Paid',
  purpose: 'Purpose',
  upiName: 'UPI Name',
  utr: 'UTR',
  screenshot: 'Screenshot',
  status: 'Status',
  emailSent: 'Email Sent',
};
const HEADERS = Object.keys(COL).map(function (k) { return COL[k]; });

function getSheet_() {
  var ss = SpreadsheetApp.openById(SPREADSHEET_ID);
  var sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) sheet = ss.insertSheet(SHEET_NAME);
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    sheet.setFrozenRows(1);
  }
  return sheet;
}

/**
 * Run this ONCE from the editor (select setupPaymentsSheet -> Run, authorize) to
 * create the "Payments" tab with headers immediately, without waiting for a submission.
 */
function setupPaymentsSheet() {
  var sheet = getSheet_();
  Logger.log('Payments tab ready with ' + HEADERS.length + ' columns.');
  return 'Payments tab ready with ' + HEADERS.length + ' columns.';
}

function headerIndex_(sheet, headerName) {
  var headers = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0];
  return headers.indexOf(headerName); // 0-based, -1 if missing
}

function findRowByRef_(sheet, refId) {
  var idx = headerIndex_(sheet, COL.refId);
  if (idx < 0) return -1;
  var last = sheet.getLastRow();
  if (last < 2) return -1;
  var values = sheet.getRange(2, idx + 1, last - 1, 1).getValues();
  for (var i = 0; i < values.length; i++) {
    if (String(values[i][0]) === String(refId)) return i + 2; // sheet row number
  }
  return -1;
}

function doPost(e) {
  try {
    var data = JSON.parse(e.postData.contents);
    if (data.action === 'update') return handleUpdate_(data);
    return handleCreate_(data); // default / 'create'
  } catch (err) {
    return json_({ result: 'error', message: String(err) });
  }
}

function handleCreate_(data) {
  var sheet = getSheet_();
  var rowByName = {};
  rowByName[COL.refId] = data.refId || '';
  rowByName[COL.timestamp] = new Date();
  rowByName[COL.name] = data.name || '';
  rowByName[COL.email] = data.email || '';
  rowByName[COL.phone] = data.phone || '';
  rowByName[COL.college] = data.college || '';
  rowByName[COL.degree] = data.degree || '';
  rowByName[COL.stream] = data.stream || '';
  rowByName[COL.projectTitle] = data.projectTitle || '';
  rowByName[COL.proposedAmount] = data.proposedAmount || '';
  rowByName[COL.amountPaid] = '';
  rowByName[COL.purpose] = data.purpose || '';
  rowByName[COL.upiName] = data.upiName || '';
  rowByName[COL.utr] = '';
  rowByName[COL.screenshot] = '';
  rowByName[COL.status] = 'Pending';
  rowByName[COL.emailSent] = '';

  var row = HEADERS.map(function (h) { return rowByName[h] !== undefined ? rowByName[h] : ''; });
  sheet.appendRow(row);
  return json_({ result: 'success', refId: data.refId });
}

function handleUpdate_(data) {
  var sheet = getSheet_();
  var rowNum = findRowByRef_(sheet, data.refId);

  // Save the screenshot to Drive
  var fileUrl = '';
  if (data.fileData) {
    var bytes = Utilities.base64Decode(data.fileData);
    var stamp = Utilities.formatDate(new Date(), Session.getScriptTimeZone(), 'yyyyMMdd_HHmmss');
    var safe = String(data.refId || 'payment').replace(/[^a-z0-9\-]/gi, '_');
    var ext = (data.fileName && data.fileName.split('.').pop()) || 'png';
    var blob = Utilities.newBlob(bytes, data.mimeType || 'image/png', stamp + '_' + safe + '.' + ext);
    fileUrl = DriveApp.getFolderById(FOLDER_ID).createFile(blob).getUrl();
  }

  if (rowNum < 0) {
    // No pending row found (e.g. create call was lost) — append a fresh row so nothing is missed.
    var sheet2 = getSheet_();
    var r = {};
    r[COL.refId] = data.refId || '';
    r[COL.timestamp] = new Date();
    r[COL.amountPaid] = data.amountPaid || '';
    r[COL.utr] = data.utr || '';
    r[COL.screenshot] = fileUrl;
    r[COL.status] = 'Awaiting verification';
    var newRow = HEADERS.map(function (h) { return r[h] !== undefined ? r[h] : ''; });
    sheet2.appendRow(newRow);
    return json_({ result: 'success', appended: true, fileUrl: fileUrl });
  }

  setCell_(sheet, rowNum, COL.amountPaid, data.amountPaid || '');
  setCell_(sheet, rowNum, COL.utr, data.utr || '');
  setCell_(sheet, rowNum, COL.screenshot, fileUrl);
  setCell_(sheet, rowNum, COL.status, 'Awaiting verification');
  return json_({ result: 'success', row: rowNum, fileUrl: fileUrl });
}

function setCell_(sheet, rowNum, headerName, value) {
  var idx = headerIndex_(sheet, headerName);
  if (idx >= 0) sheet.getRange(rowNum, idx + 1).setValue(value);
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

function doGet() {
  return ContentService.createTextOutput('BSoft payments endpoint is live.');
}

/**
 * Verification-triggered email.
 * SET UP ONCE: Apps Script editor -> Triggers (clock icon) -> Add trigger ->
 *   function: onPaymentSheetEdit, event source: From spreadsheet, event type: On edit.
 * Authorize when prompted. (A simple onEdit(e) cannot send email — that's why this is
 * an installable trigger.)
 */
function onPaymentSheetEdit(e) {
  try {
    if (!e || !e.range) return;
    var sh = e.range.getSheet();
    if (sh.getName() !== SHEET_NAME) return;

    var headers = sh.getRange(1, 1, 1, sh.getLastColumn()).getValues()[0];
    var statusCol = headers.indexOf(COL.status) + 1;
    var emailSentCol = headers.indexOf(COL.emailSent) + 1;
    if (statusCol < 1) return;
    if (e.range.getColumn() !== statusCol) return;

    var val = String(e.value || '').trim().toLowerCase();
    if (val !== 'verified') return;

    var row = e.range.getRow();
    if (row === 1) return;

    if (emailSentCol >= 1 && sh.getRange(row, emailSentCol).getValue()) return; // already sent

    var values = sh.getRange(row, 1, 1, sh.getLastColumn()).getValues()[0];
    var rec = {};
    headers.forEach(function (h, i) { rec[h] = values[i]; });

    var to = rec[COL.email];
    if (!to) return;

    var mail = buildConfirmationEmail_(rec);
    MailApp.sendEmail({ to: to, subject: mail.subject, htmlBody: mail.body, name: COMPANY_NAME });

    if (emailSentCol >= 1) sh.getRange(row, emailSentCol).setValue(new Date());
  } catch (err) {
    // swallow — a trigger error shouldn't block editing the sheet
  }
}

/**
 * Plain default confirmation email. Replace the wording/HTML with your template.
 */
function buildConfirmationEmail_(rec) {
  var name = rec[COL.name] || 'there';
  var amount = rec[COL.amountPaid] || rec[COL.proposedAmount] || '';
  var project = rec[COL.projectTitle] || '';
  var ref = rec[COL.refId] || '';

  var subject = 'Payment Confirmed — ' + COMPANY_NAME;
  var body =
    '<div style="font-family:Arial,sans-serif;font-size:14px;color:#1e293b;">' +
    '<p>Hi ' + name + ',</p>' +
    '<p>We have <b>verified and confirmed</b> your payment' + (amount ? ' of <b>₹' + amount + '</b>' : '') + '.' +
    (project ? ' for <b>' + project + '</b>' : '') + '</p>' +
    '<p>Reference ID: <b>' + ref + '</b></p>' +
    '<p>Thank you for choosing ' + COMPANY_NAME + '. Our team will be in touch about the next steps.</p>' +
    '<p style="margin-top:20px;">Warm regards,<br/>' + COMPANY_NAME + '<br/>' + COMPANY_EMAIL + '</p>' +
    '</div>';
  return { subject: subject, body: body };
}
