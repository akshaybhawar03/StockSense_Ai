import { useState } from 'react';
import { Link } from 'react-router';
import {
  CheckCircle2,
  Download,
  FileText,
  MessageCircle,
  Copy,
  Send,
  ShieldCheck,
  Boxes,
  Truck,
  Calculator as CalcIcon,
  ReceiptIndianRupee,
  Lock,
  ChevronDown,
  Smartphone,
  ArrowRight,
  Monitor,
} from 'lucide-react';
import { toast } from 'sonner';
import { SITE_CONFIG, buildWhatsAppUrl } from '@/config/site';
import { SeoHead } from '@/app/components/SeoHead';
import { trackEvent, buildSendToPcWhatsAppUrl } from '@/lib/analytics';

const APP_PREVIEWS = [
  {
    id: 'pos',
    label: '2 COIL + 15 MTR & UPI QR',
    src: '/screenshots/pos-coil-mtr-upi.png',
    alt: 'SmartGodown POS billing 2 COIL + 15 MTR deducting 195 MTR with CGST, SGST and Dynamic UPI QR',
    caption: 'Live billing screen: 2 COIL + 15 MTR auto-converts to 195 MTR with Dynamic UPI QR and CGST/SGST split.',
  },
  {
    id: 'dashboard',
    label: 'Business Overview',
    src: '/screenshots/dashboard-overview.png',
    alt: 'SmartGodown Business Overview dashboard with live sales, stock valuation and category charts',
    caption: 'Live shop dashboard: Today’s Sales, Monthly Revenue, Stock Valuation, Dead Stock alerts & Category breakdown.',
  },
  {
    id: 'inventory',
    label: 'Multi-Unit Stock',
    src: '/screenshots/inventory-multiunit.png',
    alt: 'SmartGodown multi-unit inventory table showing 22 COIL + 75 MTR remaining stock',
    caption: 'Multi-unit stock automatically tracks remaining coils + loose meters (22 COIL + 75 MTR) after every bill.',
  },
] as const;

const PAIN_POINTS = [
  {
    icon: Boxes,
    title: '1. Mixed Multi-Unit Billing (COIL + MTR)',
    desc: 'Stock in Coils, Boxes, Lengths, Rolls, Sets, or Packets and bill whole packs plus loose base units simultaneously—no manual calculator mistakes.',
  },
  {
    icon: Truck,
    title: '2. Site Delivery Challans & Returns',
    desc: 'Dispatch material to project sites on Delivery Challan (DC), record unused site returns, and convert only net consumed goods into a GST Tax Invoice.',
  },
  {
    icon: FileText,
    title: '3. Per-Godown Dead Stock & Owner Wi-Fi View',
    desc: 'Filter 60–180+ day unsold Dead Stock godown-by-godown to free locked cash, plus check daily sales, cashbook & overdue alerts on your phone over shop Wi-Fi.',
  },
  {
    icon: ReceiptIndianRupee,
    title: '4. Contractor & Sub-Dealer Rate Tiers',
    desc: 'Assign Retail, Contractor, Sub-Dealer, or Wholesaler rate slabs per party—plus automatic Last Party Sold Rate recall at billing.',
  },
  {
    icon: Lock,
    title: '5. Staff Cost Lock & Discount PIN',
    desc: 'Keep Purchase Cost & Profit Margin hidden from Staff logins, and freeze bills for Owner PIN/Password approval when discounts or credit limits exceed rules.',
  },
  {
    icon: ShieldCheck,
    title: '6. CA-Verified TallyPrime XML & GST Reports',
    desc: 'Balanced double-entry Sales, Credit Note & Purchase TallyPrime XML (CGST/SGST/IGST/Cess + Round Off), e-Way JSON, e-Invoice 1.1 & GSTR-1/2B/3B.',
  },
];

