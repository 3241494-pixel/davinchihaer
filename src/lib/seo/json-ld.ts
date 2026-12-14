import { siteConfig, phoneHref } from "@/config/site";
import { getPathname } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import type { Product } from "@/lib/content/types";

/**
 * Разметка schema.org (JSON-LD) для поисковиков. Только факты, которые есть на
 * сайте: адрес без улицы и часы работы не выводятся, пока их нет (TODO_CLIENT),
 * поэтому вместо LocalBusiness — Organization. Товары-заглушки (isPlaceholder)
 * и товары без цены разметку Product не получают.
 */

type JsonLdObject = Record<string, unknown>;

const CONTEXT = "https://schema.org";
const ORGANIZATION_ID = `${siteConfig.url}/#organization`;
const WEBSITE_ID = `${siteConfig.url}/#website`;

/** Абсолютный адрес страницы в локали, как в canonical (trailingSlash: true). */
export function absoluteUrl(href: string, locale: Locale): string {
  const pathname = getPathname({ locale, href });
  return new URL(pathname.endsWith("/") ? pathname : `${pathname}/`, siteConfig.url).toString();
}

function telephone(): string | undefined {
  return phoneHref()?.replace(/^tel:/, "");
}

export function organizationSchema(locale: Locale): JsonLdObject {
  const { city } = siteConfig.address;
  return {
    "@context": CONTEXT,
    "@type": "Organization",
    "@id": ORGANIZATION_ID,
    name: siteConfig.name,
    url: absoluteUrl("/", locale),
    logo: new URL("/icon.png", siteConfig.url).toString(),
    image: new URL("/og-image.jpg", siteConfig.url).toString(),
    sameAs: [siteConfig.instagramUrl, siteConfig.telegramBotUrl],
    ...(telephone() ? { telephone: telephone() } : {}),
    ...(siteConfig.email ? { email: siteConfig.email } : {}),
    address: {
      "@type": "PostalAddress",
      ...(siteConfig.address.street ? { streetAddress: siteConfig.address.street } : {}),
      addressLocality: city[locale],
      addressCountry: "GE",
    },
    founder: { "@type": "Person", name: siteConfig.owner.name[locale] },
  };
}

export function websiteSchema(locale: Locale): JsonLdObject {
  return {
    "@context": CONTEXT,
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    name: siteConfig.name,
    url: absoluteUrl("/", locale),
    inLanguage: locale,
    publisher: { "@id": ORGANIZATION_ID },
  };
}

export interface BreadcrumbEntry {
  label: string;
  href?: string;
}

/** Последняя крошка — текущая страница, у неё может не быть ссылки. */
export function breadcrumbSchema(items: BreadcrumbEntry[], locale: Locale): JsonLdObject {
  return {
    "@context": CONTEXT,
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.label,
      ...(item.href ? { item: absoluteUrl(item.href, locale) } : {}),
    })),
  };
}

export interface FaqEntry {
  question: string;
  answer: string;
}

export function faqSchema(items: FaqEntry[]): JsonLdObject {
  return {
    "@context": CONTEXT,
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
}

export function courseSchema(options: {
  name: string;
  description: string;
  href: string;
  locale: Locale;
  mode: "online" | "onsite";
}): JsonLdObject {
  const { name, description, href, locale, mode } = options;
  return {
    "@context": CONTEXT,
    "@type": "Course",
    name,
    description,
    url: absoluteUrl(href, locale),
    inLanguage: locale,
    provider: { "@type": "Organization", "@id": ORGANIZATION_ID, name: siteConfig.name },
    hasCourseInstance: {
      "@type": "CourseInstance",
      courseMode: mode,
      ...(mode === "onsite"
        ? {
            location: {
              "@type": "Place",
              name: siteConfig.address.city[locale],
              address: {
                "@type": "PostalAddress",
                addressLocality: siteConfig.address.city[locale],
                addressCountry: "GE",
              },
            },
          }
        : {}),
    },
  };
}

/** null, если товар — заглушка или ни у одного варианта нет цены. */
export function productSchema(product: Product, locale: Locale): JsonLdObject | null {
  if (product.isPlaceholder) return null;
  const priced = product.variants.flatMap((variant) =>
    typeof variant.price === "number" ? [{ ...variant, price: variant.price }] : [],
  );
  if (priced.length === 0) return null;

  const url = absoluteUrl(`/product/${product.slug}`, locale);
  return {
    "@context": CONTEXT,
    "@type": "Product",
    name: product.title[locale],
    description: product.shortDescription[locale],
    url,
    image: product.images.map((image) => new URL(image.src, siteConfig.url).toString()),
    brand: { "@type": "Brand", name: siteConfig.name },
    offers: priced.map((variant) => ({
      "@type": "Offer",
      sku: variant.sku,
      // Евроценты → евро строкой, без float-арифметики.
      price: `${Math.floor(variant.price / 100)}.${String(variant.price % 100).padStart(2, "0")}`,
      priceCurrency: "EUR",
      availability: variant.inStock
        ? "https://schema.org/InStock"
        : "https://schema.org/OutOfStock",
      url,
    })),
  };
}

/** Список товаров раздела каталога: название и ссылка на карточку, без цен. */
export function itemListSchema(
  name: string,
  products: Pick<Product, "slug" | "title">[],
  locale: Locale,
): JsonLdObject {
  return {
    "@context": CONTEXT,
    "@type": "ItemList",
    name,
    numberOfItems: products.length,
    itemListElement: products.map((product, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: product.title[locale],
      url: absoluteUrl(`/product/${product.slug}`, locale),
    })),
  };
}
