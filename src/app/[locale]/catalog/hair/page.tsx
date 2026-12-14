import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { CatalogView } from "@/components/catalog/CatalogView";
import { VideoShowcase } from "@/components/content/VideoShowcase";
import { CtaBand } from "@/components/content/CtaBand";
import {
  getColors,
  getHairProducts,
  getWeightRange,
} from "@/lib/content/products";
import { buildImageExistsMap } from "@/lib/image-exists";
import { getTypedMessages } from "@/i18n/get-messages";
import { buildLanguageAlternates } from "@/i18n/alternates";
import type { Locale } from "@/i18n/routing";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbSchema, itemListSchema } from "@/lib/seo/json-ld";

type PageProps = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { locale } = await params;
  setRequestLocale(locale);
  const ru = await getTypedMessages();
  return {
    title: ru.meta.catalogTitle.hair,
    description: ru.catalog.sectionIntro.hair[0],
    alternates: buildLanguageAlternates("/catalog/hair", locale),
  };
}

export default async function CatalogHairPage({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  const products = getHairProducts();

  const ru = await getTypedMessages();

  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema(
            [
              { label: ru.breadcrumbs.home, href: "/" },
              { label: ru.catalog.heading, href: "/catalog" },
              { label: ru.catalogSections.hair, href: "/catalog/hair" },
            ],
            locale,
          ),
          itemListSchema(ru.catalogSections.hair, products, locale),
        ]}
      />
      <CatalogView
        pathname="/catalog/hair"
        products={products}
        colors={getColors()}
        weightRange={getWeightRange()}
        imageExistsBySlug={buildImageExistsMap(products)}
      />
      <VideoShowcase
        names={["tapePeel", "bio2", "ringstar1"]}
        locale={locale}
        eyebrow={ru.catalog.videos.eyebrow}
        heading={ru.catalog.videos.heading}
        text={ru.catalog.videos.text}
      />
      <CtaBand leadPage="/contacts" />
    </>
  );
}
