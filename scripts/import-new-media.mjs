import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const ROOT = process.cwd();
const SCRATCH_DIR =
  "C:/Users/Admins/.gemini/antigravity-cli/brain/925ba936-21fc-46f1-9b84-a51b30ba9789/scratch";
const TMP_ESRGAN = path.join(SCRATCH_DIR, "tmp_voice_posters");
const ESRGAN_BIN = path.join(SCRATCH_DIR, "tools", "realesrgan", "realesrgan-ncnn-vulkan.exe");

const DOWNLOADS = "C:/Users/Admins/Downloads";
const HERO_SRC = path.join(
  DOWNLOADS,
  "1796693100216_5400209969369236269_5400209969369236269_9f056ac5cc67d14f52bfb41ac609cb7e.jpg"
);

const EVENTS_DIR = path.join(ROOT, "public", "images", "events");
const GALLERY_ROOT = path.join(ROOT, "public", "images", "events-gallery");
const POSTERS_DIR = path.join(ROOT, "public", "images", "posters");
const EDITORIAL_DIR = path.join(ROOT, "public", "images", "editorial");
const VIDEOS_DIR = path.join(ROOT, "public", "videos");

const EVENT_FOLDERS = [
  {
    id: "qnap-ai-world-tour",
    srcDir: path.join(DOWNLOADS, "Su kien hoi thao AI quoc te QNAP"),
    preferredFirst: [
      "1796693910774_5400209969369236269_5400209969369236269_bd5cb49ef061a93bd1a2bcf64cb99880.jpg",
      "1796693910820_5400209969369236269_5400209969369236269_d489b3b7d03397d2f51e45780112bc8d.jpg",
    ],
    coverName:
      "1796693910774_5400209969369236269_5400209969369236269_bd5cb49ef061a93bd1a2bcf64cb99880.jpg",
  },
  {
    id: "google-cybersecurity-workshop",
    srcDir: path.join(DOWNLOADS, "Workshop GG"),
    preferredFirst: [
      "1796694018069_5400209969369236269_5400209969369236269_f3b99172f0df0a9de436533f0f9d4e69.jpg",
      "1796694018157_5400209969369236269_5400209969369236269_686ec12ea1cfd2d21d39b12ab4b9219a.jpg",
      "1796694018101_5400209969369236269_5400209969369236269_77d14909d894e10e11a630736351e533.jpg",
    ],
    coverName:
      "1796694018069_5400209969369236269_5400209969369236269_f3b99172f0df0a9de436533f0f9d4e69.jpg",
  },
  {
    id: "yep-cheil-vn",
    srcDir: path.join(DOWNLOADS, "YEP Cheil VN"),
    preferredFirst: [
      "1796732663954_5400209969369236269_5400209969369236269_7ba4b484a9a63cd657fe526d75fb8bf6.jpg",
      "1796732663911_5400209969369236269_5400209969369236269_b9112a93e4e2bb2ad950d9757062f2e6.jpg",
    ],
    coverName:
      "1796732663954_5400209969369236269_5400209969369236269_7ba4b484a9a63cd657fe526d75fb8bf6.jpg",
  },
  {
    id: "tdm-neo-vietnam-launch",
    srcDir: path.join(DOWNLOADS, "Ra mat san pham TDM.Neo dau tien tai VN"),
    preferredFirst: [
      "1796694514706_5400209969369236269_5400209969369236269_3d32941f494c49496349f1a1ec1aba8f.jpg",
      "1796694514724_5400209969369236269_5400209969369236269_e60b4950e8e8ec60492dc2f63a3a00ca.jpg",
    ],
    coverName:
      "1796694514706_5400209969369236269_5400209969369236269_3d32941f494c49496349f1a1ec1aba8f.jpg",
  },
  {
    id: "sport-teambuilding-english",
    srcDir: path.join(DOWNLOADS, "sport-team building the thao 100% tiếng anh"),
    preferredFirst: [
      "1796693836690_5400209969369236269_5400209969369236269_9244a3bb2e42f7545b89bb1b26111005.jpg",
      "1796693836650_5400209969369236269_5400209969369236269_0c01349e76b05be2273b490db0ca50cb.jpg",
    ],
    coverName:
      "1796693836690_5400209969369236269_5400209969369236269_9244a3bb2e42f7545b89bb1b26111005.jpg",
  },
];

