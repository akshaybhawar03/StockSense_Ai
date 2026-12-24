import { Link } from 'react-router';
import { Mail, Phone, MessageCircle, MapPin, Building2 } from 'lucide-react';
import { SITE_CONFIG, buildWhatsAppUrl } from '@/config/site';
import { trackEvent, triggerTrialDownload } from '@/lib/analytics';

export function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center space-x-2.5 mb-3">
              <img
                src="/logos/main-logo.jpeg"
                alt="SmartGodown Logo"
                width={36}
                height={36}
                className="w-9 h-9 rounded-lg object-contain bg-white p-0.5"
              />
              <div>
                <span className="font-extrabold text-lg text-white block leading-tight">SmartGodown</span>
                <span className="text-[11px] text-slate-400">by {SITE_CONFIG.legalEntity}</span>
              </div>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed mb-4">
              Offline-first GST Billing, Multi-Unit (COIL+MTR) Inventory &amp; Godown ERP engineered in Pune for Indian distributors &amp; retail counters.
            </p>
            <div className="space-y-1.5 text-xs">
              <a
                href={`mailto:${SITE_CONFIG.supportEmail}`}
                className="flex items-center gap-2 text-slate-300 hover:text-white"
              >
                <Mail className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                {SITE_CONFIG.supportEmail}
              </a>
              <a
                href={`tel:+${SITE_CONFIG.whatsappNumber}`}
                className="flex items-center gap-2 text-slate-300 hover:text-white"
              >
                <Phone className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                {SITE_CONFIG.phoneDisplay}
              </a>
              <div className="flex items-start gap-2 text-slate-400 pt-1">
                <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0 mt-0.5" />
                <span>{SITE_CONFIG.address}</span>
              </div>
            </div>
          </div>

          <div>
            <h3 className="font-bold text-white text-sm mb-3">Product &amp; Trades</h3>
            <ul className="space-y-2 text-xs">
              <li><Link to="/features" className="hover:text-white">All 10 Modules</Link></li>
              <li><Link to="/electrical-shop-billing-software" className="hover:text-white">Electrical Shop (COIL + MTR)</Link></li>
              <li><Link to="/hardware-plumbing-billing-software" className="hover:text-white">Hardware &amp; Plumbing</Link></li>
              <li><Link to="/delivery-challan-gst-invoice-software" className="hover:text-white">Delivery Challan to GST Bill</Link></li>
              <li><Link to="/offline-billing-software-without-internet" className="hover:text-white">Offline Basement Godowns</Link></li>
              <li><Link to="/pricing" className="hover:text-white">Offline Pricing</Link></li>
              <li><Link to="/guide" className="hover:text-white">Setup &amp; User Guide</Link></li>
              <li><Link to="/calculator" className="hover:text-white">Free GST &amp; Wire Calculator</Link></li>
              <li><Link to="/compare" className="hover:text-white">SmartGodown vs Tally</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-white text-sm mb-3">Resources</h3>
            <ul className="space-y-2 text-xs">
              <li>
                <a
                  href={SITE_CONFIG.downloadUrl}
                  download
                  onClick={() => triggerTrialDownload('footer')}
                  className="hover:text-white"
                >
                  Download Windows Trial (.exe)
                </a>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.screenshotsPdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent('pdf_tour_download', { button_location: 'footer' })}
                  className="hover:text-white"
                >
                  24-Screen Feature Tour (PDF)
                </a>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.sampleCsvUrl}
                  download
                  onClick={() => trackEvent('sample_csv_download', { button_location: 'footer' })}
                  className="hover:text-white"
                >
                  Sample Electrical/Hardware CSV
                </a>
              </li>
              <li><Link to="/#activate" className="hover:text-white">Machine-ID Activation</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-white text-sm mb-3">Support &amp; Legal</h3>
            <ul className="space-y-2 text-xs">
              <li><Link to="/contact" className="hover:text-white">Contact &amp; Book Demo</Link></li>
              <li>
                <a
                  href={buildWhatsAppUrl('Namaste! I need help with SmartGodown Offline ERP.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent('whatsapp_click', { button_location: 'footer' })}
                  className="inline-flex items-center gap-1.5 text-emerald-400 hover:text-emerald-300 font-semibold"
                >
                  <MessageCircle className="w-3.5 h-3.5" /> WhatsApp Support
                </a>
              </li>
              <li><Link to="/privacy" className="hover:text-white">Privacy Policy</Link></li>
              <li><Link to="/terms" className="hover:text-white">License Terms</Link></li>
              <li className="pt-2 text-slate-400 flex items-start gap-1.5 leading-relaxed">
                <Building2 className="w-3.5 h-3.5 shrink-0 mt-0.5 text-slate-400" />
                <span>
                  <strong className="text-slate-200">{SITE_CONFIG.legalEntity}</strong>
                  <br />
                  GST Status: {SITE_CONFIG.gstStatus}
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-slate-800 flex flex-wrap justify-between items-center gap-3 text-xs text-slate-400">
          <span>
            © {new Date().getFullYear()} {SITE_CONFIG.legalEntity} (SmartGodown) • {SITE_CONFIG.address}
          </span>
          <span>100% Local SQLite Storage on Windows • GST: {SITE_CONFIG.gstStatus}</span>
        </div>
      </div>
    </footer>
  );
}
