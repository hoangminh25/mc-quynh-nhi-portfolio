import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";
import sharp from "sharp";

const ROOT = process.cwd();
const SRC_PDF =
  "C:/Users/Admins/.gemini/antigravity-cli/brain/925ba936-21fc-46f1-9b84-a51b30ba9789/scratch/mc_quynh_nhi.pdf";
const PUBLIC_PDF = path.join(ROOT, "public", "MC-Song-Ngu-Quynh-Nhi-Profile.pdf");
const PDF_PAGES_DIR = path.join(ROOT, "public", "images", "pdf");
const EDITORIAL_DIR = path.join(ROOT, "public", "images", "editorial");
const EVENTS_DIR = path.join(ROOT, "public", "images", "events");
const POSTERS_DIR = path.join(ROOT, "public", "images", "posters");

function ensureDirs() {
  fs.mkdirSync(PDF_PAGES_DIR, { recursive: true });
  fs.mkdirSync(EDITORIAL_DIR, { recursive: true });
  fs.mkdirSync(EVENTS_DIR, { recursive: true });
  fs.mkdirSync(POSTERS_DIR, { recursive: true });
}

function extractPdfJpegsIfNeeded() {
  const existing = fs.existsSync(PDF_PAGES_DIR)
    ? fs.readdirSync(PDF_PAGES_DIR).filter((f) => f.endsWith(".jpg"))
    : [];
  if (existing.length === 38) {
    console.log("Using existing 38 extracted source JPEG pages.");
    return;
  }

  const pdfSource = fs.existsSync(SRC_PDF) ? SRC_PDF : PUBLIC_PDF;
  if (!fs.existsSync(pdfSource)) {
    throw new Error("Neither source PDF nor public PDF found.");
  }

  const buf = fs.readFileSync(pdfSource);
  const str = buf.toString("latin1");
  const objRe = /(\d+)\s+0\s+obj\s*<<([\s\S]*?)>>\s*stream\r?\n/g;

  let index = 0;
  let match;
  while ((match = objRe.exec(str)) !== null) {
    const dict = match[2];
    if (!/\/Subtype\s*\/Image/.test(dict) || !/\/ColorSpace\s*\/DeviceRGB/.test(dict)) {
      continue;
    }
    const lenMatch = dict.match(/\/Length\s+(\d+)/);
    if (!lenMatch) continue;
    const len = Number(lenMatch[1]);
    const start = match.index + match[0].length;
    const raw = buf.subarray(start, start + len);

    let jpg = raw;
    if (/\/FlateDecode/.test(dict)) {
      jpg = zlib.inflateSync(raw);
    }
    if (jpg.length < 4 || jpg[0] !== 0xff || jpg[1] !== 0xd8) {
      throw new Error(`Object ${match[1]} did not decompress to valid JPEG`);
    }
    index += 1;
    const fileName = `page-${String(index).padStart(2, "0")}.jpg`;
    fs.writeFileSync(path.join(PDF_PAGES_DIR, fileName), jpg);
  }
  if (index !== 38) {
    throw new Error(`Expected 38 PDF pages, extracted ${index}`);
  }
  console.log("Extracted 38 source JPEG pages.");
}

async function clampExtract(srcPath, rect) {
  const meta = await sharp(srcPath).metadata();
  if (!meta.width || !meta.height) {
    throw new Error(`Missing metadata for ${srcPath}`);
  }
  const left = Math.max(0, Math.min(rect.left, meta.width - 1));
  const top = Math.max(0, Math.min(rect.top, meta.height - 1));
  const width = Math.max(1, Math.min(rect.width, meta.width - left));
  const height = Math.max(1, Math.min(rect.height, meta.height - top));
  return { left, top, width, height };
}

/**
 * Portrait-safe HQ Lanczos3 restoration + thresholded unsharp mask + WebP output
 */
async function enhanceBufferToWebp(inputOrPath, outPath, targetWidth, extractRect = null) {
  let pipeline = sharp(inputOrPath);
  if (extractRect) {
    const box = await clampExtract(inputOrPath, extractRect);
    pipeline = pipeline.extract(box);
  }

  const meta = await pipeline.clone().metadata();
  const baseW = extractRect ? extractRect.width : meta.width || targetWidth;
  const finalWidth = Math.max(targetWidth, baseW);

  await pipeline
    .resize({
      width: finalWidth,
      kernel: sharp.kernel.lanczos3,
      withoutEnlargement: false,
    })
    .sharpen({
      sigma: 0.9,
      m1: 0.45,
      m2: 1.45,
      x1: 2,
      y2: 10,
      y3: 20,
    })
    .modulate({ saturation: 1.04 })
    .webp({ quality: 94, smartSubsample: true, effort: 5 })
    .toFile(outPath);
}

