// Уменьшенные копии фото для телефонов. Сайт — статический экспорт, сервер
// картинки на лету не ужимает, поэтому копии готовятся перед сборкой:
// public/images/**  →  public/_img/w<ширина>/images/**  (в git не хранятся).
// Ширины совпадают с RESPONSIVE_WIDTHS в src/lib/images/loader.ts.
// sharp приходит вместе с Next (optionalDependency), отдельно не ставится.
// Если sharp недоступен, кладём копию оригинала: сайт не сломается, только
// не будет выигрыша в весе.
import { mkdir, readdir, stat, copyFile } from "node:fs/promises";
import path from "node:path";

const WIDTHS = [384, 640, 828];
const ROOT = path.resolve("public");
const SRC = path.join(ROOT, "images");
const OUT = path.join(ROOT, "_img");
const EXT = /\.(webp|jpe?g|png)$/i;

let sharp = null;
try {
  sharp = (await import("sharp")).default;
} catch {
  console.warn("resize-images: sharp недоступен — копирую оригиналы без уменьшения.");
}

async function* walk(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) yield* walk(full);
    else if (EXT.test(entry.name)) yield full;
  }
}

let made = 0;
let skipped = 0;
for await (const file of walk(SRC)) {
  const rel = path.relative(ROOT, file);
  const srcStat = await stat(file);
  // Файл, который sharp не читает, просто копируется как есть.
  const meta = sharp ? await sharp(file).metadata().catch(() => {
    console.warn(`resize-images: не читается ${rel}, копирую оригинал.`);
    return null;
  }) : null;
  for (const width of WIDTHS) {
    const target = path.join(OUT, `w${width}`, rel);
    const targetStat = await stat(target).catch(() => null);
    if (targetStat && targetStat.mtimeMs >= srcStat.mtimeMs) {
      skipped += 1;
      continue;
    }
    await mkdir(path.dirname(target), { recursive: true });
    if (!sharp || !meta?.width || meta.width <= width) {
      await copyFile(file, target);
    } else {
      await sharp(file).resize({ width }).toFile(target);
    }
    made += 1;
  }
}
console.log(`resize-images: готово ${made}, без изменений ${skipped}.`);
