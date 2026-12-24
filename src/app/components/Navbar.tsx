import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router';
import { Menu, X, Download } from 'lucide-react';
import { SITE_CONFIG } from '@/config/site';
import { trackEvent, triggerTrialDownload, buildSendToPcWhatsAppUrl } from '@/lib/analytics';

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 12);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { path: '/', label: 'Home' },
    { path: '/features', label: 'All 10 Modules' },
    { path: '/guide', label: 'User Guide' },
    { path: '/calculator', label: 'GST Calculator' },
    { path: '/compare', label: 'vs Tally' },
    { path: '/pricing', label: 'Pricing' },
    { path: '/contact', label: 'Contact' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-200 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-md shadow-md border-b border-slate-200'
          : 'bg-white/90 backdrop-blur-sm border-b border-slate-200/70'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center space-x-2.5 shrink-0">
            <img
              src="/logos/main-logo.jpeg"
              alt="SmartGodown Logo"
              width={36}
              height={36}
              className="w-9 h-9 rounded-lg object-contain"
            />
            <span className="font-extrabold text-xl text-slate-900 tracking-tight">
              SmartGodown
            </span>
          </Link>

          <div className="hidden lg:flex items-center space-x-6">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-sm font-semibold transition-colors ${
                  location.pathname === link.path
                    ? 'text-blue-600'
                    : 'text-slate-600 hover:text-blue-600'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <a
              href={SITE_CONFIG.downloadUrl}
              download
              onClick={() => triggerTrialDownload('navbar_desktop')}
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-xs transition-colors"
            >
              <Download className="w-3.5 h-3.5" />
              Download Trial (.exe)
            </a>
            <a
              href={buildSendToPcWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent('send_to_pc_click', { button_location: 'navbar_mobile_send_to_pc' })}
              className="sm:hidden inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-xs transition-colors"
            >
              Send to PC
            </a>
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle Menu"
              className="lg:hidden p-2 rounded-lg text-slate-700 hover:bg-slate-100"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {isMobileMenuOpen && (
          <div className="lg:hidden py-3 border-t border-slate-200 space-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsMobileMenuOpen(false)}
                className={`block px-3 py-2 rounded-lg text-sm font-semibold ${
                  location.pathname === link.path
                    ? 'bg-blue-50 text-blue-600'
                    : 'text-slate-700 hover:bg-slate-50'
                }`}
              >
                {link.label}
              </Link>
            ))}
            <a
              href={SITE_CONFIG.downloadUrl}
              download
              onClick={() => {
                setIsMobileMenuOpen(false);
                triggerTrialDownload('navbar_mobile_menu');
              }}
              className="block mx-3 mt-2 text-center px-4 py-2.5 rounded-lg bg-emerald-600 text-white font-bold text-sm"
            >
              Download Windows Trial (.exe)
            </a>
            <a
              href={buildSendToPcWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => {
                setIsMobileMenuOpen(false);
                trackEvent('send_to_pc_click', { button_location: 'navbar_mobile_menu_send_to_pc' });
              }}
              className="block mx-3 mt-1 text-center px-4 py-2 rounded-lg bg-blue-600 text-white font-bold text-xs"
            >
              Send Trial Link to My WhatsApp / PC
            </a>
          </div>
        )}
      </div>
    </nav>
  );
}
