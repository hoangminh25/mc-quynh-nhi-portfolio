"use client";

import React, { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Briefcase,
  Calendar,
  Eye,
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
}

export function PortfolioAct({
  selectedCategory,
  onCategoryChange,
}: PortfolioActProps) {
  const { locale, t } = useLanguage();
  const [activeEvent, setActiveEvent] = useState<EventCaseStudy | null>(null);
  const [modalTab, setModalTab] = useState<"poster" | "video">("poster");

  const flagshipStories = useMemo(() => FEATURED_EVENTS.slice(0, 3), []);

  const filteredEvents = useMemo(() => {
    if (selectedCategory === "all") return FEATURED_EVENTS;
    return FEATURED_EVENTS.filter((ev) => ev.category === selectedCategory);
  }, [selectedCategory]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveEvent(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const openDossier = (
    ev: EventCaseStudy,
    defaultTab: "poster" | "video" = "poster"
  ) => {
    setActiveEvent(ev);
    setModalTab(defaultTab === "video" && ev.videoId ? "video" : "poster");
  };

  const categoryLabelFor = (cat: EventCategory) => {
    const found = PORTFOLIO_CATEGORIES.find((c) => c.id === cat);
    return found ? t(found.label) : cat;
  };

  return (
    <section
      id="portfolio"
      className="relative w-full bg-white text-[#0A1D3B] border-t border-[#D6E4F5]"
    >
      {/* 1. Full-Width SVG Brand Logo Marquee */}
      <BrandLogoMarquee />

      {/* 2. Section Intro + 3 Full-Bleed Alternating Flagship Stories */}
      <div className="w-full px-5 sm:px-8 lg:px-14 py-16 lg:py-20 border-b border-[#D6E4F5] flex flex-col lg:flex-row lg:items-end justify-between gap-6 bg-white">
        <div>
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.26em] text-[#1446A0] font-semibold">
            <Briefcase className="w-3.5 h-3.5" />
            <span>
              {locale === "vi"
                ? "CÂU CHUYỆN SÂN KHẤU & DỰ ÁN TIÊU BIỂU"
                : "FLAGSHIP STORIES & EVENT PORTFOLIO"}
            </span>
          </div>
          <h2 className="mt-3 font-display text-4xl sm:text-5xl lg:text-6xl font-semibold text-[#0A1D3B]">
            {locale === "vi"
              ? "Từ Thảm Đỏ Ngoại Giao Đến Sân Khấu Tập Đoàn Toàn Cầu"
              : "From Bilateral Diplomacy to Global Enterprise Mainstages"}
          </h2>
        </div>

        <p className="max-w-lg text-sm sm:text-base text-[#33445E]">
          {locale === "vi"
            ? "Chạm vào bất kỳ sự kiện nào để xem bộ ảnh sân khấu chi tiết và phát video dẫn thực tế ngay trên trang."
            : "Select any project to view full stage photography and stream live stage footage directly."}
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
                className={`lg:col-span-7 relative min-h-[300px] sm:h-[420px] lg:h-[480px] overflow-hidden bg-[#0A1D3B] ${
                  reverseOnDesktop ? "lg:order-2" : "lg:order-1"
                }`}
              >
                <img
                  src={story.cover}
                  alt={t(story.title)}
                  className={`h-full w-full object-cover ${
                    story.coverPosition ?? "object-top"
                  } hover:scale-103 transition-transform duration-700`}
                />
                <span className="absolute top-5 left-5 bg-[#0A1D3B]/90 backdrop-blur-md border border-[#93C5FD]/50 px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-[#E0EEFF]">
                  {story.languageBadge}
                </span>
              </div>

              <div
                className={`lg:col-span-5 px-5 sm:px-10 lg:px-14 py-10 lg:py-14 flex flex-col justify-center ${
                  reverseOnDesktop ? "lg:order-1" : "lg:order-2"
                }`}
              >
                <div className="flex items-center gap-3 text-xs uppercase tracking-[0.22em] text-[#1446A0] font-semibold">
                  <span>FLAGSHIP STORY</span>
                  <span className="text-[#94A3B8]">•</span>
                  <span>{story.dateOrYear}</span>
                </div>

                <h3 className="mt-3 font-display text-3xl sm:text-4xl font-semibold text-[#0A1D3B] leading-tight">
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
                        ? "Xem Chi Tiết Sự Kiện"
                        : "View Event Gallery"}
                    </span>
                  </button>

                  {story.videoId && (
                    <button
                      type="button"
                      onClick={() => openDossier(story, "video")}
                      className="inline-flex items-center gap-2 border border-[#1446A0] px-5 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#1446A0] hover:bg-[#EFF6FF] transition-colors cursor-pointer"
                    >
                      <Play className="w-4 h-4" />
                      <span>
                        {locale === "vi" ? "Xem Video Clip" : "Watch Live Video"}
                      </span>
                    </button>
                  )}
                </div>
              </div>
            </motion.article>
          );
        })}
      </div>

      {/* 3. Filterable Full-Width 28-Event Edge-to-Edge Portfolio Wall */}
      <div className="w-full bg-[#F4F8FD] text-[#0A1D3B]">
        {/* Category Filter Bar */}
        <div className="w-full px-5 sm:px-8 lg:px-14 py-6 border-b border-[#D6E4F5] flex flex-col lg:flex-row lg:items-center justify-between gap-4 bg-[#F4F8FD]">
          <div>
            <p className="text-xs uppercase tracking-[0.22em] text-[#1446A0] font-semibold">
              {locale === "vi"
                ? `KHO DỰ ÁN THỰC TẾ (${filteredEvents.length} SỰ KIỆN)`
                : `EVENT ARCHIVE (${filteredEvents.length} PROJECTS)`}
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {PORTFOLIO_CATEGORIES.map((cat) => {
              const isActive = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => onCategoryChange(cat.id)}
                  className={`px-3.5 py-2 text-[11px] uppercase tracking-[0.16em] border transition-colors cursor-pointer ${
                    isActive
                      ? "border-[#1446A0] bg-[#1446A0] text-white font-semibold"
                      : "border-[#BFDBFE] bg-white text-[#33445E] hover:border-[#1446A0] hover:text-[#1446A0]"
                  }`}
                >
                  {t(cat.label)}
                </button>
              );
            })}
          </div>
        </div>

        {/* Edge-to-Edge Hairline Tile Grid (gap-px) */}
        <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-[#D6E4F5]">
          {filteredEvents.map((ev) => (
            <button
              key={ev.id}
              type="button"
              onClick={() => openDossier(ev, "poster")}
              className="group relative aspect-[4/3] w-full overflow-hidden bg-[#0A1D3B] text-left focus:outline-none cursor-pointer"
            >
              <img
                src={ev.cover}
                alt={t(ev.title)}
                loading="lazy"
                className={`h-full w-full object-cover ${
                  ev.coverPosition ?? "object-top"
                } transition-transform duration-700 group-hover:scale-105`}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A1D3B]/95 via-[#0A1D3B]/25 to-transparent opacity-90 group-hover:opacity-95 transition-opacity" />

              {/* Top badges */}
              <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
                <span className="border border-[#93C5FD]/50 bg-[#0A1D3B]/85 backdrop-blur-md px-2.5 py-1 text-[10px] uppercase tracking-[0.16em] text-[#E0EEFF]">
                  {ev.languageBadge}
                </span>
                {ev.videoId && (
                  <span className="inline-flex items-center gap-1 bg-[#2563EB] px-2.5 py-1 text-[10px] uppercase tracking-[0.14em] text-white">
                    <Play className="w-2.5 h-2.5 fill-current" />
                    Video
                  </span>
                )}
              </div>

              {/* Bottom caption */}
              <div className="absolute inset-x-0 bottom-0 p-5">
                <p className="text-[10px] uppercase tracking-[0.18em] text-[#93C5FD]">
                  {ev.client}
                </p>
                <h3 className="mt-1 font-display text-xl sm:text-2xl text-white leading-snug line-clamp-2">
                  {t(ev.title)}
                </h3>
                <div className="mt-3 flex items-center gap-1.5 text-[11px] uppercase tracking-[0.18em] text-[#BFDBFE] group-hover:text-white">
                  <span>
                    {locale === "vi" ? "Xem chi tiết" : "Open Case Study"}
                  </span>
                  <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Case Study Dossier Modal (White & Royal Blue, No PDF/Drive links) */}
      <AnimatePresence>
        {activeEvent && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#0A1D3B]/80 backdrop-blur-xl flex items-center justify-center p-0 sm:p-6"
            onClick={() => setActiveEvent(null)}
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-6xl h-full sm:h-[90vh] bg-white border border-[#BFDBFE] text-[#0A1D3B] grid grid-cols-1 lg:grid-cols-12 overflow-hidden shadow-2xl"
            >
              {/* Left: Event Gallery OR Embedded Video Player */}
              <div className="lg:col-span-7 bg-[#071630] flex flex-col h-[52vh] lg:h-full overflow-hidden border-b lg:border-b-0 lg:border-r border-[#D6E4F5]">
                <div className="flex items-center justify-between px-4 py-3 border-b border-white/15 bg-[#0A1D3B]">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setModalTab("poster")}
                      className={`px-3.5 py-1.5 text-[11px] uppercase tracking-[0.16em] border cursor-pointer ${
                        modalTab === "poster"
                          ? "border-white bg-white text-[#0A1D3B] font-semibold"
                          : "border-white/25 text-white/80 hover:text-white"
                      }`}
                    >
                      {locale === "vi" ? "Hình Ảnh Sự Kiện" : "Event Highlights"}
                    </button>

                    {activeEvent.videoId && (
                      <button
                        type="button"
                        onClick={() => setModalTab("video")}
                        className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 text-[11px] uppercase tracking-[0.16em] border cursor-pointer ${
                          modalTab === "video"
                            ? "border-white bg-white text-[#0A1D3B] font-semibold"
                            : "border-white/25 text-white/80 hover:text-white"
                        }`}
                      >
                        <Play className="w-3 h-3 fill-current" />
                        <span>
                          {locale === "vi" ? "Video Sân Khấu" : "Live Video"}
                        </span>
                      </button>
                    )}
                  </div>
                </div>

                <div className="flex-1 overflow-y-auto flex items-center justify-center p-3 sm:p-5">
                  {modalTab === "video" && activeEvent.videoId ? (
                    <div className="w-full aspect-video border border-white/15 bg-black">
                      <iframe
                        src={`https://drive.google.com/file/d/${activeEvent.videoId}/preview`}
                        title={t(activeEvent.title)}
                        allow="autoplay; fullscreen"
                        className="h-full w-full"
                      />
                    </div>
                  ) : (
                    <img
                      src={activeEvent.posterImage}
                      alt={t(activeEvent.title)}
                      className="max-h-full w-auto max-w-full object-contain shadow-2xl"
                    />
                  )}
                </div>
              </div>

              {/* Right: Clean White Editorial Details */}
              <div className="lg:col-span-5 p-6 sm:p-8 lg:p-10 flex flex-col justify-between overflow-y-auto bg-white">
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <span className="border border-[#BFDBFE] bg-[#EFF6FF] px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-[#1446A0] font-semibold">
                      {categoryLabelFor(activeEvent.category)}
                    </span>
                    <button
                      type="button"
                      onClick={() => setActiveEvent(null)}
                      aria-label="Close modal"
                      className="p-2 border border-[#D6E4F5] text-[#33445E] hover:text-[#1446A0] hover:border-[#1446A0] cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  <h3 className="mt-5 font-display text-3xl sm:text-4xl font-semibold leading-tight text-[#0A1D3B]">
                    {t(activeEvent.title)}
                  </h3>

                  <p className="mt-2 text-xs uppercase tracking-[0.18em] text-[#1446A0] font-semibold">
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

                {activeEvent.videoId && (
                  <div className="mt-8 pt-6 border-t border-[#D6E4F5]">
                    <button
                      type="button"
                      onClick={() =>
                        setModalTab((prev) =>
                          prev === "video" ? "poster" : "video"
                        )
                      }
                      className="w-full inline-flex items-center justify-center gap-2 bg-[#1446A0] py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-white hover:bg-[#0A1D3B] transition-colors cursor-pointer"
                    >
                      {modalTab === "video" ? (
                        <>
                          <Eye className="w-4 h-4" />
                          <span>
                            {locale === "vi"
                              ? "Xem Hình Ảnh Sự Kiện"
                              : "View Event Photos"}
                          </span>
                        </>
                      ) : (
                        <>
                          <Play className="w-4 h-4 fill-current" />
                          <span>
                            {locale === "vi"
                              ? "Phát Video Thực Tế"
                              : "Play Live Video"}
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
