import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";
import sharp from "sharp";

const ROOT = process.cwd();
const SCRATCH_DIR =
  "C:/Users/Admins/.gemini/antigravity-cli/brain/925ba936-21fc-46f1-9b84-a51b30ba9789/scratch";
const SRC_PDF = path.join(SCRATCH_DIR, "mc_quynh_nhi.pdf");
const PUBLIC_PDF = path.join(ROOT, "public", "MC-Song-Ngu-Quynh-Nhi-Profile.pdf");
const PDF_PAGES_DIR = path.join(SCRATCH_DIR, "pdf_pages");
const TMP_ESRGAN_DIR = path.join(SCRATCH_DIR, "tmp_esrgan");
const TMP_IN = path.join(TMP_ESRGAN_DIR, "in");
const TMP_OUT = path.join(TMP_ESRGAN_DIR, "out");
const ESRGAN_BIN = path.join(SCRATCH_DIR, "tools", "realesrgan", "realesrgan-ncnn-vulkan.exe");

const EDITORIAL_DIR = path.join(ROOT, "public", "images", "editorial");
const EVENTS_DIR = path.join(ROOT, "public", "images", "events");
const POSTERS_DIR = path.join(ROOT, "public", "images", "posters");
const LOGOS_DIR = path.join(ROOT, "public", "images", "logos");

function ensureCleanDirs() {
  fs.mkdirSync(PDF_PAGES_DIR, { recursive: true });
  fs.mkdirSync(EDITORIAL_DIR, { recursive: true });
  fs.mkdirSync(EVENTS_DIR, { recursive: true });
  fs.mkdirSync(POSTERS_DIR, { recursive: true });
  fs.rmSync(TMP_IN, { recursive: true, force: true });
  fs.rmSync(TMP_OUT, { recursive: true, force: true });
  fs.mkdirSync(TMP_IN, { recursive: true });
  fs.mkdirSync(TMP_OUT, { recursive: true });

  const legacyPdfDir = path.join(ROOT, "public", "images", "pdf");
  if (fs.existsSync(legacyPdfDir)) {
    fs.rmSync(legacyPdfDir, { recursive: true, force: true });
  }
}

function assertToolsReady() {
  if (!fs.existsSync(ESRGAN_BIN)) {
    throw new Error(`Missing Real-ESRGAN binary at ${ESRGAN_BIN}`);
  }
}

