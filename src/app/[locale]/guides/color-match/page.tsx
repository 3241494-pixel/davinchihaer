import type { Metadata } from "next";
import { ContentPageLayout } from "@/components/content/ContentPageLayout";
import { Button } from "@/components/ui/Button";
import { ColorSwatch } from "@/components/ui/ColorSwatch";
import { getColors } from "@/lib/content/products";
import { pickLocale } from "@/lib/content/locale";
import { getPageContent } from "@/lib/content/pages";
import { buildTelegramLink, buildWhatsAppLink } from "@/lib/messenger";
import { setRequestLocale } from "next-intl/server";
import { getTypedMessages } from "@/i18n/get-messages";
import { buildLanguageAlternates } from "@/i18n/alternates";
import { Media } from "@/components/ui/Media";
import { IMAGES } from "@/content/images";
import type { Locale } from "@/i18n/routing";

type PageProps = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  setRequestLocale(locale);
  const ru = await getTypedMessages();
  return {
  alternates: buildLanguageAlternates("/guides/color-match", locale),
  title: `${ru.pages.guides.colorMatch.title} | Da Vinchi Hair`,
  description: ru.pages.guides.colorMatch.description,
};
}

export default async function ColorMatchPage({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const ru = await getTypedMessages();
  const page = await getPageContent("guides/color-match", locale);
  const Content = page?.default;
  const colors = getColors();
  const telegramHref = buildTelegramLink();
  const whatsappHref = buildWhatsAppLink();
  const copy = ru.pages.guides.colorMatch;

  return (
    <ContentPageLayout
      title={copy.title}
      description={copy.description}
      breadcrumbs={[
        { label: ru.nav.guides, href: "/guides" },
        { label: copy.title },
      ]}
      wide={
        <Media
          path="paletteWide1"
          alt={pickLocale(IMAGES.paletteWide1.alt, locale)}
          aspect="16/9"
          sizes="(min-width: 1024px) 960px, 100vw"
          className="rounded-base bg-surface-alt"
        />
      }
      after={
        <div className="flex flex-col gap-10 border-t border-border pt-10">
          <div className="flex flex-col gap-4">
            <h2 className="font-heading text-2xl text-ink-strong">{copy.paletteHeading}</h2>
            <div className="flex flex-wrap gap-4">
              {colors.map((color) => (
                <ColorSwatch
                  key={color.code}
                  code={color.code}
                  hex={color.hex}
                  swatchImage={color.swatchImage}
                  label={pickLocale(color.name, locale)}
                  tabIndex={-1}
                  aria-hidden
                />
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-3 rounded-base border border-border bg-surface p-6">
            <h2 className="font-heading text-xl text-ink-strong">{copy.photoCalloutTitle}</h2>
            <p className="max-w-xl text-sm text-ink-muted">{copy.photoCalloutText}</p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Button asChild variant="secondary" className="self-start">
                <a href={telegramHref} target="_blank" rel="noopener noreferrer">
                  {copy.photoCalloutCta}
                </a>
              </Button>
              {whatsappHref && (
                <Button asChild variant="secondary" className="self-start">
                  <a href={whatsappHref} target="_blank" rel="noopener noreferrer">
                    {copy.photoCalloutCtaWhatsapp}
                  </a>
                </Button>
              )}
            </div>
          </div>
        </div>
      }
    >
      {Content && <Content />}
    </ContentPageLayout>
  );
}
