/**
 * Small WebP copies of images shown on every page / the homepage. The originals stay: they are
 * still used by the PDF, the service worker and image search. Run: node scripts/build-web-images.mjs
 */
import sharp from "sharp";

const jobs = [
  { from: "public/logo-round-512.png", to: "public/logo-round-96.webp", width: 96, quality: 82 },
  { from: "public/logo-round-512.png", to: "public/logo-round-160.webp", width: 160, quality: 82 },
  { from: "public/logo-round-512.png", to: "public/logo-round-224.webp", width: 224, quality: 82 },
  { from: "public/kerala-lottery-weekly-draw-schedule.jpg", to: "public/kerala-lottery-weekly-draw-schedule-640.webp", width: 640, quality: 76 },
  { from: "public/kerala-lottery-weekly-draw-schedule.jpg", to: "public/kerala-lottery-weekly-draw-schedule-1024.webp", width: 1024, quality: 78 },
  { from: "public/kerala-lottery-weekly-draw-schedule.jpg", to: "public/kerala-lottery-weekly-draw-schedule-768.webp", width: 768, quality: 77 },
  { from: "public/hero/kerala-backwaters-3840.webp", to: "public/hero/kerala-backwaters-1536.webp", width: 1536, quality: 76 },
  { from: "public/hero/kerala-backwaters-mobile-1600.webp", to: "public/hero/kerala-backwaters-mobile-768.webp", width: 768, quality: 74 },
];

for (const { from, to, width, quality } of jobs) {
  const { size, height } = await sharp(from).resize({ width }).webp({ quality, effort: 6 }).toFile(to);
  console.log(`${to}: ${width}x${height}, ${Math.round(size / 1024)} KB`);
}
