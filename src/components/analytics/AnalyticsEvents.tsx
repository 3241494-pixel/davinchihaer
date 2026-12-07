"use client";

import { useEffect } from "react";
import { usePathname } from "@/i18n/navigation";
import { eventForHref, eventForPath, track } from "@/lib/analytics";

/**
 * Клики по ссылкам в Telegram, WhatsApp, Instagram и на звонок ловятся одним
 * обработчиком на документе — кнопки ничего не знают про аналитику. Просмотры
 * страниц и ключевых разделов — по смене пути (GA4 считает page_view сам).
 */
export function AnalyticsEvents() {
  const pathname = usePathname();

  useEffect(() => {
    function onClick(event: MouseEvent) {
      const target = event.target;
      if (!(target instanceof Element)) return;
      const link = target.closest("a[href]");
      if (!link) return;
      const name = eventForHref(link.getAttribute("href") ?? "");
      if (name) track(name, { link_location: window.location.pathname });
    }
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);

  useEffect(() => {
    window.fbq?.("track", "PageView");
    const view = eventForPath(pathname);
    if (view) track(view.event, view.params);
  }, [pathname]);

  return null;
}
