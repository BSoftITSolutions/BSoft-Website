/**
 * BSoft — Payments handler (Google Apps Script)
 *
 * Tabs:
 *   "Payments" — raw transaction log (one row per payment). Installment rows are
 *                auto-filled from the project, and Total Paid / Balance form a
 *                running ledger across a project's VERIFIED payments.
 *   "Projects" — one consolidated row per Project ID (current Total Paid / Balance /
 *                installment count). Mark a project "Completed" here to email the customer.
 *
 * POST: create / update.   GET: ?projectId=&email=  -> lookup (ID + email must match).
 * Emails: Payments Status -> "Verified"  => payment confirmation (with balance)
 *         Projects Project Status -> "Completed" => completion email
 *
 * FIRST-TIME SETUP: run setupSheets() once, then run createEditTrigger() once.
 */

// ===== CONFIG =====
var FOLDER_ID = '1jLw_pPbugJHFmnB_n0tCJP3RIVHFc8_s';
var SPREADSHEET_ID = '1It3AShPezMRLILsUtIujicl3bHpKDsOYxzuZDKtlwgQ';
var SHEET_NAME = 'Payments';
var PROJECTS_SHEET = 'Projects';
var COMPANY_NAME = 'BSoft IT Solutions';
var COMPANY_EMAIL = 'bsoftitsolutions@gmail.com';
var COMPANY_PHONE = '+91 7989653304';
var COMPANY_WEBSITE = 'https://dev-bsoft.vercel.app';

var STATUS_OPTIONS = ['Pending', 'Awaiting verification', 'Verified', 'Rejected'];
var PROJECT_STATUS_OPTIONS = ['In Progress', 'Completed'];

var COL = {
  refId: 'Reference ID', projectId: 'Project ID', timestamp: 'Timestamp',
  name: 'Name', email: 'Email', phone: 'Phone', college: 'College/Institution',
  degree: 'Degree', stream: 'Stream', projectTitle: 'Project Title',
  proposedAmount: 'Proposed Amount', amountPaid: 'Amount Paid',
  totalPaid: 'Total Paid', balance: 'Balance', purpose: 'Purpose',
  upiName: 'UPI Name', utr: 'UTR', screenshot: 'Screenshot',
  status: 'Status', emailSent: 'Email Sent'
};
var HEADERS = Object.keys(COL).map(function (k) { return COL[k]; });

var PCOL = {
  projectId: 'Project ID', name: 'Name', email: 'Email', projectTitle: 'Project Title',
  proposed: 'Proposed Amount', totalPaid: 'Total Paid', balance: 'Balance',
  installments: 'Installments', projectStatus: 'Project Status', completionEmailSent: 'Completion Email Sent'
};
var PHEADERS = Object.keys(PCOL).map(function (k) { return PCOL[k]; });

// ---------- generic sheet helpers ----------
function getSheet_() {
  var ss = SpreadsheetApp.openById(SPREADSHEET_ID);
  var sh = ss.getSheetByName(SHEET_NAME);
  if (!sh) sh = ss.insertSheet(SHEET_NAME);
  if (sh.getLastRow() === 0) { sh.appendRow(HEADERS); sh.setFrozenRows(1); }
  return sh;
}
function getProjectsSheet_() {
  var ss = SpreadsheetApp.openById(SPREADSHEET_ID);
  var sh = ss.getSheetByName(PROJECTS_SHEET);
  if (!sh) sh = ss.insertSheet(PROJECTS_SHEET);
  if (sh.getLastRow() === 0) { sh.appendRow(PHEADERS); sh.setFrozenRows(1); }
  return sh;
}
function headers_(sheet) { return sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0]; }
function colIndex_(sheet, name) { return headers_(sheet).indexOf(name); }
function setCell_(sheet, row, name, value) { var i = colIndex_(sheet, name); if (i >= 0) sheet.getRange(row, i + 1).setValue(value); }
function findRowByValue_(sheet, name, value) {
  var idx = colIndex_(sheet, name);
  if (idx < 0 || sheet.getLastRow() < 2) return -1;
  var vals = sheet.getRange(2, idx + 1, sheet.getLastRow() - 1, 1).getValues();
  for (var i = 0; i < vals.length; i++) if (String(vals[i][0]) === String(value)) return i + 2;
  return -1;
}
function allRecords_(sheet) {
  var last = sheet.getLastRow();
  if (last < 2) return [];
  var hdr = headers_(sheet);
  return sheet.getRange(2, 1, last - 1, sheet.getLastColumn()).getValues().map(function (r) {
    var o = {}; hdr.forEach(function (h, i) { o[h] = r[i]; }); return o;
  });
}
function num_(v) { var n = parseFloat(String(v).replace(/[^0-9.\-]/g, '')); return isNaN(n) ? 0 : n; }

