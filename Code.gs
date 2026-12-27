/**
 * LUMIÈRE GLOBAL — Google Apps Script Backend
 * Saves PDFs & Camera/Uploaded Images into a dedicated Google Drive folder
 * and syncs General Ledger, Bank Reconciliation, Inventory SKUs & Settings to Google Sheets.
 *
 * Deploy as Web App:
 *   Execute as: Me
 *   Who has access: Anyone (protected by optional ACCESS_PIN)
 */

const ACCESS_PIN = "948210"; // Optional: set a PIN here and enter the same PIN in Settings
const DEFAULT_SHEET_ID = "1xxqmEdMV93xnqUD4303BOSeSOWDNxMjOpvseCxV_JGk"; // Optional: leave blank if bound to the Google Sheet
const DEFAULT_FOLDER_ID = "1UedP0AuksuPFyCJdopJbbv6kuSm_vcmF"; // Optional: default Google Drive Folder ID

const TABS = {
  LEDGER: "General_Ledger",
  BANK: "Bank_Reconciliation",
  INVENTORY: "Inventory_SKUs",
  SETTINGS: "Settings_Config"
};

function getSpreadsheet(sheetId) {
  const id = sheetId || DEFAULT_SHEET_ID;
  return id ? SpreadsheetApp.openById(id) : SpreadsheetApp.getActiveSpreadsheet();
}

function ensureSheetTabs(ss) {
  const schemas = {
    [TABS.LEDGER]: ["ID", "Date", "Description", "Type", "Category", "PaymentMethod", "Debit", "Credit", "CatCode", "DriveDocURL"],
    [TABS.BANK]: ["TxID", "Bank", "Date", "Ref", "Narration", "Debit", "Credit", "Tier", "Score", "Status", "DriveDocURL"],
    [TABS.INVENTORY]: ["SKU", "Name", "Price", "DiscountPct", "CostPriceLKR", "StockQty"],
    [TABS.SETTINGS]: ["Key", "Value"]
  };

  Object.keys(schemas).forEach((name) => {
    let sheet = ss.getSheetByName(name);
    if (!sheet) {
      sheet = ss.insertSheet(name);
      sheet.appendRow(schemas[name]);
      sheet.getRange(1, 1, 1, schemas[name].length).setFontWeight("bold");
      sheet.setFrozenRows(1);
    } else if (sheet.getLastRow() === 0) {
      sheet.appendRow(schemas[name]);
    }
  });
}

function setupSheet() {
  const ss = getSpreadsheet("");
  ensureSheetTabs(ss);
}

function verifyPin(pin) {
  if (!ACCESS_PIN) return true;
  return String(pin || "") === String(ACCESS_PIN);
}

