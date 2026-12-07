import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const ROOT_DIR = process.cwd();
const OUT_DIR = path.join(ROOT_DIR, "public", "images", "logos");
const CONTACT_SHEET_PATH =
  "C:\\Users\\Admins\\.gemini\\antigravity-cli\\brain\\925ba936-21fc-46f1-9b84-a51b30ba9789\\scratch\\logos-contact-sheet.png";

const LOGOS = [
  // Row 1
  { file: "hsbc.svg", url: "https://upload.wikimedia.org/wikipedia/commons/a/aa/HSBC_logo_%282018%29.svg" },
  { file: "3m.svg", url: "https://upload.wikimedia.org/wikipedia/commons/1/15/3M_wordmark.svg" },
  { file: "lg.svg", url: "https://upload.wikimedia.org/wikipedia/commons/8/8d/LG_logo_%282014%29.svg" },
  { file: "lenovo.svg", url: "https://upload.wikimedia.org/wikipedia/commons/b/b8/Lenovo_logo_2015.svg" },
  { file: "intel.svg", url: "https://upload.wikimedia.org/wikipedia/commons/8/85/Intel_logo_2023.svg" },
  { file: "epson.svg", url: "https://upload.wikimedia.org/wikipedia/commons/5/59/Epson_logo.svg" },
  { file: "konica-minolta.svg", url: "https://upload.wikimedia.org/wikipedia/commons/b/b4/Logo_Konica_Minolta.svg" },
  { file: "bitdefender.svg", url: "https://upload.wikimedia.org/wikipedia/commons/3/35/Bitdefender_logo.svg" },
  { file: "spotify.svg", url: "https://upload.wikimedia.org/wikipedia/commons/2/26/Spotify_logo_with_text.svg" },
  { file: "suzuki.svg", url: "https://upload.wikimedia.org/wikipedia/commons/3/31/Suzuki_Motor_Corporation_logo.svg" },
  { file: "shopee.svg", url: "https://upload.wikimedia.org/wikipedia/commons/0/0e/Shopee_logo.svg" },
  { file: "marriott.svg", url: "https://upload.wikimedia.org/wikipedia/commons/e/e7/Marriott_International.svg" },
  { file: "byd.svg", url: "https://upload.wikimedia.org/wikipedia/commons/e/e2/BYD_Auto_2022_logo.svg" },

  // Row 2 candidates
  { file: "fpt.svg", url: "https://upload.wikimedia.org/wikipedia/commons/1/11/FPT_logo_2010.svg" },
  { file: "vtv9.svg", url: "https://upload.wikimedia.org/wikipedia/commons/2/21/VTV9_logo_2013_final.svg" },
  { file: "vtv9-2026.png", url: "https://upload.wikimedia.org/wikipedia/commons/3/3b/VTV9_logo_2026.png" },
  { file: "vnpt.svg", url: "https://upload.wikimedia.org/wikipedia/vi/6/65/VNPT_Logo.svg" },
  { file: "long-chau.svg", url: "https://upload.wikimedia.org/wikipedia/commons/5/50/Logo_FPT_Retail_Nh%C3%A0_thu%E1%BB%91c_Long_Ch%C3%A2u.svg" },
  { file: "tcl.svg", url: "https://upload.wikimedia.org/wikipedia/commons/2/2a/Logo_of_the_TCL_Corporation.svg" },
  { file: "eurofins.svg", url: "https://upload.wikimedia.org/wikipedia/commons/a/ae/Eurofins_Scientific_Logo.svg" },
  { file: "jinkosolar.png", url: "https://upload.wikimedia.org/wikipedia/commons/d/d9/JinkoSolarLOGO.png" },
  { file: "thermomix.png", url: "https://upload.wikimedia.org/wikipedia/commons/8/8b/Vorwerk-Thermomix_Logo.png" },
  { file: "ueh.png", url: "https://upload.wikimedia.org/wikipedia/commons/7/71/Logo_UEH_xanh.png" },
  { file: "goodwe.svg", url: "https://en.goodwe.com/images/goodwe-logo.svg" },
  { file: "dhg-pharma.svg", url: "https://www.dhgpharma.com.vn/themes/custom/wosh_sub/logo.svg" },
  { file: "imexpharm.svg", url: "https://www.imexpharm.com/Data/Sites/1/media/img/logo.svg" },
  { file: "zuellig-pharma.svg", url: "https://edge.sitecorecloud.io/zuelligphar3c90-zpcms-prod-4532/media/Project/Corporate/Logo/logo.svg" },
];

const USER_AGENT = "AntigravityPortfolioBuilder/1.0 (https://github.com/hoangminh25)";

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function isValidPng(buf) {
  if (buf.length < 8) return false;
  const sig = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
  return sig.every((b, idx) => buf[idx] === b);
}

function isValidSvg(buf) {
  const head = buf.subarray(0, Math.min(buf.length, 4096)).toString("utf8").trimStart();
  return head.includes("<svg");
}