// ---------- project queries ----------
function projectExists_(sheet, pid) {
  return allRecords_(sheet).some(function (r) { return String(r[COL.projectId]) === String(pid); });
}
function projectProposed_(sheet, pid) {
  var recs = allRecords_(sheet);
  for (var i = 0; i < recs.length; i++)
    if (String(recs[i][COL.projectId]) === String(pid) && num_(recs[i][COL.proposedAmount]) > 0) return num_(recs[i][COL.proposedAmount]);
  return 0;
}
function projectField_(sheet, pid, field) {
  var recs = allRecords_(sheet);
  for (var i = 0; i < recs.length; i++)
    if (String(recs[i][COL.projectId]) === String(pid) && recs[i][field]) return recs[i][field];
  return '';
}
function projectVerifiedPaid_(sheet, pid) {
  var recs = allRecords_(sheet), s = 0;
  for (var i = 0; i < recs.length; i++)
    if (String(recs[i][COL.projectId]) === String(pid) && String(recs[i][COL.status]).trim().toLowerCase() === 'verified') s += num_(recs[i][COL.amountPaid]);
  return s;
}
function countVerified_(sheet, pid) {
  var recs = allRecords_(sheet), c = 0;
  for (var i = 0; i < recs.length; i++)
    if (String(recs[i][COL.projectId]) === String(pid) && String(recs[i][COL.status]).trim().toLowerCase() === 'verified') c++;
  return c;
}

// Recompute the running Total Paid / Balance across a project's verified rows (time order).
function rebuildLedger_(sheet, pid) {
  var proposed = projectProposed_(sheet, pid);
  var hdr = headers_(sheet);
  var pI = hdr.indexOf(COL.projectId), sI = hdr.indexOf(COL.status), aI = hdr.indexOf(COL.amountPaid),
      tI = hdr.indexOf(COL.timestamp), tpI = hdr.indexOf(COL.totalPaid), bI = hdr.indexOf(COL.balance);
  var last = sheet.getLastRow(); var rows = [];
  if (last >= 2) {
    var data = sheet.getRange(2, 1, last - 1, sheet.getLastColumn()).getValues();
    for (var i = 0; i < data.length; i++)
      if (String(data[i][pI]) === String(pid) && String(data[i][sI]).trim().toLowerCase() === 'verified')
        rows.push({ rowNum: i + 2, amt: num_(data[i][aI]), ts: data[i][tI] });
  }
  rows.sort(function (a, b) { return new Date(a.ts) - new Date(b.ts); });
  var cum = 0;
  rows.forEach(function (r) {
    cum += r.amt;
    sheet.getRange(r.rowNum, tpI + 1).setValue(cum);
    sheet.getRange(r.rowNum, bI + 1).setValue(Math.max(proposed - cum, 0));
  });
  return { proposed: proposed, totalPaid: cum, balance: Math.max(proposed - cum, 0), installments: rows.length };
}

