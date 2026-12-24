import { MessageCircle } from 'lucide-react';
import { SITE_CONFIG, buildWhatsAppUrl } from '@/config/site';
import { trackEvent } from '@/lib/analytics';

export function WhatsAppButton() {
  const handleClick = () => {
    trackEvent('whatsapp_click', { button_location: 'floating_button' });
    window.open(
      buildWhatsAppUrl('Namaste! I visited smartgodown.in and want a 14-day trial / demo of SmartGodown Offline ERP.'),
      '_blank',
      'noopener,noreferrer'
    );
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label="Chat on WhatsApp"
      title={`Chat on WhatsApp (${SITE_CONFIG.phoneDisplay})`}
      className="fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-40 bg-emerald-600 hover:bg-emerald-700 text-white p-3 rounded-full shadow-lg transition-transform hover:scale-105 cursor-pointer"
    >
      <MessageCircle className="w-6 h-6" />
    </button>
  );
}
