import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/Accordion";
import { getTypedMessages } from "@/i18n/get-messages";
import { JsonLd } from "@/components/seo/JsonLd";
import { faqSchema } from "@/lib/seo/json-ld";

export async function FaqSection() {
  const ru = await getTypedMessages();
  return (
    <div className="flex flex-col gap-6">
      <h2 className="font-heading text-[32px] leading-tight md:text-[44px] text-ink-strong">{ru.wholesale.faq.heading}</h2>
      <Accordion type="single" className="max-w-2xl">
        {ru.wholesale.faq.items.map((item, index) => (
          <AccordionItem key={index} value={`item-${index}`}>
            <AccordionTrigger>{item.question}</AccordionTrigger>
            <AccordionContent>{item.answer}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
      <JsonLd data={faqSchema(ru.wholesale.faq.items)} />
    </div>
  );
}
