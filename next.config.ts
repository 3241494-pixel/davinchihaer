import type { NextConfig } from "next";
import createMDX from "@next/mdx";
import createNextIntlPlugin from "next-intl/plugin";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: {
    // Копии под ширину экрана готовит scripts/resize-images.mjs перед сборкой.
    loader: "custom",
    loaderFile: "./src/lib/images/loader.ts",
    imageSizes: [384],
    deviceSizes: [640, 828, 1080, 1200],
  },
};

const withMDX = createMDX({});
const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

export default withNextIntl(withMDX(nextConfig));
