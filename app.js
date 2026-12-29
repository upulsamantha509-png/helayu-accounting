/* LUMIÈRE GLOBAL — Shared State, Google Drive/Sheets Sync & Accounting Engine */

const DATA_STORAGE_KEY = "lumiere_system_data_v1";
const SETTINGS_STORAGE_KEY = "lumiere_system_settings_v1";

const DEFAULT_SETTINGS = {
  brandTitle: "Helayu Arana Veda Medura (Pvt) Ltd.",
  brandSubline: "Smart Accounting, Bank Reconciliation & Sri Lanka Tax Compliance",
  brandTagline: "Accounting, Bank Reconciliation, Inventory Valuation & Tax/VAT",
  logoDataUrl: "",
  footerText: "Helayu Arana Veda Medura (Pvt) Ltd. - Accounting & Reconciliation System © 2026",
  footerDeveloperName: "Samantha Samaranayake",
  footerDeveloperUrl: "#",
  gasWebAppUrl: "https://script.google.com/macros/s/AKfycbwH-aG8qNRRl-ZEfAZK-45YJzCXI9DLjfpPgLCWoF0Cf7osCbBrVHCV8rLaTOSXb9gU/exec",
  accessPin: "948210",
  driveFolderId: "1UedP0AuksuPFyCJdopJbbv6kuSm_vcmF",
  sheetId: "1xxqmEdMV93xnqUD4303BOSeSOWDNxMjOpvseCxV_JGk",
  geminiApiKey: "",
  autoSync: true,
  valuationMethod: "WAC",
  vatMode: "INCLUSIVE",
  vatRate: 18,
  ssclRate: 2.5,
  inputVatClaimable: 1250,
  banks: [
    "Commercial Bank",
    "Sampath Bank",
    "HNB",
    "Bank of Ceylon (BOC)",
    "Nations Trust Bank",
    "Seylan Bank"
  ],
  expenseCategories: [
    "Marketing / Ads",
    "Courier Fee",
    "Packaging",
    "Utility / Other"
  ],
  parties: [
    "Walk-in Customer",
    "Domex Courier",
    "PromptXP",
    "Koko Merchant",
    "Meta Platforms",
    "Wholesale Supplier"
  ],
  staffUsers: [
    {
      name: "Admin",
      password: "master1049",
      isAdmin: true,
      perms: { sale: true, expense: true, bank: true, taxInv: true, ledger: true, settings: true }
    },
    {
      name: "Accountant",
      password: "456",
      isAdmin: false,
      perms: { sale: true, expense: true, bank: true, taxInv: true, ledger: true, settings: false }
    },
    {
      name: "Cashier",
      password: "789",
      isAdmin: false,
      perms: { sale: true, expense: false, bank: false, taxInv: false, ledger: false, settings: false }
    },
    {
      name: "Saman Samarawickrama",
      password: "Saman0861",
      isAdmin: false,
      perms: { sale: true, expense: true, bank: false, taxInv: false, ledger: false, settings: false }
    },
    {
      name: "Dilu Samarashinha",
      password: "77Dilu60@",
      isAdmin: false,
      perms: { sale: true, expense: true, bank: false, taxInv: false, ledger: false, settings: false }
    },
    {
      name: "Anuradhi",
      password: "Anuradhi@170 63",
      isAdmin: false,
      perms: { sale: true, expense: true, bank: true, taxInv: true, ledger: true, settings: false }
    },
    {
      name: "Pradeep Rathnayake",
      password: "Prade@8638",
      isAdmin: false,
      perms: { sale: true, expense: true, bank: true, taxInv: true, ledger: true, settings: false }
    }
  ]
};

