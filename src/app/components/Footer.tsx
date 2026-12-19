import { Link } from 'react-router';
import { Mail, Phone, MessageCircle } from 'lucide-react';
import { SITE_CONFIG, buildWhatsAppUrl } from '@/config/site';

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
                className="w-9 h-9 rounded-lg object-contain bg-white p-0.5"
              />
              <span className="font-extrabold text-lg text-white">SmartGodown</span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed mb-4">
              Offline-first GST Billing, Multi-Unit (COIL+MTR) Inventory &amp; Godown ERP engineered in Pune for Indian distributors &amp; retail counters.
            </p>
            <div className="space-y-1.5 text-xs">
              <a
                href={`mailto:${SITE_CONFIG.supportEmail}`}
                className="flex items-center gap-2 text-slate-300 hover:text-white"
              >
                <Mail className="w-3.5 h-3.5 text-blue-400" />
                {SITE_CONFIG.supportEmail}
              </a>
              <a
                href={`tel:+${SITE_CONFIG.whatsappNumber}`}
                className="flex items-center gap-2 text-slate-300 hover:text-white"
              >
                <Phone className="w-3.5 h-3.5 text-emerald-400" />
                {SITE_CONFIG.phoneDisplay}
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-bold text-white text-sm mb-3">Product</h3>
            <ul className="space-y-2 text-xs">
              <li><Link to="/features" className="hover:text-white">All 10 Modules</Link></li>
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
                <a href={SITE_CONFIG.downloadUrl} className="hover:text-white">
                  Download Windows Trial (.exe)
                </a>
              </li>
              <li>
                <a href={SITE_CONFIG.screenshotsPdfUrl} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                  24-Screen Feature Tour (PDF)
                </a>
              </li>
              <li>
                <a href={SITE_CONFIG.sampleCsvUrl} download className="hover:text-white">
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
                  className="inline-flex items-center gap-1.5 text-emerald-400 hover:text-emerald-300 font-semibold"
                >
                  <MessageCircle className="w-3.5 h-3.5" /> WhatsApp Support
                </a>
              </li>
              <li><Link to="/privacy" className="hover:text-white">Privacy Policy</Link></li>
              <li><Link to="/terms" className="hover:text-white">License Terms</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-slate-800 flex flex-wrap justify-between items-center gap-2 text-xs text-slate-400">
          <span>© {new Date().getFullYear()} SmartGodown ({SITE_CONFIG.city}). All rights reserved.</span>
          <span>100% Local SQLite Storage on Windows</span>
        </div>
      </div>
    </footer>
  );
}