const VIDEO_JOBS = [
  {
    id: "voice-check-1",
    src: path.join(DOWNLOADS, "1796695281409_5400209969369236269_5400209969369236269.mp4"),
    out: path.join(VIDEOS_DIR, "voice-check-1.mp4"),
    mode: "sdRestore16x9",
    posterTime: 45,
    posterOut: path.join(POSTERS_DIR, "voice-check-1.webp"),
  },
  {
    id: "voice-check-2",
    src: path.join(DOWNLOADS, "1796695281424_5400209969369236269_5400209969369236269.mp4"),
    out: path.join(VIDEOS_DIR, "voice-check-2.mp4"),
    mode: "sdRestore16x9",
    posterTime: 10,
    posterPreserveBox: { left: 520, top: 680, width: 440, height: 136 },
    posterOut: path.join(POSTERS_DIR, "voice-check-2.webp"),
  },
  {
    id: "qnap-1",
    src: path.join(
      DOWNLOADS,
      "Su kien hoi thao AI quoc te QNAP",
      "1796693910841_5400209969369236269_5400209969369236269.mp4"
    ),
    out: path.join(VIDEOS_DIR, "qnap-1.mp4"),
    mode: "copyFaststart",
  },
  {
    id: "qnap-2",
    src: path.join(
      DOWNLOADS,
      "Su kien hoi thao AI quoc te QNAP",
      "1796693910844_5400209969369236269_5400209969369236269.mp4"
    ),
    out: path.join(VIDEOS_DIR, "qnap-2.mp4"),
    mode: "copyFaststart",
  },
  {
    id: "ngay-van-hoa-vn-2026",
    src: path.join(DOWNLOADS, "Ngày Văn Hoá Việt Nam 2026.mov"),
    out: path.join(VIDEOS_DIR, "ngay-van-hoa-vn-2026.mp4"),
    mode: "hdVertical",
  },
  {
    id: "nam-viet-hung",
    src: path.join(DOWNLOADS, "Nam Việt Hưng.mov"),
    out: path.join(VIDEOS_DIR, "nam-viet-hung.mp4"),
    mode: "hdVertical",
  },
  {
    id: "workshop-gg",
    src: path.join(DOWNLOADS, "Workshop GG", "Workshop GG.mov"),
    out: path.join(VIDEOS_DIR, "workshop-gg.mp4"),
    mode: "hdVertical",
  },
  {
    id: "yep-cheil-2026",
    src: path.join(DOWNLOADS, "YEP Cheil VN", "YEP Cheil 2026.mov"),
    out: path.join(VIDEOS_DIR, "yep-cheil-2026.mp4"),
    mode: "hdVertical",
  },
  {
    id: "tdm-neo",
    src: path.join(DOWNLOADS, "Ra mat san pham TDM.Neo dau tien tai VN", "TDM.Neo.mov"),
    out: path.join(VIDEOS_DIR, "tdm-neo.mp4"),
    mode: "hdVertical",
  },
  {
    id: "sport-teambuilding-en",
    src: path.join(
      DOWNLOADS,
      "sport-team building the thao 100% tiếng anh",
      "1796693836614_5400209969369236269_5400209969369236269.mp4"
    ),
    out: path.join(VIDEOS_DIR, "sport-teambuilding-en.mp4"),
    mode: "copyFaststart",
  },
];

function runCmd(bin, args, label) {
  console.log(`> ${label}`);
  const res = spawnSync(bin, args, { encoding: "utf8" });
  if (res.status !== 0) {
    throw new Error(`${label} failed (code=${res.status}):\n${res.stderr || res.stdout}`);
  }
  return res.stdout;
}

async function importHeroPortrait() {
  if (!fs.existsSync(HERO_SRC)) {
    throw new Error(`Hero source image missing: ${HERO_SRC}`);
  }
  fs.mkdirSync(EDITORIAL_DIR, { recursive: true });
  const outPath = path.join(EDITORIAL_DIR, "hero-portrait.webp");
  await sharp(HERO_SRC)
    .rotate()
    .webp({ quality: 93, smartSubsample: true, effort: 5 })
    .toFile(outPath);
  const meta = await sharp(outPath).metadata();
  console.log(`Hero portrait written: ${meta.width}x${meta.height} (${path.basename(outPath)})`);
}

