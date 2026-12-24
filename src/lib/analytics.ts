import { SITE_CONFIG } from '@/config/site';

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export type BuyerEventName =
  | 'trial_download'
  | 'whatsapp_click'
  | 'send_to_pc_click'
  | 'pdf_tour_download'
  | 'sample_csv_download'
  | 'calculator_calculate'
  | 'contact_form_submit'
  | 'sample_tally_xml_download';

export interface TrackEventParams {
  button_location: string;
  page_path?: string;
  [key: string]: string | number | boolean | undefined;
}

export const SEND_TO_PC_WHATSAPP_URL =
  'https://wa.me/?text=Download%20SmartGodown%20Offline%20GST%20ERP%20on%20your%20Windows%20PC%3A%20https%3A%2F%2Fsmartgodown.in%2F%3Futm_source%3Dwhatsapp%26utm_medium%3Dsocial%26utm_campaign%3Dmobile_handoff%26utm_content%3Dsend_to_pc';

export const TRIAL_DOWNLOAD_EVENT = 'smartgodown:trial-download';

function isLocalhostDebug(): boolean {
  return typeof window !== 'undefined' && window.location.hostname === 'localhost';
}

export function trackEvent(eventName: BuyerEventName, params: TrackEventParams): void {
  try {
    if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
      const payload: Record<string, string | number | boolean> = {
        page_path: window.location.pathname,
        transport_type: 'beacon',
      };
      for (const [k, v] of Object.entries(params)) {
        if (v !== undefined) payload[k] = v;
      }
      if (isLocalhostDebug()) {
        payload.debug_mode = true;
      }
      window.gtag('event', eventName, payload);
    }
  } catch {
    // Ignore telemetry failures when blocked
  }
}

export function trackPageView(path: string, title: string): void {
  try {
    if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
      const normalizedPath = path === '/' ? '/' : path.replace(/\/+$/, '');
      window.gtag('event', 'page_view', {
        page_title: title,
        page_location: `${SITE_CONFIG.domain}${normalizedPath}`,
        page_path: normalizedPath,
        ...(isLocalhostDebug() ? { debug_mode: true } : {}),
      });
    }
  } catch {
    // Ignore telemetry failures
  }
}

export function triggerTrialDownload(buttonLocation: string): void {
  trackEvent('trial_download', { button_location: buttonLocation });
  if (typeof window !== 'undefined') {
    window.dispatchEvent(
      new CustomEvent(TRIAL_DOWNLOAD_EVENT, {
        detail: { buttonLocation },
      })
    );
  }
}

export function buildSendToPcWhatsAppUrl(): string {
  return SEND_TO_PC_WHATSAPP_URL;
}
