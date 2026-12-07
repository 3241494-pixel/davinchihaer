import type { Metadata } from "next";
import { ContentPageLayout } from "@/components/content/ContentPageLayout";
import { RetailLeadForm } from "@/components/forms/RetailLeadForm";
import { IconInstagram, IconPhone, IconTelegram, IconWhatsApp } from "@/components/ui/icons";
import { buildWhatsAppLink } from "@/lib/messenger";
import { formatSiteAddress, phoneHref, siteConfig } from "@/config/site";
import { getTypedMessages } from "@/i18n/get-messages";
import { setRequestLocale } from "next-intl/server";
import { buildLanguageAlternates } from "@/i18n/alternates";
import type { Locale } from "@/i18n/routing";
import { JsonLd } from "@/components/seo/JsonLd";
import { organizationSchema } from "@/lib/seo/json-ld";

type PageProps = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  setRequestLocale(locale);
  const ru = await getTypedMessages();
  return {
  alternates: buildLanguageAlternates("/contacts", locale),
  title: `${ru.pages.contacts.title}`,
  description: ru.pages.contacts.description,
};
}

const MAP_EMBED_SRC = "https://www.google.com/maps?q=Tbilisi%2C+Georgia&output=embed";

export default async function ContactsPage({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const ru = await getTypedMessages();
  const telHref = phoneHref();
  const copy = ru.pages.contacts;
  const whatsappHref = buildWhatsAppLink({ locale });

  return (
    <>
      <JsonLd data={organizationSchema(locale)} />
      <ContentPageLayout
      title={copy.title}
      description={copy.description}
      breadcrumbs={[{ label: ru.nav.contacts }]}
      wide={
        <div className="grid gap-10 lg:grid-cols-2">
          <div className="flex flex-col gap-8">
            <div className="flex flex-col gap-2">
              <h2 className="font-heading text-xl text-ink-strong">{copy.addressHeading}</h2>
              <p className="text-sm text-ink-muted">
                {formatSiteAddress(locale)}
              </p>
            </div>

            <div className="flex flex-col gap-2">
              <h2 className="font-heading text-xl text-ink-strong">{copy.mapHeading}</h2>
              <div className="aspect-video overflow-hidden rounded-base border border-border">
                <iframe
                  src={MAP_EMBED_SRC}
                  title={copy.mapHeading}
                  loading="lazy"
                  className="size-full border-0"
                />
              </div>
              <p className="text-xs text-ink-muted">{copy.mapTodo}</p>
            </div>

            <div className="flex flex-col gap-2">
              <h2 className="font-heading text-xl text-ink-strong">{copy.socialHeading}</h2>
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
              </div>
            </div>
          </div>

          <div id="lead-form" className="flex scroll-mt-24 flex-col gap-4">
            <h2 className="font-heading text-xl text-ink-strong">{copy.formHeading}</h2>
            <RetailLeadForm />
          </div>
        </div>
      }
    />
    </>
  );
}