async function importEventGalleries() {
  fs.mkdirSync(EVENTS_DIR, { recursive: true });
  fs.mkdirSync(GALLERY_ROOT, { recursive: true });

  const manifestGalleries = {};

  for (const ev of EVENT_FOLDERS) {
    if (!fs.existsSync(ev.srcDir)) {
      throw new Error(`Missing event folder: ${ev.srcDir}`);
    }
    const files = fs
      .readdirSync(ev.srcDir)
      .filter((f) => /\.(jpe?g|png|webp)$/i.test(f))
      .sort();

    if (files.length === 0) {
      throw new Error(`No photos found in ${ev.srcDir}`);
    }

    const ordered = [
      ...ev.preferredFirst.filter((f) => files.includes(f)),
      ...files.filter((f) => !ev.preferredFirst.includes(f)),
    ];

    const outGalleryDir = path.join(GALLERY_ROOT, ev.id);
    fs.rmSync(outGalleryDir, { recursive: true, force: true });
    fs.mkdirSync(outGalleryDir, { recursive: true });

    const paths = [];
    for (let i = 0; i < ordered.length; i++) {
      const idxName = `${String(i + 1).padStart(2, "0")}.webp`;
      const srcFile = path.join(ev.srcDir, ordered[i]);
      const destFile = path.join(outGalleryDir, idxName);
      await sharp(srcFile)
        .rotate()
        .resize({ width: 1600, height: 1600, fit: "inside", withoutEnlargement: true })
        .webp({ quality: 86, smartSubsample: true, effort: 5 })
        .toFile(destFile);
      paths.push(`/images/events-gallery/${ev.id}/${idxName}`);
    }

    const coverSrc = path.join(ev.srcDir, ev.coverName);
    const coverDest = path.join(EVENTS_DIR, `${ev.id}.webp`);
    await sharp(coverSrc)
      .rotate()
      .resize({ width: 1600, height: 1600, fit: "inside", withoutEnlargement: true })
      .webp({ quality: 90, smartSubsample: true, effort: 5 })
      .toFile(coverDest);

    manifestGalleries[ev.id] = paths;
    console.log(`Event ${ev.id}: imported ${paths.length} gallery photos + cover.`);
  }

  return manifestGalleries;
}

function getFfmpegArgs(job) {
  if (job.mode === "copyFaststart") {
    return [
      "-y",
      "-v",
      "error",
      "-i",
      job.src,
      "-c:v",
      "copy",
      "-c:a",
      "aac",
      "-b:a",
      "128k",
      "-movflags",
      "+faststart",
      job.out,
    ];
  }

  if (job.mode === "sdRestore16x9") {
    return [
      "-y",
      "-v",
      "error",
      "-i",
      job.src,
      "-vf",
      "crop=360:204:0:218,deblock=filter=strong:block=4,hqdn3d=1.2:1.2:2.5:2.5,scale=720:408:flags=lanczos,unsharp=5:5:0.75:3:3:0.25",
      "-fps_mode",
      "cfr",
      "-r",
      "30",
      "-c:v",
      "libx264",
      "-preset",
      "medium",
      "-profile:v",
      "high",
      "-pix_fmt",
      "yuv420p",
      "-crf",
      "19",
      "-maxrate",
      "900k",
      "-bufsize",
      "1800k",
      "-c:a",
      "aac",
      "-b:a",
      "128k",
      "-movflags",
      "+faststart",
      job.out,
    ];
  }

  return [
    "-y",
    "-v",
    "error",
    "-i",
    job.src,
    "-vf",
    "scale=720:-2:flags=lanczos",
    "-fps_mode",
    "cfr",
    "-r",
    "30",
    "-c:v",
    "libx264",
    "-preset",
    "medium",
    "-profile:v",
    "high",
    "-pix_fmt",
    "yuv420p",
    "-crf",
    "21",
    "-maxrate",
    "1350k",
    "-bufsize",
    "2700k",
    "-c:a",
    "aac",
    "-b:a",
    "128k",
    "-movflags",
    "+faststart",
    job.out,
  ];
}

