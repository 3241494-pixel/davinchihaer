/**
 * Загрузчик next/image для статического экспорта: вместо оптимизации на
 * сервере берёт заранее уменьшенную копию (scripts/resize-images.mjs).
 * Для ширин больше самой крупной копии отдаётся оригинал.
 */
export const RESPONSIVE_WIDTHS = [384, 640, 828] as const;

const RESIZABLE = /^\/images\/.+\.(webp|jpe?g|png)$/i;

export default function imageLoader({ src, width }: { src: string; width: number }): string {
  if (!RESIZABLE.test(src)) return src;
  const target = RESPONSIVE_WIDTHS.find((candidate) => width <= candidate);
  return target ? `/_img/w${target}${src}` : src;
}