function extractPdfJpegsIfNeeded() {
  const existing = fs.existsSync(PDF_PAGES_DIR)
    ? fs.readdirSync(PDF_PAGES_DIR).filter((f) => f.endsWith(".jpg"))
    : [];
  if (existing.length === 38) {
    console.log("Using existing 38 extracted source JPEG pages in scratch/pdf_pages.");
    return;
  }

  const pdfSource = fs.existsSync(SRC_PDF) ? SRC_PDF : PUBLIC_PDF;
  if (!fs.existsSync(pdfSource)) {
    throw new Error("Neither scratch source PDF nor public PDF found.");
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
  console.log("Extracted 38 source JPEG pages into scratch/pdf_pages.");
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

function avgRegionRgb(data, w, ch, x0, x1, y0, y1) {
  let sr = 0;
  let sg = 0;
  let sb = 0;
  let n = 0;
  for (let y = y0; y <= y1; y++) {
    for (let x = x0; x <= x1; x++) {
      const idx = (y * w + x) * ch;
      sr += data[idx];
      sg += data[idx + 1];
      sb += data[idx + 2];
      n++;
    }
  }
  return [sr / n, sg / n, sb / n];
}

function cosineFeather(t) {
  const c = Math.max(0, Math.min(1, t));
  return 0.5 * (1 - Math.cos(Math.PI * c));
}

function computeSmoothedSkyRow(data, w, ch, y0, y1, holeStart, holeEnd, smoothRadius = 45) {
  const rawCol = new Array(w);
  for (let x = 0; x < w; x++) {
    rawCol[x] = avgRegionRgb(data, w, ch, x, x, y0, y1);
  }
  const leftEdge = rawCol[Math.max(0, holeStart - 1)];
  const rightEdge = rawCol[Math.min(w - 1, holeEnd + 1)];
  for (let x = holeStart; x <= holeEnd; x++) {
    const t = (x - (holeStart - 1)) / (holeEnd + 1 - (holeStart - 1));
    rawCol[x] = [
      leftEdge[0] * (1 - t) + rightEdge[0] * t,
      leftEdge[1] * (1 - t) + rightEdge[1] * t,
      leftEdge[2] * (1 - t) + rightEdge[2] * t,
    ];
  }
  const smoothed = new Array(w);
  for (let x = 0; x < w; x++) {
    let sr = 0, sg = 0, sb = 0, cnt = 0;
    for (let dx = -smoothRadius; dx <= smoothRadius; dx++) {
      const xx = Math.max(0, Math.min(w - 1, x + dx));
      sr += rawCol[xx][0];
      sg += rawCol[xx][1];
      sb += rawCol[xx][2];
      cnt++;
    }
    smoothed[x] = [sr / cnt, sg / cnt, sb / cnt];
  }
  return smoothed;
}

/**
 * Hero & Closing portrait from page-38:
 * Per-column +-45px smoothed sky + 70px cosine vertical feather + strict head column x=575..865
 */
async function prepareHeroPortraitPng(outPngPath) {
  const srcPath = path.join(PDF_PAGES_DIR, "page-38.jpg");
  const extractBox = await clampExtract(srcPath, { left: 0, top: 524, width: 1400, height: 1222 });
  const { data, info } = await sharp(srcPath)
    .extract(extractBox)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const w = info.width;
  const h = info.height;
  const ch = info.channels;

  // Sample pure blue sky ONLY outside her full hair width (x <= 549 and x >= 996)
  const skyCols = computeSmoothedSkyRow(data, w, ch, 74, 102, 550, 995, 45);
  const headroom = 185;
  const fullH = h + headroom;
  const rawCanvas = Buffer.alloc(w * fullH * ch);

  for (let y = 0; y < fullH; y++) {
    const lift = y < 260 ? Math.pow(1 - y / 260, 1.35) * 0.34 : 0;
    for (let x = 0; x < w; x++) {
      const [sr, sg, sb] = skyCols[x];
      const idx = (y * w + x) * ch;
      rawCanvas[idx] = Math.min(255, Math.round(sr + (238 - sr) * lift));
      rawCanvas[idx + 1] = Math.min(255, Math.round(sg + (246 - sg) * lift));
      rawCanvas[idx + 2] = Math.min(255, Math.round(sb + (255 - sb) * lift));
      rawCanvas[idx + 3] = 255;
    }
  }

  const { data: canvas } = await sharp(rawCanvas, { raw: { width: w, height: fullH, channels: 4 } })
    .blur(8)
    .raw()
    .toBuffer({ resolveWithObject: true });

  const maskH = 131;
  const hairMask = new Float32Array(w * maskH);
  for (let y = 0; y <= 72; y++) {
    for (let x = 605; x <= 955; x++) {
      const idx = (y * w + x) * ch;
      const r = data[idx];
      const g = data[idx + 1];
      const b = data[idx + 2];
      if (r - b > 14 && !(r > 225 && g > 225 && b > 225)) {
        hairMask[y * w + x] = 1;
      }
    }
  }
  for (let y = 73; y < maskH; y++) {
    const vertFeather = cosineFeather((y - 72) / 58);
    for (let x = 0; x < w; x++) {
      if (x >= 635 && x <= 935) {
        hairMask[y * w + x] = 1;
      } else if (x >= 600 && x <= 965) {
        const idx = (y * w + x) * ch;
        const r = data[idx];
        const b = data[idx + 2];
        hairMask[y * w + x] = r - b > 10 ? 1 : vertFeather;
      } else {
        hairMask[y * w + x] = vertFeather;
      }
    }
  }

  const smoothMask = new Float32Array(w * maskH);
  for (let y = 0; y < maskH; y++) {
    for (let x = 0; x < w; x++) {
      let acc = 0;
      let cnt = 0;
      for (let dy = -1; dy <= 1; dy++) {
        const yy = y + dy;
        if (yy < 0 || yy >= maskH) continue;
        for (let dx = -1; dx <= 1; dx++) {
          const xx = x + dx;
          if (xx < 0 || xx >= w) continue;
          acc += hairMask[yy * w + xx];
          cnt++;
        }
      }
      smoothMask[y * w + x] = acc / cnt;
    }
  }

  for (let y = 0; y < h; y++) {
    const dstY = y + headroom;
    for (let x = 0; x < w; x++) {
      const srcIdx = (y * w + x) * ch;
      const dstIdx = (dstY * w + x) * ch;
      if (y >= maskH) {
        canvas[dstIdx] = data[srcIdx];
        canvas[dstIdx + 1] = data[srcIdx + 1];
        canvas[dstIdx + 2] = data[srcIdx + 2];
        canvas[dstIdx + 3] = 255;
      } else {
        const keep = smoothMask[y * w + x];
        canvas[dstIdx] = Math.round(canvas[dstIdx] * (1 - keep) + data[srcIdx] * keep);
        canvas[dstIdx + 1] = Math.round(canvas[dstIdx + 1] * (1 - keep) + data[srcIdx + 1] * keep);
        canvas[dstIdx + 2] = Math.round(canvas[dstIdx + 2] * (1 - keep) + data[srcIdx + 2] * keep);
        canvas[dstIdx + 3] = 255;
      }
    }
  }

  await sharp(canvas, { raw: { width: w, height: fullH, channels: 4 } })
    .png()
    .toFile(outPngPath);
}

/**
 * Identity portrait from page-02 (left=122 removes far-left vertical white hairline):
 * Per-column +-45px smoothed sky + 45px cosine vertical feather (y=26..70) outside bun x=365..635
 */
async function prepareAboutPortraitPng(outPngPath) {
  const srcPath = path.join(PDF_PAGES_DIR, "page-02.jpg");
  const extractBox = await clampExtract(srcPath, { left: 122, top: 202, width: 1028, height: 848 });
  const { data, info } = await sharp(srcPath)
    .extract(extractBox)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const w = info.width;
  const h = info.height;
  const ch = info.channels;

  const skyCols = computeSmoothedSkyRow(data, w, ch, 44, 88, 350, 650, 45);
  const headroom = 115;
  const fullH = h + headroom;
  const rawCanvas = Buffer.alloc(w * fullH * ch);

  for (let y = 0; y < fullH; y++) {
    const lift = y < 180 ? Math.pow(1 - y / 180, 1.3) * 0.28 : 0;
    for (let x = 0; x < w; x++) {
      const [sr, sg, sb] = skyCols[x];
      const idx = (y * w + x) * ch;
      rawCanvas[idx] = Math.min(255, Math.round(sr + (238 - sr) * lift));
      rawCanvas[idx + 1] = Math.min(255, Math.round(sg + (246 - sg) * lift));
      rawCanvas[idx + 2] = Math.min(255, Math.round(sb + (255 - sb) * lift));
      rawCanvas[idx + 3] = 255;
    }
  }

  const { data: canvas } = await sharp(rawCanvas, { raw: { width: w, height: fullH, channels: 4 } })
    .blur(8)
    .raw()
    .toBuffer({ resolveWithObject: true });

  const maskH = 72;
  const hairMask = new Float32Array(w * maskH);
  for (let y = 0; y <= 32; y++) {
    for (let x = 365; x <= 635; x++) {
      const idx = (y * w + x) * ch;
      const r = data[idx];
      const b = data[idx + 2];
      if (r > b + 12 && r < 215) {
        hairMask[y * w + x] = 1;
      }
    }
  }
  for (let y = 33; y < maskH; y++) {
    const vertFeather = cosineFeather((y - 26) / (70 - 26));
    for (let x = 0; x < w; x++) {
      if (x >= 378 && x <= 622) {
        hairMask[y * w + x] = 1;
      } else if (x >= 365 && x <= 635) {
        const idx = (y * w + x) * ch;
        const r = data[idx];
        const b = data[idx + 2];
        hairMask[y * w + x] = r > b + 12 && r < 215 ? 1 : vertFeather;
      } else {
        hairMask[y * w + x] = vertFeather;
      }
    }
  }

  const smoothMask = new Float32Array(w * maskH);
  for (let y = 0; y < maskH; y++) {
    for (let x = 0; x < w; x++) {
      let acc = 0;
      let cnt = 0;
      for (let dy = -1; dy <= 1; dy++) {
        const yy = y + dy;
        if (yy < 0 || yy >= maskH) continue;
        for (let dx = -1; dx <= 1; dx++) {
          const xx = x + dx;
          if (xx < 0 || xx >= w) continue;
          acc += hairMask[yy * w + xx];
          cnt++;
        }
      }
      smoothMask[y * w + x] = acc / cnt;
    }
  }

  for (let y = 0; y < h; y++) {
    const dstY = y + headroom;
    for (let x = 0; x < w; x++) {
      const srcIdx = (y * w + x) * ch;
      const dstIdx = (dstY * w + x) * ch;
      if (y >= maskH) {
        canvas[dstIdx] = data[srcIdx];
        canvas[dstIdx + 1] = data[srcIdx + 1];
        canvas[dstIdx + 2] = data[srcIdx + 2];
        canvas[dstIdx + 3] = 255;
      } else {
        const keep = smoothMask[y * w + x];
        canvas[dstIdx] = Math.round(canvas[dstIdx] * (1 - keep) + data[srcIdx] * keep);
        canvas[dstIdx + 1] = Math.round(canvas[dstIdx + 1] * (1 - keep) + data[srcIdx + 1] * keep);
        canvas[dstIdx + 2] = Math.round(canvas[dstIdx + 2] * (1 - keep) + data[srcIdx + 2] * keep);
        canvas[dstIdx + 3] = 255;
      }
    }
  }

  await sharp(canvas, { raw: { width: w, height: fullH, channels: 4 } })
    .png()
    .toFile(outPngPath);
}

/**
 * Curved dome mask centered at cx=625 (y=0..88) + trim height=770 on page-11 conference crop
 */
async function prepareStyleConferencePng(outPngPath) {
  const srcPath = path.join(PDF_PAGES_DIR, "page-11.jpg");
  const extractBox = await clampExtract(srcPath, { left: 0, top: 980, width: 1240, height: 768 });
  const { data, info } = await sharp(srcPath)
    .extract(extractBox)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const w = info.width;
  const ch = info.channels;
  const cleanCol = computeSmoothedSkyRow(data, w, ch, 115, 155, 525, 725, 24);
  const cx = 625;

  for (let y = 0; y <= 88; y++) {
    const vertFade = y < 64 ? 0 : cosineFeather((y - 64) / 24);
    for (let x = 0; x < w; x++) {
      let horizKeep = 0;
      if (y >= 14) {
        const halfW = 28 + 64 * Math.pow((y - 14) / 74, 0.55);
        const dist = Math.abs(x - cx);
        if (dist <= halfW - 14) {
          horizKeep = 1;
        } else if (dist <= halfW) {
          const idx = (y * w + x) * ch;
          const isWarmHair = data[idx] > data[idx + 2] + 12;
          horizKeep = isWarmHair ? 1 : cosineFeather((halfW - dist) / 14);
        }
      }
      const keep = Math.max(vertFade, horizKeep);
      if (keep >= 0.999) continue;

      const idx = (y * w + x) * ch;
      data[idx] = Math.round(cleanCol[x][0] * (1 - keep) + data[idx] * keep);
      data[idx + 1] = Math.round(cleanCol[x][1] * (1 - keep) + data[idx + 1] * keep);
      data[idx + 2] = Math.round(cleanCol[x][2] * (1 - keep) + data[idx + 2] * keep);
    }
  }

  await sharp(data, { raw: { width: w, height: info.height, channels: ch } })
    .png()
    .toFile(outPngPath);
}

/**
 * Full-width crimson heal on y=0..35 + curved bun/head dome on y=36..120 (cx=702)
 */
async function prepareFlagship3mPng(outPngPath) {
  const srcPath = path.join(PDF_PAGES_DIR, "page-14.jpg");
  const extractBox = await clampExtract(srcPath, { left: 0, top: 1835, width: 1400, height: 830 });
  const { data, info } = await sharp(srcPath)
    .extract(extractBox)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const w = info.width;
  const ch = info.channels;

  const rowLeft = new Array(125);
  const rowRight = new Array(125);
  for (let y = 0; y < 125; y++) {
    rowLeft[y] = avgRegionRgb(data, w, ch, 100, 220, y, y);
    rowRight[y] = avgRegionRgb(data, w, ch, 1200, 1340, y, y);
  }
  const smoothRow = (arr, y) => {
    let sr = 0, sg = 0, sb = 0, cnt = 0;
    for (let dy = -6; dy <= 6; dy++) {
      const yy = Math.max(0, Math.min(arr.length - 1, y + dy));
      sr += arr[yy][0];
      sg += arr[yy][1];
      sb += arr[yy][2];
      cnt++;
    }
    return [sr / cnt, sg / cnt, sb / cnt];
  };

  const cx = 702;
  for (let y = 0; y <= 120; y++) {
    const vertFade = y < 92 ? 0 : cosineFeather((y - 92) / 28);
    const lCol = smoothRow(rowLeft, y);
    const rCol = smoothRow(rowRight, y);
    for (let x = 0; x < w; x++) {
      let horizKeep = 0;
      if (y >= 36) {
        const halfW = 14 + 30 * Math.pow((y - 36) / 84, 0.55);
        const dist = Math.abs(x - cx);
        if (dist <= halfW) {
          horizKeep = 1;
        } else if (dist <= halfW + 16) {
          horizKeep = cosineFeather((halfW + 16 - dist) / 16);
        }
      }
      const keep = Math.max(vertFade, horizKeep);
      if (keep >= 0.999) continue;

      const t = Math.max(0, Math.min(1, (x - 160) / (1270 - 160)));
      const rRed = lCol[0] * (1 - t) + rCol[0] * t;
      const gRed = lCol[1] * (1 - t) + rCol[1] * t;
      const bRed = lCol[2] * (1 - t) + rCol[2] * t;

      const idx = (y * w + x) * ch;
      data[idx] = Math.round(rRed * (1 - keep) + data[idx] * keep);
      data[idx + 1] = Math.round(gRed * (1 - keep) + data[idx + 1] * keep);
      data[idx + 2] = Math.round(bRed * (1 - keep) + data[idx + 2] * keep);
    }
  }

  await sharp(data, { raw: { width: w, height: info.height, channels: ch } })
    .png()
    .toFile(outPngPath);
}

/**
 * Heals both upper-left shorts/skirts (up to y<25?810:756) and upper-right sliver (x>965, y<160) onto pale grey backdrop
 */
async function prepareBaoQuyenPng(outPngPath) {
  const srcPath = path.join(PDF_PAGES_DIR, "page-20.jpg");
  const extractBox = await clampExtract(srcPath, { left: 60, top: 472, width: 1120, height: 735 });
  const { data, info } = await sharp(srcPath)
    .extract(extractBox)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const w = info.width;
  const ch = info.channels;
  const baseGrey = avgRegionRgb(data, w, ch, 160, 560, 195, 225);

  for (let y = 0; y < 175; y++) {
    const vertFadeLeft = y < 151 ? 0 : cosineFeather((y - 151) / 24);
    const vertFadeRight = y < 136 ? 0 : cosineFeather((y - 136) / 24);
    const leftEdgeX = y < 25 ? 810 : 756;

    for (let x = 0; x < w; x++) {
      let keep = 1;
      if (x < leftEdgeX) {
        const horizKeep = x < leftEdgeX - 22 ? 0 : cosineFeather((x - (leftEdgeX - 22)) / 22);
        keep = Math.max(vertFadeLeft, horizKeep);
      } else if (x > 965 && y < 160) {
        const horizKeep = x > 985 ? 0 : cosineFeather((985 - x) / 20);
        keep = Math.max(vertFadeRight, horizKeep);
      }
      if (keep >= 0.999) continue;

      const idx = (y * w + x) * ch;
      data[idx] = Math.round(baseGrey[0] * (1 - keep) + data[idx] * keep);
      data[idx + 1] = Math.round(baseGrey[1] * (1 - keep) + data[idx + 1] * keep);
      data[idx + 2] = Math.round(baseGrey[2] * (1 - keep) + data[idx + 2] * keep);
    }
  }

  await sharp(data, { raw: { width: w, height: info.height, channels: ch } })
    .png()
    .toFile(outPngPath);
}

/**
 * Heals both left (x<828) and right (x>1008) of head in y=0..152 onto ballroom dark wood ceiling
 */
async function prepareLenovoIntelPng(outPngPath) {
  const srcPath = path.join(PDF_PAGES_DIR, "page-31.jpg");
  const extractBox = await clampExtract(srcPath, { left: 0, top: 2935, width: 1240, height: 780 });
  const { data, info } = await sharp(srcPath)
    .extract(extractBox)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const w = info.width;
  const ch = info.channels;
  const ceilingCols = computeSmoothedSkyRow(data, w, ch, 175, 215, 800, 1030, 24);

  for (let y = 0; y < 152; y++) {
    const vertFade = y < 126 ? 0 : cosineFeather((y - 126) / 26);
    for (let x = 0; x < w; x++) {
      let horizKeep = 1;
      if (x <= 804) {
        horizKeep = 0;
      } else if (x < 828) {
        horizKeep = cosineFeather((x - 804) / 24);
      } else if (x > 1032) {
        horizKeep = 0;
      } else if (x > 1008) {
        horizKeep = cosineFeather((1032 - x) / 24);
      }
      const keep = Math.max(vertFade, horizKeep);
      if (keep >= 0.999) continue;

      const idx = (y * w + x) * ch;
      data[idx] = Math.round(ceilingCols[x][0] * (1 - keep) + data[idx] * keep);
      data[idx + 1] = Math.round(ceilingCols[x][1] * (1 - keep) + data[idx + 1] * keep);
      data[idx + 2] = Math.round(ceilingCols[x][2] * (1 - keep) + data[idx + 2] * keep);
    }
  }

  await sharp(data, { raw: { width: w, height: info.height, channels: ch } })
    .png()
    .toFile(outPngPath);
}

async function extractRectToPng(sourceFile, rect, outPngPath) {
  const srcPath = path.join(PDF_PAGES_DIR, sourceFile);
  const box = await clampExtract(srcPath, rect);
  if (box.width !== rect.width || box.height !== rect.height) {
    console.warn(`CLAMPED ${path.basename(outPngPath)} on ${sourceFile}:`, rect, "->", box);
  }
  await sharp(srcPath).extract(box).png().toFile(outPngPath);
}

function runEsrganBatch(inDir, outDir, modelName = "realesrgan-x4plus") {
  const args = ["-i", inDir, "-o", outDir, "-n", modelName, "-s", "4", "-g", "0", "-t", "128", "-j", "1:1:1", "-f", "png"];
  console.log(`Running Real-ESRGAN [${modelName}]: ${inDir}`);
  const res = spawnSync(ESRGAN_BIN, args, { encoding: "utf8" });
  const combined = `${res.stdout || ""}\n${res.stderr || ""}`;
  if (combined.trim()) process.stdout.write(combined);
  if (res.status !== 0 || /failed\s+-4|vkQueueSubmit\s+failed|vkWaitForFences\s+failed/i.test(combined)) {
    throw new Error(`Real-ESRGAN failed (status=${res.status}, vulkan error detected)`);
  }
}

function runEsrganSingle(inPng, outPng, modelName = "realesrgan-x4plus") {
  const args = ["-i", inPng, "-o", outPng, "-n", modelName, "-s", "4", "-g", "0", "-t", "128", "-j", "1:1:1", "-f", "png"];
  console.log(`Running Real-ESRGAN single [${modelName}]: ${path.basename(inPng)}`);
  const res = spawnSync(ESRGAN_BIN, args, { encoding: "utf8" });
  const combined = `${res.stdout || ""}\n${res.stderr || ""}`;
  if (combined.trim()) process.stdout.write(combined);
  if (res.status !== 0 || /failed\s+-4|vkQueueSubmit\s+failed|vkWaitForFences\s+failed/i.test(combined)) {
    throw new Error(`Real-ESRGAN failed on ${path.basename(inPng)} (status=${res.status})`);
  }
}

async function encodeEsrganWebp(upscaledPngPath, outWebpPath, targetWidth, quality = 92) {
  const stats = await sharp(upscaledPngPath).stats();
  const meanRgb = (stats.channels[0].mean + stats.channels[1].mean + stats.channels[2].mean) / 3;
  if (!(meanRgb > 15)) {
    throw new Error(`Refusing to encode corrupt/black image (${path.basename(upscaledPngPath)}, meanRgb=${meanRgb.toFixed(2)})`);
  }
  await sharp(upscaledPngPath)
    .resize({ width: targetWidth, kernel: sharp.kernel.lanczos3, withoutEnlargement: false })
    .modulate({ saturation: 1.02 })
    .webp({ quality, smartSubsample: true, effort: 5 })
    .toFile(outWebpPath);
}

const EDITORIAL_STANDARD_CROPS = [
  { name: "hero-stage-crowd.webp", source: "page-12.jpg", targetWidth: 2400, rect: { left: 0, top: 0, width: 1240, height: 610 } },
  { name: "about-smile.webp", source: "page-03.jpg", targetWidth: 1600, rect: { left: 1125, top: 105, width: 629, height: 790 } },
  { name: "award-champion.webp", source: "page-04.jpg", targetWidth: 2200, rect: { left: 0, top: 110, width: 1240, height: 950 } },
  { name: "award-emc.webp", source: "page-06.jpg", targetWidth: 2000, rect: { left: 0, top: 262, width: 1240, height: 1000 } },
  { name: "award-tvface.webp", source: "page-07.jpg", targetWidth: 2000, rect: { left: 0, top: 800, width: 1240, height: 695 } },
  { name: "award-nn1.webp", source: "page-07.jpg", targetWidth: 2000, rect: { left: 0, top: 2220, width: 1240, height: 1260 } },
  { name: "style-diplomatic.webp", source: "page-10.jpg", targetWidth: 2000, rect: { left: 40, top: 316, width: 1160, height: 864 } },
  { name: "style-gala.webp", source: "page-14.jpg", targetWidth: 2000, rect: { left: 100, top: 785, width: 1200, height: 1075 } },
  { name: "style-festival.webp", source: "page-34.jpg", targetWidth: 2000, rect: { left: 0, top: 30, width: 1240, height: 1310 } },
  { name: "style-wedding.webp", source: "page-17.jpg", targetWidth: 2000, rect: { left: 0, top: 80, width: 1400, height: 880 } },
  { name: "style-lineup.webp", source: "page-37.jpg", targetWidth: 2400, rect: { left: 0, top: 675, width: 1240, height: 802 } },
  { name: "flagship-slovakia.webp", source: "page-08.jpg", targetWidth: 2400, rect: { left: 0, top: 1185, width: 1240, height: 552 } },
  { name: "flagship-hsbc.webp", source: "page-24.jpg", targetWidth: 2400, rect: { left: 0, top: 0, width: 1240, height: 690 } },
  { name: "flagship-vietsunshine.webp", source: "page-18.jpg", targetWidth: 2400, rect: { left: 0, top: 1620, width: 1400, height: 610 } },
  { name: "flagship-viges.webp", source: "page-09.jpg", targetWidth: 2400, rect: { left: 0, top: 60, width: 1400, height: 778 } },
  { name: "flagship-techport.webp", source: "page-10.jpg", targetWidth: 2400, rect: { left: 0, top: 1485, width: 1240, height: 500 } },
  { name: "flagship-night-crowd.webp", source: "page-12.jpg", targetWidth: 2400, rect: { left: 0, top: 1365, width: 1240, height: 445 } },
];

const EVENT_THUMB_CROPS = [
  { id: "slovakia-vietnam", source: "page-08.jpg", rect: { left: 100, top: 315, width: 1040, height: 620 } },
  { id: "hsbc-phu-my-hung", source: "page-24.jpg", rect: { left: 40, top: 0, width: 1160, height: 700 } },
  { id: "vietsunshine-2026", source: "page-18.jpg", rect: { left: 80, top: 200, width: 1240, height: 790 } },
  { id: "viges-2026", source: "page-09.jpg", rect: { left: 0, top: 60, width: 1400, height: 778 } },
  { id: "techport-tphcm", source: "page-10.jpg", rect: { left: 40, top: 316, width: 1160, height: 864 } },
  { id: "pho-di-bo-nguyen-hue", source: "page-12.jpg", rect: { left: 0, top: 585, width: 1240, height: 565 } },
  { id: "linerase-collagen", source: "page-13.jpg", rect: { left: 0, top: 635, width: 1400, height: 795 } },
  { id: "thanh-tan-industrial", source: "page-15.jpg", rect: { left: 60, top: 265, width: 1280, height: 840 } },
  { id: "ai-tro-ly-da-nhiem", source: "page-16.jpg", rect: { left: 40, top: 375, width: 1320, height: 960 } },
  { id: "jinko-solar-byd", source: "page-17.jpg", rect: { left: 0, top: 80, width: 1400, height: 880 } },
  { id: "yep-thalo-jsc", source: "page-19.jpg", rect: { left: 40, top: 18, width: 1160, height: 650 } },
  { id: "lg-vua-y-bar", source: "page-21.jpg", rect: { left: 20, top: 470, width: 1360, height: 1030 } },
  { id: "thanh-am-tu-hao", source: "page-22.jpg", rect: { left: 80, top: 440, width: 1080, height: 610 } },
  { id: "epson-mai-nguyen", source: "page-23.jpg", rect: { left: 40, top: 675, width: 1160, height: 615 } },
  { id: "goodwe-vietnam-2026", source: "page-25.jpg", rect: { left: 40, top: 0, width: 1160, height: 820 } },
  { id: "vntt-day-2025", source: "page-26.jpg", rect: { left: 80, top: 145, width: 1080, height: 670 } },
  { id: "vnpt-trusted-data", source: "page-27.jpg", rect: { left: 40, top: 10, width: 1160, height: 810 } },
  { id: "long-chau-trikhang", source: "page-28.jpg", rect: { left: 0, top: 1465, width: 1240, height: 800 } },
  { id: "esky-dong-tam", source: "page-29.jpg", rect: { left: 100, top: 140, width: 1200, height: 830 } },
  { id: "konica-minolta-accurio", source: "page-30.jpg", rect: { left: 0, top: 1680, width: 1240, height: 665 } },
  { id: "hose-supplies-teambuilding", source: "page-32.jpg", rect: { left: 0, top: 0, width: 1240, height: 632 } },
  { id: "countdown-con-dao-2026", source: "page-33.jpg", rect: { left: 0, top: 0, width: 1240, height: 640 } },
  { id: "shopeefood-mega-fest", source: "page-34.jpg", rect: { left: 0, top: 45, width: 1240, height: 1140 } },
  { id: "giai-the-thao-cau-long", source: "page-35.jpg", rect: { left: 40, top: 40, width: 1160, height: 740 } },
];

async function processPolishOnlyBatch() {
  const pIn = path.join(TMP_IN, "polish");
  const pOut = path.join(TMP_OUT, "polish");
  fs.mkdirSync(pIn, { recursive: true });
  fs.mkdirSync(pOut, { recursive: true });

  await prepareHeroPortraitPng(path.join(pIn, "hero-portrait.png"));
  await prepareStyleConferencePng(path.join(pIn, "style-conference.png"));
  await prepareFlagship3mPng(path.join(pIn, "flagship-3m.png"));
  await prepareBaoQuyenPng(path.join(pIn, "baoquyen-aimpoint-australia.png"));
  await prepareLenovoIntelPng(path.join(pIn, "lenovo-intel-gala.png"));

  await extractRectToPng(
    "page-09.jpg",
    { left: 0, top: 60, width: 1400, height: 778 },
    path.join(pIn, "viges.png")
  );

  runEsrganBatch(pIn, pOut, "realesrgan-x4plus");

  await encodeEsrganWebp(path.join(pOut, "hero-portrait.png"), path.join(EDITORIAL_DIR, "hero-portrait.webp"), 2200, 94);
  await encodeEsrganWebp(path.join(pOut, "hero-portrait.png"), path.join(EDITORIAL_DIR, "closing-portrait.webp"), 2200, 94);
  await encodeEsrganWebp(path.join(pOut, "style-conference.png"), path.join(EDITORIAL_DIR, "style-conference.webp"), 2000, 92);
  await encodeEsrganWebp(path.join(pOut, "style-conference.png"), path.join(EVENTS_DIR, "mma-ueh-ai.webp"), 1800, 91);
  await encodeEsrganWebp(path.join(pOut, "flagship-3m.png"), path.join(EDITORIAL_DIR, "flagship-3m.webp"), 2400, 92);
  await encodeEsrganWebp(path.join(pOut, "flagship-3m.png"), path.join(EVENTS_DIR, "3m-pro-shop.webp"), 1800, 91);
  await encodeEsrganWebp(path.join(pOut, "viges.png"), path.join(EDITORIAL_DIR, "flagship-viges.webp"), 2400, 92);
  await encodeEsrganWebp(path.join(pOut, "viges.png"), path.join(EVENTS_DIR, "viges-2026.webp"), 1800, 91);
  await encodeEsrganWebp(
    path.join(pOut, "baoquyen-aimpoint-australia.png"),
    path.join(EVENTS_DIR, "baoquyen-aimpoint-australia.webp"),
    1800,
    91
  );
  await encodeEsrganWebp(path.join(pOut, "lenovo-intel-gala.png"), path.join(EVENTS_DIR, "lenovo-intel-gala.webp"), 1800, 91);

  fs.rmSync(pIn, { recursive: true, force: true });
  fs.rmSync(pOut, { recursive: true, force: true });
  console.log("Completed 6-source targeted HD polish batch cleanly.");
}

async function processEditorialBatch() {
  const edIn = path.join(TMP_IN, "editorial");
  const edOut = path.join(TMP_OUT, "editorial");
  fs.mkdirSync(edIn, { recursive: true });
  fs.mkdirSync(edOut, { recursive: true });

  await prepareHeroPortraitPng(path.join(edIn, "hero-portrait.png"));
  await prepareAboutPortraitPng(path.join(edIn, "about-portrait.png"));
  await prepareStyleConferencePng(path.join(edIn, "style-conference.png"));
  await prepareFlagship3mPng(path.join(edIn, "flagship-3m.png"));

  for (const crop of EDITORIAL_STANDARD_CROPS) {
    const baseName = crop.name.replace(/\.webp$/, ".png");
    await extractRectToPng(crop.source, crop.rect, path.join(edIn, baseName));
  }

  runEsrganBatch(edIn, edOut, "realesrgan-x4plus");

  await encodeEsrganWebp(path.join(edOut, "hero-portrait.png"), path.join(EDITORIAL_DIR, "hero-portrait.webp"), 2200, 94);
  await encodeEsrganWebp(path.join(edOut, "hero-portrait.png"), path.join(EDITORIAL_DIR, "closing-portrait.webp"), 2200, 94);
  await encodeEsrganWebp(path.join(edOut, "about-portrait.png"), path.join(EDITORIAL_DIR, "about-portrait.webp"), 2200, 94);
  await encodeEsrganWebp(path.join(edOut, "style-conference.png"), path.join(EDITORIAL_DIR, "style-conference.webp"), 2000, 92);
  await encodeEsrganWebp(path.join(edOut, "flagship-3m.png"), path.join(EDITORIAL_DIR, "flagship-3m.webp"), 2400, 92);
  await encodeEsrganWebp(path.join(edOut, "style-conference.png"), path.join(EVENTS_DIR, "mma-ueh-ai.webp"), 1800, 91);
  await encodeEsrganWebp(path.join(edOut, "flagship-3m.png"), path.join(EVENTS_DIR, "3m-pro-shop.webp"), 1800, 91);

  for (const crop of EDITORIAL_STANDARD_CROPS) {
    const baseName = crop.name.replace(/\.webp$/, ".png");
    await encodeEsrganWebp(path.join(edOut, baseName), path.join(EDITORIAL_DIR, crop.name), crop.targetWidth, 92);
  }

  fs.rmSync(edIn, { recursive: true, force: true });
  fs.rmSync(edOut, { recursive: true, force: true });
  console.log("Completed Editorial HD batch (21 editorial WebPs + 2 shared event WebPs).");
}

async function processEventsBatch() {
  const evIn = path.join(TMP_IN, "events");
  const evOut = path.join(TMP_OUT, "events");
  fs.mkdirSync(evIn, { recursive: true });
  fs.mkdirSync(evOut, { recursive: true });

  await prepareBaoQuyenPng(path.join(evIn, "baoquyen-aimpoint-australia.png"));
  await prepareLenovoIntelPng(path.join(evIn, "lenovo-intel-gala.png"));

  for (const ev of EVENT_THUMB_CROPS) {
    await extractRectToPng(ev.source, ev.rect, path.join(evIn, `${ev.id}.png`));
  }

  runEsrganBatch(evIn, evOut, "realesrgan-x4plus");

  for (const ev of [...EVENT_THUMB_CROPS, { id: "baoquyen-aimpoint-australia" }, { id: "lenovo-intel-gala" }]) {
    await encodeEsrganWebp(path.join(evOut, `${ev.id}.png`), path.join(EVENTS_DIR, `${ev.id}.webp`), 1800, 91);
  }

  fs.rmSync(evIn, { recursive: true, force: true });
  fs.rmSync(evOut, { recursive: true, force: true });
  console.log("Completed 28 Event HD covers (1800px wide).");
}

async function processModalPostersBatched() {
  const pages = [];
  for (let p = 8; p <= 35; p++) pages.push(p);

  const batchSize = 4;
  for (let i = 0; i < pages.length; i += batchSize) {
    const slice = pages.slice(i, i + batchSize);
    const bIn = path.join(TMP_IN, "posters_batch");
    const bOut = path.join(TMP_OUT, "posters_batch");
    fs.rmSync(bIn, { recursive: true, force: true });
    fs.rmSync(bOut, { recursive: true, force: true });
    fs.mkdirSync(bIn, { recursive: true });
    fs.mkdirSync(bOut, { recursive: true });

    for (const p of slice) {
      const name = `page-${String(p).padStart(2, "0")}`;
      await sharp(path.join(PDF_PAGES_DIR, `${name}.jpg`))
        .png()
        .toFile(path.join(bIn, `${name}.png`));
    }

    runEsrganBatch(bIn, bOut, "realesrgan-x4plus");

    for (const p of slice) {
      const name = `page-${String(p).padStart(2, "0")}`;
      await encodeEsrganWebp(path.join(bOut, `${name}.png`), path.join(POSTERS_DIR, `${name}.webp`), 2000, 89);
    }

    fs.rmSync(bIn, { recursive: true, force: true });
    fs.rmSync(bOut, { recursive: true, force: true });
  }
  console.log("Completed 28 Modal Posters HD (page-08..page-35 at 2000px wide).");
}

async function upscaleSmallRasterLogos() {
  const logoNames = ["jinkosolar.png", "thermomix.png"];
  const lIn = path.join(TMP_IN, "logos");
  const lOut = path.join(TMP_OUT, "logos");
  fs.mkdirSync(lIn, { recursive: true });
  fs.mkdirSync(lOut, { recursive: true });

  for (const name of logoNames) {
    const src = path.join(LOGOS_DIR, name);
    if (fs.existsSync(src)) {
      await sharp(src).png().toFile(path.join(lIn, name));
    }
  }

  runEsrganBatch(lIn, lOut, "realesrgan-x4plus-anime");

  for (const name of logoNames) {
    const upPath = path.join(lOut, name);
    if (fs.existsSync(upPath)) {
      await sharp(upPath)
        .png({ compressionLevel: 9, palette: false })
        .toFile(path.join(LOGOS_DIR, name));
    }
  }

  fs.rmSync(lIn, { recursive: true, force: true });
  fs.rmSync(lOut, { recursive: true, force: true });
  console.log("Upscaled small raster logos (jinkosolar.png, thermomix.png) with realesrgan-x4plus-anime.");
}

async function processFixVigesConfBatch() {
  const fIn = path.join(TMP_IN, "fix_viges_conf");
  const fOut = path.join(TMP_OUT, "fix_viges_conf");
  fs.mkdirSync(fIn, { recursive: true });
  fs.mkdirSync(fOut, { recursive: true });

  const vigesIn = path.join(fIn, "viges.png");
  const vigesOut = path.join(fOut, "viges.png");
  await extractRectToPng("page-09.jpg", { left: 0, top: 60, width: 1400, height: 778 }, vigesIn);
  runEsrganSingle(vigesIn, vigesOut, "realesrgan-x4plus");
  await encodeEsrganWebp(vigesOut, path.join(EDITORIAL_DIR, "flagship-viges.webp"), 2400, 92);
  await encodeEsrganWebp(vigesOut, path.join(EVENTS_DIR, "viges-2026.webp"), 1800, 91);

  await new Promise((r) => setTimeout(r, 1500));

  const confIn = path.join(fIn, "style-conference.png");
  const confOut = path.join(fOut, "style-conference.png");
  await prepareStyleConferencePng(confIn);
  runEsrganSingle(confIn, confOut, "realesrgan-x4plus");
  await encodeEsrganWebp(confOut, path.join(EDITORIAL_DIR, "style-conference.webp"), 2000, 92);
  await encodeEsrganWebp(confOut, path.join(EVENTS_DIR, "mma-ueh-ai.webp"), 1800, 91);

  fs.rmSync(fIn, { recursive: true, force: true });
  fs.rmSync(fOut, { recursive: true, force: true });
  console.log("Completed isolated recovery for VIGES and Style-Conference cleanly.");
}

async function processFixConfBatch() {
  const cIn = path.join(TMP_IN, "fix_conf");
  const cOut = path.join(TMP_OUT, "fix_conf");
  fs.mkdirSync(cIn, { recursive: true });
  fs.mkdirSync(cOut, { recursive: true });

  const confIn = path.join(cIn, "style-conference.png");
  const confOut = path.join(cOut, "style-conference.png");
  await prepareStyleConferencePng(confIn);
  runEsrganSingle(confIn, confOut, "realesrgan-x4plus");
  await encodeEsrganWebp(confOut, path.join(EDITORIAL_DIR, "style-conference.webp"), 2000, 92);
  await encodeEsrganWebp(confOut, path.join(EVENTS_DIR, "mma-ueh-ai.webp"), 1800, 91);

  fs.rmSync(cIn, { recursive: true, force: true });
  fs.rmSync(cOut, { recursive: true, force: true });
  console.log("Completed isolated recovery for Style-Conference cleanly.");
}

async function main() {
  assertToolsReady();
  ensureCleanDirs();
  extractPdfJpegsIfNeeded();

  if (process.argv.includes("--fix-conf")) {
    await processFixConfBatch();
  } else if (process.argv.includes("--fix-viges-conf")) {
    await processFixVigesConfBatch();
  } else if (process.argv.includes("--polish-only")) {
    await processPolishOnlyBatch();
  } else {
    await processEditorialBatch();
    await processEventsBatch();
    await processModalPostersBatched();
    await upscaleSmallRasterLogos();
  }

  fs.rmSync(TMP_ESRGAN_DIR, { recursive: true, force: true });
  console.log("ALL HD IMAGES RESTORED SUCCESSFULLY AND TEMP FILES CLEANED.");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
