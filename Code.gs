/** AutoTask Device License API (Google Apps Script)
 * Sheet columns: Device ID | Status | Expiry Date | User/Note | Added At
 * Status values: ACTIVE or BLOCKED. Blank expiry means no expiry.
 */
const SHEET_NAME = 'Licenses';
const HEADERS = ['Device ID', 'Status', 'Expiry Date', 'User / Note', 'Added At'];

function setupLicenseSheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) sheet = ss.insertSheet(SHEET_NAME);
  sheet.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS]);
  sheet.setFrozenRows(1);
  sheet.getRange('A:A').setNumberFormat('@');
  sheet.getRange('C:C').setNumberFormat('yyyy-mm-dd');
  sheet.autoResizeColumns(1, HEADERS.length);
}

function doGet() {
  return jsonOutput({ ok: true, service: 'AutoTask License API', message: 'POST action=verify and deviceId to check a license.' });
}

function doPost(e) {
  try {
    const body = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    const action = String(body.action || '').trim().toLowerCase();
    if (action !== 'verify') return jsonOutput({ active: false, message: 'Unsupported action.' });

    const deviceId = String(body.deviceId || '').trim().toUpperCase();
    if (!/^[0-9A-F]{4}(?:-[0-9A-F]{4}){4}$/.test(deviceId)) {
      return jsonOutput({ active: false, message: 'Invalid Device ID format.' });
    }

    const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEET_NAME);
    if (!sheet || sheet.getLastRow() < 2) return jsonOutput({ active: false, message: 'License not found.' });
    const rows = sheet.getRange(2, 1, sheet.getLastRow() - 1, HEADERS.length).getValues();
    for (let i = 0; i < rows.length; i++) {
      const rowId = String(rows[i][0] || '').trim().toUpperCase();
      if (rowId !== deviceId) continue;
      const status = String(rows[i][1] || '').trim().toUpperCase();
      const expiryValue = rows[i][2];
      let expired = false;
      if (expiryValue) {
        const expiry = expiryValue instanceof Date ? expiryValue : new Date(expiryValue);
        if (!isNaN(expiry.getTime())) {
          expiry.setHours(23, 59, 59, 999); // valid through the selected expiry date
          expired = new Date() > expiry;
        }
      }
      const active = status === 'ACTIVE' && !expired;
      return jsonOutput({ active: active, message: active ? 'License active.' : (expired ? 'License expired.' : 'License is blocked or inactive.') });
    }
    return jsonOutput({ active: false, message: 'Device ID is not registered.' });
  } catch (err) {
    return jsonOutput({ active: false, message: 'Server error. Please retry.' });
  }
}

function jsonOutput(data) {
  return ContentService.createTextOutput(JSON.stringify(data)).setMimeType(ContentService.MimeType.JSON);
}