// Upsert the consolidated Projects row (preserves Project Status + Completion Email Sent).
function updateProjectsTab_(pid) {
  if (!pid) return;
  var pay = getSheet_();
  var proposed = projectProposed_(pay, pid);
  var totalPaid = projectVerifiedPaid_(pay, pid);
  var ps = getProjectsSheet_();
  var row = findRowByValue_(ps, PCOL.projectId, pid);
  var vals = {};
  vals[PCOL.projectId] = pid;
  vals[PCOL.name] = projectField_(pay, pid, COL.name);
  vals[PCOL.email] = projectField_(pay, pid, COL.email);
  vals[PCOL.projectTitle] = projectField_(pay, pid, COL.projectTitle);
  vals[PCOL.proposed] = proposed;
  vals[PCOL.totalPaid] = totalPaid;
  vals[PCOL.balance] = Math.max(proposed - totalPaid, 0);
  vals[PCOL.installments] = countVerified_(pay, pid);
  if (row < 0) {
    vals[PCOL.projectStatus] = 'In Progress';
    vals[PCOL.completionEmailSent] = '';
    ps.appendRow(PHEADERS.map(function (h) { return vals[h] !== undefined ? vals[h] : ''; }));
  } else {
    [PCOL.name, PCOL.email, PCOL.projectTitle, PCOL.proposed, PCOL.totalPaid, PCOL.balance, PCOL.installments]
      .forEach(function (k) { setCell_(ps, row, k, vals[k]); });
    // Project Status + Completion Email Sent are user-owned — left untouched.
  }
}

// ---------- POST ----------
function doPost(e) {
  try {
    var d = JSON.parse(e.postData.contents);
    return d.action === 'update' ? handleUpdate_(d) : handleCreate_(d);
  } catch (err) { return json_({ result: 'error', message: String(err) }); }
}

function handleCreate_(data) {
  var sheet = getSheet_();
  var pid = data.projectId || '';
  var r = {};
  r[COL.refId] = data.refId || '';
  r[COL.projectId] = pid;
  r[COL.timestamp] = new Date();
  if (data.isInstallment && pid) {
    // auto-fill from the project so the log row has no blanks
    r[COL.name] = data.name || projectField_(sheet, pid, COL.name);
    r[COL.email] = data.email || projectField_(sheet, pid, COL.email);
    r[COL.phone] = projectField_(sheet, pid, COL.phone);
    r[COL.college] = projectField_(sheet, pid, COL.college);
    r[COL.degree] = projectField_(sheet, pid, COL.degree);
    r[COL.stream] = projectField_(sheet, pid, COL.stream);
    r[COL.projectTitle] = projectField_(sheet, pid, COL.projectTitle);
    r[COL.proposedAmount] = projectProposed_(sheet, pid);
    r[COL.upiName] = projectField_(sheet, pid, COL.upiName);
    r[COL.purpose] = 'Installment payment';
  } else {
    r[COL.name] = data.name || ''; r[COL.email] = data.email || ''; r[COL.phone] = data.phone || '';
    r[COL.college] = data.college || ''; r[COL.degree] = data.degree || ''; r[COL.stream] = data.stream || '';
    r[COL.projectTitle] = data.projectTitle || ''; r[COL.proposedAmount] = data.proposedAmount || '';
    r[COL.purpose] = data.purpose || ''; r[COL.upiName] = data.upiName || '';
  }
  r[COL.status] = 'Pending';
  sheet.appendRow(HEADERS.map(function (h) { return r[h] !== undefined ? r[h] : ''; }));
  updateProjectsTab_(pid);
  return json_({ result: 'success', refId: data.refId, projectId: pid });
}

function handleUpdate_(data) {
  var sheet = getSheet_();
  var rowNum = findRowByValue_(sheet, COL.refId, data.refId);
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
    r[COL.refId] = data.refId || ''; r[COL.timestamp] = new Date();
    r[COL.amountPaid] = data.amountPaid || ''; r[COL.utr] = data.utr || '';
    r[COL.screenshot] = fileUrl; r[COL.status] = 'Awaiting verification';
    sheet.appendRow(HEADERS.map(function (h) { return r[h] !== undefined ? r[h] : ''; }));
    return json_({ result: 'success', appended: true, fileUrl: fileUrl });
  }
  setCell_(sheet, rowNum, COL.amountPaid, data.amountPaid || '');
  setCell_(sheet, rowNum, COL.utr, data.utr || '');
  setCell_(sheet, rowNum, COL.screenshot, fileUrl);
  setCell_(sheet, rowNum, COL.status, 'Awaiting verification');
  return json_({ result: 'success', row: rowNum, fileUrl: fileUrl });
}

function json_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }

