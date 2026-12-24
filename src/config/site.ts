export const SITE_CONFIG = {
  brandName: 'SmartGodown',
  legalEntity: 'Thinkstacktechnologies',
  domain: 'https://smartgodown.in',
  downloadUrl: '/downloads/SmartGodown-1.0.0-x64.exe',
  canonicalDownloadUrl: 'https://smartgodown.in/downloads/SmartGodown-1.0.0-x64.exe',
  installerFileName: 'SmartGodown-1.0.0-x64.exe',
  installerSize: '91.1 MB',
  installerSha256: 'D0212804649F2BE4AFB5EC54AC9457566AF546380C24BC0D708B518E5506CF14',
  virusTotalUrl: 'https://www.virustotal.com/gui/file/d0212804649f2be4afb5ec54ac9457566af546380c24bc0d708b518e5506cf14',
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