async function fetchWithRetry(url, maxRetries = 3) {
  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    const res = await fetch(url, {
      headers: {
        "User-Agent": USER_AGENT,
        Accept: "image/svg+xml,image/png,image/*;q=0.9,*/*;q=0.8",
      },
      redirect: "follow",
    });

    if (res.status === 429) {
      const waitMs = 2500 * attempt;
      console.warn(`429 on ${url}; waiting ${waitMs}ms (attempt ${attempt}/${maxRetries})`);
      await sleep(waitMs);
      continue;
    }

    if (!res.ok) {
      throw new Error(`HTTP ${res.status} ${res.statusText}`);
    }

    const ab = await res.arrayBuffer();
    return Buffer.from(ab);
  }
  throw new Error("Exhausted retries after 429 rate limiting");
}

function escapeXml(str) {
  return str
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

async function main() {
  fs.mkdirSync(OUT_DIR, { recursive: true });
  fs.mkdirSync(path.dirname(CONTACT_SHEET_PATH), { recursive: true });

  const results = [];

  for (const item of LOGOS) {
    const destPath = path.join(OUT_DIR, item.file);
    try {
      const buf = await fetchWithRetry(item.url);
      const ext = path.extname(item.file).toLowerCase();
      const valid = ext === ".svg" ? isValidSvg(buf) : isValidPng(buf);
      if (!valid) {
        const preview = buf.subarray(0, 180).toString("utf8").replace(/\s+/g, " ");
        throw new Error(`Invalid ${ext} content: ${preview}`);
      }

      fs.writeFileSync(destPath, buf);
      results.push({ ...item, destPath, ok: true, bytes: buf.length });
      console.log(`OK   ${item.file.padEnd(20)} (${buf.length} bytes)`);
    } catch (err) {
      results.push({ ...item, destPath, ok: false, error: err.message });
      console.error(`FAIL ${item.file.padEnd(20)} -> ${err.message}`);
    }
    await sleep(550);
  }

  // Render white-background contact sheet via sharp
  const cols = 4;
  const cellW = 340;
  const cellH = 170;
  const pad = 16;
  const headerH = 56;
  const rows = Math.ceil(results.length / cols);
  const sheetW = cols * cellW + pad * (cols + 1);
  const sheetH = headerH + rows * cellH + pad * (rows + 1);

  const composites = [];
  const bgSvgParts = [
    `<svg xmlns="http://www.w3.org/2000/svg" width="${sheetW}" height="${sheetH}">`,
    `<rect width="100%" height="100%" fill="#FFFFFF"/>`,
    `<text x="${pad}" y="36" font-family="Arial, sans-serif" font-size="22" font-weight="bold" fill="#0F2952">Brand Logos Verification Sheet (${results.filter((r) => r.ok).length}/${results.length} OK on #FFFFFF)</text>`,
  ];

  for (let i = 0; i < results.length; i++) {
    const r = results[i];
    const col = i % cols;
    const row = Math.floor(i / cols);
    const x = pad + col * (cellW + pad);
    const y = headerH + pad + row * (cellH + pad);

    bgSvgParts.push(
      `<rect x="${x}" y="${y}" width="${cellW}" height="${cellH}" rx="10" fill="#FFFFFF" stroke="${r.ok ? "#CBD5E1" : "#EF4444"}" stroke-width="2"/>`,
      `<line x1="${x}" y1="${y + cellH - 34}" x2="${x + cellW}" y2="${y + cellH - 34}" stroke="#E2E8F0" stroke-width="1"/>`,
      `<text x="${x + 12}" y="${y + cellH - 12}" font-family="Arial, sans-serif" font-size="14" font-weight="600" fill="${r.ok ? "#0F172A" : "#DC2626"}">${escapeXml(r.file)}${r.ok ? "" : " (FAILED)"}</text>`
    );

    if (!r.ok) continue;

    try {
      const innerW = cellW - 40;
      const innerH = cellH - 56;
      const rendered = await sharp(r.destPath, { density: 240 })
        .resize(innerW, innerH, {
          fit: "contain",
          background: { r: 255, g: 255, b: 255, alpha: 0 },
        })
        .png()
        .toBuffer();

      const meta = await sharp(rendered).metadata();
      const offsetX = Math.round(x + (cellW - (meta.width || innerW)) / 2);
      const offsetY = Math.round(y + (cellH - 34 - (meta.height || innerH)) / 2);

      composites.push({ input: rendered, left: offsetX, top: offsetY });
    } catch (renderErr) {
      console.error(`RENDER FAIL ${r.file}: ${renderErr.message}`);
      bgSvgParts.push(
        `<text x="${x + 16}" y="${y + 70}" font-family="Arial, sans-serif" font-size="13" fill="#DC2626">Sharp render err</text>`
      );
    }
  }

  bgSvgParts.push("</svg>");
  const basePng = await sharp(Buffer.from(bgSvgParts.join("\n"))).png().toBuffer();

  await sharp(basePng)
    .composite(composites)
    .png()
    .toFile(CONTACT_SHEET_PATH);

  console.log(`\nContact sheet written to: ${CONTACT_SHEET_PATH}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
