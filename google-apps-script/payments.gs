/**
 * BSoft — Payments handler (Google Apps Script)
 * Backs the multi-step PaymentButton with installment tracking + emails.
 *
 * POST actions:
 *   create  -> writes a "Pending" row (new project OR an installment on an existing Project ID)
 *   update  -> saves screenshot + this installment's Amount Paid to the row (by Reference ID)
 *
 * Emails (installable On-edit trigger — see setup note at the bottom):
 *   Status -> "Verified"         => payment-confirmation email (with Total/Paid/Balance)
 *   Project Status -> "Completed" => project-completion email
 */

// ===== CONFIG =====
var FOLDER_ID = '1jLw_pPbugJHFmnB_n0tCJP3RIVHFc8_s';
var SPREADSHEET_ID = '1It3AShPezMRLILsUtIujicl3bHpKDsOYxzuZDKtlwgQ';
var SHEET_NAME = 'Payments';
var COMPANY_NAME = 'BSoft IT Solutions';
var COMPANY_EMAIL = 'bsoftitsolutions@gmail.com';
var COMPANY_PHONE = '+91 7989653304';
var COMPANY_WEBSITE = 'https://dev-bsoft.vercel.app';

// Column order (edit here only).
var COL = {
  refId: 'Reference ID',
  projectId: 'Project ID',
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
  totalPaid: 'Total Paid',
  balance: 'Balance',
  purpose: 'Purpose',
  upiName: 'UPI Name',
  utr: 'UTR',
  screenshot: 'Screenshot',
  status: 'Status',
  emailSent: 'Email Sent',
  projectStatus: 'Project Status',
  completionEmailSent: 'Completion Email Sent'
};
var HEADERS = Object.keys(COL).map(function (k) { return COL[k]; });

// ---------- sheet helpers ----------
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
function setupPaymentsSheet() { getSheet_(); return 'Payments tab ready: ' + HEADERS.length + ' columns.'; }

function headers_(sheet) { return sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0]; }
function colIndex_(sheet, name) { return headers_(sheet).indexOf(name); } // 0-based
function setCell_(sheet, row, name, value) {
  var i = colIndex_(sheet, name);
  if (i >= 0) sheet.getRange(row, i + 1).setValue(value);
}
function findRowByRef_(sheet, refId) {
  var idx = colIndex_(sheet, COL.refId);
  if (idx < 0 || sheet.getLastRow() < 2) return -1;
  var vals = sheet.getRange(2, idx + 1, sheet.getLastRow() - 1, 1).getValues();
  for (var i = 0; i < vals.length; i++) if (String(vals[i][0]) === String(refId)) return i + 2;
  return -1;
}
function allRecords_(sheet) {
  var last = sheet.getLastRow();
  if (last < 2) return [];
  var hdr = headers_(sheet);
  var data = sheet.getRange(2, 1, last - 1, sheet.getLastColumn()).getValues();
  return data.map(function (r) {
    var o = {}; hdr.forEach(function (h, i) { o[h] = r[i]; }); return o;
  });
}

// ---------- installment math ----------
function num_(v) { var n = parseFloat(String(v).replace(/[^0-9.\-]/g, '')); return isNaN(n) ? 0 : n; }

function projectProposed_(sheet, projectId) {
  var recs = allRecords_(sheet);
  for (var i = 0; i < recs.length; i++) {
    if (String(recs[i][COL.projectId]) === String(projectId) && num_(recs[i][COL.proposedAmount]) > 0)
      return num_(recs[i][COL.proposedAmount]);
  }
  return 0;
}
function projectField_(sheet, projectId, field) {
  var recs = allRecords_(sheet);
  for (var i = 0; i < recs.length; i++) {
    if (String(recs[i][COL.projectId]) === String(projectId) && recs[i][field]) return recs[i][field];
  }
  return '';
}
// Sum Amount Paid across VERIFIED rows for this project (includes the row just verified).
function projectVerifiedPaid_(sheet, projectId) {
  var recs = allRecords_(sheet), sum = 0;
  for (var i = 0; i < recs.length; i++) {
    if (String(recs[i][COL.projectId]) === String(projectId) &&
        String(recs[i][COL.status]).trim().toLowerCase() === 'verified')
      sum += num_(recs[i][COL.amountPaid]);
  }
  return sum;
}