const FAQS = [
  {
    q: 'Does SmartGodown work without internet inside my shop or basement godown?',
    a: 'Yes. Every invoice, stock update, Challan, Cashbook entry, report, and backup runs 100% locally in SQLite on your Windows PC. Zero cloud lag and zero internet dependency.',
  },
  {
    q: 'My CA already uses Tally. Will SmartGodown replace or work with Tally?',
    a: 'Keep Tally for your CA if you want! SmartGodown handles fast counter billing (COIL+MTR, UPI QR, thermal receipts, godown stock, staff control) and exports 1-click Tally XML, GSTR-1 JSON, and GSTR-3B / GSTR-2B reconciliation directly for your CA.',
  },
  {
    q: 'What happens if my billing PC crashes or has a power cut?',
    a: 'SQLite WAL mode protects against sudden power loss mid-bill, and SmartGodown automatically writes hot snapshots to your configured secondary drive (e.g. D:\\SmartGodown_Backups) and any Google Drive / OneDrive local sync folder.',
  },
  {
    q: 'Why does Windows sometimes show "Windows protected your PC" on installer launch?',
    a: 'New desktop installers without a paid EV hardware certificate may show Windows SmartScreen initially. Simply click "More info" → "Run anyway" to install safely.',
  },
  {
    q: 'Kya SmartGodown "bina internet GST billing" aur "electrical dukaan billing software" (COIL + MTR) dono support karta hai?',
    a: 'Haan. SmartGodown 100% bina internet (offline SQLite) par chalta hai. Electrical shops mein 2 COIL + 15 MTR ek hi bill line mein deduct hota hai, aur plumbing/hardware shops mein Pipe Length + Ft aur Box + Pcs bhi manage hota hai.',
  },
  {
    q: 'Dukan ke staff se purchase cost aur profit margin hide rakh sakte hain kya?',
    a: 'Bilkul. Staff account se login karne par buying rate aur margin dikhta hi nahi hai, aur discount limit ya Udhaar credit limit cross karne par Owner PIN / Password approval lagta hai.',
  },
];