const DEFAULT_DATA = {
  ledger: [
    {
      id: "GL-1001",
      date: "2026-12-15",
      desc: "ORD-2026-9042 CeraVe Cleanser (1x) — Cost: 4,200 / Sale: 5,823",
      type: "Sale & COGS",
      category: "COGS",
      paymentMethod: "Bank / Card",
      debit: 4200,
      credit: 5823,
      cat: "COGS",
      docUrl: ""
    },
    {
      id: "GL-1002",
      date: "2026-12-04",
      desc: "ORD-2026-8819 La Roche-Posay SPF50+ (1x) — Cost: 6,100 / Sale: 8,010",
      type: "Sale & COGS",
      category: "COGS",
      paymentMethod: "COD",
      debit: 6100,
      credit: 8010,
      cat: "COGS",
      docUrl: ""
    },
    {
      id: "GL-1003",
      date: "2026-12-16",
      desc: "Domex Courier Remittance Fee (INV-401)",
      type: "Expense",
      category: "Courier Fee",
      paymentMethod: "Bank / Card",
      debit: 450,
      credit: 0,
      cat: "EXP",
      docUrl: ""
    }
  ],
  bankTx: [
    {
      id: "TX-2001",
      bank: "Commercial Bank",
      date: "2026-12-15",
      ref: "KOKO-SET-9042",
      narration: "Koko Merchant Settlement ORD-2026-9042",
      debit: 0,
      credit: 5823,
      tier: "TIER_1_EXACT",
      score: 100,
      status: "MATCHED",
      docUrl: ""
    },
    {
      id: "TX-2002",
      bank: "Sampath Bank",
      date: "2026-12-06",
      ref: "PXP-COD-8819",
      narration: "PromptXP COD Bulk Deposit (ORD-2026-8819)",
      debit: 0,
      credit: 8008,
      tier: "TIER_2_SUGGESTED",
      score: 94,
      status: "SUGGESTED",
      docUrl: ""
    },
    {
      id: "TX-2003",
      bank: "HNB",
      date: "2026-12-17",
      ref: "META-ADS-1217",
      narration: "Meta Platforms Ireland Ad Spend",
      debit: 3500,
      credit: 0,
      tier: "UNMATCHED",
      score: 0,
      status: "UNMATCHED",
      docUrl: ""
    }
  ],
  inventory: [
    { sku: "CER-HYD-236", name: "CeraVe Hydrating Cleanser 236ml", price: 6850, discountPct: 15, costPriceLkr: 4200, stockQty: 42 },
    { sku: "ORD-NIA-030", name: "The Ordinary Niacinamide 30ml", price: 4900, discountPct: 20, costPriceLkr: 2950, stockQty: 18 },
    { sku: "LRP-UVM-050", name: "La Roche-Posay SPF50+ 50ml", price: 9450, discountPct: 10, costPriceLkr: 6100, stockQty: 4 },
    { sku: "BIO-SEN-250", name: "Bioderma Sensibio H2O 250ml", price: 5200, discountPct: 0, costPriceLkr: 3300, stockQty: 15 },
    { sku: "CSX-SNL-100", name: "COSRX Snail Mucin 100ml", price: 6400, discountPct: 18, costPriceLkr: 3850, stockQty: 26 }
  ]
};

function loadSettings() {
  try {
    const raw = localStorage.getItem(SETTINGS_STORAGE_KEY);
    if (raw) {
      const merged = { ...DEFAULT_SETTINGS, ...JSON.parse(raw) };
      if (!merged.gasWebAppUrl) merged.gasWebAppUrl = DEFAULT_SETTINGS.gasWebAppUrl;
      if (!merged.driveFolderId) merged.driveFolderId = DEFAULT_SETTINGS.driveFolderId;
      if (!merged.sheetId) merged.sheetId = DEFAULT_SETTINGS.sheetId;
      if (!merged.accessPin) merged.accessPin = DEFAULT_SETTINGS.accessPin;
      if (!Array.isArray(merged.staffUsers) || !merged.staffUsers.length) {
        merged.staffUsers = JSON.parse(JSON.stringify(DEFAULT_SETTINGS.staffUsers));
      } else {
        const adm = merged.staffUsers.find((u) => u.isAdmin || String(u.name).toLowerCase() === "admin");
        if (!adm) {
          merged.staffUsers.unshift(JSON.parse(JSON.stringify(DEFAULT_SETTINGS.staffUsers[0])));
        } else if (String(adm.password) === "123") {
          adm.password = "master1049";
        }
        if (!merged._staffDefaultsV2) {
          DEFAULT_SETTINGS.staffUsers.forEach((defUser) => {
            const exists = merged.staffUsers.some((u) => String(u.name).toLowerCase() === String(defUser.name).toLowerCase());
            if (!exists) merged.staffUsers.push(JSON.parse(JSON.stringify(defUser)));
          });
          merged._staffDefaultsV2 = true;
          saveSettings(merged);
        }
      }
      return merged;
    }
  } catch (e) { }
  return JSON.parse(JSON.stringify(DEFAULT_SETTINGS));
}