/**
 * Builds Hero & Closing portrait from page-38 without cutting a single pixel of her head,
 * softly heals outer card-corner edges outside the hair, and adds luminous sky-blue headroom.
 */
async function buildHeroAndClosingPortraits() {
  const srcPath = path.join(PDF_PAGES_DIR, "page-38.jpg");
  const extractBox = { left: 0, top: 524, width: 1400, height: 1222 };
  const { data, info } = await sharp(srcPath)
    .extract(extractBox)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const w = info.width;
  const ch = info.channels;

  // Clean top y=0..72 using color-channel separation:
  // Warm brown hair has R > B + 12, while white card, blue text descenders & sky have R <= B + 12.
  for (let y = 0; y <= 72; y++) {
    for (let x = 0; x < w; x++) {
      const curIdx = (y * w + x) * ch;
      const r = data[curIdx];
      const b = data[curIdx + 2];
      if (r > b + 12) continue;

      let refR, refG, refB;
      if (x >= 470 && x <= 940) {
        const t = (x - 460) / (950 - 460);
        const lIdx = (78 * w + 460) * ch;
        const rIdx = (78 * w + 950) * ch;
        refR = Math.round(data[lIdx] * (1 - t) + data[rIdx] * t);
        refG = Math.round(data[lIdx + 1] * (1 - t) + data[rIdx + 1] * t);
        refB = Math.round(data[lIdx + 2] * (1 - t) + data[rIdx + 2] * t);
      } else {
        const refIdx = (78 * w + x) * ch;
        refR = data[refIdx];
        refG = data[refIdx + 1];
        refB = data[refIdx + 2];
      }

      data[curIdx] = refR;
      data[curIdx + 1] = refG;
      data[curIdx + 2] = refB;
    }
  }

  const headroom = 190;
  const fullH = info.height + headroom;
  const fullBuf = Buffer.alloc(w * fullH * ch);

  // Fill +190px top headroom strictly from clean y=78 sky-blue row, softly fading toward #F4F9FF at top
  for (let y = 0; y < headroom; y++) {
    const fadeToLight = Math.pow((headroom - y) / headroom, 1.35) * 0.25;
    for (let x = 0; x < w; x++) {
      let refR, refG, refB;
      if (x >= 460 && x <= 950) {
        const t = (x - 460) / (950 - 460);
        const lIdx = (78 * w + 460) * ch;
        const rIdx = (78 * w + 950) * ch;
        refR = data[lIdx] * (1 - t) + data[rIdx] * t;
        refG = data[lIdx + 1] * (1 - t) + data[rIdx + 1] * t;
        refB = data[lIdx + 2] * (1 - t) + data[rIdx + 2] * t;
      } else {
        const sIdx = (78 * w + x) * ch;
        refR = data[sIdx];
        refG = data[sIdx + 1];
        refB = data[sIdx + 2];
      }

      const dstIdx = (y * w + x) * ch;
      fullBuf[dstIdx] = Math.min(255, Math.round(refR + (244 - refR) * fadeToLight));
      fullBuf[dstIdx + 1] = Math.min(255, Math.round(refG + (249 - refG) * fadeToLight));
      fullBuf[dstIdx + 2] = Math.min(255, Math.round(refB + (255 - refB) * fadeToLight));
      fullBuf[dstIdx + 3] = 255;
    }
  }

  data.copy(fullBuf, headroom * w * ch);

  const composed = await sharp(fullBuf, {
    raw: { width: w, height: fullH, channels: ch },
  })
    .png()
    .toBuffer();

  await enhanceBufferToWebp(
    composed,
    path.join(EDITORIAL_DIR, "hero-portrait.webp"),
    1680
  );
  await enhanceBufferToWebp(
    composed,
    path.join(EDITORIAL_DIR, "closing-portrait.webp"),
    1680
  );
  console.log("Generated HQ hero-portrait.webp & closing-portrait.webp (full head + clean sky headroom)");
}

