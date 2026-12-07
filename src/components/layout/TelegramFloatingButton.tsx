import { getLocale } from "next-intl/server";
import { siteConfig } from "@/config/site";
import { getTypedMessages } from "@/i18n/get-messages";
import type { Locale } from "@/i18n/routing";
import { IconTelegram, IconWhatsApp } from "@/components/ui/icons";
import { cn } from "@/components/ui/cn";
import { buildWhatsAppLink } from "@/lib/messenger";

const floatClasses = cn(
  "inline-flex size-14 items-center justify-center rounded-full bg-ink text-bg shadow-lg",
  "transition-transform duration-200 hover:scale-105 active:scale-95",
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink-strong",
);

/** Плавающие кнопки мессенджеров на мобильном: Telegram и, если задан номер, WhatsApp. */
export async function TelegramFloatingButton() {
  const ru = await getTypedMessages();
  const locale = (await getLocale()) as Locale;
  const whatsappHref = buildWhatsAppLink({ locale });
  return (
    <div className="tg-float fixed right-4 bottom-4 z-40 flex flex-col gap-3 md:hidden">
      {whatsappHref && (
        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={ru.header.whatsappLink}
          className={floatClasses}
        >
          <IconWhatsApp className="size-6" />
        </a>
      )}
      <a
        href={siteConfig.telegramBotUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={ru.telegramFloating.label}
        className={floatClasses}
      >
        <IconTelegram className="size-6" />
      </a>
    </div>
  );
}