// ---------- POST ----------
function doPost(e) {
  try {
    var d = JSON.parse(e.postData.contents);
    return d.action === 'update' ? handleUpdate_(d) : handleCreate_(d);
  } catch (err) {
    return json_({ result: 'error', message: String(err) });
  }
}

function handleCreate_(data) {
  var sheet = getSheet_();
  var r = {};
  r[COL.refId] = data.refId || '';
  r[COL.projectId] = data.projectId || '';
  r[COL.timestamp] = new Date();
  r[COL.name] = data.name || '';
  r[COL.email] = data.email || '';
  r[COL.phone] = data.phone || '';
  r[COL.college] = data.college || '';
  r[COL.degree] = data.degree || '';
  r[COL.stream] = data.stream || '';
  r[COL.projectTitle] = data.projectTitle || '';
  r[COL.proposedAmount] = data.proposedAmount || '';
  r[COL.purpose] = data.purpose || '';
  r[COL.upiName] = data.upiName || '';
  r[COL.status] = 'Pending';
  var row = HEADERS.map(function (h) { return r[h] !== undefined ? r[h] : ''; });
  sheet.appendRow(row);
  return json_({ result: 'success', refId: data.refId, projectId: data.projectId });
}

function handleUpdate_(data) {
  var sheet = getSheet_();
  var rowNum = findRowByRef_(sheet, data.refId);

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
    var r = {};
    r[COL.refId] = data.refId || '';
    r[COL.timestamp] = new Date();
    r[COL.amountPaid] = data.amountPaid || '';
    r[COL.utr] = data.utr || '';
    r[COL.screenshot] = fileUrl;
    r[COL.status] = 'Awaiting verification';
    sheet.appendRow(HEADERS.map(function (h) { return r[h] !== undefined ? r[h] : ''; }));
    return json_({ result: 'success', appended: true, fileUrl: fileUrl });
  }

  setCell_(sheet, rowNum, COL.amountPaid, data.amountPaid || '');
  setCell_(sheet, rowNum, COL.utr, data.utr || '');
  setCell_(sheet, rowNum, COL.screenshot, fileUrl);
  setCell_(sheet, rowNum, COL.status, 'Awaiting verification');
  return json_({ result: 'success', row: rowNum, fileUrl: fileUrl });
}

function json_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
function projectExists_(sheet, pid) {
  var recs = allRecords_(sheet);
  for (var i = 0; i < recs.length; i++) if (String(recs[i][COL.projectId]) === String(pid)) return true;
  return false;
}

// GET ?projectId=XXX -> JSON lookup used by the form to validate the ID and show the balance.
function doGet(e) {
  var pid = e && e.parameter && e.parameter.projectId;
  if (!pid) return ContentService.createTextOutput('BSoft payments endpoint is live.');
  var email = String((e.parameter && e.parameter.email) || '').trim().toLowerCase();
  var sheet = getSheet_();
  // Require BOTH the Project ID and its registered email to match — a wrong-but-real ID
  // won't also match the caller's email, and no data leaks for a mismatched lookup.
  var projEmail = String(projectField_(sheet, pid, COL.email) || '').trim().toLowerCase();
  if (!projectExists_(sheet, pid) || !email || email !== projEmail) return json_({ found: false });
  var proposed = projectProposed_(sheet, pid);
  var totalPaid = projectVerifiedPaid_(sheet, pid);
  return json_({
    found: true,
    projectId: pid,
    name: projectField_(sheet, pid, COL.name),
    projectTitle: projectField_(sheet, pid, COL.projectTitle),
    proposed: proposed,
    totalPaid: totalPaid,
    balance: Math.max(proposed - totalPaid, 0)
  });
}