function saveSettings(settings) {
  localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(settings));
}

function loadData() {
  try {
    const raw = localStorage.getItem(DATA_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && Array.isArray(parsed.ledger) && Array.isArray(parsed.bankTx)) {
        if (!Array.isArray(parsed.inventory)) parsed.inventory = DEFAULT_DATA.inventory;
        return parsed;
      }
    }
  } catch (e) { }
  return JSON.parse(JSON.stringify(DEFAULT_DATA));
}

function saveData(data) {
  localStorage.setItem(DATA_STORAGE_KEY, JSON.stringify(data));
}

const escapeHtml = (v) =>
  String(v ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

const fmt = (n) => "Rs. " + Number(n || 0).toLocaleString("en-LK");

function showToast(message, type = "info") {
  let container = document.getElementById("toastContainer");
  if (!container) {
    container = document.createElement("div");
    container.id = "toastContainer";
    container.className = "toast-container";
    document.body.appendChild(container);
  }
  const el = document.createElement("div");
  el.className = `toast ${type}`;
  el.textContent = message;
  container.appendChild(el);
  setTimeout(() => {
    el.remove();
  }, 3800);
}

function renderBrandHeader(settings) {
  const titleEl = document.getElementById("headerBrandTitle");
  const subEl = document.getElementById("headerBrandSub");
  const tagEl = document.getElementById("headerBrandTagline");
  const logoEl = document.getElementById("headerLogoBox");
  if (titleEl) titleEl.textContent = settings.brandTitle || DEFAULT_SETTINGS.brandTitle;
  if (subEl) subEl.textContent = settings.brandSubline || DEFAULT_SETTINGS.brandSubline;
  if (tagEl) tagEl.textContent = settings.brandTagline || DEFAULT_SETTINGS.brandTagline;
  if (logoEl) {
    if (settings.logoDataUrl) {
      logoEl.innerHTML = `<img src="${escapeHtml(settings.logoDataUrl)}" alt="Logo" />`;
    } else {
      logoEl.innerHTML = `<img src="logo.png" alt="Logo" onerror="this.onerror=null;this.src='icon.svg';" />`;
    }
  }
  renderBrandFooter(settings);
}

function renderBrandFooter(settings) {
  const footerEl = document.getElementById("siteFooter");
  if (!footerEl) return;
  const mainText = settings.footerText || DEFAULT_SETTINGS.footerText;
  footerEl.innerHTML = `${escapeHtml(mainText)} - Developed by <span style="text-decoration:underline; color:var(--text);">Samantha Samaranayake</span>.`;
}

function updateSyncBadge(state, text) {
  const dot = document.getElementById("syncDot");
  const label = document.getElementById("syncLabel");
  if (dot) {
    dot.className = "sync-dot " + state;
  }
  if (label) {
    label.textContent = text;
  }
}

/* File / Camera Image Compression & Base64 Helper */
function readFileAsBase64(file) {
  return new Promise((resolve, reject) => {
    if (!file) return resolve(null);
    const isImage = file.type.startsWith("image/");
    if (!isImage) {
      const reader = new FileReader();
      reader.onload = () => {
        const base64 = String(reader.result).split(",")[1];
        resolve({ name: file.name, mimeType: file.type || "application/pdf", base64 });
      };
      reader.onerror = reject;
      reader.readAsDataURL(file);
      return;
    }

    // Compress mobile camera photos to keep uploads fast and reliable
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        const maxDim = 1600;
        let { width, height } = img;
        if (width > maxDim || height > maxDim) {
          const ratio = Math.min(maxDim / width, maxDim / height);
          width = Math.round(width * ratio);
          height = Math.round(height * ratio);
        }
        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, width, height);
        const dataUrl = canvas.toDataURL("image/jpeg", 0.82);
        resolve({
          name: file.name.replace(/\.[^.]+$/, "") + ".jpg",
          mimeType: "image/jpeg",
          base64: dataUrl.split(",")[1],
          previewUrl: dataUrl
        });
      };
      img.onerror = reject;
      img.src = e.target.result;
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

/* Google Apps Script API Client */
async function callGasApi(settings, payload) {
  if (!settings.gasWebAppUrl) {
    throw new Error("Google Apps Script URL is not configured in Settings.");
  }
  const body = {
    ...payload,
    pin: settings.accessPin || "",
    folderId: settings.driveFolderId || "",
    sheetId: settings.sheetId || ""
  };
  const res = await fetch(settings.gasWebAppUrl, {
    method: "POST",
    headers: { "Content-Type": "text/plain;charset=utf-8" },
    body: JSON.stringify(body)
  });
  if (!res.ok) {
    throw new Error(`HTTP ${res.status}`);
  }
  const json = await res.json();
  if (!json.ok) {
    throw new Error(json.error || "Apps Script returned an error");
  }
  return json;
}

async function pingGasApi(settings) {
  if (!settings.gasWebAppUrl) {
    throw new Error("Google Apps Script URL is not configured.");
  }
  const url = new URL(settings.gasWebAppUrl);
  url.searchParams.set("action", "ping");
  if (settings.accessPin) url.searchParams.set("pin", settings.accessPin);
  if (settings.sheetId) url.searchParams.set("sheetId", settings.sheetId);
  if (settings.driveFolderId) url.searchParams.set("folderId", settings.driveFolderId);

  const res = await fetch(url.toString(), { method: "GET" });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const json = await res.json();
  if (!json.ok) throw new Error(json.error || "Connection check failed");
  return json;
}

async function pullAllFromSheet(settings) {
  if (!settings.gasWebAppUrl) {
    throw new Error("Google Apps Script URL is not configured.");
  }
  const url = new URL(settings.gasWebAppUrl);
  url.searchParams.set("action", "syncAll");
  if (settings.accessPin) url.searchParams.set("pin", settings.accessPin);
  if (settings.sheetId) url.searchParams.set("sheetId", settings.sheetId);

  const res = await fetch(url.toString(), { method: "GET" });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const json = await res.json();
  if (!json.ok) throw new Error(json.error || "Sync failed");
  return json;
}

async function pullSettingsFromSheet(settings) {
  if (!settings.gasWebAppUrl) {
    throw new Error("Google Apps Script URL is not configured.");
  }
  const url = new URL(settings.gasWebAppUrl);
  url.searchParams.set("action", "getSettings");
  if (settings.accessPin) url.searchParams.set("pin", settings.accessPin);
  if (settings.sheetId) url.searchParams.set("sheetId", settings.sheetId);

  const res = await fetch(url.toString(), { method: "GET" });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const json = await res.json();
  if (!json.ok) throw new Error(json.error || "Failed to load settings");
  return json.settings || {};
}

function applyRemoteSettings(remoteSettings) {
  if (!remoteSettings || typeof remoteSettings !== "object" || !Object.keys(remoteSettings).length) {
    return loadSettings();
  }
  const current = loadSettings();
  const merged = { ...current, ...remoteSettings };
  if (!merged.gasWebAppUrl) merged.gasWebAppUrl = current.gasWebAppUrl;
  if (!merged.driveFolderId) merged.driveFolderId = current.driveFolderId;
  if (!merged.sheetId) merged.sheetId = current.sheetId;
  if (!merged.accessPin) merged.accessPin = current.accessPin;
  if (!Array.isArray(merged.staffUsers) || !merged.staffUsers.length) {
    merged.staffUsers = current.staffUsers;
  }
  saveSettings(merged);
  return merged;
}

async function uploadAttachmentToDrive(settings, fileObj, subfolderName) {
  if (!fileObj) return "";
  if (!settings.gasWebAppUrl) return "";
  const res = await callGasApi(settings, {
    action: "uploadFile",
    subfolder: subfolderName,
    fileName: fileObj.name,
    mimeType: fileObj.mimeType,
    base64Data: fileObj.base64
  });
  return res.fileUrl || "";
}

async function scanDocumentWithAi(settings, fileObj, section = "exp") {
  if (!fileObj) throw new Error("Please attach a photo or PDF first.");
  if (settings.gasWebAppUrl) {
    const res = await callGasApi(settings, {
      action: "scanReceipt",
      section,
      mimeType: fileObj.mimeType,
      base64Data: fileObj.base64,
      geminiApiKey: settings.geminiApiKey || "",
      parties: settings.parties || DEFAULT_SETTINGS.parties,
      categories: settings.expenseCategories || DEFAULT_SETTINGS.expenseCategories
    });
    return res.extracted || {};
  }
  if (!settings.geminiApiKey) {
    throw new Error("Configure Google Apps Script URL or Gemini API Key in Settings.");
  }
  const partiesList = (settings.parties || DEFAULT_SETTINGS.parties).join(", ");
  const catsList = (settings.expenseCategories || DEFAULT_SETTINGS.expenseCategories).join(", ");
  const promptText = section === "sale"
    ? `Read this printed or handwritten bill/invoice (English, Sinhala, or Tamil). Return JSON: {"party":"from [${partiesList}] or bill","productName":"","purchasePrice":0,"sellingPrice":0,"qty":1,"date":"YYYY-MM-DD"}`
    : `Read this printed or handwritten receipt (English, Sinhala, or Tamil). Return JSON: {"party":"from [${partiesList}] or bill","description":"","category":"from [${catsList}]","amount":0,"paymentMethod":"Cash or Bank / Card or COD Settlement","date":"YYYY-MM-DD"}`;

  const resp = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent?key=${encodeURIComponent(settings.geminiApiKey)}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{ parts: [{ text: promptText }, { inline_data: { mime_type: fileObj.mimeType, data: fileObj.base64 } }] }],
        generationConfig: { responseMimeType: "application/json", temperature: 0.1 }
      })
    }
  );
  const json = await resp.json();
  if (!resp.ok || json.error) throw new Error(json.error?.message || "Gemini scan failed");
  return JSON.parse(json.candidates?.[0]?.content?.parts?.[0]?.text || "{}");
}

