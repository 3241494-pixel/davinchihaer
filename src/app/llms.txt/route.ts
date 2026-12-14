import { siteConfig } from "@/config/site";
import en from "../../../messages/en.json";

export const dynamic = "force-static";

/**
 * /llms.txt — короткое описание бизнеса для ИИ-ассистентов (стандарт llmstxt.org).
 * Только факты, которые уже есть на сайте; контакты — из siteConfig.
 */
export function GET(): Response {
  const page = (path: string) => new URL(`/en${path}/`, siteConfig.url).toString();
  const list = (values: Record<string, string>) => Object.values(values).join(", ");

  const contacts = [
    siteConfig.phone ? `- Phone: ${siteConfig.phone}` : null,
    siteConfig.whatsappNumber
      ? `- WhatsApp: https://wa.me/${siteConfig.whatsappNumber.replace(/\D/g, "")}`
      : null,
    `- Telegram: ${siteConfig.telegramBotUrl}`,
    `- Instagram: ${siteConfig.instagramUrl}`,
    siteConfig.email ? `- Email: ${siteConfig.email}` : null,
  ].filter(Boolean);

  const body = `# ${siteConfig.name}

> ${en.meta.siteDescription}

${siteConfig.name} is based in ${siteConfig.address.city.en}, ${siteConfig.address.country.en}. The site is a showcase: there is no cart or online payment. Customers send a request through Telegram or WhatsApp and get a reply with shade and length matching, price and delivery terms. Prices are in euros. The site is available in Russian (/ru/, main), English (/en/) and Georgian (/ka/).

- Attachment types: ${list(en.attachments)}
- Hair origin: ${list(en.origins)}
- Materials: ${list(en.materialTypes)}
- Wholesale for stylists and salons: the price list is sent on request, not published.
- Training: an online video course and an in-person course in ${siteConfig.address.city.en}.

## Main pages

- [Hair catalog](${page("/catalog/hair")})
- [Materials](${page("/catalog/materials")})
- [Technology](${page("/technology")})
- [Guides](${page("/guides")})
- [Wholesale](${page("/wholesale")})
- [Academy](${page("/academy")})
- [Care](${page("/care")})
- [Delivery](${page("/delivery")})
- [FAQ](${page("/faq")})
- [About](${page("/about")})
- [Contacts](${page("/contacts")})

## Contacts

${contacts.join("\n")}
`;

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
