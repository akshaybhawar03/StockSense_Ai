import { SITE_CONFIG } from '@/config/site';
import { SeoHead } from '@/app/components/SeoHead';

export function PrivacyPolicy() {
  return (
    <div className="bg-[#F4F6F9] text-slate-900 pt-24 pb-16">
      <SeoHead
        title="Privacy Policy | SmartGodown by Thinkstacktechnologies"
        description="Read how SmartGodown keeps 100% of billing, stock, and customer data locally on your Windows PC. Operated by Thinkstacktechnologies, Pune."
        canonicalPath="/privacy"
      />
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
        <h1 className="text-3xl font-extrabold">Privacy Policy</h1>
        <p className="text-sm text-slate-600">
          Effective Date: December 2026 • Operated by <strong>{SITE_CONFIG.legalEntity}</strong> ({SITE_CONFIG.address}) • GST Registration: {SITE_CONFIG.gstStatus}
        </p>

        <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-2">
          <h2 className="font-bold text-lg">1. 100% Local Business Data Ownership</h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            SmartGodown desktop software stores all inventory, GST invoices, party ledgers, cashbook entries, and reports strictly on your local Windows computer inside SQLite (<code>%APPDATA%\SmartGodown\smartgodown.db</code>). SmartGodown never uploads your bills, prices, or profit margins to third-party cloud servers.
          </p>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-2">
          <h2 className="font-bold text-lg">2. Website Inquiry &amp; License Activation Data</h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            When you submit an inquiry or license request on smartgodown.in, we collect only the contact details you provide (Business Name, Email, Phone, Plan, and 32-character Machine ID) solely to issue and support your signed offline Ed25519 license key.
          </p>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-2">
          <h2 className="font-bold text-lg">3. Optional Local Integrations &amp; Contact</h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            WhatsApp sharing opens <code>wa.me</code> on your device only when clicked. Backup mirroring writes solely to your chosen local drive or sync directory. Contact{' '}
            <a href={`mailto:${SITE_CONFIG.supportEmail}`} className="text-blue-600 underline">
              {SITE_CONFIG.supportEmail}
            </a>{' '}
            for privacy requests.
          </p>
        </div>
      </div>
    </div>
  );
}

export function TermsOfService() {
  return (
    <div className="bg-[#F4F6F9] text-slate-900 pt-24 pb-16">
      <SeoHead
        title="Software License & Commercial Terms | SmartGodown"
        description="Commercial license terms for SmartGodown 14-day free trial, Standard Retail, Distributor Pro, and 3-Year Pro Shield plans by Thinkstacktechnologies."
        canonicalPath="/terms"
      />
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
        <h1 className="text-3xl font-extrabold">Software License &amp; Commercial Terms</h1>
        <p className="text-sm text-slate-600">
          Issued by <strong>{SITE_CONFIG.legalEntity}</strong>, {SITE_CONFIG.address} • GST Status: {SITE_CONFIG.gstStatus}.
        </p>

        <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-2">
          <h2 className="font-bold text-lg">1. Free 14-Day Evaluation Trial</h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            Every user receives a 14-day full-feature evaluation on Windows prior to purchasing a license key. Because the software can be evaluated thoroughly with real catalog data, paid license keys are issued bound to your submitted Machine ID.
          </p>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-2">
          <h2 className="font-bold text-lg">2. License Entitlement, 3-Year Shield &amp; Free PC Replacement Guarantee</h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            Standard Retail (1 year), Distributor Pro (1 year), and 3-Year Pro Shield (3 full GST years with schema updates) use offline Ed25519 verification bound to your primary billing PC&apos;s Machine ID (with optional local Shop Wi-Fi LAN extension for 2nd counter PC &amp; owner phone). <strong>Free Hardware-Replacement Guarantee:</strong> if your shop PC fails, is formatted, or upgraded, Thinkstacktechnologies transfers your remaining license validity to your replacement Windows PC free of charge within 24 hours via{' '}
            <a href={`mailto:${SITE_CONFIG.supportEmail}`} className="text-blue-600 underline">
              {SITE_CONFIG.supportEmail}
            </a>{' '}
            or WhatsApp ({SITE_CONFIG.phoneDisplay}).
          </p>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-2">
          <h2 className="font-bold text-lg">3. GST &amp; Accounting Responsibility</h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            SmartGodown provides GST calculation, GSTR-1/2B/3B reports, e-Way Bill JSON, e-Invoice JSON, and Tally XML tools based on user-configured tax rates, HSN codes, and GSTINs. Users and their Chartered Accountants remain responsible for verifying final statutory filings on the GST portal.
          </p>
        </div>
      </div>
    </div>
  );
}