/**
 * Builds Identity portrait from page-02 keeping full hair bun intact + clean sky headroom.
 */
async function buildIdentityPortrait() {
  const srcPath = path.join(PDF_PAGES_DIR, "page-02.jpg");
  const extractBox = { left: 90, top: 202, width: 1060, height: 848 };
  const { data, info } = await sharp(srcPath)
    .extract(extractBox)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const w = info.width;
  const ch = info.channels;

  // Replace every cool/metallic-letter/background pixel in y=0..28 where R <= B + 10 with clean y=32 sky-blue row
  for (let y = 0; y <= 28; y++) {
    for (let x = 0; x < w; x++) {
      const idx = (y * w + x) * ch;
      const r = data[idx];
      const b = data[idx + 2];
      if (r > b + 10) continue;

      let refR, refG, refB;
      if (x >= 370 && x <= 680) {
        const t = (x - 360) / (690 - 360);
        const lIdx = (32 * w + 360) * ch;
        const rIdx = (32 * w + 690) * ch;
        refR = Math.round(data[lIdx] * (1 - t) + data[rIdx] * t);
        refG = Math.round(data[lIdx + 1] * (1 - t) + data[rIdx + 1] * t);
        refB = Math.round(data[lIdx + 2] * (1 - t) + data[rIdx + 2] * t);
      } else {
        const refIdx = (32 * w + x) * ch;
        refR = data[refIdx];
        refG = data[refIdx + 1];
        refB = data[refIdx + 2];
      }

      data[idx] = refR;
      data[idx + 1] = refG;
      data[idx + 2] = refB;
    }
  }

  const headroom = 110;
  const fullH = info.height + headroom;
  const fullBuf = Buffer.alloc(w * fullH * ch);

  for (let y = 0; y < headroom; y++) {
    const fade = Math.pow((headroom - y) / headroom, 1.3) * 0.22;
    for (let x = 0; x < w; x++) {
      let refR, refG, refB;
      if (x >= 360 && x <= 690) {
        const t = (x - 360) / (690 - 360);
        const lIdx = (32 * w + 360) * ch;
        const rIdx = (32 * w + 690) * ch;
        refR = data[lIdx] * (1 - t) + data[rIdx] * t;
        refG = data[lIdx + 1] * (1 - t) + data[rIdx + 1] * t;
        refB = data[lIdx + 2] * (1 - t) + data[rIdx + 2] * t;
      } else {
        const sIdx = (32 * w + x) * ch;
        refR = data[sIdx];
        refG = data[sIdx + 1];
        refB = data[sIdx + 2];
      }
      const dIdx = (y * w + x) * ch;
      fullBuf[dIdx] = Math.min(255, Math.round(refR + (238 - refR) * fade));
      fullBuf[dIdx + 1] = Math.min(255, Math.round(refG + (246 - refG) * fade));
      fullBuf[dIdx + 2] = Math.min(255, Math.round(refB + (255 - refB) * fade));
      fullBuf[dIdx + 3] = 255;
    }
  }
  data.copy(fullBuf, headroom * w * ch);

  const composed = await sharp(fullBuf, {
    raw: { width: w, height: fullH, channels: ch },
  })
    .png()
    .toBuffer();

  await enhanceBufferToWebp(
    composed,
    path.join(EDITORIAL_DIR, "about-portrait.webp"),
    1600
  );
  console.log("Generated HQ about-portrait.webp (full hair bun + clean sky headroom)");
}

