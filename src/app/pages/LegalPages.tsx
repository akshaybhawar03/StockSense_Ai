import { SITE_CONFIG } from '@/config/site';

export function PrivacyPolicy() {
  return (
    <div className="bg-[#F4F6F9] text-slate-900 pt-24 pb-16">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
        <h1 className="text-3xl font-extrabold">Privacy Policy</h1>
        <p className="text-sm text-slate-600">
          Effective Date: December 2026 • Applies to SmartGodown Desktop Software &amp; smartgodown.in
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
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
        <h1 className="text-3xl font-extrabold">Software License &amp; Commercial Terms</h1>
        <p className="text-sm text-slate-600">
          Applies to SmartGodown Desktop Trial, Annual &amp; Perpetual Offline Licenses.
        </p>

        <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-2">
          <h2 className="font-bold text-lg">1. Free 14-Day Evaluation Trial</h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            Every user receives a 14-day full-feature evaluation on Windows prior to purchasing a license key. Because the software can be evaluated thoroughly with real catalog data, paid license keys are issued bound to your submitted Machine ID.
          </p>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-2">
          <h2 className="font-bold text-lg">2. License Entitlement &amp; Machine Binding</h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            Standard (1 year), Distributor Pro (1 year), and Enterprise Lifetime (perpetual) licenses use offline Ed25519 verification bound to your billing PC&apos;s Machine ID. Hardware replacement transfers are supported via{' '}
            <a href={`mailto:${SITE_CONFIG.supportEmail}`} className="text-blue-600 underline">
              {SITE_CONFIG.supportEmail}
            </a>.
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
