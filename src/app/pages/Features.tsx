import { Link } from 'react-router';
import { Download, FileText, FileSpreadsheet } from 'lucide-react';
import { SITE_CONFIG } from '@/config/site';
import { SeoHead } from '@/app/components/SeoHead';
import { InstallerTrustLine } from '@/app/components/InstallerTrustLine';
import { trackEvent, triggerTrialDownload } from '@/lib/analytics';
import { getRouteSeo } from '@/data/seoMeta';

const MODULES = [
  {
    title: '1. Business Overview Dashboard',
    points: [
      "Live Today's Sales, Monthly Revenue, Stock Valuation & Alert KPIs",
      'Stock Health Donut (Healthy, Low, Out of Stock, Dead Stock)',
      'Category Valuation bars & Top 5 Moving SKUs',
      'Live Action Bell (Overdue Udhaar, Low Stock, Dead Stock, FEFO Expiry)',
    ],
  },
  {
    title: '2. Multi-Unit & Multi-Godown Inventory',
    points: [
      'Full-text FTS5 search across 10,000+ SKUs in <15ms by Brand, Size, HSN or Alias',
      'COIL/MTR, LENGTH/FT, BOX/PCS, PKT/PCS unit conversions',
      'Main Shop Counter vs Back Godown stock & 1-click inter-godown transfers',
      'CSV/Excel Import Wizard, Smart Reorder POs, & A4/Thermal 2-Up Barcode labels',
    ],
  },
  {
    title: '3. Fast Counter POS, Challans & Quotes',
    points: [
      'F2 Instant POS, F8 Park/Resume multiple bills, F9 quick save & Repeat Bill',
      'Mixed-unit billing (2 COIL + 15 MTR), Party Tiers & Last Sold Rate memory',
      'Delivery Challans (DC): Dispatch to sites, log Site Returns & convert net qty to GST Tax Invoice',
      'Dynamic upi://pay QR, A4/A5/58mm/80mm PDFs, Silent Print & WhatsApp bill sharing',
    ],
  },
  {
    title: '4. Purchases & Supplier ITC',
    points: [
      'Inward Purchase Bills with Intra/Inter-state GST, ITC & Reverse Charge (RCM)',
      'Quick-Paste multiline inward entry & FEFO Batch / Expiry assignment',
      'Track DRAFT and ORDERED POs and Receive stock cleanly',
    ],
  },
  {
    title: '5. Parties, Rate Tiers & Khata Ledger',
    points: [
      'Manage Customers, Suppliers & Dual Parties with GSTIN validation',
      'Assign Walk-in, Contractor, Sub-Dealer, or Wholesaler rate tiers',
      'Credit Limit alerts (with Owner PIN override) & 1-click WhatsApp Udhaar reminders',
      'Bulk import from CSV, Excel, or Tally Master XML',
    ],
  },
  {
    title: '6. Cashbook & Evening Galla Tally',
    points: [
      'Record Payment IN (collections) & Payment OUT (supplier payouts) with PDF vouchers',
      'Daily shop expenses tracking across categorized heads',
      'Physical cash note drawer reconciliation vs expected Galla cash + EOD closing PDF',
    ],
  },
  {
    title: '7. 14 GST & Business Reports + Tally XML',
    points: [
      'Stock Register, Sales & Purchase Registers, Profit & Loss, Party Ledger',
      'Stock Valuation, Low Stock, Per-Godown Dead Stock, Stock Ageing & FEFO Expiry',
      'GSTR-1 (B2B/B2C/HSN + JSON), GSTR-3B Net Tax (Rule 88A), GSTR-2B Reconciliation',
      'e-Way Bill JSON (> ₹50k), e-Invoice 1.1 JSON, & Balanced Sales/Purchase TallyPrime XML',
    ],
  },
  {
    title: '8. Analytics & Turnover Insights',
    points: [
      '30-day revenue trends, category margin breakdown & stock turnover ratio',
      '60/90/180+ day ageing buckets to clear slow-moving inventory fast',
    ],
  },
  {
    title: '9. Offline AI Inventory Assistant',
    points: [
      'Built-in rule-based natural language queries over your local SQLite database',
      'Optional local Ollama integration (127.0.0.1:11434) with zero cloud data leakage',
    ],
  },
  {
    title: '10. RBAC Security, Backups & 6 Languages',
    points: [
      'Staff vs Owner role permissions + Security Audit Log for overrides & deletions',
      'Opt-in 2-PC Shop Wi-Fi LAN Hub (/pos & Owner /mobile) + Daily Offline Snapshot HTML',
      'Hot SQLite backups to secondary drive & OneDrive/Google Drive local sync folder',
      'Switch instantly between English, Hindi, Gujarati, Marathi, Tamil & Telugu',
    ],
  },
];

