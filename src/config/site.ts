import type { Locale } from "@/i18n/routing";

export interface SiteAddress {
  city: Record<Locale, string>;
  country: Record<Locale, string>;
  /** Улица и дом — TODO_CLIENT, точный адрес не предоставлен. */
  street?: string;
}

/** Владелец бизнеса по сертификату Службы доходов Грузии (статус малого бизнеса). */
export interface SiteOwner {
  name: Record<Locale, string>;
  /** Идентификационный (личный) номер индивидуального предпринимателя. */
  idNumber: string;
}

export interface SiteConfig {
  name: string;
  owner: SiteOwner;
  /**
   * Адрес, где сайт реально открывается: из него собираются canonical, hreflang,
   * sitemap и robots.txt. TODO_CLIENT: домен ещё не куплен (бриф, раздел 8),
   * пока это адрес Cloudflare Pages. После покупки домена — заменить здесь.
   */
  url: string;
  /**
   * Открыт ли сайт для поисковиков. false — на всех страницах noindex, в
   * robots.txt нет sitemap. Включать, когда подключён домен и каталог заполнен.
   */
  indexable: boolean;
  /**
   * Ссылка на аккаунт Telegram, куда уходят заявки: https://t.me/<username>.
   * Предзаполненный текст (?text=) работает для личного аккаунта, не для бота.
   */
  telegramBotUrl: string;
  instagramUrl: string;
  address: SiteAddress;
  /** TODO_CLIENT: резервный email для дублирования заявок не предоставлен. */
  email?: string;
  /** Телефон для звонков; в ссылку tel: идут только цифры и «+». */
  phone?: string;
  /** Номер WhatsApp для wa.me-ссылок; в ссылку идут только цифры. */
  whatsappNumber?: string;
  /**
   * Метка «Демо» на карточках товаров с isPlaceholder. Выключить одной строкой,
   * когда каталог заполнится реальными данными.
   */
  showDemoBadge: boolean;
}

export const siteConfig: SiteConfig = {
  name: "Da Vinchi Hair",
  // Сертификат статуса малого бизнеса N 031-0002620 (Роман, 2026-12-07).
  owner: {
    name: { ru: "Светлана Делягина", en: "Svetlana Delyagina", ka: "სვეტლანა დელიაგინა" },
    idNumber: "322779926",
  },
  url: "https://davinchihaer.pages.dev",
  indexable: false,
  // Рабочий контакт для заявок (Роман, 2026-10-20).
  telegramBotUrl: "https://t.me/svetlana_delyagina",
  instagramUrl: "https://www.instagram.com/da_vinchi.hair/",
  address: {
    city: { ru: "Тбилиси", en: "Tbilisi", ka: "თბილისი" },
    country: { ru: "Грузия", en: "Georgia", ka: "საქართველო" },
  },
  // Телефон для звонков (Роман, 2026-12-07).
  phone: "+995 591 90 89 36",
  // Номер WhatsApp для заявок, совпадает с телефоном (Роман, 2026-12-07).
  whatsappNumber: "+995 591 90 89 36",
  showDemoBadge: false,
};

/** Адрес одной строкой на языке страницы: «улица, город, страна». */
export function formatSiteAddress(locale: Locale): string {
  const { street, city, country } = siteConfig.address;
  return [street, city[locale], country[locale]].filter(Boolean).join(", ");
}

/** Строка о владельце для футера и юридических страниц. */
export function formatSiteOwner(template: string, locale: Locale): string {
  return template
    .replace("{name}", siteConfig.owner.name[locale])
    .replace("{id}", siteConfig.owner.idNumber);
}

/** Ссылка tel: для siteConfig.phone; null — телефон не задан. */
export function phoneHref(): string | null {
  if (!siteConfig.phone) return null;
  return `tel:${siteConfig.phone.replace(/[^\d+]/g, "")}`;
}