async function generateVoiceCheckPoster(job) {
  fs.rmSync(TMP_ESRGAN, { recursive: true, force: true });
  fs.mkdirSync(TMP_ESRGAN, { recursive: true });
  fs.mkdirSync(POSTERS_DIR, { recursive: true });

  const rawPng = path.join(TMP_ESRGAN, `${job.id}_raw.png`);
  const upPng = path.join(TMP_ESRGAN, `${job.id}_up.png`);

  runCmd(
    "ffmpeg",
    [
      "-y",
      "-v",
      "error",
      "-ss",
      String(job.posterTime),
      "-i",
      job.src,
      "-vf",
      "crop=360:204:0:218",
      "-frames:v",
      "1",
      rawPng,
    ],
    `Extract poster frame for ${job.id}`
  );

  if (fs.existsSync(ESRGAN_BIN)) {
    const res = spawnSync(
      ESRGAN_BIN,
      ["-i", rawPng, "-o", upPng, "-n", "realesrgan-x4plus", "-s", "4", "-g", "0", "-t", "128", "-j", "1:1:1", "-f", "png"],
      { encoding: "utf8" }
    );
    const combined = `${res.stdout || ""}\n${res.stderr || ""}`;
    if (res.status !== 0 || /failed\s+-4|vkQueueSubmit/i.test(combined)) {
      throw new Error(`Real-ESRGAN failed on poster ${job.id}: ${combined}`);
    }

    const baseSharp = sharp(upPng).resize(1440, 816, { kernel: sharp.kernel.lanczos3 });

    if (job.posterPreserveBox) {
      const { left, top, width, height } = job.posterPreserveBox;
      const { data: cropData, info } = await sharp(rawPng)
        .resize(1440, 816, { kernel: sharp.kernel.lanczos3 })
        .sharpen({ sigma: 0.75 })
        .extract({ left, top, width, height })
        .ensureAlpha()
        .raw()
        .toBuffer({ resolveWithObject: true });

      const feather = 16;
      for (let y = 0; y < info.height; y++) {
        const ay = Math.min(1, y / feather);
        for (let x = 0; x < info.width; x++) {
          const ax = Math.min(1, x / feather, (info.width - 1 - x) / feather);
          const alpha = Math.round(255 * Math.min(ax, ay));
          cropData[(y * info.width + x) * 4 + 3] = alpha;
        }
      }

      const overlayBuf = await sharp(cropData, {
        raw: { width: info.width, height: info.height, channels: 4 },
      })
        .png()
        .toBuffer();

      await baseSharp
        .composite([{ input: overlayBuf, left, top }])
        .webp({ quality: 92, smartSubsample: true, effort: 5 })
        .toFile(job.posterOut);
    } else {
      await baseSharp
        .webp({ quality: 92, smartSubsample: true, effort: 5 })
        .toFile(job.posterOut);
    }
  } else {
    await sharp(rawPng)
      .resize(1440, 816, { kernel: sharp.kernel.lanczos3 })
      .sharpen({ sigma: 0.8 })
      .webp({ quality: 92, smartSubsample: true, effort: 5 })
      .toFile(job.posterOut);
  }

  fs.rmSync(TMP_ESRGAN, { recursive: true, force: true });
}

async function transcodeAllVideos() {
  fs.mkdirSync(VIDEOS_DIR, { recursive: true });
  const manifestVideos = {};

  for (const job of VIDEO_JOBS) {
    if (!fs.existsSync(job.src)) {
      throw new Error(`Missing source video: ${job.src}`);
    }
    runCmd("ffmpeg", getFfmpegArgs(job), `Transcode ${job.id}`);

    if (job.posterOut) {
      await generateVoiceCheckPoster(job);
    }

    const bytes = fs.statSync(job.out).size;
    const probe = runCmd(
      "ffprobe",
      [
        "-v",
        "error",
        "-show_entries",
        "stream=codec_name,width,height",
        "-show_entries",
        "format=duration",
        "-of",
        "json",
        job.out,
      ],
      `Probe ${job.id}`
    );
    const parsed = JSON.parse(probe);
    const vStream = (parsed.streams || []).find((s) => s.width && s.height) || {};
    const aStream = (parsed.streams || []).find((s) => s.codec_name === "aac") || {};
    const durationSec = Math.round(Number(parsed.format?.duration || 0));
    manifestVideos[job.id] = {
      path: `/videos/${path.basename(job.out)}`,
      sizeMB: Number((bytes / (1024 * 1024)).toFixed(2)),
      width: vStream.width,
      height: vStream.height,
      videoCodec: vStream.codec_name,
      audioCodec: aStream.codec_name,
      durationSec,
    };
    console.log(
      `Done ${job.id}: ${manifestVideos[job.id].sizeMB} MB (${vStream.width}x${vStream.height}, ${durationSec}s)`
    );
  }

  return manifestVideos;
}

async function main() {
  const videosOnly = process.argv.includes("--videos-only");
  const manifestPath = path.join(SCRATCH_DIR, "import-manifest.json");
  let galleries = {};
  if (videosOnly && fs.existsSync(manifestPath)) {
    galleries = JSON.parse(fs.readFileSync(manifestPath, "utf8")).galleries || {};
  } else {
    await importHeroPortrait();
    galleries = await importEventGalleries();
  }
  const videos = await transcodeAllVideos();

  const totalVideoMB = Object.values(videos).reduce((sum, v) => sum + v.sizeMB, 0);
  fs.writeFileSync(
    manifestPath,
    JSON.stringify({ galleries, videos, totalVideoMB: Number(totalVideoMB.toFixed(2)) }, null, 2)
  );
  console.log(`\nALL MEDIA IMPORTED. Total public/videos size: ${totalVideoMB.toFixed(2)} MB`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
