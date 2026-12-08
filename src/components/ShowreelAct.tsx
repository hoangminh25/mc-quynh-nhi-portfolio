"use client";

import React, { useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Film,
  Maximize2,
  Monitor,
  Play,
  Smartphone,
} from "lucide-react";
import { SHOWREEL_CLIPS, type ShowreelClip } from "@/data/mc-profile";
import { useLanguage } from "./LanguageContext";

type ClipGroup = "spotlight" | "en" | "vi";
type FrameAspect = "16:9" | "9:16";

interface ShowreelActProps {
  selectedFileId: string | null;
  isPlaying: boolean;
  onSelectClip: (clipKey: string, shouldPlay?: boolean) => void;
  onSetPlaying: (playing: boolean) => void;
}

const getClipKey = (clip: ShowreelClip): string => clip.fileId ?? clip.id;

function VoiceEqualizer({ active = true }: { active?: boolean }) {
  const heights = ["35%", "90%", "55%", "100%", "45%"];
  return (
    <span className="inline-flex items-end gap-[2.5px] h-3.5" aria-hidden="true">
      {heights.map((h, i) => (
        <motion.span
          key={i}
          animate={
            active
              ? { height: ["28%", h, "35%", "88%", "32%"] }
              : { height: "35%" }
          }
          transition={
            active
              ? {
                  duration: 1.1 + i * 0.16,
                  repeat: Infinity,
                  repeatType: "mirror",
                  ease: "easeInOut",
                }
              : undefined
          }
          className="w-[2.5px] bg-[#93C5FD]"
          style={{ height: h }}
        />
      ))}
    </span>
  );
}

