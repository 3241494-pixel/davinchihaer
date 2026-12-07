import { IconInstagram, IconPhone, IconTelegram, IconWhatsApp } from "@/components/ui/icons";
import { buildWhatsAppLink } from "@/lib/messenger";
import { formatSiteAddress, phoneHref, siteConfig } from "@/config/site";
import { getLocale } from "next-intl/server";
import { getTypedMessages } from "@/i18n/get-messages";
import type { Locale } from "@/i18n/routing";

export async function ContactNote() {
  const locale = (await getLocale()) as Locale;
  const ru = await getTypedMessages();
  const whatsappHref = buildWhatsAppLink({ locale });
  const telHref = phoneHref();
  return (
    <div className="flex flex-col gap-4 rounded-base border border-border bg-surface p-6">
      <h2 className="font-heading text-xl text-ink-strong">{ru.wholesale.contact.heading}</h2>
      <p className="max-w-xl text-sm text-ink-muted">{ru.wholesale.contact.description}</p>
      <div className="flex flex-col gap-2">
        {telHref && (
          <a
            href={telHref}
            className="inline-flex items-center gap-2 text-sm text-ink underline-offset-4 hover:underline"
          >
            <IconPhone className="size-4" />
            {siteConfig.phone}
          </a>
        )}
        <a
          href={siteConfig.telegramBotUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-sm text-ink underline-offset-4 hover:underline"
        >
          <IconTelegram className="size-4" />
          {ru.header.telegramLink}
        </a>
        {whatsappHref && (
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm text-ink underline-offset-4 hover:underline"
          >
            <IconWhatsApp className="size-4" />
            {ru.header.whatsappLink}
          </a>
        )}
        <a
          href={siteConfig.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-sm text-ink underline-offset-4 hover:underline"
        >
          <IconInstagram className="size-4" />
          Instagram
        </a>
        <p className="text-sm text-ink-muted">
          {formatSiteAddress(locale)}
        </p>
      </div>
    </div>
  );
}