// GET lookup — requires Project ID AND its registered email to match.
function doGet(e) {
  var pid = e && e.parameter && e.parameter.projectId;
  if (!pid) return ContentService.createTextOutput('BSoft payments endpoint is live.');
  var email = String((e.parameter && e.parameter.email) || '').trim().toLowerCase();
  var sheet = getSheet_();
  var projEmail = String(projectField_(sheet, pid, COL.email) || '').trim().toLowerCase();
  if (!projectExists_(sheet, pid) || !email || email !== projEmail) return json_({ found: false });
  var proposed = projectProposed_(sheet, pid);
  var totalPaid = projectVerifiedPaid_(sheet, pid);
  return json_({
    found: true, projectId: pid,
    name: projectField_(sheet, pid, COL.name),
    projectTitle: projectField_(sheet, pid, COL.projectTitle),
    proposed: proposed, totalPaid: totalPaid, balance: Math.max(proposed - totalPaid, 0)
  });
}

// ---------- On-edit trigger (watches both tabs) ----------
function onPaymentSheetEdit(e) {
  try {
    if (!e || !e.range) return;
    var sh = e.range.getSheet(), name = sh.getName(), col = e.range.getColumn(), row = e.range.getRow();
    if (row === 1) return;
    var val = String(e.value || '').trim().toLowerCase();

    if (name === SHEET_NAME) {
      var hdr = headers_(sh);
      if (col === hdr.indexOf(COL.status) + 1 && val === 'verified') {
        var esCol = hdr.indexOf(COL.emailSent) + 1;
        if (esCol >= 1 && sh.getRange(row, esCol).getValue()) return;
        var vals = sh.getRange(row, 1, 1, sh.getLastColumn()).getValues()[0];
        var rec = {}; hdr.forEach(function (h, i) { rec[h] = vals[i]; });
        var pid = rec[COL.projectId];
        var t = pid ? rebuildLedger_(sh, pid)
                    : { proposed: num_(rec[COL.proposedAmount]), totalPaid: num_(rec[COL.amountPaid]), balance: Math.max(num_(rec[COL.proposedAmount]) - num_(rec[COL.amountPaid]), 0) };
        if (pid) updateProjectsTab_(pid);
        var to = rec[COL.email] || (pid ? projectField_(sh, pid, COL.email) : '');
        if (!to) return;
        if (!rec[COL.name] && pid) rec[COL.name] = projectField_(sh, pid, COL.name);
        if (!rec[COL.projectTitle] && pid) rec[COL.projectTitle] = projectField_(sh, pid, COL.projectTitle);
        var mail = buildConfirmationEmail_(rec, { proposed: t.proposed, totalPaid: t.totalPaid, balance: t.balance, thisPayment: num_(rec[COL.amountPaid]) });
        MailApp.sendEmail({ to: to, subject: mail.subject, htmlBody: mail.body, name: COMPANY_NAME });
        if (esCol >= 1) sh.getRange(row, esCol).setValue(new Date());
      }
      return;
    }

    if (name === PROJECTS_SHEET) {
      var phdr = headers_(sh);
      if (col === phdr.indexOf(PCOL.projectStatus) + 1 && val === 'completed') {
        var dCol = phdr.indexOf(PCOL.completionEmailSent) + 1;
        if (dCol >= 1 && sh.getRange(row, dCol).getValue()) return;
        var pv = sh.getRange(row, 1, 1, sh.getLastColumn()).getValues()[0];
        var prec = {}; phdr.forEach(function (h, i) { prec[h] = pv[i]; });
        var to2 = prec[PCOL.email];
        if (!to2) return;
        var rec2 = {};
        rec2[COL.name] = prec[PCOL.name]; rec2[COL.projectTitle] = prec[PCOL.projectTitle]; rec2[COL.projectId] = prec[PCOL.projectId];
        var mail2 = buildCompletionEmail_(rec2);
        MailApp.sendEmail({ to: to2, subject: mail2.subject, htmlBody: mail2.body, name: COMPANY_NAME });
        if (dCol >= 1) sh.getRange(row, dCol).setValue(new Date());
      }
      return;
    }
  } catch (err) { /* never block editing */ }
}

