import { SITE_CONFIG } from '@/config/site';
import { NICHE_PAGES } from '@/data/nichePages';

export interface FaqItem {
  q: string;
  a: string;
}

export interface RouteSeoConfig {
  path: string;
  title: string;
  description: string;
  breadcrumbLabel: string;
  screenshot?: string;
  faqs?: FaqItem[];
  noindex?: boolean;
}

export const HOME_FAQS: FaqItem[] = [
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
    a: 'SQLite WAL mode protects against sudden power loss mid-bill, and SmartGodown automatically writes hot snapshots to your configured secondary drive (e.g. D:\\SmartGodown_Backups) and any Google Drive / OneDrive local sync folder. Hardware replacement license transfer is 100% free.',
  },
  {
    q: 'Why does Windows sometimes show "Windows protected your PC" on installer launch?',
    a: 'New offline Windows installers without a paid EV hardware certificate may show Windows SmartScreen initially. Simply click "More info" -> "Run anyway" to install safely, or verify our SHA-256 checksum on VirusTotal.',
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

export const COMPARE_FAQS: FaqItem[] = [
  {
    q: 'Tally mein XML import hota hai kya?',
    a: 'Haan. SmartGodown se aap paired Sales, Returned Credit Notes, aur Purchase ITC Vouchers (CGST/SGST/IGST/Cess + Round Off aur auto-created Master Ledgers ke sath) seedhe TallyPrime XML mein export karke import kar sakte hain.',
  },
  {
    q: 'Electrical dukaan ke liye SmartGodown vs Tally better kyun hai?',
    a: 'Counter par COIL + loose MTR mixed billing, Dynamic UPI QR, 58/80mm thermal slip, Delivery Challan Site Returns aur Multi-Godown stock transfer bina Tally training ke turant chalu ho jata hai.',
  },
  {
    q: 'Can I keep using Excel or Tally alongside SmartGodown during the trial?',
    a: 'Yes. Start a 14-day parallel shadow trial on your counter PC without deleting Excel or Tally, import your item sheet in 2 minutes, and hand clean Tally XML to your CA.',
  },
  {
    q: 'What is included in Standard Retail, Distributor Pro, and 3-Year Pro Shield?',
    a: 'Standard Retail (₹2,999/yr) covers 1 PC, COIL+MTR POS, Dynamic UPI QR & Tally XML; Distributor Pro (₹4,999/yr) adds 2-PC LAN, Multi-Godown, Challans & Dead Stock; 3-Year Pro Shield (₹11,999 / 3 years) includes all updates plus free ₹1,500 Done-For-You catalog & printer setup.',
  },
];

export const GUIDE_FAQS: FaqItem[] = [
  {
    q: 'What Windows PC configuration is required to run SmartGodown?',
    a: 'SmartGodown runs on Windows 10 or Windows 11 (64-bit) with at least 4 GB RAM and 500 MB free disk space. No internet connection or dedicated server is required.',
  },
  {
    q: 'How do I safely bypass "Windows protected your PC" (SmartScreen)?',
    a: 'Click "More info" on the blue SmartScreen prompt and then click "Run anyway". You can also verify the exact SHA-256 checksum listed beside our download link against VirusTotal.',
  },
  {
    q: 'Where is my billing database saved, and how do automatic backups work?',
    a: 'Your live SQLite WAL database is saved locally at %APPDATA%\\SmartGodown\\smartgodown.db, and SmartGodown can mirror automated backups to Drive D:\\ or a Google Drive / OneDrive local folder.',
  },
  {
    q: 'What happens to my license key if my billing computer fails or is formatted?',
    a: 'SmartGodown includes a Free Hardware-Replacement License Transfer Guarantee: share your new 32-character Machine ID via WhatsApp (+91 99211 39448) or support@smartgodown.in for a free 24-hour transfer.',
  },
];

export const CALCULATOR_FAQS: FaqItem[] = [
  {
    q: 'How does Tax-Inclusive (Reverse GST) calculation work in India?',
    a: 'When MRP or rate includes GST, Taxable Value = Grand Total / (1 + GST% / 100), and GST Amount = Grand Total - Taxable Value. Our calculator computes exact CGST/SGST or IGST splits automatically.',
  },
  {
    q: 'What is CGST Section 170 Invoice Round Off?',
    a: 'Section 170 of the CGST Act rounds total tax/invoice amounts to the nearest whole rupee (paise >= 50 rounds up, < 50 rounds down). Both this web calculator and SmartGodown Desktop apply Sec 170 rounding accurately.',
  },
  {
    q: 'How do you calculate mixed Wire Coil + Loose Meter prices without errors?',
    a: 'Multiply whole Coils by Meters per Coil (e.g., 2 * 90 = 180 MTR), add loose meters (+15 MTR = 195 MTR total), multiply by the per-meter rate (Coil Rate / 90), then apply party discount and GST.',
  },
  {
    q: 'Which Indian GST slabs does SmartGodown support?',
    a: 'Both this free calculator and SmartGodown Windows ERP support 0%, 0.25%, 3%, 5%, 12%, 18%, 28%, and 40% + Compensation Cess across Intra-State (CGST+SGST), UT (CGST+UTGST), and Inter-State (IGST).',
  },
];

export const ROUTE_SEO_LIST: RouteSeoConfig[] = [
  {
    path: '/',
    title: 'SmartGodown: Offline GST Billing & Godown ERP (Windows)',
    description:
      '100% offline Windows GST billing, COIL+MTR stock, Delivery Challans, UPI QR & CA Tally XML for Indian shops. Free 14-day trial.',
    breadcrumbLabel: 'Home',
    screenshot: '/screenshots/pos-coil-mtr-upi.png',
    faqs: HOME_FAQS,
  },
  {
    path: '/features',
    title: 'All 10 Offline ERP Modules — POS, Stock & GST | SmartGodown',
    description:
      'Explore all 10 SmartGodown desktop modules: 2 COIL + 15 MTR billing, Multi-Godown transfers, Delivery Challans, Cashbook Galla tally & GSTR-1/2B/3B JSON.',
    breadcrumbLabel: 'All 10 Modules',
    screenshot: '/screenshots/dashboard-overview.png',
  },
  {
    path: '/pricing',
    title: 'SmartGodown Pricing — Standard ₹2,999/yr, Distributor Pro ₹4,999/yr, 3-Year Pro Shield ₹11,999',
    description:
      'Transparent offline Windows ERP plans: 14-day free trial ₹0, Standard Retail ₹2,999/yr, Distributor Pro ₹4,999/yr, and 3-Year Pro Shield ₹11,999.',
    breadcrumbLabel: 'Pricing',
    screenshot: '/screenshots/dashboard-overview.png',
  },
  {
    path: '/calculator',
    title: 'Free GST & Electrical Wire Coil + Meter Calculator — India | SmartGodown',
    description:
      'Calculate CGST/SGST/IGST splits (Inclusive/Exclusive + Sec 170 rounding) and mixed Wire Coil + Loose Meter or Box + Piece rates in your browser.',
    breadcrumbLabel: 'Free GST & Wire Calculator',
    screenshot: '/screenshots/pos-coil-mtr-upi.png',
    faqs: CALCULATOR_FAQS,
  },
  {
    path: '/compare',
    title: 'SmartGodown vs Tally & Cloud Billing — Offline GST ERP Comparison',
    description:
      'Compare SmartGodown Offline vs TallyPrime, cloud billing apps & Excel for COIL+MTR counter billing, Site Challans, staff PIN lock & CA Tally XML.',
    breadcrumbLabel: 'SmartGodown vs TallyPrime',
    screenshot: '/screenshots/pos-coil-mtr-upi.png',
    faqs: COMPARE_FAQS,
  },
  {
    path: '/guide',
    title: 'SmartGodown Setup Guide: 5-Min Windows Install & Shortcuts',
    description:
      'Step-by-step guide to install SmartGodown on Windows 10/11, pass SmartScreen safely, import Excel catalogs in 2 mins, and configure backups.',
    breadcrumbLabel: 'Setup & User Guide',
    screenshot: '/screenshots/smartscreen-more-info.png',
    faqs: GUIDE_FAQS,
  },
  {
    path: '/electrical-shop-billing-software',
    title: 'Electrical Shop Billing Software (COIL + MTR) | SmartGodown',
    description:
      'Bill wire, cable & switchgear in COIL + loose MTR without calculators. Offline Windows electrical GST billing with Challans, UPI QR & Tally XML.',
    breadcrumbLabel: 'Electrical Shop Software (COIL + MTR)',
    screenshot: '/screenshots/pos-coil-mtr-upi.png',
    faqs: NICHE_PAGES.electrical.faqs,
  },
  {
    path: '/hardware-plumbing-billing-software',
    title: 'Hardware & Plumbing Billing Software (Offline) | SmartGodown',
    description:
      'Manage CPVC pipes (LENGTH+FT), fasteners (BOX+PCS), Plumber & Builder rate tiers, Udhaar ledger & Dead Stock offline on Windows.',
    breadcrumbLabel: 'Hardware & Plumbing Software',
    screenshot: '/screenshots/inventory-multiunit.png',
    faqs: NICHE_PAGES.hardware.faqs,
  },
  {
    path: '/delivery-challan-gst-invoice-software',
    title: 'Delivery Challan to GST Invoice Software | SmartGodown',
    description:
      'Dispatch material on Site Delivery Challan (DC), log unused site returns, and bill only net consumed qty as GST invoice with zero double deduction.',
    breadcrumbLabel: 'Delivery Challan Software',
    screenshot: '/screenshots/pos-coil-mtr-upi.png',
    faqs: NICHE_PAGES.challan.faqs,
  },
  {
    path: '/offline-billing-software-without-internet',
    title: 'Offline Billing Software Without Internet (PC) | SmartGodown',
    description:
      'Run fast GST billing, stock transfers, Cashbook & GSTR reports offline on Windows 10/11 — zero internet needed in basement godowns.',
    breadcrumbLabel: 'Offline Billing Software',
    screenshot: '/screenshots/dashboard-overview.png',
    faqs: NICHE_PAGES.offline.faqs,
  },
  {
    path: '/contact',
    title: 'Contact & Book Pune Shop Demo | SmartGodown',
    description:
      'Book a live SmartGodown offline GST billing demo in Pune or over AnyDesk, request Machine-ID activation, or connect with Thinkstacktechnologies support.',
    breadcrumbLabel: 'Contact & Demo',
  },
  {
    path: '/privacy',
    title: 'Privacy Policy — 100% Local SQLite Storage | SmartGodown',
    description:
      'Read how SmartGodown keeps 100% of billing, stock, and customer data locally on your Windows PC. Operated by Thinkstacktechnologies, Pune.',
    breadcrumbLabel: 'Privacy Policy',
  },
  {
    path: '/terms',
    title: 'License Terms & Free Transfer Guarantee | SmartGodown',
    description:
      'Commercial license terms for SmartGodown 14-day free trial, Standard Retail, Distributor Pro, and 3-Year Pro Shield plans by Thinkstacktechnologies.',
    breadcrumbLabel: 'License Terms',
  },
];

const ROUTE_SEO_MAP = new Map<string, RouteSeoConfig>(
  ROUTE_SEO_LIST.map((entry) => [entry.path, entry])
);

export function normalizeRoutePath(pathname: string): string {
  if (!pathname || pathname === '/') return '/';
  const cleaned = pathname.split(/[?#]/)[0].replace(/\/+$/, '');
  return cleaned || '/';
}

export function getCanonicalUrl(pathname: string): string {
  const norm = normalizeRoutePath(pathname);
  return `${SITE_CONFIG.domain}${norm === '/' ? '/' : norm}`;
}

export function getRouteSeo(pathname: string): RouteSeoConfig | undefined {
  return ROUTE_SEO_MAP.get(normalizeRoutePath(pathname));
}

export function buildJsonLdGraph(pathname: string): Record<string, unknown> | null {
  const norm = normalizeRoutePath(pathname);
  const meta = getRouteSeo(norm);
  if (!meta || meta.noindex) return null;

  const canonicalUrl = getCanonicalUrl(norm);
  const orgId = `${SITE_CONFIG.domain}/#organization`;
  const siteId = `${SITE_CONFIG.domain}/#website`;
  const softwareId = `${SITE_CONFIG.domain}/#software`;

  const breadcrumbItems =
    norm === '/'
      ? [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: `${SITE_CONFIG.domain}/`,
          },
        ]
      : [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: `${SITE_CONFIG.domain}/`,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: meta.breadcrumbLabel,
            item: canonicalUrl,
          },
        ];

  const graph: Array<Record<string, unknown>> = [
    {
      '@type': 'Organization',
      '@id': orgId,
      name: SITE_CONFIG.legalEntity,
      alternateName: SITE_CONFIG.brandName,
      url: `${SITE_CONFIG.domain}/`,
      logo: {
        '@type': 'ImageObject',
        url: `${SITE_CONFIG.domain}/logos/main-logo.jpeg`,
        width: 1600,
        height: 1600,
      },
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Flat No. 12, Shivraj Park, Trimurti Chowk, Katraj',
        addressLocality: 'Pune',
        addressRegion: 'Maharashtra',
        postalCode: '411046',
        addressCountry: 'IN',
      },
      contactPoint: {
        '@type': 'ContactPoint',
        telephone: '+91-99211-39448',
        email: SITE_CONFIG.supportEmail,
        contactType: 'customer support',
        areaServed: 'IN',
        availableLanguage: ['en', 'hi', 'gu', 'mr', 'ta', 'te'],
      },
    },
    {
      '@type': 'WebSite',
      '@id': siteId,
      url: `${SITE_CONFIG.domain}/`,
      name: SITE_CONFIG.brandName,
      alternateName: 'SmartGodown Offline ERP',
      publisher: { '@id': orgId },
    },
    {
      '@type': 'SoftwareApplication',
      '@id': softwareId,
      name: 'SmartGodown Offline ERP',
      applicationCategory: 'BusinessApplication',
      applicationSubCategory: 'Offline GST Billing & Godown Inventory ERP',
      operatingSystem: 'Windows 10, Windows 11 64-bit',
      softwareVersion: '1.0.0',
      fileSize: SITE_CONFIG.installerSize,
      url: canonicalUrl,
      downloadUrl: SITE_CONFIG.canonicalDownloadUrl,
      screenshot: `${SITE_CONFIG.domain}${meta.screenshot ?? '/screenshots/pos-coil-mtr-upi.png'}`,
      description: meta.description,
      publisher: { '@id': orgId },
      offers: {
        '@type': 'AggregateOffer',
        priceCurrency: 'INR',
        lowPrice: '2999',
        highPrice: '11999',
        offerCount: '3',
        offers: [
          {
            '@type': 'Offer',
            name: 'Standard Retail (1 Year)',
            price: '2999',
            priceCurrency: 'INR',
            availability: 'https://schema.org/InStock',
            url: `${SITE_CONFIG.domain}/pricing`,
          },
          {
            '@type': 'Offer',
            name: 'Distributor Pro (1 Year)',
            price: '4999',
            priceCurrency: 'INR',
            availability: 'https://schema.org/InStock',
            url: `${SITE_CONFIG.domain}/pricing`,
          },
          {
            '@type': 'Offer',
            name: '3-Year Pro Shield',
            price: '11999',
            priceCurrency: 'INR',
            availability: 'https://schema.org/InStock',
            url: `${SITE_CONFIG.domain}/pricing`,
          },
        ],
      },
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${canonicalUrl}#breadcrumb`,
      itemListElement: breadcrumbItems,
    },
  ];

  if (meta.faqs && meta.faqs.length > 0) {
    graph.push({
      '@type': 'FAQPage',
      '@id': `${canonicalUrl}#faq`,
      mainEntity: meta.faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.q,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.a,
        },
      })),
    });
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}
