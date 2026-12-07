import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { NextIntlClientProvider } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { TelegramFloatingButton } from "@/components/layout/TelegramFloatingButton";
import { getTypedMessages } from "@/i18n/get-messages";
import { buildLanguageAlternates } from "@/i18n/alternates";
import { routing, type Locale } from "@/i18n/routing";
import { siteConfig } from "@/config/site";
import "../globals.css";

const OG_LOCALE: Record<Locale, string> = {
  ru: "ru_RU",
  en: "en_US",
  ka: "ka_GE",
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();

  return {
    metadataBase: new URL(siteConfig.url),
    title: {
      default: "Da Vinchi Hair",
      template: "%s | Da Vinchi Hair",
    },
    description: "Волосы и системы для ленточного наращивания Tape-In",
    alternates: buildLanguageAlternates("/", locale),
    robots: siteConfig.indexable
      ? { index: true, follow: true }
      : { index: false, follow: false },
    openGraph: {
      locale: OG_LOCALE[locale],
      alternateLocale: routing.locales.filter((l) => l !== locale).map((l) => OG_LOCALE[l]),
      siteName: "Da Vinchi Hair",
      images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Da Vinchi Hair" }],
    },
    twitter: {
      card: "summary_large_image",
      images: ["/og-image.jpg"],
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();

  setRequestLocale(locale);
  const messages = await getTypedMessages();

  return (
    // Шрифты подключены локально в src/app/fonts.css (переменные --font-* на :root).
    <html
      lang={locale}
      data-locale={locale}
      className="scroll-smooth"
    >
      <body className="antialiased">
        <NextIntlClientProvider>
          <a
            href="#main-content"
            className="fixed top-2 left-2 z-50 -translate-y-16 rounded-base bg-ink px-4 py-2 text-sm font-medium text-bg transition-transform duration-200 focus:translate-y-0"
          >
            {messages.common.skipToContent}
          </a>
          <AnnouncementBar />
          <Header />
          <main id="main-content">{children}</main>
          <Footer />
          <TelegramFloatingButton />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
