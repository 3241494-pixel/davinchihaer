import { Button } from "@/components/ui/Button";
import { IconTelegram, IconWhatsApp } from "@/components/ui/icons";
import { buildTelegramLink, buildWhatsAppLink } from "@/lib/messenger";
import type { Locale } from "@/i18n/routing";

export interface LeadActionsProps {
  locale: Locale;
  leadLabel: string;
  telegramLabel: string;
  whatsappLabel: string;
  /** Якорь формы заявки на этой же странице. */
  leadHref?: string;
}

/** Кнопки для тёмных секций: заявка (белая заливка), Telegram и WhatsApp (белый контур). */
export function LeadActions({
  locale,
  leadLabel,
  telegramLabel,
  whatsappLabel,
  leadHref = "#lead-form",
}: LeadActionsProps) {
  const whatsappHref = buildWhatsAppLink({ locale });
  return (
    <>
      <Button asChild variant="inverse" size="lg">
        <a href={leadHref}>{leadLabel}</a>
      </Button>
      <Button asChild variant="outline-inverse" size="lg">
        <a
          href={buildTelegramLink({ locale })}
          target="_blank"
          rel="noopener noreferrer"
        >
          <IconTelegram className="size-5" />
          {telegramLabel}
        </a>
      </Button>
      {whatsappHref && (
        <Button asChild variant="outline-inverse" size="lg">
          <a href={whatsappHref} target="_blank" rel="noopener noreferrer">
            <IconWhatsApp className="size-5" />
            {whatsappLabel}
          </a>
        </Button>
      )}
    </>
  );
}
