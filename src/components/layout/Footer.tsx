import { Link } from "@/i18n/navigation";
import type { CatalogSection } from "@/lib/content/types";
import { formatSiteAddress, formatSiteOwner, phoneHref, siteConfig } from "@/config/site";
import { getLocale } from "next-intl/server";
import { getTypedMessages } from "@/i18n/get-messages";
import type { Locale } from "@/i18n/routing";
import { IconInstagram, IconTelegram, IconWhatsApp } from "@/components/ui/icons";
import { buildWhatsAppLink } from "@/lib/messenger";
import { cn } from "@/components/ui/cn";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { Logo } from "./Logo";

const iconLinkClasses = cn(
  "inline-flex size-9 items-center justify-center rounded-base border border-border text-ink transition-colors duration-200 hover:bg-surface",
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink-strong",
);

const footerLinkClasses = cn(
  "text-sm text-ink-muted transition-colors duration-200 hover:text-ink",
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink-strong",
);

const CATALOG_SECTIONS: CatalogSection[] = ["hair", "materials"];

export async function Footer() {
  const ru = await getTypedMessages();
  const categories = CATALOG_SECTIONS.map((section) => ({
    value: section,
    label: ru.catalogSections[section],
  }));
  const year = new Date().getFullYear();
  const locale = (await getLocale()) as Locale;
  const whatsappHref = buildWhatsAppLink({ locale });
  const telHref = phoneHref();

  return (
    <footer className="border-t border-border bg-surface">
      <div className="mx-auto w-full max-w-[1280px] px-4 py-12 md:px-8">
        <div className="mb-10">
          <Logo />
        </div>
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          <div className="flex flex-col gap-3">
            <h2 className="caps font-medium text-ink-strong">{ru.footer.catalogTitle}</h2>
            <ul className="flex flex-col gap-2">
              {categories.map((category) => (
                <li key={category.value}>
                  <Link href={`/catalog/${category.value}`} className={footerLinkClasses}>
                    {category.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-3">
            <h2 className="caps font-medium text-ink-strong">{ru.footer.infoTitle}</h2>
            <ul className="flex flex-col gap-2">
              <li>
                <Link href="/delivery" className={footerLinkClasses}>
                  {ru.footer.info.delivery}
                </Link>
              </li>
              <li>
                <Link href="/faq" className={footerLinkClasses}>
                  {ru.footer.info.faq}
                </Link>
              </li>
              <li>
                <Link href="/guides" className={footerLinkClasses}>
                  {ru.footer.info.beginners}
                </Link>
              </li>
              <li>
                <Link href="/care" className={footerLinkClasses}>
                  {ru.footer.info.care}
                </Link>
              </li>
              <li>
                <Link href="/about" className={footerLinkClasses}>
                  {ru.footer.info.about}
                </Link>
              </li>
              <li>
                <Link href="/gallery" className={footerLinkClasses}>
                  {ru.footer.info.gallery}
                </Link>
              </li>
            </ul>
          </div>

          <div className="flex flex-col gap-3">
            <h2 className="caps font-medium text-ink-strong">{ru.footer.businessTitle}</h2>
            <ul className="flex flex-col gap-2">
              <li>
                <Link href="/wholesale" className={footerLinkClasses}>
                  {ru.footer.business.wholesale}
                </Link>
              </li>
              <li>
                <Link href="/academy" className={footerLinkClasses}>
                  {ru.footer.business.academy}
                </Link>
              </li>
              <li>
                <Link href="/academy/online" className={footerLinkClasses}>
                  {ru.footer.business.academyOnline}
                </Link>
              </li>
              <li>
                <Link href="/academy/offline" className={footerLinkClasses}>
                  {ru.footer.business.academyOffline}
                </Link>
              </li>
            </ul>
          </div>

          <div className="flex flex-col gap-3">
            <h2 className="caps font-medium text-ink-strong">{ru.footer.contactsTitle}</h2>
            <p className="text-sm text-ink-muted">
              <span className="sr-only">{ru.footer.addressLabel}: </span>
              {formatSiteAddress(locale)}
            </p>
            {telHref && (
              <a href={telHref} aria-label={`${ru.header.phoneLink}: ${siteConfig.phone}`} className={footerLinkClasses}>
                {siteConfig.phone}
              </a>
            )}
            <Link href="/contacts" className={footerLinkClasses}>
              {ru.nav.contacts}
            </Link>
            <div className="flex flex-col gap-2 pt-2">
              <span className="text-sm text-ink-muted">{ru.footer.socialLabel}</span>
              <div className="flex items-center gap-2">
                <a
                  href={siteConfig.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className={iconLinkClasses}
                >
                  <IconInstagram className="size-4" />
                </a>
                <a
                  href={siteConfig.telegramBotUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={ru.header.telegramLink}
                  className={iconLinkClasses}
                >
                  <IconTelegram className="size-4" />
                </a>
                {whatsappHref && (
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={ru.header.whatsappLink}
                    className={iconLinkClasses}
                  >
                    <IconWhatsApp className="size-4" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-4 border-t border-border pt-6 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-col gap-1">
            <p className="text-xs text-ink-muted">
              {ru.footer.copyright.replace("{year}", String(year))}
            </p>
            <p className="text-xs text-ink-muted">{formatSiteOwner(ru.footer.owner, locale)}</p>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <Link href="/privacy" className={cn(footerLinkClasses, "text-xs")}>
              {ru.footer.legal.privacy}
            </Link>
            <Link href="/terms" className={cn(footerLinkClasses, "text-xs")}>
              {ru.footer.legal.terms}
            </Link>
            <LanguageSwitcher />
          </div>
        </div>
      </div>
    </footer>
  );
}