// ---------- one-time setup ----------
function createEditTrigger() {
  ScriptApp.getProjectTriggers().forEach(function (t) { if (t.getHandlerFunction() === 'onPaymentSheetEdit') ScriptApp.deleteTrigger(t); });
  ScriptApp.newTrigger('onPaymentSheetEdit').forSpreadsheet(SPREADSHEET_ID).onEdit().create();
  Logger.log('On-edit trigger created.');
}

function setupSheets() {
  getSheet_(); getProjectsSheet_();
  applyValidation_(); applyFormatting_();
  return 'Payments + Projects tabs ready, with dropdowns and colours.';
}

function applyValidation_() {
  var pay = getSheet_(); var sI = colIndex_(pay, COL.status);
  if (sI >= 0) pay.getRange(2, sI + 1, 2000, 1).setDataValidation(SpreadsheetApp.newDataValidation().requireValueInList(STATUS_OPTIONS, true).build());
  var pr = getProjectsSheet_(); var pI = colIndex_(pr, PCOL.projectStatus);
  if (pI >= 0) pr.getRange(2, pI + 1, 2000, 1).setDataValidation(SpreadsheetApp.newDataValidation().requireValueInList(PROJECT_STATUS_OPTIONS, true).build());
}
function cfRule_(range, text, bg, fg) {
  return SpreadsheetApp.newConditionalFormatRule().whenTextEqualTo(text).setBackground(bg).setFontColor(fg).setRanges([range]).build();
}
function applyFormatting_() {
  var pay = getSheet_(); var sI = colIndex_(pay, COL.status); var payRules = [];
  if (sI >= 0) {
    var r = pay.getRange(2, sI + 1, 2000, 1);
    payRules = [
      cfRule_(r, 'Verified', '#dcfce7', '#166534'),
      cfRule_(r, 'Awaiting verification', '#dbeafe', '#1e40af'),
      cfRule_(r, 'Pending', '#fef3c7', '#92400e'),
      cfRule_(r, 'Rejected', '#fee2e2', '#991b1b')
    ];
  }
  pay.setConditionalFormatRules(payRules);
  var pr = getProjectsSheet_(); var pI = colIndex_(pr, PCOL.projectStatus); var prRules = [];
  if (pI >= 0) {
    var r2 = pr.getRange(2, pI + 1, 2000, 1);
    prRules = [cfRule_(r2, 'Completed', '#e5e7eb', '#374151'), cfRule_(r2, 'In Progress', '#dbeafe', '#1e40af')];
  }
  pr.setConditionalFormatRules(prRules);
}

