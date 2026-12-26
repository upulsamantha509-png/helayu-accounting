# LUMIÈRE GLOBAL — Accounting, Bank Reconciliation, Inventory Valuation & Tax/VAT

A mobile-friendly, GitHub Pages-ready accounting system that stores **PDFs and camera/uploaded images in a dedicated Google Drive folder** and syncs all **General Ledger, Bank Reconciliation, Inventory, and Settings** data to **Google Sheets**.

## Project Files
- `index.html` — Main accounting dashboard (6 modules + mobile bottom nav + camera/PDF capture)
- `settings.html` — Separate Settings page (header logo & sub-line, Google Drive/Sheets config, tax defaults, categories)
- `styles.css` — Mobile-first responsive stylesheet
- `app.js` — Shared state, Google Apps Script API client, image compression, CSV parser, and helpers
- `google-apps-script/Code.gs` — Google Apps Script backend for Google Drive & Google Sheets

---

## Setup Guide

### 1. Create the Google Drive Folder
1. Create a dedicated folder in Google Drive (e.g. `Accounting_Documents`).
2. Open the folder and copy its **Folder ID** from the URL:
   `https://drive.google.com/drive/folders/<FOLDER_ID>`
   *(Subfolders `Sales_Invoices`, `Receipts`, and `Bank_Statements` are created automatically inside it.)*

### 2. Create the Google Sheet & Deploy Apps Script
1. Create a new Google Sheet.
2. Open **Extensions → Apps Script**.
3. Replace the default code with the contents of `google-apps-script/Code.gs`.
4. (Optional) Set `ACCESS_PIN` at the top of `Code.gs` for extra security.
5. Run `setupSheet` once from the Apps Script editor to create the 4 tabs (`General_Ledger`, `Bank_Reconciliation`, `Inventory_SKUs`, `Settings_Config`) and grant permissions.
6. Click **Deploy → New deployment → Web app**:
   - **Execute as:** Me
   - **Who has access:** Anyone
7. Copy the **Web App URL**.

### 3. Host on GitHub Pages
1. Push the contents of this `System` folder to a GitHub repository.
2. Go to **Repository Settings → Pages → Deploy from a branch** (`main` / root).
3. Open your GitHub Pages URL on desktop or mobile.

### 4. Connect in Settings
1. Open **Settings** (`settings.html`) from the top bar or mobile bottom nav.
2. Upload your **Logo** and customize your **Header Sub-line**.
3. Paste your **Apps Script Web App URL**, **Google Drive Folder ID**, and optional **Access PIN**.
4. Click **Test Connection**, then **Save Settings**.
