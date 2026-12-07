import { Card } from "@/components/ui/Card";
import { getTypedMessages } from "@/i18n/get-messages";

export async function Reviews() {
  const ru = await getTypedMessages();
  const { reviewsHeading, reviewsTodo } = ru.academy.hub;
  // Пустой массив в JSON типизируется как never[] — задаём форму отзыва явно.
  const reviews: { name: string; text: string }[] = ru.academy.hub.reviews;
  // Отзывов учеников пока нет — секцию не показываем, пока клиент их не пришлёт.
  if (reviews.length === 0) return null;

  return (
    <div className="flex flex-col gap-6">
      <h2 className="font-heading text-[32px] leading-tight md:text-[44px] text-ink-strong">{reviewsHeading}</h2>
      {reviewsTodo && <p className="text-sm text-ink-muted">{reviewsTodo}</p>}
      <div className="grid gap-4 sm:grid-cols-3">
        {reviews.map((review, index) => (
          <Card key={index} className="flex flex-col gap-3">
            <p className="text-sm text-ink-muted">{review.text}</p>
            <span className="mt-auto text-sm font-medium text-ink-strong">{review.name}</span>
          </Card>
        ))}
      </div>
    </div>
  );
}
