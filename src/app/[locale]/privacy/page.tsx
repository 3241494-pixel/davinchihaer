import type { Metadata } from "next";
import { ContentPageLayout } from "@/components/content/ContentPageLayout";
import { getPageContent } from "@/lib/content/pages";
import { setRequestLocale } from "next-intl/server";
import { getTypedMessages } from "@/i18n/get-messages";
import { buildLanguageAlternates } from "@/i18n/alternates";
import type { Locale } from "@/i18n/routing";

type PageProps = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  setRequestLocale(locale);
  const ru = await getTypedMessages();
  return {
  alternates: buildLanguageAlternates("/privacy", locale),
  title: `${ru.pages.legal.privacy.title} | Da Vinchi Hair`,
};
}

export default async function PrivacyPage({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const ru = await getTypedMessages();
  const page = await getPageContent("privacy", locale);
  const Content = page?.default;

  return (
    <ContentPageLayout
      title={ru.pages.legal.privacy.title}
      breadcrumbs={[{ label: ru.pages.legal.privacy.title }]}
    >
      {Content && <Content />}
    </ContentPageLayout>
  );
}