export function Features() {
  const seo = getRouteSeo('/features')!;

  return (
    <div className="bg-[#F4F6F9] text-slate-900 pt-24 pb-16">
      <SeoHead
        title={seo.title}
        description={seo.description}
        canonicalPath={seo.path}
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <span className="inline-block px-3 py-1 rounded-full bg-blue-100 text-blue-700 text-xs font-bold">
          Complete Offline Desktop Architecture
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold mt-3 mb-3">
          All 10 Modules Built Into SmartGodown Desktop
        </h1>
        <p className="text-slate-600 max-w-3xl mb-6">
          One lightweight Windows application covering everything from barcode counter billing and godown stock transfers to CA-ready GST filings and daily drawer cash tallying.
        </p>

        <div className="flex flex-wrap gap-3 mb-4">
          <a
            href={SITE_CONFIG.downloadUrl}
            download
            onClick={() => triggerTrialDownload('features_page')}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm"
          >
            <Download className="w-4 h-4" />
            Download Windows Trial (.exe)
          </a>
          <a
            href={SITE_CONFIG.screenshotsPdfUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent('pdf_tour_download', { button_location: 'features_page' })}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm"
          >
            <FileText className="w-4 h-4" />
            Open 24-Screen Visual Gallery (PDF)
          </a>
          <a
            href={SITE_CONFIG.sampleCsvUrl}
            download
            onClick={() => trackEvent('sample_csv_download', { button_location: 'features_page' })}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white border border-slate-300 hover:bg-slate-50 text-slate-900 font-semibold text-sm"
          >
            <FileSpreadsheet className="w-4 h-4 text-emerald-600" />
            Download Sample Electrical CSV
          </a>
        </div>
        <div className="space-y-2 mb-8 max-w-2xl">
          <InstallerTrustLine />
          <p className="text-xs text-amber-900 bg-amber-50 border border-amber-200 rounded-lg px-3.5 py-2">
            <strong>Windows Install Tip:</strong> If Windows SmartScreen pops up on first launch, click <strong>More info → Run anyway</strong>.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-5">
          {MODULES.map((mod) => (
            <div key={mod.title} className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs">
              <h2 className="text-lg font-bold text-slate-900 mb-3">{mod.title}</h2>
              <ul className="space-y-2 text-sm text-slate-600 list-disc pl-5">
                {mod.points.map((pt) => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-10 bg-gradient-to-r from-slate-900 to-blue-900 text-white rounded-2xl p-6 sm:p-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h3 className="text-xl font-bold mb-1">Want to Test Multi-Unit Math Right Now?</h3>
            <p className="text-sm text-slate-300">
              Open our free online GST &amp; Wire Coil-to-Meter calculator or check the full user setup manual.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link to="/calculator" className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 font-bold text-sm">
              Open Free Calculator
            </Link>
            <Link to="/guide" className="px-5 py-2.5 rounded-xl bg-white text-slate-900 hover:bg-slate-100 font-bold text-sm">
              Read Setup Guide
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
