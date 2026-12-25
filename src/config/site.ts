export const SITE_CONFIG = {
  brandName: 'SmartGodown',
  legalEntity: 'Thinkstacktechnologies',
  domain: 'https://smartgodown.in',
  downloadUrl: '/downloads/SmartGodown-1.0.0-x64.exe',
  canonicalDownloadUrl: 'https://smartgodown.in/downloads/SmartGodown-1.0.0-x64.exe',
  installerFileName: 'SmartGodown-1.0.0-x64.exe',
  installerSize: '91.1 MB',
  installerSha256: '0FE6F740596084F7348E935D9338B9F24C8EBA77EF534D5CD16A8EAE4AB8DBFF',
  virusTotalUrl: 'https://www.virustotal.com/gui/file/0fe6f740596084f7348e935d9338b9f24c8eba77ef534d5cd16a8eae4ab8dbff',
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
