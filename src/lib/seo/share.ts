import type { Metadata } from "next";
import { routing, type Locale } from "@/i18n/routing";

const OG_LOCALE: Record<Locale, string> = {
  ru: "ru_RU",
  en: "en_US",
  ka: "ka_GE",
};

/**
 * Превью ссылки в соцсетях и мессенджерах. Текст превью — на английском для
 * всех языков (Роман, 2026-12-07). Next заменяет openGraph страницы целиком,
 * поэтому страница, которой нужен свой заголовок превью, собирает его здесь же.
 */
export function shareMetadata(
  locale: Locale,
  description: string,
  title?: string,
): Pick<Metadata, "openGraph" | "twitter"> {
  return {
    openGraph: {
      locale: OG_LOCALE[locale],
      alternateLocale: routing.locales.filter((l) => l !== locale).map((l) => OG_LOCALE[l]),
      siteName: "Da Vinchi Hair",
      ...(title ? { title } : {}),
      description,
      images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Da Vinchi Hair" }],
    },
    twitter: {
      card: "summary_large_image",
      ...(title ? { title } : {}),
      description,
      images: ["/og-image.jpg"],
    },
  };
}