const EDITORIAL_STANDARD_CROPS = [
  { name: "hero-stage-crowd.webp", source: "page-12.jpg", targetWidth: 1800, rect: { left: 0, top: 0, width: 1240, height: 610 } },
  { name: "about-smile.webp", source: "page-03.jpg", targetWidth: 1080, rect: { left: 1125, top: 105, width: 629, height: 790 } },
  { name: "award-champion.webp", source: "page-04.jpg", targetWidth: 1680, rect: { left: 0, top: 110, width: 1240, height: 950 } },
  { name: "award-emc.webp", source: "page-06.jpg", targetWidth: 1680, rect: { left: 0, top: 225, width: 1240, height: 1030 } },
  { name: "award-tvface.webp", source: "page-07.jpg", targetWidth: 1680, rect: { left: 0, top: 755, width: 1240, height: 740 } },
  { name: "award-nn1.webp", source: "page-07.jpg", targetWidth: 1680, rect: { left: 0, top: 2300, width: 1240, height: 1190 } },
  { name: "style-diplomatic.webp", source: "page-10.jpg", targetWidth: 1680, rect: { left: 40, top: 316, width: 1160, height: 864 } },
  { name: "style-conference.webp", source: "page-11.jpg", targetWidth: 1680, rect: { left: 0, top: 970, width: 1240, height: 795 } },
  { name: "style-gala.webp", source: "page-14.jpg", targetWidth: 1680, rect: { left: 100, top: 785, width: 1200, height: 1075 } },
  { name: "style-festival.webp", source: "page-34.jpg", targetWidth: 1680, rect: { left: 0, top: 495, width: 1240, height: 860 } },
  { name: "style-wedding.webp", source: "page-17.jpg", targetWidth: 1680, rect: { left: 0, top: 80, width: 1400, height: 880 } },
  { name: "style-lineup.webp", source: "page-37.jpg", targetWidth: 1800, rect: { left: 0, top: 675, width: 1240, height: 802 } },
  { name: "flagship-slovakia.webp", source: "page-08.jpg", targetWidth: 1800, rect: { left: 0, top: 1185, width: 1240, height: 605 } },
  { name: "flagship-hsbc.webp", source: "page-24.jpg", targetWidth: 1800, rect: { left: 0, top: 0, width: 1240, height: 690 } },
  { name: "flagship-3m.webp", source: "page-14.jpg", targetWidth: 1800, rect: { left: 0, top: 1835, width: 1400, height: 830 } },
  { name: "flagship-vietsunshine.webp", source: "page-18.jpg", targetWidth: 1800, rect: { left: 0, top: 1620, width: 1400, height: 610 } },
  { name: "flagship-viges.webp", source: "page-09.jpg", targetWidth: 1800, rect: { left: 0, top: 1450, width: 1400, height: 630 } },
  { name: "flagship-techport.webp", source: "page-10.jpg", targetWidth: 1800, rect: { left: 0, top: 1485, width: 1240, height: 550 } },
  { name: "flagship-night-crowd.webp", source: "page-12.jpg", targetWidth: 1800, rect: { left: 0, top: 1350, width: 1240, height: 590 } },
];

// Dedicated cleanly framed 1080px-wide thumbnails for all 28 Event Wall cards
const EVENT_THUMB_CROPS = [
  { id: "slovakia-vietnam", source: "page-08.jpg", rect: { left: 100, top: 315, width: 1040, height: 620 } },
  { id: "hsbc-phu-my-hung", source: "page-24.jpg", rect: { left: 40, top: 0, width: 1160, height: 700 } },
  { id: "3m-pro-shop", source: "page-14.jpg", rect: { left: 0, top: 1835, width: 1400, height: 830 } },
  { id: "vietsunshine-2026", source: "page-18.jpg", rect: { left: 80, top: 200, width: 1240, height: 790 } },
  { id: "viges-2026", source: "page-09.jpg", rect: { left: 0, top: 1430, width: 1400, height: 680 } },
  { id: "techport-tphcm", source: "page-10.jpg", rect: { left: 40, top: 316, width: 1160, height: 864 } },
  { id: "mma-ueh-ai", source: "page-11.jpg", rect: { left: 0, top: 970, width: 1240, height: 795 } },
  { id: "pho-di-bo-nguyen-hue", source: "page-12.jpg", rect: { left: 0, top: 605, width: 1240, height: 640 } },
  { id: "linerase-collagen", source: "page-13.jpg", rect: { left: 0, top: 1635, width: 1400, height: 505 } },
  { id: "thanh-tan-industrial", source: "page-15.jpg", rect: { left: 60, top: 265, width: 1280, height: 840 } },
  { id: "ai-tro-ly-da-nhiem", source: "page-16.jpg", rect: { left: 40, top: 375, width: 1320, height: 960 } },
  { id: "jinko-solar-byd", source: "page-17.jpg", rect: { left: 0, top: 80, width: 1400, height: 880 } },
  { id: "yep-thalo-jsc", source: "page-19.jpg", rect: { left: 40, top: 18, width: 1160, height: 650 } },
  { id: "baoquyen-aimpoint-australia", source: "page-20.jpg", rect: { left: 60, top: 530, width: 1120, height: 790 } },
  { id: "lg-vua-y-bar", source: "page-21.jpg", rect: { left: 20, top: 470, width: 1360, height: 1030 } },
  { id: "thanh-am-tu-hao", source: "page-22.jpg", rect: { left: 80, top: 440, width: 1080, height: 610 } },
  { id: "epson-mai-nguyen", source: "page-23.jpg", rect: { left: 40, top: 560, width: 1160, height: 630 } },
  { id: "goodwe-vietnam-2026", source: "page-25.jpg", rect: { left: 40, top: 0, width: 1160, height: 820 } },
  { id: "vntt-day-2025", source: "page-26.jpg", rect: { left: 80, top: 145, width: 1080, height: 670 } },
  { id: "vnpt-trusted-data", source: "page-27.jpg", rect: { left: 40, top: 10, width: 1160, height: 810 } },
  { id: "long-chau-trikhang", source: "page-28.jpg", rect: { left: 0, top: 1350, width: 1240, height: 900 } },
  { id: "esky-dong-tam", source: "page-29.jpg", rect: { left: 100, top: 140, width: 1200, height: 830 } },
  { id: "konica-minolta-accurio", source: "page-30.jpg", rect: { left: 0, top: 1680, width: 1240, height: 665 } },
  { id: "lenovo-intel-gala", source: "page-31.jpg", rect: { left: 0, top: 0, width: 1240, height: 515 } },
  { id: "hose-supplies-teambuilding", source: "page-32.jpg", rect: { left: 0, top: 0, width: 1240, height: 680 } },
  { id: "countdown-con-dao-2026", source: "page-33.jpg", rect: { left: 0, top: 0, width: 1240, height: 640 } },
  { id: "shopeefood-mega-fest", source: "page-34.jpg", rect: { left: 0, top: 495, width: 1240, height: 860 } },
  { id: "giai-the-thao-cau-long", source: "page-35.jpg", rect: { left: 40, top: 40, width: 1160, height: 740 } },
];

