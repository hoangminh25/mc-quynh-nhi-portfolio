"use client";

import React, { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Briefcase,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Eye,
  Images,
  MapPin,
  Play,
  Sparkles,
  X,
} from "lucide-react";
import {
  FEATURED_EVENTS,
  PORTFOLIO_CATEGORIES,
  type EventCaseStudy,
  type EventCategory,
} from "@/data/mc-profile";
import { BrandLogoMarquee } from "./BrandLogoMarquee";
import { useLanguage } from "./LanguageContext";

interface PortfolioActProps {
  selectedCategory: EventCategory;
  onCategoryChange: (cat: EventCategory) => void;
  onModalVideoChange?: (active: boolean) => void;
}

export function PortfolioAct({
  selectedCategory,
  onCategoryChange,
  onModalVideoChange,
}: PortfolioActProps) {
  const { locale, t } = useLanguage();
  const [activeEvent, setActiveEvent] = useState<EventCaseStudy | null>(null);
  const [modalTab, setModalTab] = useState<"poster" | "video">("poster");
  const [activePhotoIndex, setActivePhotoIndex] = useState(0);
  const [activeVideoIndex, setActiveVideoIndex] = useState(0);

  const flagshipStories = useMemo(() => FEATURED_EVENTS.slice(0, 3), []);

  const filteredEvents = useMemo(() => {
    if (selectedCategory === "all") return FEATURED_EVENTS;
    return FEATURED_EVENTS.filter(
      (ev) =>
        ev.category === selectedCategory ||
        ev.secondaryCategories?.includes(selectedCategory)
    );
  }, [selectedCategory]);

  const closeDossier = () => {
    setActiveEvent(null);
    onModalVideoChange?.(false);
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveEvent(null);
        onModalVideoChange?.(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onModalVideoChange]);

  const hasEventVideos = (ev: EventCaseStudy) =>
    Boolean((ev.localVideos && ev.localVideos.length > 0) || ev.videoId);

  const openDossier = (
    ev: EventCaseStudy,
    defaultTab: "poster" | "video" = "poster"
  ) => {
    const showVideo = defaultTab === "video" && hasEventVideos(ev);
    setActiveEvent(ev);
    setActivePhotoIndex(0);
    setActiveVideoIndex(0);
    setModalTab(showVideo ? "video" : "poster");
    onModalVideoChange?.(showVideo);
  };

  const categoryLabelFor = (cat: EventCategory) => {
    const found = PORTFOLIO_CATEGORIES.find((c) => c.id === cat);
    return found ? t(found.label) : cat;
  };

  const modalPhotos = useMemo(() => {
    if (!activeEvent) return [];
    if (activeEvent.gallery && activeEvent.gallery.length > 0) {
      return activeEvent.gallery;
    }
    return [activeEvent.posterImage || activeEvent.cover];
  }, [activeEvent]);

  const activeLocalVideos = activeEvent?.localVideos ?? [];
  const activeVideoCount =
    activeLocalVideos.length > 0
      ? activeLocalVideos.length
      : activeEvent?.videoId
      ? 1
      : 0;

  return (
    <section
      id="portfolio"
      className="relative w-full bg-white text-[#0A1D3B] border-t border-[#D6E4F5]"
    >
      {/* Full-Width Brand Logo Marquee */}
      <BrandLogoMarquee />

      {/* Section Intro */}
      <div className="w-full px-5 sm:px-8 lg:px-14 py-16 lg:py-20 border-b border-[#D6E4F5] flex flex-col lg:flex-row lg:items-end justify-between gap-6 bg-white">
        <div>
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.26em] text-[#1446A0] font-semibold">
            <Briefcase className="w-3.5 h-3.5" />
            <span>
              {locale === "vi"
                ? "CÂU CHUYỆN SÂN KHẤU VÀ DỰ ÁN TIÊU BIỂU"
                : "FLAGSHIP STORIES AND EVENT PORTFOLIO"}
            </span>
          </div>
          <h2 className="mt-3 font-display text-4xl sm:text-5xl lg:text-6xl font-semibold text-[#0A1D3B] text-balance leading-[1.08]">
            {locale === "vi"
              ? "Từ thảm đỏ ngoại giao đến sân khấu tập đoàn quốc tế"
              : "From Diplomatic Receptions to Global Enterprise Mainstages"}
          </h2>
        </div>

        <p className="max-w-lg text-sm sm:text-base text-[#33445E] leading-relaxed">
          {locale === "vi"
            ? "Chọn từng sự kiện bên dưới để xem đầy đủ hình ảnh thực tế và phát video sân khấu ngay trên trang."
            : "Select any project below to browse full event photography and watch stage highlights directly on the page."}
        </p>
      </div>

      {/* 3 Full-Width Alternating Flagship Story Strips */}
      <div className="w-full divide-y divide-[#D6E4F5] border-b border-[#D6E4F5]">
        {flagshipStories.map((story, idx) => {
          const reverseOnDesktop = idx % 2 === 1;
          return (
            <motion.article
              key={story.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7 }}
              className={`w-full grid grid-cols-1 lg:grid-cols-12 ${
                idx % 2 === 1 ? "bg-[#F4F8FD]" : "bg-white"
              }`}
            >
              <div
                className={`lg:col-span-7 relative ${
                  story.coverFit === "contain"
                    ? "h-[460px] sm:h-[540px] lg:h-[560px]"
                    : "min-h-[300px] sm:h-[420px] lg:h-[480px]"
                } overflow-hidden bg-[#0A1D3B] ${
                  reverseOnDesktop ? "lg:order-2" : "lg:order-1"
                }`}
              >
                {story.coverFit === "contain" && (
                  <>
                    <img
                      src={story.cover}
                      alt=""
                      aria-hidden="true"
                      className="absolute inset-0 h-full w-full object-cover blur-2xl scale-110 opacity-50"
                    />
                    <div
                      className="absolute inset-0 bg-[#0A1D3B]/35"
                      aria-hidden="true"
                    />
                  </>
                )}
                <img
                  src={story.cover}
                  alt={t(story.title)}
                  className={
                    story.coverFit === "contain"
                      ? "relative z-10 h-full w-full object-contain hover:scale-[1.02] transition-transform duration-700"
                      : `h-full w-full object-cover ${
                          story.coverPosition ?? "object-top"
                        } hover:scale-103 transition-transform duration-700`
                  }
                />
                <span className="absolute z-20 top-5 left-5 bg-[#0A1D3B]/90 backdrop-blur-md border border-[#93C5FD]/50 px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-[#E0EEFF]">
                  {story.languageBadge}
                </span>
              </div>

              <div
                className={`lg:col-span-5 px-5 sm:px-10 lg:px-14 py-10 lg:py-14 flex flex-col justify-center ${
                  reverseOnDesktop ? "lg:order-1" : "lg:order-2"
                }`}
              >
                <div className="flex items-center gap-3 text-xs uppercase tracking-[0.22em] text-[#1446A0] font-semibold">
                  <span>{locale === "vi" ? "DỰ ÁN NỔI BẬT" : "FLAGSHIP STORY"}</span>
                  <span className="h-3 w-px bg-[#BFDBFE]" aria-hidden="true" />
                  <span>{story.dateOrYear}</span>
                </div>

                <h3 className="mt-3 font-display text-3xl sm:text-4xl font-semibold text-[#0A1D3B] leading-tight text-balance">
                  {t(story.title)}
                </h3>

                <p className="mt-2 text-xs uppercase tracking-[0.16em] text-[#647896]">
                  {story.client}
                </p>

                <p className="mt-5 text-sm sm:text-base leading-relaxed text-[#33445E]">
                  {t(story.summary)}
                </p>

                <div className="mt-7 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => openDossier(story, "poster")}
                    className="inline-flex items-center gap-2 bg-[#1446A0] px-5 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-white hover:bg-[#0A1D3B] transition-colors cursor-pointer"
                  >
                    <Eye className="w-4 h-4" />
                    <span>
                      {locale === "vi"
                        ? "Xem chi tiết sự kiện"
                        : "View event gallery"}
                    </span>
                  </button>

                  {hasEventVideos(story) && (
                    <button
                      type="button"
                      onClick={() => openDossier(story, "video")}
                      className="inline-flex items-center gap-2 border border-[#1446A0] px-5 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#1446A0] hover:bg-[#EFF6FF] transition-colors cursor-pointer"
                    >
                      <Play className="w-4 h-4" />
                      <span>
                        {locale === "vi" ? "Xem video clip" : "Watch live video"}
                      </span>
                    </button>
                  )}
                </div>
              </div>
            </motion.article>
          );
        })}
      </div>

      {/* Filterable Full-Width Event Portfolio Wall */}
      <div className="w-full bg-[#F4F8FD] text-[#0A1D3B]">
        <div className="w-full border-b border-[#D6E4F5] bg-white overflow-x-auto">
          <div className="flex flex-nowrap w-full min-w-max divide-x divide-[#D6E4F5]">
            {PORTFOLIO_CATEGORIES.map((cat) => {
              const isActive = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => onCategoryChange(cat.id)}
                  className={`flex-1 shrink-0 whitespace-nowrap px-3.5 xl:px-4 py-4 text-[10px] xl:text-[11px] uppercase tracking-[0.06em] xl:tracking-[0.09em] text-center transition-colors cursor-pointer ${
                    isActive
                      ? "bg-[#1446A0] text-white font-semibold"
                      : "bg-white text-[#33445E] hover:bg-[#EFF6FF] hover:text-[#1446A0]"
                  }`}
                >
                  {t(cat.label)}
                </button>
              );
            })}
          </div>
        </div>

        {/* Edge-to-Edge Hairline Tile Grid */}
        <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-[#D6E4F5]">
          {filteredEvents.map((ev) => {
            const photoCount = ev.gallery?.length ?? 0;
            const localVidCount = ev.localVideos?.length ?? 0;
            const showVideoBadge = localVidCount > 0 || Boolean(ev.videoId);

            return (
              <button
                key={ev.id}
                type="button"
                onClick={() => openDossier(ev, "poster")}
                className="group relative aspect-[4/3] w-full overflow-hidden bg-[#0A1D3B] text-left focus:outline-none cursor-pointer"
              >
                {ev.coverFit === "contain" && (
                  <img
                    src={ev.cover}
                    alt=""
                    aria-hidden="true"
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover blur-xl scale-110 opacity-50"
                  />
                )}
                <img
                  src={ev.cover}
                  alt={t(ev.title)}
                  loading="lazy"
                  className={
                    ev.coverFit === "contain"
                      ? "relative z-10 h-full w-full object-contain transition-transform duration-700 group-hover:scale-105"
                      : `h-full w-full object-cover ${
                          ev.coverPosition ?? "object-top"
                        } transition-transform duration-700 group-hover:scale-105`
                  }
                />
                <div className="absolute z-20 inset-0 bg-gradient-to-t from-[#0A1D3B]/95 via-[#0A1D3B]/25 to-transparent opacity-90 group-hover:opacity-95 transition-opacity" />

                {/* Top badges */}
                <div className="absolute z-20 top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
                  <span className="border border-[#93C5FD]/50 bg-[#0A1D3B]/85 backdrop-blur-md px-2.5 py-1 text-[10px] uppercase tracking-[0.16em] text-[#E0EEFF]">
                    {ev.languageBadge}
                  </span>

                  <div className="flex items-center gap-1.5">
                    {photoCount > 1 && (
                      <span className="inline-flex items-center gap-1 bg-[#0A1D3B]/85 border border-white/25 px-2 py-1 text-[10px] tracking-[0.08em] text-[#E0EEFF]">
                        <Images className="w-2.5 h-2.5" />
                        <span>{photoCount}</span>
                      </span>
                    )}
                    {showVideoBadge && (
                      <span className="inline-flex items-center gap-1 bg-[#2563EB] px-2.5 py-1 text-[10px] uppercase tracking-[0.12em] text-white">
                        <Play className="w-2.5 h-2.5 fill-current" />
                        <span>
                          {localVidCount > 1 ? `${localVidCount} Clips` : "Video"}
                        </span>
                      </span>
                    )}
                  </div>
                </div>

                {/* Bottom caption */}
                <div className="absolute z-20 inset-x-0 bottom-0 p-5">
                  <p className="text-[10px] uppercase tracking-[0.16em] text-[#93C5FD] truncate">
                    {ev.client}
                  </p>
                  <h3 className="mt-1 font-display text-xl sm:text-2xl text-white leading-snug line-clamp-2 text-balance">
                    {t(ev.title)}
                  </h3>
                  <div className="mt-3 text-[11px] uppercase tracking-[0.16em] text-[#BFDBFE] group-hover:text-white">
                    <span>
                      {locale === "vi" ? "Xem chi tiết" : "Open gallery"}
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Case Study Dossier Modal */}
      <AnimatePresence>
        {activeEvent && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#0A1D3B]/85 backdrop-blur-xl flex items-center justify-center p-0 sm:p-6"
            onClick={closeDossier}
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-6xl h-full sm:h-[90vh] bg-white border border-[#BFDBFE] text-[#0A1D3B] grid grid-cols-1 lg:grid-cols-12 overflow-hidden shadow-2xl"
            >
              {/* Left: Event Gallery Carousel OR Local/Drive Video Player */}
              <div className="lg:col-span-7 bg-[#071630] flex flex-col h-[54vh] lg:h-full overflow-hidden border-b lg:border-b-0 lg:border-r border-[#D6E4F5]">
                <div className="flex items-center justify-between px-4 py-3 border-b border-white/15 bg-[#0A1D3B]">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setModalTab("poster");
                        onModalVideoChange?.(false);
                      }}
                      className={`px-3.5 py-1.5 text-[11px] uppercase tracking-[0.16em] border cursor-pointer ${
                        modalTab === "poster"
                          ? "border-white bg-white text-[#0A1D3B] font-semibold"
                          : "border-white/25 text-white/80 hover:text-white"
                      }`}
                    >
                      {locale === "vi"
                        ? `Hình ảnh (${modalPhotos.length})`
                        : `Photos (${modalPhotos.length})`}
                    </button>

                    {hasEventVideos(activeEvent) && (
                      <button
                        type="button"
                        onClick={() => {
                          setModalTab("video");
                          onModalVideoChange?.(true);
                        }}
                        className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 text-[11px] uppercase tracking-[0.16em] border cursor-pointer ${
                          modalTab === "video"
                            ? "border-white bg-white text-[#0A1D3B] font-semibold"
                            : "border-white/25 text-white/80 hover:text-white"
                        }`}
                      >
                        <Play className="w-3 h-3 fill-current" />
                        <span>
                          {locale === "vi"
                            ? `Video clip (${activeVideoCount})`
                            : `Video (${activeVideoCount})`}
                        </span>
                      </button>
                    )}
                  </div>

                  {modalTab === "poster" && modalPhotos.length > 1 && (
                    <span className="text-xs text-[#93C5FD] font-medium">
                      {activePhotoIndex + 1} / {modalPhotos.length}
                    </span>
                  )}
                </div>

                <div className="flex-1 overflow-hidden flex flex-col justify-between p-3 sm:p-4 gap-3">
                  {modalTab === "video" && hasEventVideos(activeEvent) ? (
                    <div className="flex-1 flex flex-col justify-center gap-3 overflow-y-auto">
                      {activeLocalVideos.length > 0 ? (
                        <>
                          <div className="w-full flex-1 min-h-[260px] flex items-center justify-center bg-[#030A18] border border-white/15 overflow-hidden">
                            <video
                              key={activeLocalVideos[activeVideoIndex]?.src}
                              src={activeLocalVideos[activeVideoIndex]?.src}
                              poster={
                                activeLocalVideos[activeVideoIndex]?.poster ??
                                activeEvent.cover
                              }
                              controls
                              playsInline
                              preload="metadata"
                              className="max-h-[48vh] lg:max-h-[64vh] w-full object-contain bg-[#030A18]"
                            />
                          </div>

                          {activeLocalVideos.length > 1 && (
                            <div className="flex flex-wrap gap-2">
                              {activeLocalVideos.map((vid, vIdx) => (
                                <button
                                  key={vid.id}
                                  type="button"
                                  onClick={() => setActiveVideoIndex(vIdx)}
                                  className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs border transition-colors cursor-pointer ${
                                    activeVideoIndex === vIdx
                                      ? "bg-white text-[#0A1D3B] border-white font-semibold"
                                      : "bg-[#0A1D3B] text-[#DCEAFE] border-white/25 hover:border-[#93C5FD]"
                                  }`}
                                >
                                  <Play className="w-3 h-3 fill-current" />
                                  <span>{t(vid.title)}</span>
                                </button>
                              ))}
                            </div>
                          )}
                        </>
                      ) : activeEvent.videoId ? (
                        <div className="w-full aspect-video border border-white/15 bg-black">
                          <iframe
                            src={`https://drive.google.com/file/d/${activeEvent.videoId}/preview`}
                            title={t(activeEvent.title)}
                            allow="autoplay; fullscreen"
                            className="h-full w-full"
                          />
                        </div>
                      ) : null}
                    </div>
                  ) : (
                    <>
                      {/* Main image stage */}
                      <div className="relative flex-1 min-h-0 flex items-center justify-center bg-[#041024]">
                        <img
                          src={modalPhotos[activePhotoIndex]}
                          alt={t(activeEvent.title)}
                          className="max-h-full w-auto max-w-full object-contain shadow-2xl"
                        />

                        {modalPhotos.length > 1 && (
                          <>
                            <button
                              type="button"
                              onClick={() =>
                                setActivePhotoIndex(
                                  (prev) =>
                                    (prev - 1 + modalPhotos.length) %
                                    modalPhotos.length
                                )
                              }
                              aria-label="Previous photo"
                              className="absolute left-2 sm:left-3 top-1/2 -translate-y-1/2 h-9 w-9 rounded-full bg-[#0A1D3B]/80 border border-white/30 text-white flex items-center justify-center hover:bg-white hover:text-[#0A1D3B] transition-colors cursor-pointer"
                            >
                              <ChevronLeft className="w-4 h-4" />
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                setActivePhotoIndex(
                                  (prev) => (prev + 1) % modalPhotos.length
                                )
                              }
                              aria-label="Next photo"
                              className="absolute right-2 sm:right-3 top-1/2 -translate-y-1/2 h-9 w-9 rounded-full bg-[#0A1D3B]/80 border border-white/30 text-white flex items-center justify-center hover:bg-white hover:text-[#0A1D3B] transition-colors cursor-pointer"
                            >
                              <ChevronRight className="w-4 h-4" />
                            </button>
                          </>
                        )}
                      </div>

                      {/* Thumbnail strip when event has multiple photos */}
                      {modalPhotos.length > 1 && (
                        <div className="flex gap-2 overflow-x-auto pb-1 pt-1 border-t border-white/15">
                          {modalPhotos.map((src, idx) => {
                            const selected = idx === activePhotoIndex;
                            return (
                              <button
                                key={src}
                                type="button"
                                onClick={() => setActivePhotoIndex(idx)}
                                className={`shrink-0 h-14 w-20 overflow-hidden border transition-all cursor-pointer ${
                                  selected
                                    ? "border-white ring-2 ring-[#93C5FD]"
                                    : "border-white/25 opacity-70 hover:opacity-100"
                                }`}
                              >
                                <img
                                  src={src}
                                  alt=""
                                  loading="lazy"
                                  className="h-full w-full object-cover object-[50%_20%]"
                                />
                              </button>
                            );
                          })}
                        </div>
                      )}
                    </>
                  )}
                </div>
              </div>

              {/* Right: Editorial Event Details */}
              <div className="lg:col-span-5 p-6 sm:p-8 lg:p-10 flex flex-col justify-between overflow-y-auto bg-white">
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex flex-wrap gap-2">
                      <span className="border border-[#BFDBFE] bg-[#EFF6FF] px-3 py-1 text-[10px] uppercase tracking-[0.18em] text-[#1446A0] font-semibold">
                        {categoryLabelFor(activeEvent.category)}
                      </span>
                      {activeEvent.secondaryCategories?.map((subCat) => (
                        <span
                          key={subCat}
                          className="border border-[#D6E4F5] bg-white px-3 py-1 text-[10px] uppercase tracking-[0.18em] text-[#33445E]"
                        >
                          {categoryLabelFor(subCat)}
                        </span>
                      ))}
                    </div>
                    <button
                      type="button"
                      onClick={closeDossier}
                      aria-label="Close modal"
                      className="p-2 border border-[#D6E4F5] text-[#33445E] hover:text-[#1446A0] hover:border-[#1446A0] cursor-pointer shrink-0"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  <h3 className="mt-5 font-display text-3xl sm:text-4xl font-semibold leading-tight text-[#0A1D3B] text-balance">
                    {t(activeEvent.title)}
                  </h3>

                  <p className="mt-2 text-xs uppercase tracking-[0.16em] text-[#1446A0] font-semibold">
                    {activeEvent.client}
                  </p>

                  <div className="mt-6 space-y-3 border-y border-[#D6E4F5] py-5 text-sm text-[#33445E]">
                    <div className="flex items-center gap-2.5">
                      <Calendar className="w-4 h-4 text-[#1446A0] shrink-0" />
                      <span>{activeEvent.dateOrYear}</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <MapPin className="w-4 h-4 text-[#1446A0] shrink-0" />
                      <span>{t(activeEvent.venueOrContext)}</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <Sparkles className="w-4 h-4 text-[#1446A0] shrink-0" />
                      <span>{activeEvent.languageBadge}</span>
                    </div>
                  </div>

                  <p className="mt-6 text-sm sm:text-base leading-relaxed text-[#33445E]">
                    {t(activeEvent.summary)}
                  </p>
                </div>

                {hasEventVideos(activeEvent) && (
                  <div className="mt-8 pt-6 border-t border-[#D6E4F5]">
                    <button
                      type="button"
                      onClick={() => {
                        const nextTab = modalTab === "video" ? "poster" : "video";
                        setModalTab(nextTab);
                        onModalVideoChange?.(nextTab === "video");
                      }}
                      className="w-full inline-flex items-center justify-center gap-2 bg-[#1446A0] py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-white hover:bg-[#0A1D3B] transition-colors cursor-pointer"
                    >
                      {modalTab === "video" ? (
                        <>
                          <Eye className="w-4 h-4" />
                          <span>
                            {locale === "vi"
                              ? "Xem hình ảnh sự kiện"
                              : "View event photos"}
                          </span>
                        </>
                      ) : (
                        <>
                          <Play className="w-4 h-4 fill-current" />
                          <span>
                            {locale === "vi"
                              ? "Phát video thực tế"
                              : "Play live video"}
                          </span>
                        </>
                      )}
                    </button>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