// ---------- On-edit trigger (installable) ----------
// SET UP ONCE from a standalone script by running createEditTrigger() below.
function onPaymentSheetEdit(e) {
  try {
    if (!e || !e.range) return;
    var sh = e.range.getSheet();
    if (sh.getName() !== SHEET_NAME) return;

    var hdr = headers_(sh);
    var editedCol = e.range.getColumn();
    var row = e.range.getRow();
    if (row === 1) return;
    var val = String(e.value || '').trim().toLowerCase();

    // --- Payment verified ---
    if (editedCol === hdr.indexOf(COL.status) + 1 && val === 'verified') {
      var emailSentCol = hdr.indexOf(COL.emailSent) + 1;
      if (emailSentCol >= 1 && sh.getRange(row, emailSentCol).getValue()) return;

      var vals = sh.getRange(row, 1, 1, sh.getLastColumn()).getValues()[0];
      var rec = {}; hdr.forEach(function (h, i) { rec[h] = vals[i]; });

      var projectId = rec[COL.projectId];
      var proposed = projectId ? projectProposed_(sh, projectId) : num_(rec[COL.proposedAmount]);
      var totalPaid = projectId ? projectVerifiedPaid_(sh, projectId) : num_(rec[COL.amountPaid]);
      var balance = Math.max(proposed - totalPaid, 0);

      setCell_(sh, row, COL.totalPaid, totalPaid);
      setCell_(sh, row, COL.balance, balance);

      var to = rec[COL.email] || (projectId ? projectField_(sh, projectId, COL.email) : '');
      if (!to) return;
      // fill in name/proposed from the project's first row if this installment row is sparse
      if (!rec[COL.name] && projectId) rec[COL.name] = projectField_(sh, projectId, COL.name);
      if (!rec[COL.projectTitle] && projectId) rec[COL.projectTitle] = projectField_(sh, projectId, COL.projectTitle);

      var mail = buildConfirmationEmail_(rec, { proposed: proposed, totalPaid: totalPaid, balance: balance, thisPayment: num_(rec[COL.amountPaid]) });
      MailApp.sendEmail({ to: to, subject: mail.subject, htmlBody: mail.body, name: COMPANY_NAME });
      if (emailSentCol >= 1) sh.getRange(row, emailSentCol).setValue(new Date());
      return;
    }

    // --- Project completed ---
    if (editedCol === hdr.indexOf(COL.projectStatus) + 1 && val === 'completed') {
      var doneCol = hdr.indexOf(COL.completionEmailSent) + 1;
      if (doneCol >= 1 && sh.getRange(row, doneCol).getValue()) return;

      var v2 = sh.getRange(row, 1, 1, sh.getLastColumn()).getValues()[0];
      var rec2 = {}; hdr.forEach(function (h, i) { rec2[h] = v2[i]; });
      var pid = rec2[COL.projectId];
      var to2 = rec2[COL.email] || (pid ? projectField_(sh, pid, COL.email) : '');
      if (!to2) return;
      if (!rec2[COL.name] && pid) rec2[COL.name] = projectField_(sh, pid, COL.name);
      if (!rec2[COL.projectTitle] && pid) rec2[COL.projectTitle] = projectField_(sh, pid, COL.projectTitle);

      var mail2 = buildCompletionEmail_(rec2);
      MailApp.sendEmail({ to: to2, subject: mail2.subject, htmlBody: mail2.body, name: COMPANY_NAME });
      if (doneCol >= 1) sh.getRange(row, doneCol).setValue(new Date());
      return;
    }
  } catch (err) { /* never block sheet editing */ }
}

/** Run ONCE from the editor to install the on-edit trigger (works from a standalone script). */
function createEditTrigger() {
  ScriptApp.getProjectTriggers().forEach(function (t) {
    if (t.getHandlerFunction() === 'onPaymentSheetEdit') ScriptApp.deleteTrigger(t);
  });
  ScriptApp.newTrigger('onPaymentSheetEdit').forSpreadsheet(SPREADSHEET_ID).onEdit().create();
  Logger.log('On-edit trigger created.');
}

