export const SITE_CONFIG = {
  brandName: 'SmartGodown',
  legalEntity: 'Thinkstacktechnologies',
  domain: 'https://smartgodown.in',
  downloadUrl: '/downloads/SmartGodown-1.0.0-x64.exe?v=2',
  screenshotsPdfUrl: '/assets/SmartGodown_All_Screenshots.pdf',
  sampleCsvUrl: '/assets/sample-electrical-hardware.csv',
  whatsappNumber: '919607275596',
  phoneDisplay: '+91 96072 75596',
  supportEmail: 'smartgodownindia@gmail.com',
  city: 'Pune, Maharashtra, India',
  address: 'Flat No. 12, Shivraj Park, Trimurti Chowk, Katraj, Pune, Maharashtra - 411046, India',
  gstStatus: 'Unregistered',
  gaMeasurementId: 'G-ZL364GW4PW',
  version: 'v1.0.0 (Windows 10 / 11 x64)',
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