export function ShowreelAct({
  selectedFileId,
  isPlaying,
  onSelectClip,
  onSetPlaying,
}: ShowreelActProps) {
  const { locale, t } = useLanguage();
  const [selectedTab, setSelectedTab] = useState<ClipGroup>("spotlight");
  const [frameOverride, setFrameOverride] = useState<{
    clipId: string;
    aspect: FrameAspect;
  } | null>(null);
  const filmstripRef = useRef<HTMLDivElement | null>(null);

  const matchClip = (clip: ShowreelClip, key: string) =>
    clip.id === key || clip.fileId === key;

  const activeGroup: ClipGroup = useMemo(() => {
    if (selectedFileId) {
      const matched = SHOWREEL_CLIPS.find((c) => matchClip(c, selectedFileId));
      if (matched) return matched.group;
    }
    return selectedTab;
  }, [selectedFileId, selectedTab]);

  const groupClips = useMemo(
    () => SHOWREEL_CLIPS.filter((c) => c.group === activeGroup),
    [activeGroup]
  );

  const activeClip = useMemo(() => {
    if (selectedFileId) {
      const found = SHOWREEL_CLIPS.find((c) => matchClip(c, selectedFileId));
      if (found) return found;
    }
    return groupClips[0] ?? SHOWREEL_CLIPS[0];
  }, [selectedFileId, groupClips]);

  const frameAspect: FrameAspect =
    frameOverride?.clipId === activeClip.id
      ? frameOverride.aspect
      : activeClip.orientation === "portrait"
      ? "9:16"
      : "16:9";

  const activeIndex = useMemo(
    () => Math.max(0, groupClips.findIndex((c) => c.id === activeClip.id)),
    [groupClips, activeClip.id]
  );

  const tabs: { id: ClipGroup; vi: string; en: string; count: number }[] = [
    {
      id: "spotlight",
      vi: "Nổi bật",
      en: "Spotlight",
      count: SHOWREEL_CLIPS.filter((c) => c.group === "spotlight").length,
    },
    {
      id: "en",
      vi: "Song ngữ và Tiếng Anh",
      en: "English and Bilingual",
      count: SHOWREEL_CLIPS.filter((c) => c.group === "en").length,
    },
    {
      id: "vi",
      vi: "Tiếng Việt",
      en: "Vietnamese",
      count: SHOWREEL_CLIPS.filter((c) => c.group === "vi").length,
    },
  ];

  const handleTabClick = (group: ClipGroup) => {
    setSelectedTab(group);
    const first = SHOWREEL_CLIPS.find((c) => c.group === group);
    if (first) onSelectClip(getClipKey(first), false);
  };

  const handleStepClip = (direction: -1 | 1) => {
    if (groupClips.length === 0) return;
    const nextIdx =
      (activeIndex + direction + groupClips.length) % groupClips.length;
    onSelectClip(getClipKey(groupClips[nextIdx]), isPlaying);
  };

  const scrollFilmstrip = (direction: -1 | 1) => {
    if (!filmstripRef.current) return;
    filmstripRef.current.scrollBy({
      left: direction * 340,
      behavior: "smooth",
    });
  };

  const renderVideoFrame = () => {
    if (activeClip.videoSrc) {
      return (
        <video
          key={activeClip.videoSrc}
          src={activeClip.videoSrc}
          poster={activeClip.poster}
          controls
          autoPlay
          playsInline
          preload="metadata"
          className="h-full w-full object-contain bg-[#030A18]"
        />
      );
    }
    if (activeClip.fileId) {
      return (
        <iframe
          key={activeClip.fileId}
          src={`https://drive.google.com/file/d/${activeClip.fileId}/preview`}
          title={t(activeClip.title)}
          allow="autoplay; fullscreen"
          className="h-full w-full border-0"
        />
      );
    }
    return null;
  };

  return (
    <section
      id="showreel"
      className="relative w-full bg-[#0A1D3B] text-white border-t border-[#1D407A] overflow-hidden"
    >
      {/* Broadcast Top Header */}
      <div className="w-full px-5 sm:px-8 lg:px-14 pt-20 pb-10 border-b border-white/15 flex flex-col xl:flex-row xl:items-end justify-between gap-8">
        <div>
          <div className="inline-flex items-center gap-3 text-xs uppercase tracking-[0.24em] text-[#93C5FD]">
            <Film className="w-3.5 h-3.5" />
            <span>
              {locale === "vi"
                ? "SHOWREEL SÂN KHẤU SONG NGỮ"
                : "BILINGUAL STAGE SHOWREEL"}
            </span>
            <VoiceEqualizer active={isPlaying} />
          </div>
          <h2 className="mt-3 font-display text-4xl sm:text-5xl lg:text-6xl font-semibold leading-tight text-white text-balance">
            {locale === "vi"
              ? "Kiểm chứng chất giọng và phong thái sân khấu"
              : "Live Voice, Poise and On-Stage Command"}
          </h2>
        </div>

        {/* Category Pills + Frame Mode Switcher */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="inline-flex flex-wrap border border-white/20 bg-[#071630] p-1">
            {tabs.map((tab) => {
              const active = activeGroup === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => handleTabClick(tab.id)}
                  className={`relative px-4 py-2 text-xs uppercase tracking-[0.14em] transition-colors cursor-pointer ${
                    active
                      ? "text-[#0A1D3B] font-semibold"
                      : "text-[#DCEAFE]/75 hover:text-white"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="showreel-tab-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-0 bg-white"
                    />
                  )}
                  <span className="relative z-10">
                    {tab[locale]} ({tab.count})
                  </span>
                </button>
              );
            })}
          </div>

          <div
            role="group"
            aria-label="Frame aspect toggle"
            className="inline-flex border border-white/20 bg-[#071630] p-1"
          >
            <button
              type="button"
              onClick={() =>
                setFrameOverride({ clipId: activeClip.id, aspect: "16:9" })
              }
              className={`inline-flex items-center gap-1.5 px-3 py-2 text-[11px] uppercase tracking-[0.14em] transition-colors cursor-pointer ${
                frameAspect === "16:9"
                  ? "bg-[#1446A0] text-white font-semibold"
                  : "text-[#DCEAFE]/70 hover:text-white"
              }`}
            >
              <Monitor className="w-3.5 h-3.5" />
              <span>16:9</span>
            </button>
            <button
              type="button"
              onClick={() =>
                setFrameOverride({ clipId: activeClip.id, aspect: "9:16" })
              }
              className={`inline-flex items-center gap-1.5 px-3 py-2 text-[11px] uppercase tracking-[0.14em] transition-colors cursor-pointer ${
                frameAspect === "9:16"
                  ? "bg-[#1446A0] text-white font-semibold"
                  : "text-[#DCEAFE]/70 hover:text-white"
              }`}
            >
              <Smartphone className="w-3.5 h-3.5" />
              <span>9:16</span>
            </button>
          </div>
        </div>
      </div>

      {/* Split Broadcast Cinema Stage */}
      <div className="relative w-full bg-[#06142B] border-b border-white/15">
        {!isPlaying ? (
          <div className="w-full grid grid-cols-1 lg:grid-cols-12">
            {/* Left: Crisp Stage Poster + Interactive Play Medallion */}
            <div className="lg:col-span-8 relative aspect-[16/10] sm:aspect-[16/9] lg:aspect-auto lg:h-[560px] w-full overflow-hidden group bg-[#06142B]">
              <img
                key={activeClip.poster}
                src={activeClip.poster}
                alt={t(activeClip.title)}
                className={`h-full w-full object-cover ${
                  activeClip.posterPosition ?? "object-top"
                } transition-transform duration-1000 group-hover:scale-[1.02]`}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#06142B]/75 via-[#06142B]/15 to-transparent" />
              <div className="absolute inset-0 bg-gradient-to-r from-[#06142B]/35 via-transparent to-[#06142B]/35" />

              <button
                type="button"
                onClick={() => onSetPlaying(true)}
                aria-label={t(activeClip.title)}
                className="absolute inset-0 flex flex-col items-center justify-center gap-4 cursor-pointer focus:outline-none"
              >
                <span className="relative flex items-center justify-center">
                  <span className="absolute h-28 w-28 rounded-full border border-[#93C5FD]/40 animate-ping" />
                  <span className="absolute h-24 w-24 rounded-full bg-[#1446A0]/35 backdrop-blur-sm border border-[#93C5FD]/50" />
                  <span className="relative h-16 w-16 sm:h-20 sm:w-20 rounded-full bg-white text-[#0A1D3B] flex items-center justify-center shadow-[0_12px_35px_rgba(10,29,59,0.45)] group-hover:scale-105 group-hover:bg-[#DBEAFE] transition-all">
                    <Play className="w-7 h-7 sm:w-8 sm:h-8 fill-[#1446A0] text-[#1446A0] translate-x-0.5" />
                  </span>
                </span>
              </button>

              <button
                type="button"
                onClick={() => handleStepClip(-1)}
                aria-label="Previous showreel clip"
                className="hidden sm:flex absolute z-10 left-5 lg:left-8 top-1/2 -translate-y-1/2 h-11 w-11 items-center justify-center rounded-full border border-white/30 bg-[#0A1D3B]/75 backdrop-blur-md text-white hover:bg-white hover:text-[#0A1D3B] transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() => handleStepClip(1)}
                aria-label="Next showreel clip"
                className="hidden sm:flex absolute z-10 right-5 lg:right-8 top-1/2 -translate-y-1/2 h-11 w-11 items-center justify-center rounded-full border border-white/30 bg-[#0A1D3B]/75 backdrop-blur-md text-white hover:bg-white hover:text-[#0A1D3B] transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            {/* Right: Broadcast Dossier */}
            <div className="lg:col-span-4 bg-[#081936] border-t lg:border-t-0 lg:border-l border-white/15 px-6 sm:px-8 lg:px-10 py-8 lg:py-10 flex flex-col justify-between gap-6">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="border border-[#93C5FD]/50 bg-[#0A1D3B] px-3 py-1 text-[10px] uppercase tracking-[0.16em] text-[#E0EEFF]">
                      {activeClip.languageLabel}
                    </span>
                    <span className="border border-white/25 bg-[#0A1D3B]/80 px-3 py-1 text-[10px] uppercase tracking-[0.16em] text-white/90">
                      {t(activeClip.categoryLabel)}
                    </span>
                  </div>

                  <span className="inline-flex items-center gap-1.5 border border-white/20 bg-[#0A1D3B] px-2.5 py-1 text-[10px] uppercase tracking-[0.16em] text-[#93C5FD]">
                    <Maximize2 className="w-3 h-3" />
                    <span>{frameAspect}</span>
                  </span>
                </div>

                <p className="mt-8 text-xs uppercase tracking-[0.2em] text-[#93C5FD] font-semibold">
                  {activeClip.clientOrProgram}
                </p>

                <h3 className="mt-3 font-display text-3xl sm:text-4xl font-semibold text-white leading-tight text-balance">
                  {t(activeClip.title)}
                </h3>
              </div>

              <div className="space-y-5 pt-6 border-t border-white/15">
                <div className="flex items-center justify-between text-xs uppercase tracking-[0.18em] text-[#DCEAFE]/80">
                  <span>
                    {locale === "vi" ? "Clip đang chọn" : "Selected clip"}
                  </span>
                  <span className="font-semibold text-[#93C5FD]">
                    {activeIndex + 1} / {groupClips.length}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => onSetPlaying(true)}
                  className="w-full inline-flex items-center justify-center gap-2.5 bg-white px-6 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#0A1D3B] hover:bg-[#DBEAFE] transition-colors cursor-pointer shadow-lg"
                >
                  <Play className="w-4 h-4 fill-[#1446A0] text-[#1446A0]" />
                  <span>
                    {locale === "vi" ? "Phát video sân khấu" : "Play stage video"}
                  </span>
                </button>
              </div>
            </div>
          </div>
        ) : (
          /* Active Live Playback Stage */
          <div className="relative w-full py-6 sm:py-8 px-4 sm:px-8 lg:px-14 bg-[#050F21]">
            {frameAspect === "9:16" && (
              <div className="absolute inset-0 overflow-hidden opacity-25 pointer-events-none">
                <img
                  src={activeClip.poster}
                  alt=""
                  className="h-full w-full object-cover blur-2xl scale-110"
                />
              </div>
            )}

            <div className="relative z-10 max-w-6xl mx-auto mb-4 flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => onSetPlaying(false)}
                className="inline-flex items-center gap-2 border border-white/25 bg-[#0A1D3B]/85 px-4 py-2 text-xs uppercase tracking-[0.16em] text-white hover:bg-white hover:text-[#0A1D3B] transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>
                  {locale === "vi" ? "Quay lại ảnh bìa" : "Back to poster"}
                </span>
              </button>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleStepClip(-1)}
                  className="inline-flex items-center gap-1 border border-white/25 bg-[#0A1D3B]/85 px-3 py-2 text-xs uppercase tracking-[0.14em] text-white hover:border-[#93C5FD] cursor-pointer"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                  <span>{locale === "vi" ? "Trước" : "Prev"}</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleStepClip(1)}
                  className="inline-flex items-center gap-1 border border-white/25 bg-[#0A1D3B]/85 px-3 py-2 text-xs uppercase tracking-[0.14em] text-white hover:border-[#93C5FD] cursor-pointer"
                >
                  <span>{locale === "vi" ? "Tiếp" : "Next"}</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <div className="relative z-10 flex justify-center">
              {frameAspect === "16:9" ? (
                <div className="w-full max-w-6xl aspect-video border border-white/20 bg-black shadow-2xl">
                  {renderVideoFrame()}
                </div>
              ) : (
                <div className="aspect-[9/16] h-[520px] sm:h-[600px] border border-[#93C5FD]/40 bg-black shadow-2xl">
                  {renderVideoFrame()}
                </div>
              )}
            </div>

            <div className="relative z-10 max-w-6xl mx-auto mt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-[11px] uppercase tracking-[0.16em] text-[#93C5FD]">
                  <span>{activeClip.clientOrProgram}</span>
                  <span className="h-3 w-px bg-white/25" aria-hidden="true" />
                  <span>{activeClip.languageLabel}</span>
                  <span className="h-3 w-px bg-white/25" aria-hidden="true" />
                  <span>{t(activeClip.categoryLabel)}</span>
                </div>
                <h3 className="mt-1.5 font-display text-2xl sm:text-3xl text-white text-balance">
                  {t(activeClip.title)}
                </h3>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Interactive Filmstrip Carousel */}
      <div className="w-full bg-[#0A1D3B] py-8">
        <div className="px-5 sm:px-8 lg:px-14 mb-4 flex items-center justify-between gap-4">
          <p className="text-xs uppercase tracking-[0.2em] text-[#93C5FD] font-semibold">
            {locale === "vi"
              ? `DANH SÁCH CLIP SỰ KIỆN (${groupClips.length} CLIPS)`
              : `STAGE FILMSTRIP (${groupClips.length} CLIPS)`}
          </p>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollFilmstrip(-1)}
              aria-label="Scroll filmstrip left"
              className="h-8 w-8 flex items-center justify-center border border-white/25 text-white hover:bg-white hover:text-[#0A1D3B] transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollFilmstrip(1)}
              aria-label="Scroll filmstrip right"
              className="h-8 w-8 flex items-center justify-center border border-white/25 text-white hover:bg-white hover:text-[#0A1D3B] transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div
          ref={filmstripRef}
          className="flex gap-4 overflow-x-auto snap-x snap-mandatory px-5 sm:px-8 lg:px-14 pb-2"
        >
          {groupClips.map((clip) => {
            const isSelected = clip.id === activeClip.id;
            return (
              <button
                key={clip.id}
                type="button"
                onClick={() => onSelectClip(getClipKey(clip), true)}
                className={`group shrink-0 w-[240px] sm:w-[275px] snap-start text-left border transition-all cursor-pointer overflow-hidden ${
                  isSelected
                    ? "border-[#93C5FD] bg-[#1446A0]/35 ring-1 ring-[#93C5FD]/60"
                    : "border-white/15 bg-[#071630] hover:border-[#93C5FD]/60"
                }`}
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#06142B]">
                  <img
                    src={clip.poster}
                    alt={t(clip.title)}
                    loading="lazy"
                    className={`h-full w-full object-cover ${
                      clip.posterPosition ?? "object-top"
                    } transition-transform duration-500 group-hover:scale-105`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#071630]/90 via-transparent to-transparent" />

                  <div className="absolute top-2.5 left-2.5 right-2.5 flex items-center justify-between gap-2">
                    <span className="bg-[#0A1D3B]/85 backdrop-blur-sm border border-[#93C5FD]/40 px-2 py-0.5 text-[10px] uppercase tracking-[0.14em] text-[#E0EEFF]">
                      {clip.languageLabel}
                    </span>
                    <span
                      className={`h-7 w-7 rounded-full flex items-center justify-center transition-colors ${
                        isSelected
                          ? "bg-white text-[#1446A0]"
                          : "bg-[#0A1D3B]/80 text-white group-hover:bg-white group-hover:text-[#1446A0]"
                      }`}
                    >
                      {isSelected && isPlaying ? (
                        <VoiceEqualizer active />
                      ) : (
                        <Play className="w-3 h-3 fill-current translate-x-[1px]" />
                      )}
                    </span>
                  </div>
                </div>

                <div className="p-3.5">
                  <p className="text-[10px] uppercase tracking-[0.16em] text-[#93C5FD] truncate">
                    {clip.clientOrProgram}
                  </p>
                  <p className="mt-1 text-xs sm:text-sm font-medium text-white leading-snug line-clamp-2">
                    {t(clip.title)}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