/* Statement CSV Parser */
function parseCsvStatement(csvText, bankName, docUrl = "") {
  const lines = csvText.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
  if (lines.length < 2) return [];
  const rows = [];
  for (let i = 1; i < lines.length; i++) {
    const cols = lines[i].split(",").map((c) => c.replace(/^"|"$/g, "").trim());
    if (cols.length < 3) continue;
    const date = /^\d{4}-\d{2}-\d{2}/.test(cols[0]) ? cols[0].slice(0, 10) : new Date().toISOString().slice(0, 10);
    const narration = cols[1] || "Bank Statement Entry";
    const ref = cols[2] || `REF-${Date.now().toString().slice(-4)}-${i}`;
    const debit = Number(String(cols[3] || "0").replace(/[^0-9.-]/g, "")) || 0;
    const credit = Number(String(cols[4] || "0").replace(/[^0-9.-]/g, "")) || 0;
    if (debit === 0 && credit === 0) continue;
    rows.push({
      id: "TX-" + Date.now() + "-" + i,
      bank: bankName,
      date,
      ref,
      narration,
      debit,
      credit,
      tier: "UNMATCHED",
      score: 0,
      status: "UNMATCHED",
      docUrl
    });
  }
  return rows;
}

/* Excel (.xlsx) Template Generator & Auto-Extractor */
function downloadExcelTemplate() {
  if (!window.XLSX) {
    showToast("Excel library is still loading. Please try again.", "error");
    return;
  }
  const wb = XLSX.utils.book_new();
  const today = new Date().toISOString().slice(0, 10);

  const salesRows = [
    ["Date", "Party", "Product_Name", "Purchase_Price", "Selling_Price", "Qty_Sold", "Submitted_By"],
    [today, "Walk-in Customer", "CeraVe Cleanser", 4200, 6850, 2, "Admin"]
  ];
  const wsSales = XLSX.utils.aoa_to_sheet(salesRows);
  XLSX.utils.book_append_sheet(wb, wsSales, "Product_Sales");

  const expRows = [
    ["Date", "Party", "Description", "Category", "Amount", "Payment_Method", "Submitted_By"],
    [today, "Meta Platforms", "Facebook & Instagram Ads", "Marketing / Ads", 3500, "Bank / Card", "Admin"]
  ];
  const wsExp = XLSX.utils.aoa_to_sheet(expRows);
  XLSX.utils.book_append_sheet(wb, wsExp, "Operational_Expenses");

  XLSX.writeFile(wb, "Lumiere_Accounting_Template.xlsx");
  showToast("Excel template downloaded!", "success");
}

