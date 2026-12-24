import { useEffect, useState } from 'react';
import { CheckCircle2, Download, MessageCircle, ShieldCheck, X } from 'lucide-react';
import { SITE_CONFIG, buildWhatsAppUrl } from '@/config/site';
import { InstallerTrustLine } from '@/app/components/InstallerTrustLine';
import { TRIAL_DOWNLOAD_EVENT, trackEvent } from '@/lib/analytics';

export function PostDownloadModal() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onTrialDownload = () => setOpen(true);
    window.addEventListener(TRIAL_DOWNLOAD_EVENT, onTrialDownload);
    return () => window.removeEventListener(TRIAL_DOWNLOAD_EVENT, onTrialDownload);
  }, []);

  useEffect(() => {
    if (!open) return undefined;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="post-download-title"
      className="fixed inset-0 z-50 bg-slate-900/55 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={() => setOpen(false)}
    >
      <div
        className="bg-white border border-slate-200 rounded-2xl max-w-lg w-full p-6 shadow-2xl space-y-4 text-slate-900"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
              <Download className="w-5 h-5" />
            </div>
            <div>
              <h2 id="post-download-title" className="text-lg font-extrabold text-slate-900 leading-tight">
                Your 14-Day Trial Download Started!
              </h2>
              <p className="text-xs text-slate-500">
                {SITE_CONFIG.installerFileName} ({SITE_CONFIG.installerSize}) • Clean 0/55 VirusTotal
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close download instructions"
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <ol className="space-y-3 text-sm text-slate-700 bg-slate-50 border border-slate-200 rounded-xl p-4">
          <li className="flex items-start gap-2.5">
            <span className="w-5 h-5 rounded-full bg-blue-600 text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
              1
            </span>
            <span>
              <strong>Step 1:</strong> Open the downloaded{' '}
              <code className="bg-white border border-slate-200 px-1.5 py-0.5 rounded text-xs font-mono">
                {SITE_CONFIG.installerFileName}
              </code>{' '}
              file from your Chrome / Edge Downloads bar.
            </span>
          </li>
          <li className="flex items-start gap-2.5">
            <span className="w-5 h-5 rounded-full bg-amber-600 text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
              2
            </span>
            <span>
              <strong>Step 2 (Windows SmartScreen):</strong> If Windows shows{' '}
              <em>&ldquo;Windows protected your PC&rdquo;</em>, click{' '}
              <strong>More info</strong> → <strong>Run anyway</strong> to install safely.
            </span>
          </li>
          <li className="flex items-start gap-2.5">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
            <span>
              <strong>Step 3:</strong> Need help importing your Excel sheet or setting up Thermal Printer &amp; UPI QR?
            </span>
          </li>
        </ol>

        <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-2.5 flex items-center gap-3">
          <img
            src="/screenshots/smartscreen-more-info.png"
            alt="Windows SmartScreen screen showing More info link"
            width={104}
            height={91}
            className="w-24 h-auto rounded-lg border border-amber-200 shrink-0"
          />
          <div className="text-xs text-amber-950 leading-relaxed">
            <p className="font-bold flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-amber-700" />
              100% Offline SQLite Desktop App
            </p>
            <p className="mt-0.5">
              New desktop releases show SmartScreen briefly until code-signing reputation builds. Zero security detections across 55 scanners.
            </p>
          </div>
        </div>

        <InstallerTrustLine compact />

        <div className="flex flex-wrap items-center justify-between gap-2.5 pt-2 border-t border-slate-200">
          <a
            href={buildWhatsAppUrl('Namaste! I just downloaded SmartGodown (.exe) and need 2-min free AnyDesk setup help.')}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent('whatsapp_click', { button_location: 'post_download_modal' })}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm flex-1 sm:flex-initial"
          >
            <MessageCircle className="w-4 h-4" />
            Need 2-min free AnyDesk setup help?
          </a>
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold text-sm cursor-pointer"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}
