export const SITE_CONFIG = {
  brandName: 'SmartGodown',
  legalEntity: 'Thinkstacktechnologies',
  domain: 'https://smartgodown.in',
  downloadUrl: '/downloads/SmartGodown-1.0.0-x64.exe',
  canonicalDownloadUrl: 'https://smartgodown.in/downloads/SmartGodown-1.0.0-x64.exe',
  installerFileName: 'SmartGodown-1.0.0-x64.exe',
  installerSize: '91.1 MB',
  installerSha256: '1FC290EEB578823F1882333DF54AD1A701AACDCD16B5DC9524F9168B0DD41811',
  virusTotalUrl: 'https://www.virustotal.com/gui/file/1fc290eeb578823f1882333df54ad1a701aacdcd16b5dc9524f9168b0dd41811',
  screenshotsPdfUrl: '/assets/SmartGodown_All_Screenshots.pdf',
  sampleCsvUrl: '/assets/sample-electrical-hardware.csv',
  sampleTallyXmlUrl: '/assets/SmartGodown_Sample_TallyPrime_GST.xml',
  whatsappNumber: '919921139448',
  phoneDisplay: '+91 99211 39448',
  supportEmail: 'support@smartgodown.in',
  city: 'Pune, Maharashtra, India',
  address: 'Flat No. 12, Shivraj Park, Trimurti Chowk, Katraj, Pune, Maharashtra - 411046, India',
  gstStatus: 'Unregistered',
  gaMeasurementId: 'G-ZL364GW4PW',
  version: 'v1.0.0 (Windows 10 / 11 64-bit)',
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