function normalizeExcelDate(val) {
  if (!val) return new Date().toISOString().slice(0, 10);
  if (typeof val === "number" && window.XLSX && XLSX.SSF) {
    const d = XLSX.SSF.parse_date_code(val);
    if (d) {
      return `${d.y}-${String(d.m).padStart(2, "0")}-${String(d.d).padStart(2, "0")}`;
    }
  }
  const s = String(val).trim();
  if (/^\d{4}-\d{2}-\d{2}/.test(s)) return s.slice(0, 10);
  return new Date().toISOString().slice(0, 10);
}

async function parseAccountingExcelFile(file, fallbackSection = "sale") {
  if (!window.XLSX) {
    throw new Error("Excel library not loaded.");
  }
  const buf = await file.arrayBuffer();
  const wb = XLSX.read(buf, { type: "array" });
  const extractedEntries = [];

  const mapSaleRow = (r) => {
    const name = String(r.Product_Name || r["Product Name"] || r.Product || r.Name || "").trim();
    const cost = Number(r.Purchase_Price ?? r["Purchase Price"] ?? r.Cost ?? 0) || 0;
    const sell = Number(r.Selling_Price ?? r["Selling Price"] ?? r.Price ?? 0) || 0;
    const qty = Math.max(1, Number(r.Qty_Sold ?? r["Qty Sold"] ?? r.Qty ?? 1) || 1);
    if (!name && !cost && !sell) return null;
    const party = String(r.Party || "Walk-in Customer").trim();
    const subBy = String(r.Submitted_By || r["Submitted By"] || "Excel Import").trim();
    return {
      id: "GL-" + Date.now() + "-" + Math.floor(Math.random() * 10000),
      date: normalizeExcelDate(r.Date),
      desc: `[${party} • By: ${subBy}] ${name || "Product"} (${qty}x) — Cost: ${cost} / Sale: ${sell}`,
      type: "Sale & COGS",
      category: "COGS",
      paymentMethod: "Excel Import",
      party,
      submittedBy: subBy,
      debit: cost * qty,
      credit: sell * qty,
      cat: "COGS",
      docUrl: ""
    };
  };

  const mapExpRow = (r) => {
    const desc = String(r.Description || r.Expense || "").trim();
    const amt = Number(r.Amount ?? 0) || 0;
    if (!desc && !amt) return null;
    const party = String(r.Party || "Vendor").trim();
    const cat = String(r.Category || "Utility / Other").trim();
    const pay = String(r.Payment_Method || r["Payment Method"] || "Cash").trim();
    const subBy = String(r.Submitted_By || r["Submitted By"] || "Excel Import").trim();
    return {
      id: "GL-" + Date.now() + "-" + Math.floor(Math.random() * 10000),
      date: normalizeExcelDate(r.Date),
      desc: `[${party} • By: ${subBy}] ${desc || "Expense"} (${cat} • ${pay})`,
      type: "Expense",
      category: cat,
      paymentMethod: pay,
      party,
      submittedBy: subBy,
      debit: amt,
      credit: 0,
      cat: "EXP",
      docUrl: ""
    };
  };

  wb.SheetNames.forEach((sheetName) => {
    const rows = XLSX.utils.sheet_to_json(wb.Sheets[sheetName], { defval: "" });
    if (!rows.length) return;
    const lower = sheetName.toLowerCase();
    const isExpSheet = lower.includes("exp") || (!lower.includes("sale") && !lower.includes("prod") && (rows[0].Amount !== undefined || fallbackSection === "exp"));

    rows.forEach((r) => {
      const entry = isExpSheet ? mapExpRow(r) : mapSaleRow(r);
      if (entry) extractedEntries.push(entry);
    });
  });

  return extractedEntries;
}

