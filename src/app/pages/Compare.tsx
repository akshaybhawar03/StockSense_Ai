import { Link } from 'react-router';
import { Download } from 'lucide-react';
import { SITE_CONFIG } from '@/config/site';
import { SeoHead } from '@/app/components/SeoHead';
import { trackEvent } from '@/lib/analytics';

const ROWS = [
  ['Works 100% Offline Inside Godowns', 'Yes (Local WAL SQLite)', 'Yes (Local)', 'Partial / Cloud Sync', 'Yes, prone to corruption'],
  ['Mixed 2 COIL + 15 MTR Counter Billing', 'Native 1-Click Conversion', 'Complex alternate units', 'Basic 1-level unit only', 'Manual calculator needed'],
  ['Delivery Challan + Site Return → Tax Invoice', 'Built-In (No Double Deduction)', 'Manual voucher config', 'Limited', 'Paper register chaos'],
  ['Contractor / Sub-Dealer Tiers + Last Rate', 'Automatic Per-Party Memory', 'Price levels (complex UI)', 'Basic wholesale/retail', 'Staff guesses or forgets'],
  ['Hide Margins & Lock Discounts w/ Owner PIN', 'Built-In RBAC + Audit Log', 'Security control rules', 'Higher-tier add-on', 'No protection'],
  ['Dynamic UPI QR + 58/80mm Thermal PDF', 'Built-In', 'Requires TDL add-ons', 'Included', 'Not possible'],
  ['CA Handoff (GSTR-1/2B/3B + Tally XML)', '1-Click Export Included', 'Native', 'Extra-tier reports', 'Days of manual CA typing'],
  ['Annual / Lifetime Cost', '₹2,999–₹4,999/yr (or ₹11,999 Lifetime)', 'High upfront + annual TSS', 'Recurring annual fees', 'Free, high shrinkage loss'],
];

export function Compare() {
  return (
    <div className="bg-[#F4F6F9] text-slate-900 pt-24 pb-16">
      <SeoHead
        title="SmartGodown vs TallyPrime vs Cloud Billing vs Excel | Counter ERP Comparison"
        description="Compare SmartGodown Offline vs TallyPrime, cloud apps & Excel for COIL + MTR counter billing, Delivery Challans, staff PIN protection, and 1-click CA Tally XML export."
        canonicalPath="/compare"
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <span className="inline-block px-3 py-1 rounded-full bg-blue-100 text-blue-700 text-xs font-bold">
          Honest Comparison for Indian Distributors
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold mt-3 mb-3">
          SmartGodown vs. TallyPrime vs. Cloud Billing vs. Excel
        </h1>
        <p className="text-slate-600 max-w-3xl mb-8">
          Keep Tally for your Chartered Accountant's year-end balance sheet—use SmartGodown at the counter and godown for 3x faster billing at a fraction of the cost.
        </p>

        <div className="bg-white border border-slate-200 rounded-2xl overflow-x-auto shadow-xs">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-50 border-b border-slate-200 text-xs uppercase text-slate-600">
              <tr>
                <th className="p-4">Capability</th>
                <th className="p-4 text-emerald-700">SmartGodown Offline</th>
                <th className="p-4">TallyPrime</th>
                <th className="p-4">Cloud Billing Apps</th>
                <th className="p-4">Excel / Register</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {ROWS.map(([cap, sg, tally, cloud, excel]) => (
                <tr key={cap}>
                  <td className="p-4 font-bold text-slate-900">{cap}</td>
                  <td className="p-4 font-bold text-emerald-700 bg-emerald-50/40">{sg}</td>
                  <td className="p-4 text-slate-600">{tally}</td>
                  <td className="p-4 text-slate-600">{cloud}</td>
                  <td className="p-4 text-slate-600">{excel}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-10 bg-gradient-to-r from-slate-900 to-blue-900 text-white rounded-2xl p-6 sm:p-8 flex flex-wrap justify-between items-center gap-4">
          <div>
            <h3 className="text-xl font-bold mb-1">Already Using Tally or Excel? Start Without Re-Typing!</h3>
            <p className="text-sm text-slate-300">
              Upload your existing Excel SKU sheet in 2 minutes, test mixed-unit billing for 14 days free, and export Tally XML straight to your CA.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href={SITE_CONFIG.downloadUrl}
              onClick={() => trackEvent('trial_download', { location: 'compare_bottom_cta' })}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 font-bold text-sm"
            >
              <Download className="w-4 h-4" /> Download 14-Day Trial
            </a>
            <Link to="/guide" className="px-5 py-2.5 rounded-xl bg-white text-slate-900 hover:bg-slate-100 font-bold text-sm">
              Read Setup Guide
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