export function Home() {
  const [actShop, setActShop] = useState('');
  const [actEmail, setActEmail] = useState('');
  const [actPlan, setActPlan] = useState('Distributor Pro (Rs 4,999/yr)');
  const [actMachine, setActMachine] = useState('');
  const [activeShot, setActiveShot] = useState<(typeof APP_PREVIEWS)[number]['id']>('pos');

  const currentPreview = APP_PREVIEWS.find((p) => p.id === activeShot) ?? APP_PREVIEWS[0];

  const buildActivationMessage = () => {
    const shop = actShop.trim() || 'My Shop';
    const email = actEmail.trim() || 'N/A';
    const machineId = actMachine.trim() || '<NOT_PASTED_YET>';
    return `SmartGodown License Request\nShop/Business: ${shop}\nEmail: ${email}\nPlan: ${actPlan}\nMachine ID: ${machineId}`;
  };

  const handleCopyActivation = async () => {
    try {
      await navigator.clipboard.writeText(buildActivationMessage());
      toast.success('Activation details copied! Share via WhatsApp or Email.');
    } catch {
      toast.error('Unable to copy automatically. Please copy manually.');
    }
  };

  return (
    <div className="bg-[#F4F6F9] text-slate-900">
      <SeoHead
        title="Electrical Shop Billing Software (COIL + MTR) | Offline GST ERP — SmartGodown"
        description="100% offline Windows GST billing, COIL + MTR multi-unit stock, Delivery Challans, Dynamic UPI QR & CA-ready Tally XML for Indian Electrical & Hardware shops. Free 14-day trial."
        canonicalPath="/"
      />
      {/* Hero */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-12">
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-6 space-y-5">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-100 text-blue-700 text-xs font-bold">
              100% Offline Windows Desktop ERP • Built for Indian Wholesalers &amp; Shops
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 leading-tight">
              Fast Local GST Billing,{' '}
              <code className="bg-blue-50 text-blue-700 px-2 py-0.5 rounded-lg text-2xl sm:text-4xl font-mono">
                COIL + MTR
              </code>{' '}
              Stock &amp; Godown ERP — Zero Internet Required.
            </h1>
            <p className="text-base sm:text-lg text-slate-600 max-w-2xl leading-relaxed">
              Designed for Electrical, Hardware, Plumbing, Sanitaryware &amp; Spare Parts counters in Tier 2 &amp; Tier 3 cities. Import your Excel sheet in 2 minutes, bill mixed units without calculators, track site Delivery Challans, reconcile GSTR-2B, and keep 100% of business data on your own PC.
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <a
                href={SITE_CONFIG.downloadUrl}
                onClick={() => trackEvent('trial_download', { location: 'hero' })}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm shadow-sm transition-colors"
              >
                <Download className="w-4 h-4" />
                Download Windows Trial (.exe)
              </a>
              <a
                href={SITE_CONFIG.screenshotsPdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('pdf_tour_open', { location: 'hero' })}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-sm transition-colors"
              >
                <FileText className="w-4 h-4" />
                View 24-Screen Tour (PDF)
              </a>
              <a
                href={buildWhatsAppUrl('Namaste! I want a demo / 14-day free trial of SmartGodown Offline ERP.')}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('whatsapp_click', { location: 'hero' })}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white hover:bg-slate-50 text-slate-900 border border-slate-300 font-semibold text-sm transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-emerald-600" />
                Chat on WhatsApp
              </a>
            </div>

            {/* Mobile-to-PC Capture Banner (visible on phone viewports) */}
            <div className="sm:hidden rounded-2xl bg-emerald-50 border border-emerald-200 p-4 space-y-2.5">
              <div className="flex items-center gap-2 text-emerald-900 font-bold text-sm">
                <Smartphone className="w-4 h-4 text-emerald-700 shrink-0" />
                Viewing on Mobile? Open Later on Your Shop PC!
              </div>
              <p className="text-xs text-emerald-800 leading-relaxed">
                SmartGodown runs on Windows 10/11 PCs. Send the trial link to your WhatsApp now so you can click and install on your shop computer cleanly.
              </p>
              <a
                href={buildSendToPcWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('whatsapp_click', { location: 'hero_mobile_send_to_pc' })}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-xs"
              >
                <MessageCircle className="w-4 h-4" />
                Send Trial Link to My WhatsApp / PC
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>

            <p className="text-xs text-slate-500">
              14-Day Free Trial (Full Features) • {SITE_CONFIG.version} • Local SQLite + Auto Backup Mirroring
            </p>

            {/* Visual Annotated Windows SmartScreen Guide */}
            <div className="rounded-2xl bg-amber-50/80 border border-amber-200 p-4 space-y-3 max-w-xl">
              <div className="flex items-start gap-2 text-xs text-amber-950">
                <ShieldCheck className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                <span>
                  <strong>Windows SmartScreen 2-Step Install Guide:</strong> Because this is a new local offline installer, Windows may show <em>&ldquo;Windows protected your PC&rdquo;</em> on first launch. Click <strong>More info</strong> then <strong>Run anyway</strong> — 100% offline SQLite, zero internet telemetry.
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="bg-white rounded-xl border border-amber-200 p-2">
                  <div className="text-[11px] font-bold text-amber-900 mb-1.5 flex items-center justify-between">
                    <span>Step 1: Click &ldquo;More info&rdquo;</span>
                    <span className="px-1.5 py-0.5 rounded bg-amber-100 text-amber-800 text-[10px]">Safe Offline App</span>
                  </div>
                  <img
                    src="/screenshots/smartscreen-more-info.png"
                    alt="Windows SmartScreen screen showing More info link to click"
                    className="w-full h-28 object-cover object-top rounded-lg border border-slate-200"
                    loading="lazy"
                  />
                </div>
                <div className="bg-[#005A9E] text-white rounded-xl border border-blue-900 p-3 flex flex-col justify-between min-h-[138px]">
                  <div>
                    <p className="text-xs font-bold text-blue-100">Step 2: Click &ldquo;Run anyway&rdquo;</p>
                    <p className="text-[11px] text-blue-100/90 mt-1 leading-snug">
                      App: SmartGodown-1.0.0-x64.exe
                      <br />
                      Publisher: Thinkstacktechnologies
                    </p>
                  </div>
                  <div className="flex justify-end gap-1.5 pt-2">
                    <span className="px-2.5 py-1 bg-white text-slate-900 font-bold text-[11px] border-2 border-emerald-400 shadow-sm">
                      Run anyway
                    </span>
                    <span className="px-2.5 py-1 bg-white/20 text-white text-[11px]">
                      Don&apos;t run
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Above-the-Fold Real SmartGodown Desktop Previews */}
          <div className="lg:col-span-6">
            <div className="bg-white border border-slate-200 rounded-2xl shadow-xl overflow-hidden">
              <div className="bg-slate-900 text-slate-100 px-4 py-2.5 text-xs font-semibold flex flex-wrap justify-between items-center gap-2">
                <span className="inline-flex items-center gap-1.5">
                  <Monitor className="w-3.5 h-3.5 text-emerald-400" />
                  Actual SmartGodown Windows App (v1.0.0)
                </span>
                <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 text-[11px]">
                  Zero Internet • Local SQLite
                </span>
              </div>

              {/* Screenshot Selector Tabs */}
              <div className="flex flex-wrap gap-1.5 px-3 py-2.5 bg-slate-50 border-b border-slate-200">
                {APP_PREVIEWS.map((shot) => (
                  <button
                    key={shot.id}
                    type="button"
                    onClick={() => setActiveShot(shot.id)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                      activeShot === shot.id
                        ? 'bg-blue-600 text-white shadow-xs'
                        : 'bg-white text-slate-600 hover:text-slate-900 border border-slate-200'
                    }`}
                  >
                    {shot.label}
                  </button>
                ))}
              </div>

              {/* Real Crisp Screenshot Frame */}
              <div className="p-2.5 bg-slate-100">
                <img
                  src={currentPreview.src}
                  alt={currentPreview.alt}
                  className="w-full h-auto rounded-xl border border-slate-300 shadow-sm"
                />
              </div>

              <div className="px-4 py-3 bg-white border-t border-slate-200 flex flex-wrap items-center justify-between gap-2">
                <p className="text-xs text-slate-600 leading-relaxed max-w-md">{currentPreview.caption}</p>
                <a
                  href={SITE_CONFIG.screenshotsPdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent('pdf_tour_open', { location: 'hero_preview_footer' })}
                  className="text-xs font-bold text-blue-600 hover:underline shrink-0"
                >
                  All 24 Screens →
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Trust Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-12">
          <div className="bg-white border border-slate-200 rounded-xl p-4">
            <p className="text-xl font-extrabold text-blue-600">10,000+ SKUs</p>
            <p className="text-xs text-slate-600 mt-1">Sub-15ms FTS5 Brand, Size &amp; Alias Search</p>
          </div>
          <div className="bg-white border border-slate-200 rounded-xl p-4">
            <p className="text-xl font-extrabold text-blue-600">14 Reports</p>
            <p className="text-xs text-slate-600 mt-1">GSTR-1 JSON, 3B Rule 88A, 2B Reconcile &amp; Tally XML</p>
          </div>
          <div className="bg-white border border-slate-200 rounded-xl p-4">
            <p className="text-xl font-extrabold text-blue-600">0 Cloud Lock</p>
            <p className="text-xs text-slate-600 mt-1">Local WAL SQLite + Secondary Drive &amp; Cloud Mirror</p>
          </div>
          <div className="bg-white border border-slate-200 rounded-xl p-4">
            <p className="text-xl font-extrabold text-blue-600">6 Languages</p>
            <p className="text-xs text-slate-600 mt-1">English, Hindi, Gujarati, Marathi, Tamil &amp; Telugu UI</p>
          </div>
        </div>
      </section>

      {/* Pain Points */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="max-w-2xl mb-8">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
            Built Around Real Counter &amp; Godown Pain Points
          </h2>
          <p className="text-slate-600 mt-2">
            Generic accounting tools force shopkeepers to calculate loose meters manually and hide slow-moving stock in back godowns. SmartGodown solves the entire workflow natively.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {PAIN_POINTS.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="bg-white border border-slate-200 rounded-xl p-6 shadow-xs">
                <div className="w-10 h-10 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-slate-900 mb-2">{item.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{item.desc}</p>
              </div>
            );
          })}
        </div>

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            to="/features"
            className="px-5 py-2.5 rounded-xl bg-white border border-slate-300 hover:bg-slate-50 font-semibold text-sm text-slate-900"
          >
            Explore All 10 SmartGodown Modules →
          </Link>
          <Link
            to="/calculator"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-50 border border-emerald-200 hover:bg-emerald-100 font-semibold text-sm text-emerald-800"
          >
            <CalcIcon className="w-4 h-4" />
            Try Free GST &amp; Wire Calculator
          </Link>
        </div>

        {/* Dedicated Niche SEO Guides */}
        <div className="mt-10 bg-white border border-slate-200 rounded-2xl p-6 shadow-xs">
          <h3 className="text-base font-extrabold text-slate-900 mb-3">
            Dedicated Guides by Shop Type &amp; Counter Workflow
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <Link
              to="/electrical-shop-billing-software"
              className="p-3.5 rounded-xl bg-slate-50 hover:bg-blue-50 border border-slate-200 hover:border-blue-200 transition-colors"
            >
              <p className="font-bold text-sm text-slate-900">Electrical Shop (COIL + MTR)</p>
              <p className="text-xs text-slate-600 mt-1">Polycab/Finolex wire coils, switchgear &amp; loose meters →</p>
            </Link>
            <Link
              to="/hardware-plumbing-billing-software"
              className="p-3.5 rounded-xl bg-slate-50 hover:bg-blue-50 border border-slate-200 hover:border-blue-200 transition-colors"
            >
              <p className="font-bold text-sm text-slate-900">Hardware &amp; Plumbing</p>
              <p className="text-xs text-slate-600 mt-1">CPVC pipes (Length/Ft), boxes &amp; plumber credit ledger →</p>
            </Link>
            <Link
              to="/delivery-challan-gst-invoice-software"
              className="p-3.5 rounded-xl bg-slate-50 hover:bg-blue-50 border border-slate-200 hover:border-blue-200 transition-colors"
            >
              <p className="font-bold text-sm text-slate-900">Delivery Challan to GST Bill</p>
              <p className="text-xs text-slate-600 mt-1">Site dispatches, unused returns &amp; net GST invoice →</p>
            </Link>
            <Link
              to="/offline-billing-software-without-internet"
              className="p-3.5 rounded-xl bg-slate-50 hover:bg-blue-50 border border-slate-200 hover:border-blue-200 transition-colors"
            >
              <p className="font-bold text-sm text-slate-900">Zero-Internet Godowns</p>
              <p className="text-xs text-slate-600 mt-1">Basement &amp; Tier-2/3 offline speed with WAL SQLite →</p>
            </Link>
          </div>
        </div>
      </section>

      {/* Pricing Summary */}
      <section id="pricing" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="max-w-2xl mb-8">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">Simple, Honest Offline Licensing</h2>
          <p className="text-slate-600 mt-2">
            Start with a 14-day full-feature trial on your own Windows PC. Upgrade seamlessly without losing a single invoice or SKU.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <div className="bg-white border border-slate-200 rounded-2xl p-6 flex flex-col justify-between">
            <div>
              <span className="inline-block px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">
                Zero Risk
              </span>
              <h3 className="text-lg font-bold mt-3">14-Day Free Trial</h3>
              <p className="text-3xl font-extrabold mt-2">
                ₹0 <span className="text-xs font-medium text-slate-500">/ 14 days</span>
              </p>
              <ul className="mt-4 space-y-2 text-sm text-slate-600">
                <li className="flex gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />Full Inventory, POS, Challans &amp; GST</li>
                <li className="flex gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />Import Excel/CSV catalog in 2 mins</li>
                <li className="flex gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />No credit card or cloud login needed</li>
              </ul>
            </div>
            <a
              href={SITE_CONFIG.downloadUrl}
              className="mt-6 w-full text-center py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 font-bold text-sm text-slate-900"
            >
              Download Free Trial
            </a>
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl p-6 flex flex-col justify-between">
            <div>
              <span className="inline-block px-2.5 py-0.5 rounded-full bg-blue-100 text-blue-800 text-xs font-bold">
                Single Counter
              </span>
              <h3 className="text-lg font-bold mt-3">Standard Retail</h3>
              <p className="text-3xl font-extrabold mt-2">
                ₹2,999 <span className="text-xs font-medium text-slate-500">/ year</span>
              </p>
              <ul className="mt-4 space-y-2 text-sm text-slate-600">
                <li className="flex gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />1 Counter PC • up to 3 Staff Logins &amp; 25,000 SKUs</li>
                <li className="flex gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />COIL+MTR Conversion, Fast GST POS &amp; UPI QR</li>
                <li className="flex gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />58/80mm Thermal PDF &amp; 1-Click TallyPrime XML</li>
                <li className="flex gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />Cashbook Galla, Auto backups &amp; WhatsApp support</li>
              </ul>
            </div>
            <a
              href="#activate"
              className="mt-6 w-full text-center py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 font-bold text-sm text-slate-900"
            >
              Get Standard License
            </a>
          </div>

          <div className="bg-white border-2 border-blue-600 rounded-2xl p-6 shadow-lg flex flex-col justify-between">
            <div>
              <span className="inline-block px-2.5 py-0.5 rounded-full bg-blue-100 text-blue-800 text-xs font-bold">
                Most Popular • ~₹14/day
              </span>
              <h3 className="text-lg font-bold mt-3">Distributor Pro</h3>
              <p className="text-3xl font-extrabold mt-2">
                ₹4,999 <span className="text-xs font-medium text-slate-500">/ year</span>
              </p>
              <ul className="mt-4 space-y-2 text-sm text-slate-600">
                <li className="flex gap-2"><CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />1 Main PC + 2nd Counter LAN POS &amp; Owner Wi-Fi</li>
                <li className="flex gap-2"><CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />Up to 10 Staff Logins, Godowns &amp; Site Challans</li>
                <li className="flex gap-2"><CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />Per-Godown Dead Stock, Tiers &amp; Owner PIN</li>
                <li className="flex gap-2"><CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />GSTR-1/2B/3B, e-Way &amp; Sales/Purchase Tally XML</li>
              </ul>
            </div>
            <a
              href="#activate"
              className="mt-6 w-full text-center py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 font-bold text-sm text-white"
            >
              Get Distributor Pro
            </a>
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl p-6 flex flex-col justify-between">
            <div>
              <span className="inline-block px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">
                Save ₹2,998 • Best Value
              </span>
              <h3 className="text-lg font-bold mt-3">3-Year Pro Shield</h3>
              <p className="text-3xl font-extrabold mt-2">
                ₹11,999 <span className="text-xs font-medium text-slate-500">/ 3 years</span>
              </p>
              <ul className="mt-4 space-y-2 text-sm text-slate-600">
                <li className="flex gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />3 Full GST Years + all v1.x GST schema updates</li>
                <li className="flex gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />Up to 25 Staff Logins, 100k SKUs &amp; 2-PC LAN Hub</li>
                <li className="flex gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />₹1,500 Done-For-You Catalog &amp; Printer Setup FREE</li>
                <li className="flex gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />Free Hardware-Replacement Transfer Guarantee</li>
              </ul>
            </div>
            <a
              href="#activate"
              className="mt-6 w-full text-center py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 font-bold text-sm text-white"
            >
              Get 3-Year Pro Shield
            </a>
          </div>
        </div>

        <div className="mt-6 bg-emerald-50 border border-emerald-200 rounded-2xl p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3">
          <div className="text-xs sm:text-sm text-emerald-950">
            <strong>Free Hardware-Replacement License Transfer Guarantee:</strong> If your billing PC fails, is formatted, or upgraded, we transfer your valid key to your new Windows PC <strong>100% free within 24 hours</strong>. Need help migrating from Excel/Tally? Optional <strong>₹1,500 Done-For-You Setup</strong> (included FREE on 3-Year Pro Shield).
          </div>
          <Link
            to="/pricing"
            className="text-xs font-bold text-emerald-800 hover:text-emerald-950 underline whitespace-nowrap"
          >
            Compare Full Plans →
          </Link>
        </div>
      </section>

      {/* Self-Serve Activation */}
      <section id="activate" className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-xs">
          <span className="inline-block px-3 py-1 rounded-full bg-blue-100 text-blue-700 text-xs font-bold">
            Cryptographic Offline Activation (Ed25519)
          </span>
          <h2 className="text-2xl font-extrabold text-slate-900 mt-3 mb-2">
            Activate SmartGodown on Your Billing PC
          </h2>
          <p className="text-sm text-slate-600 mb-6 leading-relaxed">
            1. Download &amp; install <strong>SmartGodown</strong> on your Windows PC. <br />
            2. Open <strong>Settings → License</strong> and click <strong>Copy ID</strong> to copy your 32-character Machine ID. <br />
            3. Submit your details below to receive your signed offline Base64 License Key on WhatsApp or Email (includes Free Hardware-Replacement Transfer Guarantee).
          </p>

          <div className="grid sm:grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-xs font-bold text-slate-600 mb-1">Business / Shop Name</label>
              <input
                type="text"
                value={actShop}
                onChange={(e) => setActShop(e.target.value)}
                placeholder="e.g. Mahalaxmi Electricals, Pune"
                className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 bg-slate-50 text-sm focus:bg-white focus:outline-none focus:border-blue-500"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-600 mb-1">Email Address</label>
              <input
                type="email"
                value={actEmail}
                onChange={(e) => setActEmail(e.target.value)}
                placeholder="owner@yourshop.in"
                className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 bg-slate-50 text-sm focus:bg-white focus:outline-none focus:border-blue-500"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-600 mb-1">License Plan</label>
              <select
                value={actPlan}
                onChange={(e) => setActPlan(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 bg-slate-50 text-sm focus:bg-white focus:outline-none focus:border-blue-500"
              >
                <option value="Standard Retail (Rs 2,999/yr)">Standard Retail — ₹2,999 / year</option>
                <option value="Distributor Pro (Rs 4,999/yr)">Distributor Pro — ₹4,999 / year</option>
                <option value="3-Year Pro Shield (Rs 11,999 / 3 yrs)">3-Year Pro Shield — ₹11,999 / 3 years</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-600 mb-1">32-Character Machine ID</label>
              <input
                type="text"
                value={actMachine}
                onChange={(e) => setActMachine(e.target.value)}
                placeholder="Paste Machine ID (optional for demo)"
                className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 bg-slate-50 text-sm font-mono focus:bg-white focus:outline-none focus:border-blue-500"
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <a
              href={buildWhatsAppUrl(buildActivationMessage())}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent('whatsapp_click', { location: 'home_activation' })}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm"
            >
              <MessageCircle className="w-4 h-4" />
              Send on WhatsApp ({SITE_CONFIG.phoneDisplay})
            </a>
            <a
              href={`mailto:${SITE_CONFIG.supportEmail}?subject=${encodeURIComponent('SmartGodown Offline License Request')}&body=${encodeURIComponent(buildActivationMessage())}`}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm"
            >
              <Send className="w-4 h-4" />
              Request via Email
            </a>
            <button
              type="button"
              onClick={handleCopyActivation}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-900 font-semibold text-sm"
            >
              <Copy className="w-4 h-4" />
              Copy Details
            </button>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-16">
        <h2 className="text-2xl font-extrabold text-slate-900 mb-5">Frequently Asked Questions</h2>
        <div className="space-y-3">
          {FAQS.map((item, idx) => (
            <details
              key={item.q}
              open={idx === 0}
              className="group bg-white border border-slate-200 rounded-xl p-4"
            >
              <summary className="font-bold text-slate-900 cursor-pointer flex justify-between items-center list-none">
                <span>{item.q}</span>
                <ChevronDown className="w-4 h-4 text-slate-500 group-open:rotate-180 transition-transform" />
              </summary>
              <p className="text-sm text-slate-600 mt-3 leading-relaxed">{item.a}</p>
            </details>
          ))}
        </div>
      </section>
    </div>
  );
}