/* PWA Service Worker & Mobile Home-Screen Install Prompt */
let deferredInstallPrompt = null;

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  });
}

window.addEventListener("beforeinstallprompt", (e) => {
  e.preventDefault();
  deferredInstallPrompt = e;
  const btn = document.getElementById("installAppBtn");
  if (btn) btn.style.display = "inline-flex";
});

async function triggerPwaInstall() {
  if (!deferredInstallPrompt) {
    showToast("Use your browser menu → 'Add to Home Screen' to install the icon.", "info");
    return;
  }
  deferredInstallPrompt.prompt();
  const { outcome } = await deferredInstallPrompt.userChoice;
  deferredInstallPrompt = null;
  const btn = document.getElementById("installAppBtn");
  if (btn) btn.style.display = "none";
  if (outcome === "accepted") {
    showToast("Shortcut icon added to your device!", "success");
  }
}

/* Page Password Protection */
function requirePagePassword(pageKey, expectedPassword, pageTitle) {
  const storageKey = "lumiere_unlocked_" + pageKey;
  if (sessionStorage.getItem(storageKey) === "1") return;

  const overlay = document.createElement("div");
  overlay.className = "lock-overlay";
  overlay.id = "pageLockOverlay";
  overlay.innerHTML = `
    <div class="lock-box">
      <div class="lock-icon">🔒</div>
      <h2>${escapeHtml(pageTitle)}</h2>
      <p>Enter the access password to continue.</p>
      <div style="text-align:left;">
        <label for="lockPwdInput">Password</label>
        <input id="lockPwdInput" type="password" placeholder="Enter password..." autocomplete="current-password" />
      </div>
      <div class="lock-err" id="lockErrMsg"></div>
      <button type="button" id="lockUnlockBtn" style="width:100%; margin-top:8px;">🔓 Unlock</button>
      <div style="margin-top:12px;">
        <a href="entry.html" style="font-size:12.5px; color:var(--muted); text-decoration:underline;">← Go to Accounting Entry Form</a>
      </div>
    </div>
  `;
  document.body.appendChild(overlay);

  const input = document.getElementById("lockPwdInput");
  const errEl = document.getElementById("lockErrMsg");
  const btn = document.getElementById("lockUnlockBtn");

  const findAllowedDashboardOrSettingsStaff = (s, entered) => {
    const staffList = Array.isArray(s.staffUsers) && s.staffUsers.length
      ? s.staffUsers
      : DEFAULT_SETTINGS.staffUsers;
    const matchedStaff = staffList.find((u) => String(u.password).trim() === entered);
    const isAdminUser = matchedStaff && (matchedStaff.isAdmin || String(matchedStaff.name).toLowerCase() === "admin");
    const hasPagePerm = matchedStaff && matchedStaff.perms && (
      pageKey === "dashboard"
        ? !!(matchedStaff.perms.bank || matchedStaff.perms.taxInv || matchedStaff.perms.ledger)
        : pageKey === "settings"
          ? !!matchedStaff.perms.settings
          : false
    );
    return { matchedStaff, isAdminUser, hasPagePerm };
  };

  const tryUnlock = async () => {
    const entered = input.value.trim();
    let s = loadSettings();
    let check = findAllowedDashboardOrSettingsStaff(s, entered);

    if (entered !== expectedPassword && !check.matchedStaff && s.gasWebAppUrl) {
      btn.disabled = true;
      btn.textContent = "Checking...";
      try {
        const remoteSettings = await pullSettingsFromSheet(s);
        s = applyRemoteSettings(remoteSettings);
        check = findAllowedDashboardOrSettingsStaff(s, entered);
      } catch (e) { }
      btn.disabled = false;
      btn.textContent = "🔓 Unlock";
    }

    if (entered === expectedPassword || check.isAdminUser || check.hasPagePerm) {
      sessionStorage.setItem(storageKey, "1");
      if (check.matchedStaff) {
        sessionStorage.setItem("lumiere_staff_user_" + pageKey, check.matchedStaff.name);
      } else if (entered === expectedPassword) {
        sessionStorage.setItem("lumiere_staff_user_" + pageKey, "Admin");
      }
      overlay.remove();
      if (typeof applyDashboardPermissions === "function") applyDashboardPermissions();
      showToast(check.matchedStaff ? `Access granted (${check.matchedStaff.name})` : "Access granted", "success");
    } else if (check.matchedStaff) {
      errEl.textContent = "Your account does not have permission to access this page.";
      input.value = "";
      input.focus();
    } else {
      errEl.textContent = "Incorrect password. Please try again.";
      input.value = "";
      input.focus();
    }
  };

  btn.addEventListener("click", tryUnlock);
  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") tryUnlock();
  });
  setTimeout(() => input.focus(), 50);
}

