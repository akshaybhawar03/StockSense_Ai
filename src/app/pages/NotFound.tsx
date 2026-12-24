import { Link } from 'react-router';
import { SeoHead } from '@/app/components/SeoHead';

export function NotFound() {
  return (
    <div className="bg-[#F4F6F9] text-slate-900 pt-28 pb-20">
      <SeoHead
        title="Page Not Found | SmartGodown"
        description="The requested SmartGodown page could not be found. Browse our offline Windows GST ERP features, calculator, or setup guide."
        canonicalPath="/"
        noindex
      />
      <div className="max-w-xl mx-auto px-4 text-center space-y-5">
        <p className="text-sm font-bold uppercase tracking-wider text-blue-600">404 • Page Not Found</p>
        <h1 className="text-3xl font-extrabold text-slate-900">This page doesn&apos;t exist on SmartGodown</h1>
        <p className="text-sm text-slate-600">
          Explore SmartGodown Offline GST Billing &amp; Godown ERP using the links below.
        </p>
        <div className="flex flex-wrap justify-center gap-3 pt-2">
          <Link to="/" className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm">
            Go to Homepage
          </Link>
          <Link to="/calculator" className="px-5 py-2.5 rounded-xl bg-white border border-slate-300 hover:bg-slate-50 font-semibold text-sm">
            Free GST &amp; Wire Calculator
          </Link>
          <Link to="/guide" className="px-5 py-2.5 rounded-xl bg-white border border-slate-300 hover:bg-slate-50 font-semibold text-sm">
            Setup Guide
          </Link>
        </div>
      </div>
    </div>
  );
}
