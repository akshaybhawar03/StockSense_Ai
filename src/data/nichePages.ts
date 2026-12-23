export interface NicheFaqItem {
  q: string;
  a: string;
}

export interface NichePageConfig {
  slug: string;
  badge: string;
  seoTitle: string;
  seoDescription: string;
  h1: string;
  subtitle: string;
  screenshotSrc: string;
  screenshotAlt: string;
  screenshotCaption: string;
  painTitle: string;
  painIntro: string;
  pains: Array<{ title: string; desc: string }>;
  workflowTitle: string;
  workflowSteps: Array<{ step: string; detail: string }>;
  checklistTitle: string;
  checklist: string[];
  faqs: NicheFaqItem[];
}

export const NICHE_PAGES: Record<string, NichePageConfig> = {
  electrical: {
    slug: '/electrical-shop-billing-software',
    badge: 'For Electrical Dealers, Switchgear & Cable Wholesalers',
    seoTitle: 'Electrical Shop Billing Software (COIL + MTR) | Offline GST ERP — SmartGodown',
    seoDescription:
      'Bill Polycab, Finolex, Anchor & Legrand stock in COIL + MTR without calculators. 100% offline Windows electrical shop billing software with Delivery Challans, UPI QR & Tally XML.',
    h1: 'Electrical Shop Billing Software (COIL + MTR) — Built for Wire, Switchgear & Cable Counters',
    subtitle:
      'Stop losing loose meters to manual calculation errors. SmartGodown stocks wire in Coils and loose Meters simultaneously, recalls Contractor rates automatically, and finishes GST bills in 5 seconds—even without internet.',
    screenshotSrc: '/screenshots/pos-coil-mtr-upi.png',
    screenshotAlt: 'SmartGodown Electrical Billing Screen showing 2 COIL + 15 MTR = 195 MTR and Dynamic UPI QR',
    screenshotCaption:
      'Real counter billing capture: Sell 2 COIL + 15 MTR of Polycab 1.5 sqmm wire, deduct 195 MTR cleanly, apply CGST+SGST & print Dynamic UPI QR.',
    painTitle: 'Why Generic Accounting Software Breaks at Electrical Counters',
    painIntro:
      'An electrical shop never sells only whole coils. Electricians ask for "2 coil aur 15 meter red wire", "6 boxes Anchor Roma 1-Way switch", or "4 pieces Legrand 32A MCB" during peak evening rush.',
    pains: [
      {
        title: 'Automatic COIL + Loose MTR Deduction',
        desc: 'Define 1 COIL = 90 MTR (or 180 MTR for project coils) once. At billing, enter 2 COIL + 15 MTR — SmartGodown computes 195 MTR at ₹1,520/coil and updates remaining stock to 22 COIL + 75 MTR instantly.',
      },
      {
        title: 'FTS5 Search by Gauge, Colour & Alias',
        desc: 'Type "poly 1.5 red" or short counter code "POLY15R" to pull the exact wire SKU out of 10,000+ electrical items in under 15 milliseconds — no scrolling through slow dropdowns.',
      },
      {
        title: 'Contractor Tier & Last Sold Rate Memory',
        desc: 'Wiremen, panel builders, and retail buyers pay different slabs. Assign Contractor, Sub-Dealer, or Wholesaler rate tiers per party plus automatic Last Party Sold Rate recall.',
      },
      {
        title: 'Hide Purchase Margin from Counter Staff',
        desc: 'Staff logins cannot see your cable landing cost or profit margin, and discounts below cost or beyond your preset % automatically lock for Owner PIN / Password approval.',
      },
    ],
    workflowTitle: 'How an Electrical Counter Runs in 60 Seconds on SmartGodown',
    workflowSteps: [
      {
        step: '1. Upload Your Electrical Rate List (2 Mins)',
        detail: 'Import your existing Polycab, Havells, RR Kabel, Anchor, or Legrand CSV/Excel sheet with HSN 8544 / 8536 slabs, brand, gauge/colour variant, and COIL-to-MTR conversion.',
      },
      {
        step: '2. Bill Mixed Units & Print UPI QR at Counter',
        detail: 'Press F2 / Ctrl+N, pick wireman or walk-in party, type 2 COIL + 15 MTR, scan customer payment directly on the dynamic bill-amount UPI QR, and print 58mm/80mm thermal or A4 GST invoice.',
      },
      {
        step: '3. Manage Site Material on Delivery Challans',
        detail: 'Send 10 coils to a builder site on Delivery Challan, accept 3 unused coils back next week, and invoice strictly the 7 net consumed coils with zero double stock deduction.',
      },
      {
        step: '4. Hand Over Tally XML & GSTR JSON to Your CA',
        detail: 'Keep Tally for year-end filing if your CA prefers it: click Reports -> GSTR-1 JSON / GSTR-3B / Tally XML and send clean GST-compliant files in seconds.',
      },
    ],
    checklistTitle: 'Built-In Electrical & Switchgear Features',
    checklist: [
      'Compound display everywhere: 22 COIL + 75 MTR instead of confusing decimals',
      'F8 Bill Parking: hold an electrician’s 30-item list while serving quick walk-in buyers',
      'Dead Stock (60/90/180+ days) & Low Stock reorder alerts before cable stockouts happen',
      '2-Up Thermal & A4 Barcode Sticker printing for loose switches, MCBs & accessories',
      'Multi-Godown tracking between Main Shop Counter and Back Wire Godown',
      'Works 100% offline in SQLite WAL mode with auto backups to Drive D / OneDrive',
    ],
    faqs: [
      {
        q: 'Kya yeh electrical dukaan billing software coil aur loose meter dono ek sath bill karta hai?',
        a: 'Haan. SmartGodown mein aap ek hi line mein 2 COIL + 15 MTR enter kar sakte hain. Software automatically total meters (195 MTR) calculate karta hai aur stock se 22 COIL + 75 MTR accurate bacha dikhata hai.',
      },
      {
        q: 'Bina internet ke dukaan aur godown mein GST billing chalegi kya?',
        a: '100% chalegi. SmartGodown offline Windows desktop software hai — GST invoice, UPI QR text generation, Cashbook, aur Multi-Godown stock sab aapke shop PC par local SQLite mein bina internet ke chalta hai.',
      },
      {
        q: 'Staff ko purchase rate aur margin hide kar sakte hain?',
        a: 'Bilkul. Staff login mein Purchase Cost aur Margin hidden rehte hain, aur agar staff zyada discount ya credit limit cross kare toh Owner PIN approval zaroori hota hai.',
      },
      {
        q: 'Can my CA continue using Tally if I bill on SmartGodown?',
        a: 'Yes. SmartGodown includes 1-click Tally XML export alongside GSTR-1 JSON, GSTR-3B Rule 88A, and GSTR-2B reconciliation so your CA gets clean data without re-typing bills.',
      },
    ],
  },

  hardware: {
    slug: '/hardware-plumbing-billing-software',
    badge: 'For Hardware, Plumbing, CPVC Pipes, Sanitaryware & Fasteners',
    seoTitle: 'Hardware, Plumbing & Sanitaryware Offline Billing Software — SmartGodown',
    seoDescription:
      'Manage pipes in LENGTH/FT, fasteners in BOX/PCS, Plumber & Builder rate tiers, Udhaar ledger & Dead Stock alerts cleanly offline on Windows with SmartGodown.',
    h1: 'Hardware, Plumbing & Sanitaryware Offline Billing Software — Lengths, Boxes, Sets & Plumber Khata',
    subtitle:
      'Handle Astral CPVC pipes by Length + Feet, Jaquar & Hindware fittings by Box + Piece, track plumber commissions & contractor credit limits, and recover cash locked in dead sanitary inventory.',
    screenshotSrc: '/screenshots/inventory-multiunit.png',
    screenshotAlt: 'SmartGodown Hardware & Plumbing Inventory with COIL, BOX, PKT and PCS stock valuation',
    screenshotCaption:
      'Multi-unit Hardware & Sanitaryware inventory view: real-time cost valuation, low-stock flags, and per-SKU unit conversions in one screen.',
    painTitle: 'Built for the Messy Reality of Hardware & Plumbing Counters',
    painIntro:
      'Hardware and sanitaryware counters carry thousands of fast-moving fittings alongside slow-moving bathroom fixtures, sold in Lengths, Packets, Boxes, Sets, and loose Pieces.',
    pains: [
      {
        title: 'PIPE LENGTH + FT & BOX + PCS Support',
        desc: 'Stock 10-ft or 20-ft CPVC/UPVC pipes and screws in Boxes/Packets, then sell loose feet or loose pieces seamlessly while SmartGodown converts base units automatically.',
      },
      {
        title: 'Plumber, Contractor & Builder Rate Tiers',
        desc: 'Offer fair dealer/plumber rates automatically based on party tier while remembering the exact Last Sold Rate charged to each regular contractor.',
      },
      {
        title: 'Credit Limit Guard & 1-Click Udhaar Reminders',
        desc: 'Prevent overdue credit surprises. When a contractor exceeds their Udhaar limit, billing locks for Owner approval — plus send itemized balance reminders on WhatsApp in one click.',
      },
      {
        title: 'Recover Cash Trapped in Dead Fittings Stock',
        desc: 'SmartGodown highlights sanitaryware, valves, and hardware SKUs sitting unsold for 60, 90, or 180+ days so you liquidate blocked capital instead of over-ordering.',
      },
    ],
    workflowTitle: 'How Hardware & Plumbing Wholesalers Use SmartGodown Daily',
    workflowSteps: [
      {
        step: '1. Organize Counter & Back Godown Shelves',
        detail: 'Separate Main Shop Counter stock from Back Godown bulk pipe/sanitary stock and record stock transfers in 1 click without losing track of units.',
      },
      {
        step: '2. Quick-Paste Large Plumber Estimates',
        detail: 'Copy or paste a plumber’s handwritten/WhatsApp list ("CPVC Elbow 10, Brass Tee 5, Jaquar Cock 2") directly into Quick Paste Order to populate invoices or estimates in seconds.',
      },
      {
        step: '3. Print Itemized Thermal Receipts & Collect via UPI QR',
        detail: 'Show exact GST split, HSN summary, and Dynamic UPI QR on counter prints (58mm/80mm thermal or A4/A5 GST format).',
      },
      {
        step: '4. Close Daily Cashbook & Evening Galla',
        detail: 'Tally Payment IN collections, supplier Payment OUT vouchers, daily hamali/tea expenses, and cash drawer denomination notes every evening in 2 minutes.',
      },
    ],
    checklistTitle: 'Hardware, Paint & Sanitaryware Capabilities',
    checklist: [
      'Full support for LENGTH/FT, BOX/PCS, PKT/PCS, KG/GM, LTR/ML, and SET conversions',
      'Quote / Estimate -> 1-click GST Tax Invoice or Delivery Challan conversion',
      'FEFO Batch & Expiry tracking for adhesives, sealants, waterproofing chemicals & paints',
      'Supplier inward bills with Inter-state IGST, RCM & ITC credit tracking',
      'Custom Barcode Label printing (2-Up Thermal & A4) for unbarcoded screws & fittings',
      'English, Hindi, Marathi, Gujarati, Tamil & Telugu interface for every counter staff member',
    ],
    faqs: [
      {
        q: 'Hardware aur plumbing dukan ke liye pipe (Length/Feet) aur screws (Box/Piece) kaise manage hota hai?',
        a: 'Aap har SKU ke liye Display Unit (LENGTH, BOX, PKT) aur Base Unit (FT, PCS) set kar sakte hain. Billing par loose feet ya loose pieces enter karne par stock accurate update hota hai.',
      },
      {
        q: 'Plumber aur contractor ka Udhaar khata aur credit limit control milta hai?',
        a: 'Haan. Har party ke liye Credit Limit aur Rate Tier set hota hai. Limit cross hone par staff bill aage nahi badha sakta bina Owner PIN ke, aur aap WhatsApp se 1 click mein payment reminder bhej sakte hain.',
      },
      {
        q: 'Kya internet band hone par bhi billing aur cashbook chalega?',
        a: 'Bilkul — SmartGodown bina internet ke chalta hai, isliye market mein network slow ho ya basement godown ho, aapka counter bilkul nahi rukta.',
      },
      {
        q: 'Can I import my existing Excel item list and party balances?',
        a: 'Yes. Use the built-in CSV/Excel Import Wizard for both Products and Parties (including Tally Master XML), so your counter goes live in minutes instead of weeks.',
      },
    ],
  },

  challan: {
    slug: '/delivery-challan-gst-invoice-software',
    badge: 'For Project Suppliers, Electrical Contractors & Site Material Distributors',
    seoTitle: 'Delivery Challan to GST Invoice Software India (Site Returns) — SmartGodown',
    seoDescription:
      'Dispatch material on Delivery Challan (DC), record unused site returns, and convert only net consumed qty into one GST Tax Invoice without double stock deduction.',
    h1: 'Delivery Challan to GST Invoice Software India — Track Site Dispatches & Unused Returns Cleanly',
    subtitle:
      'Contractors take extra cable, pipes, and fittings to construction sites and return unused stock days later. SmartGodown tracks site outward qty, records site returns, and converts only net consumed material into a GST Tax Invoice.',
    screenshotSrc: '/screenshots/pos-coil-mtr-upi.png',
    screenshotAlt: 'SmartGodown GST Invoice & Delivery Challan conversion workflow with CGST/SGST and UPI QR',
    screenshotCaption:
      'Convert net-consumed Delivery Challan items straight into a GST-compliant Tax Invoice with CGST/SGST/IGST, Sec 170 rounding, and e-Way Bill (>₹50k) JSON.',
    painTitle: 'The Site Delivery Challan Problem Every Indian Supplier Faces',
    painIntro:
      'If you write Challans in a paper register, returned coils get forgotten, net consumption is miscounted at month-end, or billing the Challan accidentally deducts your inventory a second time.',
    pains: [
      {
        title: 'Zero Double Stock Deduction',
        desc: 'Stock is deducted once when goods leave on Delivery Challan (DC). When converting that DC into a final GST Tax Invoice later, SmartGodown never subtracts inventory twice.',
      },
      {
        title: 'Partial & Multi-Date Site Returns',
        desc: 'Builder took 10 coils, 50 switches, and 20 pipes on Monday and returned 3 coils and 12 switches on Friday? Log Site Returns cleanly and invoice only what the site actually kept.',
      },
      {
        title: 'Credit Control & Site-Wise Pending Tracking',
        desc: 'See open unbilled Delivery Challans per builder or contractor at a glance so site material never slips through without getting billed before GST return filing.',
      },
      {
        title: 'e-Way Bill (> ₹50,000) & e-Invoice JSON Ready',
        desc: 'When consolidated challan-to-invoice totals exceed ₹50,000 or require IRN, export portal-ready e-Way Bill JSON and e-Invoice 1.1 JSON plus CA Tally XML in one click.',
      },
    ],
    workflowTitle: 'Clean 4-Step Delivery Challan Lifecycle in SmartGodown',
    workflowSteps: [
      {
        step: '1. Issue Delivery Challan (DC) in Seconds',
        detail: 'Select contractor/site party, pick mixed units (e.g. 5 COIL wire + 4 BOX MCBs), print a clean Delivery Challan slip with DC number and vehicle/site notes.',
      },
      {
        step: '2. Log Returned Unused Stock Back to Godown',
        detail: 'When material returns from site, open the open Challan and enter returned quantities — returned stock immediately restores back to your Main Shop or Back Godown.',
      },
      {
        step: '3. Convert Net Consumed Qty to GST Invoice',
        detail: 'Click Convert to Tax Invoice: SmartGodown bills strictly (Dispatched - Returned), calculates CGST/SGST/IGST & Sec 170 rounding, and shares the invoice via PDF / WhatsApp.',
      },
      {
        step: '4. Reconcile GST & Export Tally XML',
        detail: 'Every finalized invoice flows straight into GSTR-1 JSON, GSTR-3B Net Tax liability, and Tally XML for your CA.',
      },
    ],
    checklistTitle: 'Why Contractors & Suppliers Prefer SmartGodown DCs',
    checklist: [
      'Separate Challan Register vs Sales Tax Invoice Register cleanly auditable',
      'Supports mixed COIL + MTR quantities on Challans and Site Returns alike',
      'Cancel open Challan safely with automatic inventory rollback and Audit Log trail',
      'Party-tier rates & Last Sold Rate carry forward automatically from Challan to Invoice',
      'Print Challan or Tax Invoice on A4, A5, or thermal printers without formatting glitches',
      '100% offline SQLite storage — generate Challans even at zero-network industrial yards',
    ],
    faqs: [
      {
        q: 'Site se maal wapas aane par Delivery Challan se final GST bill kaise banta hai?',
        a: 'SmartGodown mein pehle DC par bheje gaye items ki entry hoti hai. Site se bacha hua maal wapas aane par aap Site Return log karte hain, aur phir 1 click mein sirf use hue (net consumed) maal ka GST Tax Invoice ban jata hai — bina double stock katne ke.',
      },
      {
        q: 'Kya Delivery Challan cancel karne par stock wapas godown mein add ho jata hai?',
        a: 'Haan. Agar open Challan cancel kiya jaye toh stock automatically rollback ho kar wapas available quantity mein jud jata hai aur Audit Log mein entry record hoti hai.',
      },
      {
        q: '₹50,000 se upar ke challan invoice ke liye e-Way Bill JSON milta hai kya?',
        a: 'Haan. Bill ₹50,000 se zyada hone par SmartGodown mein e-Way Bill JSON aur e-Invoice 1.1 JSON export built-in hai.',
      },
      {
        q: 'Do Challan-converted invoices sync cleanly into Tally XML?',
        a: 'Yes. Once converted to a GST Tax Invoice, the bill appears cleanly in Sales Register, GSTR-1 JSON, and 1-click Tally XML export for your Chartered Accountant.',
      },
    ],
  },

  offline: {
    slug: '/offline-billing-software-without-internet',
    badge: '100% Offline SQLite Desktop ERP • Zero Cloud Lock or Monthly Server Fees',
    seoTitle: 'Offline Billing Software Without Internet (Basement Godowns & Tier-2/3 Shops) — SmartGodown',
    seoDescription:
      'Run fast GST billing, stock transfers, Cashbook & GSTR reports 100% offline on Windows 10/11 — zero internet needed inside basement godowns or weak-network markets.',
    h1: 'Offline Billing Software Without Internet — Zero Cloud Lag Inside Shop Counters & Basement Godowns',
    subtitle:
      'Broadband disconnects, Jio drops inside steel godowns, and cloud apps spin while customers wait at your counter. SmartGodown runs 100% locally on your Windows PC in power-cut-safe SQLite WAL mode.',
    screenshotSrc: '/screenshots/dashboard-overview.png',
    screenshotAlt: 'SmartGodown Offline Business Overview Dashboard running locally on Windows SQLite without internet',
    screenshotCaption:
      'Instant local performance: Business Overview, KPIs, Category Valuation & Stock Health load locally in milliseconds with zero internet.',
    painTitle: 'Why Cloud Billing Slows Down Indian Wholesale Markets',
    painIntro:
      'In basement markets, crowded hardware lanes, and Tier-2/Tier-3 industrial estates, waiting 15 seconds per invoice screen or losing access when Wi-Fi fails costs real sales.',
    pains: [
      {
        title: 'True Zero-Internet Desktop Speed (<15ms Search)',
        desc: 'All 10 modules — POS Billing, Inventory, Purchases, Challans, Parties, Cashbook, Analytics & 14 GST Reports — run locally on your PC without calling any remote server.',
      },
      {
        title: 'Power-Cut Safe SQLite WAL Engine',
        desc: 'Sudden voltage drop mid-bill? Write-Ahead Logging (WAL) keeps your database intact and crash-proof across abrupt shutdowns.',
      },
      {
        title: 'Double Auto-Backup Safety (Drive D + Google Drive / OneDrive)',
        desc: 'SmartGodown automatically mirrors hot database snapshots to a secondary local folder (e.g. D:\\SmartGodown_Backups) and your optional OneDrive/Google Drive local sync folder when internet returns.',
      },
      {
        title: 'Your Business Prices & Profit Margins Never Leave Your PC',
        desc: 'Unlike cloud apps storing your customer list, supplier buying costs, and turnover on external servers, SmartGodown keeps 100% of business data strictly on your counter computer.',
      },
    ],
    workflowTitle: 'How Offline-First Works Seamlessly on Any Windows 10 / 11 PC',
    workflowSteps: [
      {
        step: '1. Install Once (~91 MB, No Internet Required After Download)',
        detail: 'Download SmartGodown-1.0.0-x64.exe once, click More info -> Run anyway on Windows SmartScreen, and complete the 60-second shop Welcome Wizard.',
      },
      {
        step: '2. Run Entire Shop & Multi-Godown Billing Offline',
        detail: 'Create GST invoices, print Dynamic UPI QR receipts, track Cashbook Galla tally, and search 10,000+ SKUs instantly even with Wi-Fi unplugged.',
      },
      {
        step: '3. Mirror Hot Backups Automatically',
        detail: 'Point Settings -> Backup to Drive D: and/or your Google Drive local folder so your shop data stays protected even if hardware fails.',
      },
      {
        step: '4. Export Portal Files When Ready to File GST',
        detail: 'Generate GSTR-1 JSON, GSTR-3B Summary, GSTR-2B Reconciliation, and Tally XML offline and send them to your CA over WhatsApp or email.',
      },
    ],
    checklistTitle: 'Hardware, Performance & Offline Reliability Specs',
    checklist: [
      'Cold start in under 3 seconds; FTS5 SKU lookup verified in ~2ms across 10,000 items',
      'Runs smoothly on standard shop Windows 10 / 11 PCs (4 GB RAM minimum, 64-bit)',
      'Offline Ed25519 cryptographic license key verification — no monthly cloud check-in required',
      'Built-in Offline Rule-Based AI Inventory Assistant (+ optional local Ollama 127.0.0.1 LLM)',
      'Supports 6 Indian UI languages natively offline: English, Hindi, Gujarati, Marathi, Tamil, Telugu',
      'Includes free 14-day full trial before choosing Standard Retail (₹2,999/yr), Distributor Pro (₹4,999/yr), or 3-Year Pro Shield (₹11,999)',
    ],
    faqs: [
      {
        q: 'Bina internet GST billing aur thermal invoice print bina ruke chalega kya?',
        a: 'Haan. SmartGodown 100% offline Windows software hai. Wi-Fi band ho ya basement godown mein tower na ho, aap bilkul normal speed se bill, UPI QR, thermal print aur stock transfer kar sakte hain.',
      },
      {
        q: 'Light chali jaye toh mera bill ya database corrupt hoga kya?',
        a: 'Nahi. SmartGodown SQLite WAL mode use karta hai jo sudden power cut se data ko safe rakhta hai, aur saath hi secondary drive (D:\\) par auto-backup snapshots bhi save hote rehte hain.',
      },
      {
        q: 'Kya isme koi monthly cloud server fee ya per-invoice charge hai?',
        a: 'Nahi. Koi per-invoice ya cloud storage charge nahi hai. Standard Retail ₹2,999/year, Distributor Pro ₹4,999/year, aur 3-Year Pro Shield ₹11,999 (3 saal ke saare GST updates + free Done-For-You setup ke saath) hai. PC kharab hone par hardware transfer free hai.',
      },
      {
        q: 'What if I open the Windows installer and see "Windows protected your PC"?',
        a: 'That is standard Windows SmartScreen for new offline desktop software without an expensive hardware EV certificate. Just click "More info" -> "Run anyway" to install safely.',
      },
    ],
  },
};