function lockPageNow(pageKey) {
  sessionStorage.removeItem("lumiere_unlocked_" + pageKey);
  sessionStorage.removeItem("lumiere_staff_user_" + pageKey);
  window.location.reload();
}

function getLoggedInStaffName(pageKey = "entry") {
  return sessionStorage.getItem("lumiere_staff_user_" + pageKey) || "Staff";
}

function getLoggedInStaffPerms(pageKey = "entry") {
  const name = sessionStorage.getItem("lumiere_staff_user_" + pageKey);
  if (!name) return null;
  const settings = loadSettings();
  const staffList = Array.isArray(settings.staffUsers) ? settings.staffUsers : DEFAULT_SETTINGS.staffUsers;
  const user = staffList.find((u) => u.name === name);
  if (!user || user.isAdmin || String(user.name).toLowerCase() === "admin") {
    return { sale: true, expense: true, bank: true, taxInv: true, ledger: true, settings: true, isAdmin: true };
  }
  return {
    sale: !!(user.perms && user.perms.sale),
    expense: !!(user.perms && user.perms.expense),
    bank: !!(user.perms && user.perms.bank),
    taxInv: !!(user.perms && user.perms.taxInv),
    ledger: !!(user.perms && user.perms.ledger),
    settings: !!(user.perms && user.perms.settings),
    isAdmin: false
  };
}

