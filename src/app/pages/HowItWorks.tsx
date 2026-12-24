import { Link } from 'react-router';
import { SITE_CONFIG } from '@/config/site';
import { SeoHead } from '@/app/components/SeoHead';
import { InstallerTrustLine } from '@/app/components/InstallerTrustLine';
import { FaqAccordionSection } from '@/app/components/FaqAccordionSection';
import { GUIDE_FAQS, getRouteSeo } from '@/data/seoMeta';
import { trackEvent, triggerTrialDownload } from '@/lib/analytics';

export function HowItWorks() {
  const seo = getRouteSeo('/guide')!;

  return (
    <div className="bg-[#F4F6F9] text-slate-900 pt-24 pb-16">
      <SeoHead
        title={seo.title}
        description={seo.description}
        canonicalPath={seo.path}
      />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div>
          <span className="inline-block px-3 py-1 rounded-full bg-blue-100 text-blue-700 text-xs font-bold">
            User Manual &amp; Onboarding
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold mt-3 mb-2">
            SmartGodown Installation &amp; Setup Guide
          </h1>
          <p className="text-slate-600">
            Everything you need to install SmartGodown on your Windows PC, import your existing Excel rate list, configure UPI QR &amp; GSTIN, and take automatic backups.
          </p>
        </div>

        <section className="bg-white border border-slate-200 rounded-2xl p-6 space-y-3">
          <h2 className="text-lg font-bold">1. System Requirements &amp; Installation</h2>
          <ul className="list-disc pl-5 text-sm text-slate-600 space-y-2">
            <li><strong>OS:</strong> Windows 10 or Windows 11 (64-bit) • Minimum 4 GB RAM • 500 MB free disk space.</li>
            <li>
              <strong>Step 1:</strong>{' '}
              <a
                href={SITE_CONFIG.downloadUrl}
                download
                onClick={() => triggerTrialDownload('guide_step1')}
                className="text-blue-600 font-semibold underline"
              >
                Download SmartGodown-1.0.0-x64.exe
              </a>.
            </li>
            <li>
              <strong>Step 2 (Windows SmartScreen Notice):</strong> If Windows shows <em>"Windows protected your PC"</em>, click{' '}
              <strong>More info → Run anyway</strong> to continue installation.
            </li>
            <li>
              <strong>Step 3:</strong> Launch SmartGodown from your Desktop shortcut. Your local SQLite database auto-initializes at{' '}
              <code className="bg-slate-100 px-1.5 py-0.5 rounded text-xs">%APPDATA%\SmartGodown\smartgodown.db</code>.
            </li>
          </ul>
          <div className="pt-2">
            <InstallerTrustLine />
          </div>
        </section>

        <section className="bg-white border border-slate-200 rounded-2xl p-6 space-y-3">
          <h2 className="text-lg font-bold">2. First 5 Minutes After Launch</h2>
          <ul className="list-disc pl-5 text-sm text-slate-600 space-y-2">
            <li>Open <strong>Settings → Business Info</strong>: enter Shop Name, Address, State, GSTIN, Taxpayer Type, and Business <strong>UPI ID</strong>.</li>
            <li>Open <strong>Inventory → Warehouses</strong>: verify your Main Shop and add a Back Godown if needed.</li>
            <li>
              Open <strong>Inventory → Import</strong>: upload your CSV/Excel sheet—or test with{' '}
              <a
                href={SITE_CONFIG.sampleCsvUrl}
                download
                onClick={() => trackEvent('sample_csv_download', { button_location: 'guide_step2' })}
                className="text-blue-600 font-semibold underline"
              >
                sample-electrical-hardware.csv
              </a>.
            </li>
            <li>Open <strong>Settings → Appearance</strong>: choose Light/Dark theme and UI language (English, Hindi, Gujarati, Marathi, Tamil, Telugu).</li>
          </ul>
        </section>

        <section className="bg-white border border-slate-200 rounded-2xl p-6">
          <h2 className="text-lg font-bold mb-3">3. Fast Counter Keyboard Shortcuts</h2>
          <div className="overflow-x-auto border border-slate-200 rounded-xl">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-50 border-b border-slate-200 text-xs uppercase text-slate-600">
                <tr>
                  <th className="p-3">Shortcut</th>
                  <th className="p-3">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                <tr><td className="p-3"><code>Ctrl + K</code></td><td className="p-3 text-slate-600">Global Command Palette — jump to any page, SKU, or invoice</td></tr>
                <tr><td className="p-3"><code>Ctrl + N</code> / <code>F2</code></td><td className="p-3 text-slate-600">Open New Sales Invoice POS counter</td></tr>
                <tr><td className="p-3"><code>F8</code></td><td className="p-3 text-slate-600">Park incomplete bill and serve the next customer</td></tr>
                <tr><td className="p-3"><code>F9</code> / <code>Ctrl + Enter</code></td><td className="p-3 text-slate-600">Save &amp; complete active invoice cleanly</td></tr>
                <tr><td className="p-3"><code>Escape</code></td><td className="p-3 text-slate-600">Close active modal or dialog</td></tr>
              </tbody>
            </table>
          </div>
        </section>

        <section className="bg-white border border-slate-200 rounded-2xl p-6 space-y-3">
          <h2 className="text-lg font-bold">4. GST Reports, Auto Backups &amp; Offline Activation</h2>
          <ul className="list-disc pl-5 text-sm text-slate-600 space-y-2">
            <li><strong>GST &amp; CA Handoff:</strong> Open <strong>Reports</strong> to export GSTR-1 JSON, GSTR-3B Net Tax (Rule 88A), GSTR-2B Reconciliation, e-Way Bill JSON, e-Invoice JSON, and Tally XML.</li>
            <li><strong>Automated Backups:</strong> In <strong>Settings → Backup</strong>, set a Secondary Backup Folder (e.g. <code>D:\SmartGodown_Backups</code>) plus your local Google Drive / OneDrive sync directory.</li>
            <li>
              <strong>Activation:</strong> Copy your Machine ID in <strong>Settings → License</strong> and submit it via{' '}
              <Link to="/#activate" className="text-blue-600 font-semibold underline">Offline Activation</Link>.
            </li>
          </ul>
        </section>

        <FaqAccordionSection
          heading="Setup & Installation FAQs"
          faqs={GUIDE_FAQS}
          className="pt-2"
        />
      </div>
    </div>
  );
}
