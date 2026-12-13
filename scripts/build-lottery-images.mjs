// Builds two images per lottery from public/lottry-logos/{name}-lottery-logo.jpg (800×800):
//   public/lottry-logos/{name}-lottery-logo.webp – 192×192 on-page logo (shown at 22–72 px; ~5 KB
//                                                    instead of the ~78 KB JPG every page loaded)
//   public/og/{slug}.jpg                         – 1200×630 share preview for WhatsApp/Facebook/X,
//                                                    one per lottery instead of the shared 330 KB og-image.png
// Usage: node scripts/build-lottery-images.mjs   (re-run after changing a logo or a lottery name)
import { mkdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const logoDir = path.join(root, "public", "lottry-logos");
const ogDir = path.join(root, "public", "og");

/** Page slug, logo file stem, display name, line under the name. */
const LOTTERIES = [
  ["bhagyathara", "bhagyathara", "Bhagyathara", "Weekly draw every Monday · 3 PM"],
  ["sthreesakthi", "sthreesakthi", "Sthree Sakthi", "Weekly draw every Tuesday · 3 PM"],
  ["dhanalekshmi", "dhanalekshmi", "Dhanalekshmi", "Weekly draw every Wednesday · 3 PM"],
  ["karunyaplus", "karunyaplus", "Karunya Plus", "Weekly draw every Thursday · 3 PM"],
  ["suvarnakeralam", "suvarnakeralam", "Suvarna Keralam", "Weekly draw every Friday · 3 PM"],
  ["karunya", "karunya", "Karunya", "Weekly draw every Saturday · 3 PM"],
  ["samrudhi", "samrudhi", "Samrudhi", "Weekly draw every Sunday · 3 PM"],
  ["christmas-new-year-bumper", "christmas-new-year-bumper", "Christmas New Year Bumper", "Kerala bumper lottery · 2 PM draw"],
  ["summer-bumper", "summer-bumper", "Summer Bumper", "Kerala bumper lottery · 2 PM draw"],
  ["vishu-bumper", "vishu-bumper", "Vishu Bumper", "Kerala bumper lottery · 2 PM draw"],
  ["monsoon-bumper", "monsoon-bumper", "Monsoon Bumper", "Kerala bumper lottery · 2 PM draw"],
  ["thiruvonam-bumper", "thiruvonam-bumper", "Thiruvonam Bumper", "Kerala bumper lottery · 2 PM draw"],
  ["pooja-bumper", "pooja-bumper", "Pooja Bumper", "Kerala bumper lottery · 2 PM draw"],
];

const escapeXml = (text) => text.replace(/[<>&"']/g, (c) => `&#${c.charCodeAt(0)};`);

/** Navy card with gold accent, name, subtitle and site name (logo is composited on the left). */
/** Names longer than ~16 characters go on two lines ("Christmas New Year" / "Bumper"). */
const nameLines = (name) => {
  if (name.length <= 16) return [name];
  const words = name.split(" ");
  const last = words.pop();
  return [words.join(" "), last];
};

const cardSvg = (name, subtitle) => {
  const lines = nameLines(name);
  const nameTop = lines.length > 1 ? 262 : 292;
  const nameText = lines
    .map((line, i) => `<text x="500" y="${nameTop + i * 72}" font-size="66" font-weight="800">${escapeXml(line)}</text>`)
    .join("");
  const below = nameTop + (lines.length - 1) * 72;
  return Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
  <defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="#071E33"/><stop offset="0.6" stop-color="#0B3C5D"/><stop offset="1" stop-color="#082D4A"/>
  </linearGradient></defs>
  <rect width="1200" height="630" fill="url(#bg)"/>
  <rect x="0" y="0" width="1200" height="10" fill="#F59E0B"/>
  <circle cx="250" cy="315" r="196" fill="#FFFFFF" opacity="0.08"/>
  <g font-family="Segoe UI, Arial, Helvetica, sans-serif" fill="#FFFFFF">
    <text x="500" y="${nameTop - 82}" font-size="30" font-weight="700" fill="#FCD34D" letter-spacing="3">KERALA LOTTERY RESULT</text>
    ${nameText}
    <text x="500" y="${below + 68}" font-size="32" font-weight="500" fill="#BAE6FD">${escapeXml(subtitle)}</text>
    <text x="500" y="${below + 128}" font-size="29" font-weight="600">Winning numbers · Prize list · Ticket check</text>
    <text x="500" y="560" font-size="26" font-weight="600" fill="#94A3B8">keralalotteryresultstoday.in</text>
  </g>
</svg>`);
};

const roundLogo = async (file, size) => {
  const mask = Buffer.from(`<svg width="${size}" height="${size}"><circle cx="${size / 2}" cy="${size / 2}" r="${size / 2}"/></svg>`);
  return sharp(file).resize(size, size).composite([{ input: mask, blend: "dest-in" }]).png().toBuffer();
};

const build = async ([slug, stem, name, subtitle]) => {
  const logo = path.join(logoDir, `${stem}-lottery-logo.jpg`);
  await sharp(logo).resize(192, 192).webp({ quality: 80 }).toFile(path.join(logoDir, `${stem}-lottery-logo.webp`));
  const og = await sharp(cardSvg(name, subtitle))
    .composite([{ input: await roundLogo(logo, 340), left: 80, top: 145 }])
    .jpeg({ quality: 82, mozjpeg: true })
    .toFile(path.join(ogDir, `${slug}.jpg`));
  console.log(`[lottery-images] ${slug} (og ${Math.round(og.size / 1024)} KB)`);
};

try {
  await mkdir(ogDir, { recursive: true });
  for (const lottery of LOTTERIES) await build(lottery);
} catch (err) {
  console.error(`[lottery-images] failed: ${err instanceof Error ? err.message : String(err)}`);
  process.exitCode = 1;
}
