"use client";

import React from "react";
import { motion } from "framer-motion";
import { Award, Play, Trophy } from "lucide-react";
import { AWARDS } from "@/data/mc-profile";
import { useLanguage } from "./LanguageContext";

interface AwardsActProps {
  onWatchClip: (fileId: string) => void;
}

export function AwardsAct({ onWatchClip }: AwardsActProps) {
  const { locale, t } = useLanguage();
  const flagship = AWARDS[0];
  const secondaryAwards = AWARDS.slice(1);

  return (
    <section
      id="awards"
      className="relative w-full bg-[#0A1D3B] text-white border-t border-[#1D407A]"
    >
      {/* Full-Width Section Header */}
      <div className="w-full px-5 sm:px-8 lg:px-14 pt-20 pb-12 border-b border-white/15 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div>
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.24em] text-[#93C5FD]">
            <Trophy className="w-3.5 h-3.5" />
            <span>
              {locale === "vi" ? "THÀNH TỰU VÀ DANH HIỆU" : "AWARDS AND RECOGNITION"}
            </span>
          </div>
          <h2 className="mt-3 font-display text-4xl sm:text-5xl lg:text-6xl font-semibold leading-tight text-white text-balance">
            {locale === "vi"
              ? "Dấu ấn quán quân và bảo chứng chuyên môn"
              : "Championship Pedigree and Industry Recognition"}
          </h2>
        </div>
        <p className="max-w-lg text-sm sm:text-base text-[#DCEAFE]/80">
          {locale === "vi"
            ? "Mỗi danh hiệu là một cột mốc khẳng định tư duy biên tập sắc bén, bản lĩnh song ngữ và chuẩn mực hình ảnh khi đồng hành cùng nhãn hàng."
            : "Every accolade reflects disciplined editorial craft, spontaneous bilingual fluency, and stage poise trusted by multinational brands."}
        </p>
      </div>

      {/* Flagship Champion Full-Width Feature Band */}
      <div className="relative w-full grid grid-cols-1 lg:grid-cols-12 border-b border-white/15 overflow-hidden bg-gradient-to-br from-[#0F2C63] via-[#0A1D3B] to-[#081733]">
        <motion.div
          initial={{ opacity: 0, scale: 1.03 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.85 }}
          className="lg:col-span-6 relative min-h-[420px] lg:min-h-[600px] overflow-hidden"
        >
          <img
            src={flagship.image}
            alt={t(flagship.title)}
            className="h-full w-full object-cover object-top"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[#0A1D3B]/90 hidden lg:block" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0A1D3B] via-transparent to-transparent lg:hidden" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8 }}
          className="lg:col-span-6 px-5 sm:px-10 lg:px-14 xl:px-20 py-12 lg:py-20 flex flex-col justify-center"
        >
          <div className="inline-flex items-center gap-2 self-start border border-[#93C5FD]/50 bg-[#1446A0]/45 px-3.5 py-1.5 text-[11px] uppercase tracking-[0.2em] text-[#E0EEFF]">
            <Award className="w-3.5 h-3.5 text-[#93C5FD]" />
            <span>
              {locale === "vi"
                ? `QUÁN QUÂN ${flagship.year}`
                : `${flagship.year} GRAND CHAMPION`}
            </span>
          </div>

          <h3 className="mt-5 font-display text-4xl sm:text-5xl xl:text-6xl font-semibold text-white text-balance">
            {t(flagship.title)}
          </h3>
          <p className="mt-2 text-sm uppercase tracking-[0.18em] text-[#93C5FD]">
            {t(flagship.subtitle)}
          </p>
          <p className="mt-6 text-base leading-relaxed text-[#E0EEFF]/85 max-w-xl">
            {t(flagship.description)}
          </p>

          {flagship.videoId && (
            <div className="mt-8">
              <button
                type="button"
                onClick={() => onWatchClip(flagship.videoId!)}
                className="inline-flex items-center gap-2.5 bg-white px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#0A1D3B] hover:bg-[#DBEAFE] transition-colors cursor-pointer"
              >
                <Play className="w-4 h-4 fill-current text-[#1446A0]" />
                <span>
                  {locale === "vi"
                    ? "Xem clip chung kết song ngữ"
                    : "Watch champion Tango clip"}
                </span>
              </button>
            </div>
          )}
        </motion.div>
      </div>

      {/* 3-Column Full-Width Honours Grid */}
      <div className="w-full grid grid-cols-1 lg:grid-cols-3 divide-y lg:divide-y-0 lg:divide-x divide-white/12">
        {secondaryAwards.map((award, idx) => (
          <motion.article
            key={award.id}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: idx * 0.1 }}
            className="group flex flex-col justify-between bg-gradient-to-b from-[#102A5C] via-[#0A1D3B] to-[#081733]"
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden">
              <img
                src={award.image}
                alt={t(award.title)}
                className="h-full w-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A1D3B] via-transparent to-transparent" />
              <span className="absolute top-5 left-5 border border-[#93C5FD]/50 bg-[#0A1D3B]/85 backdrop-blur-md px-3 py-1 text-[10px] uppercase tracking-[0.22em] text-[#E0EEFF]">
                {award.year}
              </span>
            </div>

            <div className="p-6 sm:p-8 lg:p-10 flex-1 flex flex-col justify-between">
              <div>
                <p className="text-[11px] uppercase tracking-[0.2em] text-[#93C5FD]">
                  {t(award.subtitle)}
                </p>
                <h3 className="mt-2 font-display text-2xl sm:text-3xl font-semibold text-white">
                  {t(award.title)}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#DCEAFE]/75">
                  {t(award.description)}
                </p>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
