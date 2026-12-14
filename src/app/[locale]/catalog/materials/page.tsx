import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { Container } from "@/components/ui/Container";
import { CategoryIntro } from "@/components/catalog/CategoryIntro";
import { ProductGrid } from "@/components/catalog/ProductGrid";
import { getColors, getMaterials } from "@/lib/content/products";
import { buildImageExistsMap } from "@/lib/image-exists";
import { getTypedMessages } from "@/i18n/get-messages";
import { buildLanguageAlternates } from "@/i18n/alternates";
import type { Locale } from "@/i18n/routing";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbSchema, itemListSchema } from "@/lib/seo/json-ld";

type PageProps = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  setRequestLocale(locale);
  const ru = await getTypedMessages();
  return {
    title: ru.meta.catalogTitle.materials,
    description: ru.catalog.sectionIntro.materials[0],
    alternates: buildLanguageAlternates("/catalog/materials", locale),
  };
}

/** Товаров четыре — без фильтров, простой список. */
export default async function CatalogMaterialsPage({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  const materials = getMaterials();
  const ru = await getTypedMessages();
  const colorsByCode = new Map(getColors().map((color) => [color.code, color] as const));

  return (
    <Container className="pb-16">
      <JsonLd
        data={[
          breadcrumbSchema(
            [
              { label: ru.breadcrumbs.home, href: "/" },
              { label: ru.catalog.heading, href: "/catalog" },
              { label: ru.catalogSections.materials, href: "/catalog/materials" },
            ],
            locale,
          ),
          itemListSchema(ru.catalogSections.materials, materials, locale),
        ]}
      />
      <CategoryIntro section="materials" />
      <ProductGrid
        products={materials}
        colorsByCode={colorsByCode}
        imageExistsBySlug={buildImageExistsMap(materials)}
        layout="materials"
        priorityCount={2}
      />
    </Container>
  );
}