function jsonResponse(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

function doGet(e) {
  try {
    const params = (e && e.parameter) || {};
    if (!verifyPin(params.pin)) {
      return jsonResponse({ ok: false, error: "Invalid Access PIN" });
    }

    const action = params.action || "ping";
    const ss = getSpreadsheet(params.sheetId);
    ensureSheetTabs(ss);

    if (action === "ping") {
      const folderId = params.folderId || DEFAULT_FOLDER_ID;
      let folderName = "Not set";
      if (folderId) {
        folderName = DriveApp.getFolderById(folderId).getName();
      }
      return jsonResponse({
        ok: true,
        sheetName: ss.getName(),
        folderName: folderName
      });
    }

    if (action === "syncAll") {
      const ledgerRows = readTabRows(ss.getSheetByName(TABS.LEDGER)).map((r) => ({
        id: r[0],
        date: formatDateCell(r[1]),
        desc: r[2],
        type: r[3],
        category: r[4],
        paymentMethod: r[5],
        debit: Number(r[6]) || 0,
        credit: Number(r[7]) || 0,
        cat: r[8] || "EXP",
        docUrl: r[9] || ""
      }));

      const bankRows = readTabRows(ss.getSheetByName(TABS.BANK)).map((r) => ({
        id: r[0],
        bank: r[1],
        date: formatDateCell(r[2]),
        ref: r[3],
        narration: r[4],
        debit: Number(r[5]) || 0,
        credit: Number(r[6]) || 0,
        tier: r[7] || "UNMATCHED",
        score: Number(r[8]) || 0,
        status: r[9] || "UNMATCHED",
        docUrl: r[10] || ""
      }));

      const invRows = readTabRows(ss.getSheetByName(TABS.INVENTORY)).map((r) => ({
        sku: r[0],
        name: r[1],
        price: Number(r[2]) || 0,
        discountPct: Number(r[3]) || 0,
        costPriceLkr: Number(r[4]) || 0,
        stockQty: Number(r[5]) || 0
      }));

      return jsonResponse({
        ok: true,
        ledger: ledgerRows,
        bankTx: bankRows,
        inventory: invRows
      });
    }

    return jsonResponse({ ok: false, error: "Unknown GET action" });
  } catch (err) {
    return jsonResponse({ ok: false, error: err.message });
  }
}

function doPost(e) {
  try {
    const body = JSON.parse((e && e.postData && e.postData.contents) || "{}");
    if (!verifyPin(body.pin)) {
      return jsonResponse({ ok: false, error: "Invalid Access PIN" });
    }

    const action = body.action;
    const ss = getSpreadsheet(body.sheetId);
    ensureSheetTabs(ss);

    if (action === "uploadFile") {
      const folderId = body.folderId || DEFAULT_FOLDER_ID;
      if (!folderId) {
        return jsonResponse({ ok: false, error: "Google Drive Folder ID is required" });
      }
      let targetFolder = DriveApp.getFolderById(folderId);
      if (body.subfolder) {
        const subs = targetFolder.getFoldersByName(body.subfolder);
        targetFolder = subs.hasNext() ? subs.next() : targetFolder.createFolder(body.subfolder);
      }

      const bytes = Utilities.base64Decode(body.base64Data);
      const blob = Utilities.newBlob(bytes, body.mimeType || "application/octet-stream", body.fileName || "document");
      const file = targetFolder.createFile(blob);
      file.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);

      return jsonResponse({
        ok: true,
        fileId: file.getId(),
        fileUrl: file.getUrl()
      });
    }

    if (action === "addLedger") {
      const row = body.row;
      const sheet = ss.getSheetByName(TABS.LEDGER);
      sheet.appendRow([
        row.id,
        row.date,
        row.desc,
        row.type,
        row.category || "",
        row.paymentMethod || "",
        row.debit || 0,
        row.credit || 0,
        row.cat || "EXP",
        row.docUrl || ""
      ]);
      return jsonResponse({ ok: true });
    }

    if (action === "addBankTxBatch") {
      const rows = body.rows || [];
      const sheet = ss.getSheetByName(TABS.BANK);
      rows.forEach((t) => {
        sheet.appendRow([
          t.id,
          t.bank,
          t.date,
          t.ref,
          t.narration,
          t.debit || 0,
          t.credit || 0,
          t.tier || "UNMATCHED",
          t.score || 0,
          t.status || "UNMATCHED",
          t.docUrl || ""
        ]);
      });
      return jsonResponse({ ok: true, count: rows.length });
    }

    if (action === "updateBankTx") {
      const sheet = ss.getSheetByName(TABS.BANK);
      const data = sheet.getDataRange().getValues();
      for (let i = 1; i < data.length; i++) {
        if (String(data[i][0]) === String(body.id)) {
          sheet.getRange(i + 1, 8, 1, 3).setValues([[body.tier, body.score, body.status]]);
          return jsonResponse({ ok: true, updated: true });
        }
      }
      return jsonResponse({ ok: true, updated: false });
    }

    if (action === "editBankTx") {
      const t = body.row;
      const sheet = ss.getSheetByName(TABS.BANK);
      const data = sheet.getDataRange().getValues();
      for (let i = 1; i < data.length; i++) {
        if (String(data[i][0]) === String(t.id)) {
          sheet.getRange(i + 1, 2, 1, 9).setValues([[
            t.bank, t.date, t.ref, t.narration, t.debit || 0, t.credit || 0, t.tier || "UNMATCHED", t.score || 0, t.status || "UNMATCHED"
          ]]);
          return jsonResponse({ ok: true, updated: true });
        }
      }
      return jsonResponse({ ok: true, updated: false });
    }

    if (action === "deleteBankTx") {
      const sheet = ss.getSheetByName(TABS.BANK);
      const data = sheet.getDataRange().getValues();
      for (let i = 1; i < data.length; i++) {
        if (String(data[i][0]) === String(body.id)) {
          sheet.deleteRow(i + 1);
          return jsonResponse({ ok: true, deleted: true });
        }
      }
      return jsonResponse({ ok: true, deleted: false });
    }

    if (action === "updateLedger") {
      const row = body.row;
      const sheet = ss.getSheetByName(TABS.LEDGER);
      const data = sheet.getDataRange().getValues();
      for (let i = 1; i < data.length; i++) {
        if (String(data[i][0]) === String(row.id)) {
          sheet.getRange(i + 1, 2, 1, 8).setValues([[
            row.date, row.desc, row.type, row.category || "", row.paymentMethod || "", row.debit || 0, row.credit || 0, row.cat || "EXP"
          ]]);
          return jsonResponse({ ok: true, updated: true });
        }
      }
      return jsonResponse({ ok: true, updated: false });
    }

    if (action === "deleteLedger") {
      const sheet = ss.getSheetByName(TABS.LEDGER);
      const data = sheet.getDataRange().getValues();
      for (let i = 1; i < data.length; i++) {
        if (String(data[i][0]) === String(body.id)) {
          sheet.deleteRow(i + 1);
          return jsonResponse({ ok: true, deleted: true });
        }
      }
      return jsonResponse({ ok: true, deleted: false });
    }

    if (action === "saveSettings") {
      const sheet = ss.getSheetByName(TABS.SETTINGS);
      if (sheet.getLastRow() > 1) {
        sheet.getRange(2, 1, sheet.getLastRow() - 1, 2).clearContent();
      }
      const entries = Object.entries(body.settings || {}).map(([k, v]) => [
        k,
        typeof v === "object" ? JSON.stringify(v) : String(v)
      ]);
      if (entries.length) {
        sheet.getRange(2, 1, entries.length, 2).setValues(entries);
      }
      return jsonResponse({ ok: true });
    }

    if (action === "saveInventory") {
      const sheet = ss.getSheetByName(TABS.INVENTORY);
      if (sheet.getLastRow() > 1) {
        sheet.getRange(2, 1, sheet.getLastRow() - 1, 6).clearContent();
      }
      const rows = (body.inventory || []).map((p) => [
        p.sku,
        p.name || p.sku,
        p.price || 0,
        p.discountPct || 0,
        p.costPriceLkr || 0,
        p.stockQty || 0
      ]);
      if (rows.length) {
        sheet.getRange(2, 1, rows.length, 6).setValues(rows);
      }
      return jsonResponse({ ok: true });
    }

    return jsonResponse({ ok: false, error: "Unknown POST action" });
  } catch (err) {
    return jsonResponse({ ok: false, error: err.message });
  }
}

function readTabRows(sheet) {
  if (!sheet || sheet.getLastRow() <= 1) return [];
  return sheet.getRange(2, 1, sheet.getLastRow() - 1, sheet.getLastColumn()).getValues();
}

function formatDateCell(val) {
  if (val instanceof Date) {
    return Utilities.formatDate(val, Session.getScriptTimeZone(), "yyyy-MM-dd");
  }
  return String(val || "");
}
