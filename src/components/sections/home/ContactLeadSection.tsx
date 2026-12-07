import { RetailLeadForm } from "@/components/forms/RetailLeadForm";
import { formatSiteAddress, phoneHref, siteConfig } from "@/config/site";
import { getLocale } from "next-intl/server";
import { getTypedMessages } from "@/i18n/get-messages";
import type { Locale } from "@/i18n/routing";
import { buildWhatsAppLink } from "@/lib/messenger";

export async function ContactLeadSection() {
  const locale = (await getLocale()) as Locale;
  const ru = await getTypedMessages();
  const whatsappHref = buildWhatsAppLink({ locale });
  const telHref = phoneHref();
  return (
    <div id="lead-form" className="grid scroll-mt-24 gap-10 lg:grid-cols-2 lg:gap-16">
      <div className="flex flex-col gap-4">
        <h2 className="font-heading text-[32px] leading-tight md:text-[44px] text-ink-strong">{ru.home.contact.heading}</h2>
        <p className="text-base text-ink-muted">{ru.home.contact.description}</p>
        <RetailLeadForm submitVariant="secondary" />
      </div>

      <div className="flex flex-col gap-3 rounded-base border border-border bg-surface p-6">
        <h3 className="font-heading text-xl text-ink-strong">{ru.home.contact.addressHeading}</h3>
        <p className="text-sm text-ink-muted">
          {formatSiteAddress(locale)}
        </p>
        {telHref && (
          <a href={telHref} className="text-sm text-ink underline-offset-4 hover:underline">
            {siteConfig.phone}
          </a>
        )}
        <a
          href={siteConfig.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm text-ink underline-offset-4 hover:underline"
        >
          Instagram
        </a>
        <a
          href={siteConfig.telegramBotUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm text-ink underline-offset-4 hover:underline"
        >
          {ru.header.telegramLink}
        </a>
        {whatsappHref && (
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-ink underline-offset-4 hover:underline"
          >
            {ru.header.whatsappLink}
          </a>
        )}
      </div>
    </div>
  );
}
