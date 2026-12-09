import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const ROOT = process.cwd();
const HERO_PATH = path.join(ROOT, "public", "images", "editorial", "hero-portrait.webp");
const AVATAR_PATH = path.join(ROOT, "public", "images", "editorial", "avatar-logo.webp");
const OUT_PATH = path.join(ROOT, "public", "images", "og-preview.jpg");

const W = 1200;
const H = 630;
const PORTRAIT_W = 560;
const PORTRAIT_LEFT = W - PORTRAIT_W;

async function main() {
  if (!fs.existsSync(HERO_PATH)) {
    throw new Error(`Hero portrait not found at ${HERO_PATH}`);
  }

  // 1. Scale hero portrait cleanly and extract upper-body framing (headroom + royal blue gown)
  const scaledPortrait = await sharp(HERO_PATH)
    .resize({ width: PORTRAIT_W })
    .extract({ left: 0, top: 20, width: PORTRAIT_W, height: H - 6 })
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const pw = scaledPortrait.info.width;
  const ph = scaledPortrait.info.height;
  const ch = scaledPortrait.info.channels;
  const fadeW = 115;

  // Apply smooth cosine horizontal fade along left edge so portrait melts into backdrop
  for (let y = 0; y < ph; y++) {
    for (let x = 0; x < fadeW; x++) {
      const t = x / fadeW;
      const alpha = Math.round(255 * 0.5 * (1 - Math.cos(Math.PI * t)));
      scaledPortrait.data[(y * pw + x) * ch + 3] = alpha;
    }
  }

  const portraitBuf = await sharp(scaledPortrait.data, {
    raw: { width: pw, height: ph, channels: ch },
  })
    .png()
    .toBuffer();

  // Prepare 58x58 circular avatar logo badge (replaces old QN square)
  const avatarMask58 = Buffer.from(
    `<svg width="58" height="58" xmlns="http://www.w3.org/2000/svg"><circle cx="29" cy="29" r="28" fill="white"/></svg>`
  );
  const avatarBuf = await sharp(AVATAR_PATH)
    .resize(58, 58, { kernel: sharp.kernel.lanczos3 })
    .ensureAlpha()
    .composite([{ input: avatarMask58, blend: "dest-in" }])
    .png()
    .toBuffer();

  // 2. Render crisp white-to-ice-blue gradient backdrop + left editorial typography
  const bgAndTextSvg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
      <defs>
        <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#FFFFFF" />
          <stop offset="55%" stop-color="#F4F8FD" />
          <stop offset="100%" stop-color="#E6F1FE" />
        </linearGradient>
        <radialGradient id="glow" cx="80%" cy="35%" r="48%">
          <stop offset="0%" stop-color="#93C5FD" stop-opacity="0.32" />
          <stop offset="100%" stop-color="#93C5FD" stop-opacity="0" />
        </radialGradient>
      </defs>

      <rect width="${W}" height="${H}" fill="url(#bg)" />
      <rect width="${W}" height="${H}" fill="url(#glow)" />

      <!-- Top & bottom thin accent border hairlines -->
      <rect x="0" y="0" width="${W}" height="6" fill="#1446A0" />
      <rect x="0" y="${H - 1}" width="${W}" height="1" fill="#D6E4F5" />

      <!-- Portrait avatar badge ring + site header -->
      <circle cx="101" cy="101" r="29" fill="none" stroke="#1446A0" stroke-width="2" />

      <text x="148" y="96" font-family="'Segoe UI', Arial, sans-serif" font-size="14" font-weight="600" fill="#1446A0" letter-spacing="2.8">OFFICIAL PORTFOLIO</text>
      <text x="148" y="118" font-family="'Segoe UI', Arial, sans-serif" font-size="14" font-weight="500" fill="#475569">mc-quynh-nhi-portfolio.vercel.app</text>

      <!-- Subtitle italic + Display Name -->
      <text x="72" y="218" font-family="Georgia, 'Times New Roman', serif" font-style="italic" font-size="38" fill="#1446A0">MC Song Ngữ</text>
      <text x="72" y="302" font-family="Georgia, 'Times New Roman', serif" font-size="80" font-weight="700" fill="#0A1D3B" letter-spacing="-1">QUỲNH NHI</text>

      <!-- Left bar accent + credentials -->
      <rect x="72" y="344" width="4" height="74" fill="#1446A0" />
      <text x="94" y="373" font-family="'Segoe UI', Arial, sans-serif" font-size="22" font-weight="600" fill="#1E3A6D">Quán quân MC Skill Hub và Top 30 The TVFace 2025</text>
      <text x="94" y="407" font-family="'Segoe UI', Arial, sans-serif" font-size="19" font-weight="400" fill="#33445E">Đồng hành cùng HSBC, 3M, LG, Lenovo, Intel, VNPT, FPT</text>

      <!-- Bottom Royal Blue Pill -->
      <rect x="72" y="476" width="388" height="48" fill="#1446A0" />
      <text x="266" y="506" text-anchor="middle" font-family="'Segoe UI', Arial, sans-serif" font-size="14" font-weight="600" fill="#FFFFFF" letter-spacing="2.4">BILINGUAL MC  |  VIETNAMESE / ENGLISH</text>
    </svg>
  `;

  await sharp(Buffer.from(bgAndTextSvg))
    .composite([
      { input: portraitBuf, left: PORTRAIT_LEFT, top: 6 },
      { input: avatarBuf, left: 72, top: 72 },
    ])
    .jpeg({ quality: 91, mozjpeg: true })
    .toFile(OUT_PATH);

  const meta = await sharp(OUT_PATH).metadata();
  const kb = (fs.statSync(OUT_PATH).size / 1024).toFixed(1);
  console.log(`Generated ${path.basename(OUT_PATH)}: ${meta.width}x${meta.height} JPEG (${kb} KB)`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
