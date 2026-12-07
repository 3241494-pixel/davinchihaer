import type { Lead, LeadType } from "@/lib/leads/schema";

/**
 * Аналитика: GA4 и Meta Pixel. Оба включаются только если при сборке заданы
 * NEXT_PUBLIC_GA_ID и NEXT_PUBLIC_META_PIXEL_ID (см. .env.example и
 * components/analytics/Analytics.tsx). Без них track() только пишет в dataLayer.
 */

type GtagFn = (command: "event" | "config" | "js", target: string | Date, params?: Record<string, unknown>) => void;
type FbqFn = (command: "track" | "trackCustom" | "init", event: string, params?: Record<string, unknown>) => void;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: GtagFn;
    fbq?: FbqFn;
  }
}

export const GA_ID = process.env.NEXT_PUBLIC_GA_ID ?? "";
export const META_PIXEL_ID = process.env.NEXT_PUBLIC_META_PIXEL_ID ?? "";

export type AnalyticsEvent =
  | "lead_intent"
  | "click_telegram"
  | "click_whatsapp"
  | "click_instagram"
  | "click_phone"
  | "view_product"
  | "filter_apply"
  | "view_wholesale"
  | "view_academy";

/** Стандартные события Meta Pixel для тех, у которых есть аналог. */
const META_STANDARD: Partial<Record<AnalyticsEvent, string>> = {
  lead_intent: "Lead",
  click_telegram: "Contact",
  click_whatsapp: "Contact",
  click_phone: "Contact",
  view_product: "ViewContent",
};

export function track(event: AnalyticsEvent, params: Record<string, string> = {}): void {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer ?? [];
  window.dataLayer.push({ event, ...params });
  window.gtag?.("event", event, params);
  const standard = META_STANDARD[event];
  if (standard) window.fbq?.("track", standard, { ...params, event_name: event });
  else window.fbq?.("trackCustom", event, params);
}

/**
 * lead_intent = пользователь нажал кнопку отправки формы, а не «заявка
 * получена» — сайт статический, сервера, подтверждающего доставку, нет.
 * Раньше событие называлось submit_lead и вводило в заблуждение по этой же
 * причине (см. бриф, этап миграции на static export).
 */
export function trackLeadIntent(type: LeadType, messenger: Lead["channel"]): void {
  track("lead_intent", { lead_type: type, messenger });
}

/** Клик по ссылке в мессенджер, Instagram или на звонок; null — не наш случай. */
export function eventForHref(href: string): AnalyticsEvent | null {
  if (href.startsWith("tel:")) return "click_phone";
  try {
    const { hostname } = new URL(href);
    if (hostname === "t.me") return "click_telegram";
    if (hostname === "wa.me" || hostname.endsWith("whatsapp.com")) return "click_whatsapp";
    if (hostname.endsWith("instagram.com")) return "click_instagram";
  } catch {
    return null;
  }
  return null;
}

/** Просмотр ключевых страниц по пути без префикса локали. */
export function eventForPath(path: string): { event: AnalyticsEvent; params: Record<string, string> } | null {
  const product = /^\/product\/([^/]+)\/?$/.exec(path);
  if (product) return { event: "view_product", params: { product_slug: product[1] } };
  if (/^\/wholesale\/?$/.test(path)) return { event: "view_wholesale", params: {} };
  if (/^\/academy(\/|$)/.test(path)) return { event: "view_academy", params: { page: path } };
  return null;
}
