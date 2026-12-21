import { Link } from 'react-router';
import {
  CheckCircle2,
  Download,
  FileText,
  MessageCircle,
  ShieldCheck,
  Smartphone,
  ArrowRight,
  ChevronDown,
  FileSpreadsheet,
} from 'lucide-react';
import { SITE_CONFIG, buildWhatsAppUrl } from '@/config/site';
import { SeoHead } from '@/app/components/SeoHead';
import { trackEvent, buildSendToPcWhatsAppUrl } from '@/lib/analytics';
import { NICHE_PAGES, type NichePageConfig } from '@/data/nichePages';

const OTHER_LINKS = [
  { slug: '/electrical-shop-billing-software', label: 'Electrical (COIL + MTR)' },
  { slug: '/hardware-plumbing-billing-software', label: 'Hardware & Plumbing' },
  { slug: '/delivery-challan-gst-invoice-software', label: 'Delivery Challans (DC)' },
  { slug: '/offline-billing-software-without-internet', label: '100% Offline Godowns' },
];

export function NicheLandingPage({ config }: { config: NichePageConfig }) {
  return (
    <div className="bg-[#F4F6F9] text-slate-900 pt-24 pb-16">
      <SeoHead
        title={config.seoTitle}
        description={config.seoDescription}
        canonicalPath={config.slug}
      />

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-6 space-y-5">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-100 text-blue-700 text-xs font-bold">
              {config.badge}
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 leading-tight">
              {config.h1}
            </h1>
            <p className="text-base text-slate-600 leading-relaxed">{config.subtitle}</p>

            <div className="flex flex-wrap gap-3 pt-1">
              <a
                href={SITE_CONFIG.downloadUrl}
                onClick={() => trackEvent('trial_download', { location: `niche_${config.slug}` })}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm shadow-sm transition-colors"
              >
                <Download className="w-4 h-4" />
                Download 14-Day Windows Trial (.exe)
              </a>
              <a
                href={SITE_CONFIG.screenshotsPdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('pdf_tour_open', { location: `niche_${config.slug}` })}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-sm transition-colors"
              >
                <FileText className="w-4 h-4" />
                24-Screen Tour (PDF)
              </a>
              <a
                href={buildWhatsAppUrl(`Namaste! I checked ${config.slug} on smartgodown.in and want a 14-day trial / shop demo.`)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('whatsapp_click', { location: `niche_${config.slug}` })}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white hover:bg-slate-50 text-slate-900 border border-slate-300 font-semibold text-sm transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-emerald-600" />
                WhatsApp Demo
              </a>
            </div>

            {/* Mobile-to-PC Capture */}
            <div className="sm:hidden rounded-2xl bg-emerald-50 border border-emerald-200 p-4 space-y-2">
              <div className="flex items-center gap-2 text-emerald-900 font-bold text-sm">
                <Smartphone className="w-4 h-4 text-emerald-700 shrink-0" />
                On Mobile? Send Windows Installer to Your PC
              </div>
              <a
                href={buildSendToPcWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('whatsapp_click', { location: `niche_mobile_${config.slug}` })}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm"
              >
                <MessageCircle className="w-4 h-4" />
                Send Trial Link to My WhatsApp / PC
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>

            <div className="inline-flex items-start gap-2 rounded-xl bg-amber-50 border border-amber-200 px-3.5 py-2.5 text-xs text-amber-950">
              <ShieldCheck className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
              <span>
                <strong>Windows SmartScreen Tip:</strong> If Windows shows <em>&ldquo;Windows protected your PC&rdquo;</em> on launch, click <strong>More info → Run anyway</strong>. Built by {SITE_CONFIG.legalEntity} (Pune).
              </span>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="bg-white border border-slate-200 rounded-2xl shadow-lg overflow-hidden">
              <div className="bg-slate-900 text-slate-100 px-4 py-2.5 text-xs font-semibold flex justify-between items-center">
                <span>SmartGodown Desktop App • Actual Screen</span>
                <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 text-[11px]">Windows 10 / 11 Offline</span>
              </div>
              <div className="p-2.5 bg-slate-100">
                <img
                  src={config.screenshotSrc}
                  alt={config.screenshotAlt}
                  className="w-full h-auto rounded-xl border border-slate-300 shadow-xs"
                />
              </div>
              <p className="px-4 py-3 text-xs text-slate-600 bg-white border-t border-slate-200">
                {config.screenshotCaption}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Pain Points Solved */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="max-w-3xl mb-7">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">{config.painTitle}</h2>
          <p className="text-slate-600 mt-2">{config.painIntro}</p>
        </div>

        <div className="grid md:grid-cols-2 gap-5">
          {config.pains.map((item) => (
            <div key={item.title} className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs">
              <h3 className="font-bold text-slate-900 text-lg mb-2">{item.title}</h3>
              <p className="text-sm text-slate-600 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 4-Step Counter Workflow + Feature Checklist */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 grid lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-xs">
          <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 mb-5">{config.workflowTitle}</h2>
          <div className="space-y-4">
            {config.workflowSteps.map((ws) => (
              <div key={ws.step} className="rounded-xl bg-slate-50 border border-slate-200 p-4">
                <h3 className="font-bold text-blue-700 text-sm mb-1">{ws.step}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{ws.detail}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 space-y-5">
          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs">
            <h2 className="text-xl font-extrabold text-slate-900 mb-4">{config.checklistTitle}</h2>
            <ul className="space-y-3 text-sm text-slate-700">
              {config.checklist.map((pt) => (
                <li key={pt} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-gradient-to-br from-slate-900 to-blue-900 text-white rounded-2xl p-6">
            <h3 className="font-bold text-lg mb-2">Already Have Tally or an Excel Sheet?</h3>
            <p className="text-xs text-slate-200 leading-relaxed mb-4">
              Don&apos;t throw away your CA&apos;s workflow. Import your item sheet into SmartGodown in 2 minutes, bill faster at the counter, and export 1-click Tally XML + GSTR-1/2B/3B JSON.
            </p>
            <div className="flex flex-wrap gap-2.5">
              <a
                href={SITE_CONFIG.sampleCsvUrl}
                download
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white text-slate-900 font-bold text-xs hover:bg-slate-100"
              >
                <FileSpreadsheet className="w-3.5 h-3.5 text-emerald-600" />
                Sample CSV
              </a>
              <Link
                to="/compare"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-blue-600 text-white font-bold text-xs hover:bg-blue-500"
              >
                See SmartGodown + Tally XML →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* FAQs (English + Hinglish) */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <h2 className="text-2xl font-extrabold text-slate-900 mb-5">Common Shopkeeper Questions (English &amp; Hinglish)</h2>
        <div className="space-y-3">
          {config.faqs.map((item, idx) => (
            <details key={item.q} open={idx === 0} className="group bg-white border border-slate-200 rounded-xl p-4">
              <summary className="font-bold text-slate-900 cursor-pointer flex justify-between items-center list-none">
                <span>{item.q}</span>
                <ChevronDown className="w-4 h-4 text-slate-500 group-open:rotate-180 transition-transform shrink-0 ml-2" />
              </summary>
              <p className="text-sm text-slate-600 mt-3 leading-relaxed">{item.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* Explore Other Workflows & Free Calculator */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4">
        <div className="bg-white border border-slate-200 rounded-2xl p-6 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider mr-2">Trade Workflows:</span>
            {OTHER_LINKS.filter((l) => l.slug !== config.slug).map((l) => (
              <Link
                key={l.slug}
                to={l.slug}
                className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-blue-50 hover:text-blue-700 text-xs font-semibold text-slate-700"
              >
                {l.label}
              </Link>
            ))}
          </div>
          <Link to="/calculator" className="text-xs font-bold text-emerald-700 hover:underline">
            Open Free GST &amp; Wire Calculator →
          </Link>
        </div>
      </section>
    </div>
  );
}

export function ElectricalShopPage() {
  return <NicheLandingPage config={NICHE_PAGES.electrical} />;
}

export function HardwarePlumbingPage() {
  return <NicheLandingPage config={NICHE_PAGES.hardware} />;
}

export function DeliveryChallanPage() {
  return <NicheLandingPage config={NICHE_PAGES.challan} />;
}

export function OfflineBillingPage() {
  return <NicheLandingPage config={NICHE_PAGES.offline} />;
}