// ---------- email templates ----------
function esc_(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
function money_(n) { return '&#8377;' + Number(num_(n)).toLocaleString('en-IN'); }
function row_(label, value) {
  if (value === '' || value === null || value === undefined) return '';
  return '<tr><td style="padding:9px 16px;color:#64748b;font-size:13px;border-bottom:1px solid #f1f5f9;">' + label +
    '</td><td style="padding:9px 16px;color:#0f172a;font-size:13px;font-weight:600;text-align:right;border-bottom:1px solid #f1f5f9;">' + value + '</td></tr>';
}
function shell_(inner) {
  return '<div style="margin:0;padding:0;background:#eef2f7;"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#eef2f7;padding:24px 0;font-family:Arial,Helvetica,sans-serif;"><tr><td align="center">' +
    '<table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background:#ffffff;border-radius:14px;overflow:hidden;">' +
    '<tr><td style="background:#2563eb;padding:26px 32px;text-align:center;"><div style="color:#ffffff;font-size:22px;font-weight:bold;">' + COMPANY_NAME + '</div><div style="color:#dbeafe;font-size:13px;margin-top:4px;">Your Idea Our Implementation</div></td></tr>' +
    inner +
    '<tr><td style="background:#0F253A;padding:22px 32px;text-align:center;"><div style="color:#ffffff;font-size:14px;font-weight:bold;">' + COMPANY_NAME + '</div><div style="color:#94a3b8;font-size:12px;margin-top:6px;">' + COMPANY_EMAIL + ' &bull; ' + COMPANY_PHONE + '</div><div style="color:#5b6b7d;font-size:11px;margin-top:12px;">&copy; ' + new Date().getFullYear() + ' ' + COMPANY_NAME + '. All rights reserved.</div></td></tr>' +
    '</table></td></tr></table></div>';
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
    '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin-top:14px;background:#dbeafe;border-radius:8px;"><tr><td width="' + pct + '%" style="background:#2563eb;height:10px;border-radius:8px 0 0 8px;font-size:0;line-height:0;">&nbsp;</td><td width="' + (100 - pct) + '%" style="font-size:0;line-height:0;">&nbsp;</td></tr></table>' +
    '<div style="text-align:center;color:#475569;font-size:12px;margin-top:8px;">This payment: <b style="color:#2563eb;">' + money_(t.thisPayment) + '</b> &nbsp;&bull;&nbsp; ' + pct + '% complete</div>' +
    '</td></tr></table></td></tr>';
  var details =
    '<tr><td style="padding:16px 32px 8px 32px;"><div style="color:#334155;font-size:13px;font-weight:bold;margin-bottom:8px;">Payment details</div>' +
    '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border:1px solid #e2e8f0;border-radius:8px;">' +
    row_('Project ID', esc_(rec[COL.projectId])) + row_('Reference ID', esc_(rec[COL.refId])) +
    row_('Name', esc_(rec[COL.name])) + row_('Email', esc_(rec[COL.email])) + row_('Phone', esc_(rec[COL.phone])) +
    row_('College', esc_(rec[COL.college])) + row_('Degree', esc_(rec[COL.degree])) + row_('Stream', esc_(rec[COL.stream])) +
    row_('Project Title', esc_(rec[COL.projectTitle])) + row_('Purpose', esc_(rec[COL.purpose])) + row_('UPI Name', esc_(rec[COL.upiName])) +
    '</table></td></tr>';
  var body =
    '<tr><td style="padding:30px 32px 6px 32px;text-align:center;"><div style="width:60px;height:60px;line-height:60px;border-radius:50%;background:#dcfce7;color:#16a34a;font-size:32px;margin:0 auto;">&#10003;</div>' +
    '<h1 style="margin:16px 0 4px 0;color:#0f172a;font-size:22px;">Payment Confirmed</h1><p style="margin:0;color:#64748b;font-size:14px;">Hi ' + name + ', we\'ve verified your payment. Thank you!</p></td></tr>' +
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
    '<tr><td style="padding:30px 32px 6px 32px;text-align:center;"><div style="width:60px;height:60px;line-height:60px;border-radius:50%;background:#e0edff;color:#2563eb;font-size:30px;margin:0 auto;">&#127881;</div>' +
    '<h1 style="margin:16px 0 4px 0;color:#0f172a;font-size:22px;">Project Completed</h1><p style="margin:0;color:#64748b;font-size:14px;">Congratulations, ' + name + '!</p></td></tr>' +
    '<tr><td style="padding:18px 32px;"><p style="color:#334155;font-size:14px;line-height:1.7;margin:0 0 14px 0;">We\'re happy to let you know that <b>' + project + '</b> has been <b>successfully completed</b>. It has been a pleasure working with you.</p>' +
    '<p style="color:#334155;font-size:14px;line-height:1.7;margin:0;">If you need any revisions, documentation, or a future project, we\'re just a message away. We\'d also love your feedback!</p></td></tr>' +
    (rec[COL.projectId] ? '<tr><td style="padding:0 32px 8px 32px;"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border:1px solid #e2e8f0;border-radius:8px;">' + row_('Project ID', esc_(rec[COL.projectId])) + row_('Project Title', esc_(rec[COL.projectTitle])) + '</table></td></tr>' : '') +
    '<tr><td style="padding:14px 32px 26px 32px;text-align:center;"><a href="' + COMPANY_WEBSITE + '" style="display:inline-block;background:#2563eb;color:#ffffff;text-decoration:none;font-size:14px;font-weight:bold;padding:12px 30px;border-radius:8px;">Start a new project</a></td></tr>';
  return { subject: '🎉 Project Completed — ' + COMPANY_NAME, body: shell_(body) };
}