// ---------- email templates ----------
function esc_(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
function money_(n) { return '&#8377;' + Number(num_(n)).toLocaleString('en-IN'); }

function row_(label, value) {
  if (value === '' || value === null || value === undefined) return '';
  return '<tr><td style="padding:9px 16px;color:#64748b;font-size:13px;border-bottom:1px solid #f1f5f9;">' + label +
    '</td><td style="padding:9px 16px;color:#0f172a;font-size:13px;font-weight:600;text-align:right;border-bottom:1px solid #f1f5f9;">' + value + '</td></tr>';
}

function shell_(innerHtml) {
  return '<div style="margin:0;padding:0;background:#eef2f7;">' +
    '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#eef2f7;padding:24px 0;font-family:Arial,Helvetica,sans-serif;"><tr><td align="center">' +
    '<table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background:#ffffff;border-radius:14px;overflow:hidden;">' +
    '<tr><td style="background:#2563eb;padding:26px 32px;text-align:center;">' +
    '<div style="color:#ffffff;font-size:22px;font-weight:bold;">' + COMPANY_NAME + '</div>' +
    '<div style="color:#dbeafe;font-size:13px;margin-top:4px;">Your Idea Our Implementation</div></td></tr>' +
    innerHtml +
    '<tr><td style="background:#0F253A;padding:22px 32px;text-align:center;">' +
    '<div style="color:#ffffff;font-size:14px;font-weight:bold;">' + COMPANY_NAME + '</div>' +
    '<div style="color:#94a3b8;font-size:12px;margin-top:6px;">' + COMPANY_EMAIL + ' &bull; ' + COMPANY_PHONE + '</div>' +
    '<div style="color:#5b6b7d;font-size:11px;margin-top:12px;">&copy; ' + new Date().getFullYear() + ' ' + COMPANY_NAME + '. All rights reserved.</div>' +
    '</td></tr></table></td></tr></table></div>';
}

function buildConfirmationEmail_(rec, t) {
  var pct = t.proposed > 0 ? Math.min(Math.round((t.totalPaid / t.proposed) * 100), 100) : 0;
  var name = esc_(rec[COL.name] || 'there');

  var summary =
    '<tr><td style="padding:22px 32px 6px 32px;"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f0f7ff;border:1px solid #cfe2ff;border-radius:10px;"><tr><td style="padding:18px 20px;">' +
    '<table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr>' +
    '<td style="text-align:center;padding:6px;"><div style="color:#64748b;font-size:11px;">TOTAL (PROPOSED)</div><div style="color:#0f172a;font-size:18px;font-weight:bold;">' + money_(t.proposed) + '</div></td>' +
    '<td style="text-align:center;padding:6px;border-left:1px solid #cfe2ff;border-right:1px solid #cfe2ff;"><div style="color:#64748b;font-size:11px;">PAID SO FAR</div><div style="color:#16a34a;font-size:18px;font-weight:bold;">' + money_(t.totalPaid) + '</div></td>' +
    '<td style="text-align:center;padding:6px;"><div style="color:#64748b;font-size:11px;">BALANCE LEFT</div><div style="color:#dc2626;font-size:18px;font-weight:bold;">' + money_(t.balance) + '</div></td>' +
    '</tr></table>' +
    '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin-top:14px;background:#dbeafe;border-radius:8px;"><tr>' +
    '<td width="' + pct + '%" style="background:#2563eb;height:10px;border-radius:8px 0 0 8px;font-size:0;line-height:0;">&nbsp;</td>' +
    '<td width="' + (100 - pct) + '%" style="font-size:0;line-height:0;">&nbsp;</td></tr></table>' +
    '<div style="text-align:center;color:#475569;font-size:12px;margin-top:8px;">This payment: <b style="color:#2563eb;">' + money_(t.thisPayment) + '</b> &nbsp;&bull;&nbsp; ' + pct + '% complete</div>' +
    '</td></tr></table></td></tr>';

  var details =
    '<tr><td style="padding:16px 32px 8px 32px;"><div style="color:#334155;font-size:13px;font-weight:bold;margin-bottom:8px;">Payment details</div>' +
    '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border:1px solid #e2e8f0;border-radius:8px;">' +
    row_('Project ID', esc_(rec[COL.projectId])) +
    row_('Reference ID', esc_(rec[COL.refId])) +
    row_('Name', esc_(rec[COL.name])) +
    row_('Email', esc_(rec[COL.email])) +
    row_('Phone', esc_(rec[COL.phone])) +
    row_('College', esc_(rec[COL.college])) +
    row_('Degree', esc_(rec[COL.degree])) +
    row_('Stream', esc_(rec[COL.stream])) +
    row_('Project Title', esc_(rec[COL.projectTitle])) +
    row_('Purpose', esc_(rec[COL.purpose])) +
    row_('UPI Name', esc_(rec[COL.upiName])) +
    '</table></td></tr>';

  var body =
    '<tr><td style="padding:30px 32px 6px 32px;text-align:center;">' +
    '<div style="width:60px;height:60px;line-height:60px;border-radius:50%;background:#dcfce7;color:#16a34a;font-size:32px;margin:0 auto;">&#10003;</div>' +
    '<h1 style="margin:16px 0 4px 0;color:#0f172a;font-size:22px;">Payment Confirmed</h1>' +
    '<p style="margin:0;color:#64748b;font-size:14px;">Hi ' + name + ', we\'ve verified your payment. Thank you!</p></td></tr>' +
    summary + details +
    '<tr><td style="padding:18px 32px;"><p style="color:#334155;font-size:13px;line-height:1.6;margin:0;">' +
    (t.balance > 0 ? 'Keep your <b>Project ID</b> for your next installment. ' : 'Your project is now fully paid. ') +
    'Our team will reach out about the next steps. Questions? Just reply to this email.</p></td></tr>' +
    '<tr><td style="padding:0 32px 26px 32px;text-align:center;"><a href="' + COMPANY_WEBSITE + '" style="display:inline-block;background:#2563eb;color:#ffffff;text-decoration:none;font-size:14px;font-weight:bold;padding:12px 30px;border-radius:8px;">Visit our website</a></td></tr>';

  return { subject: 'Payment Confirmed — ' + COMPANY_NAME + (rec[COL.refId] ? ' (' + rec[COL.refId] + ')' : ''), body: shell_(body) };
}

function buildCompletionEmail_(rec) {
  var name = esc_(rec[COL.name] || 'there');
  var project = esc_(rec[COL.projectTitle] || 'your project');
  var body =
    '<tr><td style="padding:30px 32px 6px 32px;text-align:center;">' +
    '<div style="width:60px;height:60px;line-height:60px;border-radius:50%;background:#e0edff;color:#2563eb;font-size:30px;margin:0 auto;">&#127881;</div>' +
    '<h1 style="margin:16px 0 4px 0;color:#0f172a;font-size:22px;">Project Completed</h1>' +
    '<p style="margin:0;color:#64748b;font-size:14px;">Congratulations, ' + name + '!</p></td></tr>' +
    '<tr><td style="padding:18px 32px;"><p style="color:#334155;font-size:14px;line-height:1.7;margin:0 0 14px 0;">We\'re happy to let you know that <b>' + project + '</b> has been <b>successfully completed</b>. ' +
    'It has been a pleasure working with you.</p>' +
    '<p style="color:#334155;font-size:14px;line-height:1.7;margin:0;">If you need any revisions, documentation, or a future project, we\'re just a message away. We\'d also love your feedback!</p></td></tr>' +
    (rec[COL.projectId] ? '<tr><td style="padding:0 32px 8px 32px;"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border:1px solid #e2e8f0;border-radius:8px;">' + row_('Project ID', esc_(rec[COL.projectId])) + row_('Project Title', esc_(rec[COL.projectTitle])) + '</table></td></tr>' : '') +
    '<tr><td style="padding:14px 32px 26px 32px;text-align:center;"><a href="' + COMPANY_WEBSITE + '" style="display:inline-block;background:#2563eb;color:#ffffff;text-decoration:none;font-size:14px;font-weight:bold;padding:12px 30px;border-radius:8px;">Start a new project</a></td></tr>';
  return { subject: '🎉 Project Completed — ' + COMPANY_NAME, body: shell_(body) };
}