async function buildModalPosters() {
  for (let p = 8; p <= 35; p++) {
    const file = `page-${String(p).padStart(2, "0")}.jpg`;
    const srcPath = path.join(PDF_PAGES_DIR, file);
    const outPath = path.join(POSTERS_DIR, `page-${String(p).padStart(2, "0")}.webp`);
    await enhanceBufferToWebp(srcPath, outPath, 1500);
  }
  console.log("Generated 28 HQ modal posters (page-08.webp .. page-35.webp)");
}

async function main() {
  ensureDirs();
  extractPdfJpegsIfNeeded();
  await buildHeroAndClosingPortraits();
  await buildIdentityPortrait();

  const skipExisting = process.argv.includes("--updated-only");
  const updatedEditorial = new Set(["style-diplomatic.webp", "style-wedding.webp", "flagship-3m.webp"]);
  const updatedEvents = new Set([
    "techport-tphcm",
    "linerase-collagen",
    "jinko-solar-byd",
    "3m-pro-shop",
    "konica-minolta-accurio",
    "lenovo-intel-gala",
    "yep-thalo-jsc",
    "thanh-am-tu-hao",
    "goodwe-vietnam-2026",
    "vnpt-trusted-data",
  ]);

  for (const crop of EDITORIAL_STANDARD_CROPS) {
    if (skipExisting && !updatedEditorial.has(crop.name)) continue;
    const srcPath = path.join(PDF_PAGES_DIR, crop.source);
    const outPath = path.join(EDITORIAL_DIR, crop.name);
    await enhanceBufferToWebp(srcPath, outPath, crop.targetWidth, crop.rect);
  }
  console.log(`Processed editorial WebP crops (updatedOnly=${skipExisting}).`);

  for (const ev of EVENT_THUMB_CROPS) {
    if (skipExisting && !updatedEvents.has(ev.id)) continue;
    const srcPath = path.join(PDF_PAGES_DIR, ev.source);
    const outPath = path.join(EVENTS_DIR, `${ev.id}.webp`);
    await enhanceBufferToWebp(srcPath, outPath, 1080, ev.rect);
  }
  console.log(`Processed event card thumbnails (updatedOnly=${skipExisting}).`);

  if (!skipExisting) {
    await buildModalPosters();
  }
  console.log("All HQ WebP assets built successfully.");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
