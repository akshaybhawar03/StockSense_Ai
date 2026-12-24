import { Link } from 'react-router';
import { CheckCircle2, Download, MessageCircle } from 'lucide-react';
import { SITE_CONFIG, buildWhatsAppUrl } from '@/config/site';
import { SeoHead } from '@/app/components/SeoHead';
import { InstallerTrustLine } from '@/app/components/InstallerTrustLine';
import { trackEvent, triggerTrialDownload } from '@/lib/analytics';
import { getRouteSeo } from '@/data/seoMeta';

export function Pricing() {
  const seo = getRouteSeo('/pricing')!;

  return (
    <div className="bg-[#F4F6F9] text-slate-900 pt-24 pb-16">
      <SeoHead
        title={seo.title}
        description={seo.description}
        canonicalPath={seo.path}
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <span className="inline-block px-3 py-1 rounded-full bg-blue-100 text-blue-700 text-xs font-bold">
          Transparent Offline Pricing • Zero Per-Invoice Fees
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold mt-3 mb-3">
          Choose the Plan That Fits Your Counter
        </h1>
        <p className="text-slate-600 max-w-2xl mb-10">
          Every paid plan activates via offline Ed25519 key bound to your billing PC — with a <strong>Free Hardware-Replacement Transfer Guarantee</strong> if your PC crashes or is upgraded. Start with a 14-day full-feature trial first.
        </p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <div className="bg-white border border-slate-200 rounded-2xl p-6 flex flex-col justify-between">
            <div>
              <h2 className="text-lg font-bold">14-Day Free Trial</h2>
              <p className="text-3xl font-extrabold mt-2">
                ₹0 <span className="text-xs font-medium text-slate-500">/ 14 days</span>
              </p>
              <ul className="mt-5 space-y-2.5 text-sm text-slate-600">
                <li className="flex gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />All 10 ERP Modules unlocked</li>
                <li className="flex gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />Excel / CSV catalog upload</li>
                <li className="flex gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />Upgrade anytime keeping local data</li>
              </ul>
            </div>
            <a
              href={SITE_CONFIG.downloadUrl}
              download
              onClick={() => triggerTrialDownload('pricing_free_card')}
              className="mt-6 inline-flex justify-center items-center gap-2 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 font-bold text-sm"
            >
              <Download className="w-4 h-4" /> Download .exe
            </a>
            <p className="mt-2 text-[11px] text-slate-500 text-center">
              If SmartScreen prompts: More info → Run anyway
            </p>
            <div className="mt-2 flex justify-center">
              <InstallerTrustLine compact />
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl p-6 flex flex-col justify-between">
            <div>
              <span className="inline-block px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700 text-xs font-bold mb-2">
                1 Counter PC
              </span>
              <h2 className="text-lg font-bold">Standard Retail</h2>
              <p className="text-3xl font-extrabold mt-2">
                ₹2,999 <span className="text-xs font-medium text-slate-500">/ year</span>
              </p>
              <ul className="mt-5 space-y-2.5 text-sm text-slate-600">
                <li className="flex gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />1 Counter PC • up to 3 Staff Logins &amp; 25,000 SKUs</li>
                <li className="flex gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />COIL+MTR Wire Conversion + Fast GST POS</li>
                <li className="flex gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />Dynamic UPI QR + 58/80mm Thermal PDF</li>
                <li className="flex gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />Cashbook Galla + 1-Click TallyPrime XML</li>
              </ul>
            </div>
            <Link
              to="/#activate"
              className="mt-6 text-center py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm"
            >
              Activate Standard
            </Link>
          </div>

          <div className="bg-white border-2 border-blue-600 rounded-2xl p-6 shadow-lg flex flex-col justify-between">
            <div>
              <span className="inline-block px-2.5 py-0.5 rounded-full bg-blue-100 text-blue-700 text-xs font-bold mb-2">
                Most Popular • ~₹14/day
              </span>
              <h2 className="text-lg font-bold">Distributor Pro</h2>
              <p className="text-3xl font-extrabold mt-1">
                ₹4,999 <span className="text-xs font-medium text-slate-500">/ year</span>
              </p>
              <ul className="mt-5 space-y-2.5 text-sm text-slate-600">
                <li className="flex gap-2"><CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />1 Main PC + 2nd Counter LAN POS &amp; Owner Wi-Fi</li>
                <li className="flex gap-2"><CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />Up to 10 Staff Logins, Multi-Godown &amp; Challans</li>
                <li className="flex gap-2"><CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />Per-Godown Dead Stock &amp; Owner PIN Cost Lock</li>
                <li className="flex gap-2"><CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />GSTR-1/2B/3B, e-Way &amp; Sales/Purchase Tally XML</li>
              </ul>
            </div>
            <Link
              to="/#activate"
              className="mt-6 text-center py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm"
            >
              Activate Distributor Pro
            </Link>
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl p-6 flex flex-col justify-between">
            <div>
              <span className="inline-block px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold mb-2">
                Save ₹2,998 • Best Long-Term Value
              </span>
              <h2 className="text-lg font-bold">3-Year Pro Shield</h2>
              <p className="text-3xl font-extrabold mt-2">
                ₹11,999 <span className="text-xs font-medium text-slate-500">/ 3 years</span>
              </p>
              <ul className="mt-5 space-y-2.5 text-sm text-slate-600">
                <li className="flex gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />3 Full GST Years + all v1.x GST &amp; schema updates</li>
                <li className="flex gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />Up to 25 Staff Logins, 100k SKUs &amp; 2-PC LAN Hub</li>
                <li className="flex gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />₹1,500 Done-For-You Catalog &amp; Printer Setup FREE</li>
                <li className="flex gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />Free Hardware-Replacement License Transfer Guarantee</li>
              </ul>
            </div>
            <Link
              to="/#activate"
              className="mt-6 text-center py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm"
            >
              Get 3-Year Pro Shield
            </Link>
          </div>
        </div>

        <div className="mt-10 bg-white border border-slate-200 rounded-2xl p-6 flex flex-wrap justify-between items-center gap-4">
          <div className="max-w-2xl">
            <h3 className="font-bold text-lg text-slate-900">Done-For-You Excel / Tally Setup + Free PC Replacement Guarantee</h3>
            <p className="text-sm text-slate-600 mt-1">
              We import your existing Excel/Tally catalog, configure GSTIN, thermal printer &amp; UPI QR (<strong>₹1,500 one-time — FREE on 3-Year Pro Shield</strong>). Plus, if your billing PC ever fails or is upgraded, we transfer your valid key to your new Windows PC <strong>100% free within 24 hours</strong>.
            </p>
          </div>
          <a
            href={buildWhatsAppUrl('Hi SmartGodown team, I want details on Paid License / Done-For-You Setup.')}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent('whatsapp_click', { button_location: 'pricing_setup_banner' })}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm"
          >
            <MessageCircle className="w-4 h-4" /> Talk on WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
}
