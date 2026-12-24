import { Check, Copy, ExternalLink, ShieldCheck } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner';
import { SITE_CONFIG } from '@/config/site';

interface InstallerTrustLineProps {
  compact?: boolean;
  dark?: boolean;
}

export function InstallerTrustLine({ compact = false, dark = false }: InstallerTrustLineProps) {
  const [copied, setCopied] = useState(false);
  const shortHash = `${SITE_CONFIG.installerSha256.slice(0, 10)}…${SITE_CONFIG.installerSha256.slice(-8)}`;

  const handleCopySha = async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.installerSha256);
      setCopied(true);
      toast.success('Installer SHA-256 checksum copied');
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error(`SHA-256: ${SITE_CONFIG.installerSha256}`);
    }
  };

  return (
    <div
      className={`flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[11px] ${
        dark ? 'text-slate-300' : 'text-slate-600'
      }`}
    >
      <span className="inline-flex items-center gap-1 font-medium">
        <ShieldCheck className={`w-3.5 h-3.5 shrink-0 ${dark ? 'text-emerald-400' : 'text-emerald-600'}`} />
        {SITE_CONFIG.installerFileName} ({SITE_CONFIG.installerSize})
      </span>
      <span aria-hidden="true">•</span>
      <button
        type="button"
        onClick={handleCopySha}
        title={`Copy full SHA-256: ${SITE_CONFIG.installerSha256}`}
        className={`inline-flex items-center gap-1 font-mono underline decoration-dotted cursor-pointer ${
          dark ? 'text-slate-200 hover:text-white' : 'text-slate-700 hover:text-blue-700'
        }`}
      >
        SHA-256: {compact ? `${SITE_CONFIG.installerSha256.slice(0, 8)}…` : shortHash}
        {copied ? <Check className="w-3 h-3 text-emerald-500" /> : <Copy className="w-3 h-3" />}
      </button>
      <span aria-hidden="true">•</span>
      <a
        href={SITE_CONFIG.virusTotalUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={`inline-flex items-center gap-1 font-semibold underline ${
          dark ? 'text-blue-300 hover:text-white' : 'text-blue-700 hover:text-blue-900'
        }`}
      >
        VirusTotal Scan Report
        <ExternalLink className="w-3 h-3" />
      </a>
    </div>
  );
}
