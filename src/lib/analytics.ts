import { SITE_CONFIG, buildWhatsAppUrl } from '@/config/site';

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export type BuyerEventName =
  | 'trial_download'
  | 'pdf_tour_open'
  | 'whatsapp_click'
  | 'calculator_use'
  | 'sample_tally_xml_download';

export function trackEvent(
  eventName: BuyerEventName,
  params?: Record<string, string | number | boolean>
): void {
  try {
    if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
      window.gtag('event', eventName, {
        ...params,
        page_path: window.location.pathname,
      });
    }
  } catch {
    // Ignore telemetry failures when blocked
  }
}

export function trackPageView(path: string, title: string): void {
  try {
    if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
      window.gtag('event', 'page_view', {
        page_title: title,
        page_location: `${SITE_CONFIG.domain}${path}`,
        page_path: path,
      });
    }
  } catch {
    // Ignore telemetry failures
  }
}

export function buildSendToPcWhatsAppUrl(): string {
  return buildWhatsAppUrl(
    `SmartGodown Windows 14-Day Free Trial Link (Open on Shop PC):\n${SITE_CONFIG.domain}${SITE_CONFIG.downloadUrl}\n\nInstall Tip: If Windows SmartScreen appears, click "More info" -> "Run anyway".\nNeed help importing your Excel sheet? Reply here!`
  );
}