function requireStaffPassword(pageKey, pageTitle, onUnlocked) {
  const storageKey = "lumiere_staff_user_" + pageKey;
  const existing = sessionStorage.getItem(storageKey);
  if (existing) {
    if (typeof onUnlocked === "function") onUnlocked(existing);
    return;
  }

  const settings = loadSettings();
  const staffList = Array.isArray(settings.staffUsers) && settings.staffUsers.length
    ? settings.staffUsers
    : DEFAULT_SETTINGS.staffUsers;

  const overlay = document.createElement("div");
  overlay.className = "lock-overlay";
  overlay.id = "pageLockOverlay";
  overlay.innerHTML = `
    <div class="lock-box">
      <div class="lock-icon">👤</div>
      <h2>${escapeHtml(pageTitle)}</h2>
      <p>Enter your individual staff password to start entering data.</p>
      <div style="text-align:left;">
        <label for="staffPwdInput">Staff Password</label>
        <input id="staffPwdInput" type="password" placeholder="Enter your password..." autocomplete="current-password" />
      </div>
      <div class="lock-err" id="staffLockErr"></div>
      <button type="button" id="staffUnlockBtn" style="width:100%; margin-top:8px;">🔓 Sign In &amp; Unlock</button>
    </div>
  `;
  document.body.appendChild(overlay);

  const input = document.getElementById("staffPwdInput");
  const errEl = document.getElementById("staffLockErr");
  const btn = document.getElementById("staffUnlockBtn");

  const tryUnlock = async () => {
    const entered = input.value.trim();
    let activeList = staffList;
    let match = activeList.find((u) => String(u.password).trim() === entered);

    const s = loadSettings();
    if (!match && s.gasWebAppUrl) {
      btn.disabled = true;
      btn.textContent = "Checking...";
      try {
        const remoteSettings = await pullSettingsFromSheet(s);
        const updated = applyRemoteSettings(remoteSettings);
        if (Array.isArray(updated.staffUsers) && updated.staffUsers.length) {
          activeList = updated.staffUsers;
          match = activeList.find((u) => String(u.password).trim() === entered);
        }
      } catch (e) { }
      btn.disabled = false;
      btn.textContent = "🔓 Sign In & Unlock";
    }

    if (match) {
      sessionStorage.setItem(storageKey, match.name);
      overlay.remove();
      showToast(`Signed in as ${match.name}`, "success");
      if (typeof onUnlocked === "function") onUnlocked(match.name);
    } else {
      errEl.textContent = "Invalid staff password. Please try again.";
      input.value = "";
      input.focus();
    }
  };

  btn.addEventListener("click", tryUnlock);
  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") tryUnlock();
  });
  setTimeout(() => input.focus(), 50);
}
