"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Layers } from "lucide-react";
import {
  HOSTING_STYLES,
  PROFILE_INFO,
  type HostingStyleId,
} from "@/data/mc-profile";
import { useLanguage } from "./LanguageContext";

export function HostingStylesAct() {
  const { locale, t } = useLanguage();
  const [activeStyle, setActiveStyle] = useState<HostingStyleId>("gala");

  const currentMobileStyle =
    HOSTING_STYLES.find((s) => s.id === activeStyle) ?? HOSTING_STYLES[0];

  return (
    <section
      id="styles"
      className="relative w-full bg-white text-[#0A1D3B] border-t border-[#D6E4F5]"
    >
      {/* Full-width Editorial Header */}
      <div className="w-full px-5 sm:px-8 lg:px-14 py-16 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end border-b border-[#D6E4F5]">
        <div className="lg:col-span-7">
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.26em] text-[#1446A0] font-semibold">
            <Layers className="w-3.5 h-3.5" />
            <span>
              {locale === "vi"
                ? "PHONG CÁCH DẪN ĐA BIẾN HOÁ"
                : "VERSATILE HOSTING SPECTRUM"}
            </span>
          </div>
          <h2 className="mt-3 font-display text-4xl sm:text-5xl lg:text-6xl font-semibold leading-[1.06] text-[#0A1D3B] text-balance">
            {locale === "vi"
              ? "Không đóng khung ở một sân khấu duy nhất"
              : "Five Stage Personas, One Signature Elegance"}
          </h2>
        </div>

        <div className="lg:col-span-5">
          <p className="text-sm sm:text-base leading-relaxed text-[#33445E]">
            {t(PROFILE_INFO.hostingPhilosophy)}
          </p>
        </div>
      </div>

      {/* Desktop 100vw Expanding 5-Curtain Showcase (Tightened height & flex ratio for crisp clarity) */}
      <div className="hidden lg:flex w-full h-[66vh] min-h-[500px] max-h-[680px] divide-x divide-white/20 overflow-hidden bg-[#0A1D3B]">
        {HOSTING_STYLES.map((style) => {
          const isActive = style.id === activeStyle;
          return (
            <div
              key={style.id}
              onMouseEnter={() => setActiveStyle(style.id)}
              onClick={() => setActiveStyle(style.id)}
              className={`relative h-full overflow-hidden transition-[flex-grow] duration-700 ease-out cursor-pointer ${
                isActive ? "flex-[2.3]" : "flex-[1]"
              }`}
            >
              <img
                src={style.image}
                alt={t(style.title)}
                className={`h-full w-full object-cover object-top transition-transform duration-1000 ${
                  isActive
                    ? "scale-[1.02] brightness-95"
                    : "scale-100 brightness-55 grayscale-[25%]"
                }`}
              />
              <div
                className={`absolute inset-0 transition-opacity duration-500 ${
                  isActive
                    ? "bg-gradient-to-t from-[#0A1D3B]/95 via-[#0A1D3B]/35 to-transparent"
                    : "bg-gradient-to-t from-[#0A1D3B]/95 via-[#0A1D3B]/45 to-[#0A1D3B]/15"
                }`}
              />

              {/* Inactive vertical label (no numbers) */}
              {!isActive && (
                <div className="absolute inset-x-0 bottom-0 p-6 flex flex-col justify-end">
                  <div className="space-y-2">
                    <h3 className="font-display text-2xl text-white leading-tight">
                      {t(style.title)}
                    </h3>
                    <p className="text-[11px] uppercase tracking-[0.18em] text-[#BFDBFE]">
                      {locale === "vi" ? "Di chuột để khám phá" : "Hover to expand"}
                    </p>
                  </div>
                </div>
              )}

              {/* Expanded active content (no numbers, no Explore Projects button) */}
              {isActive && (
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4 }}
                  className="absolute inset-x-0 bottom-0 p-8 xl:p-10 flex flex-col justify-end"
                >
                  <p className="text-xs uppercase tracking-[0.24em] text-[#93C5FD]">
                    {t(style.tagline)}
                  </p>

                  <h3 className="mt-2.5 font-display text-4xl xl:text-5xl font-semibold text-white">
                    {t(style.title)}
                  </h3>

                  <p className="mt-3 max-w-2xl text-sm xl:text-base leading-relaxed text-[#E0EEFF]/90">
                    {t(style.description)}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {style.formats.map((fmt, idx) => (
                      <span
                        key={idx}
                        className="border border-[#93C5FD]/50 bg-[#0A1D3B]/75 backdrop-blur-md px-3 py-1 text-[11px] uppercase tracking-[0.14em] text-[#E0EEFF]"
                      >
                        {t(fmt)}
                      </span>
                    ))}
                    {style.toneTags.map((tag, idx) => (
                      <span
                        key={`tag-${idx}`}
                        className="border border-white/25 bg-white/15 px-3 py-1 text-[11px] text-white"
                      >
                        {t(tag)}
                      </span>
                    ))}
                  </div>
                </motion.div>
              )}
            </div>
          );
        })}
      </div>

      {/* Mobile & Tablet Edge-to-Edge Switcher (no numbers, no Explore button) */}
      <div className="lg:hidden w-full">
        <div className="flex overflow-x-auto border-b border-[#D6E4F5] bg-[#F4F8FD]">
          {HOSTING_STYLES.map((style) => {
            const isActive = style.id === activeStyle;
            return (
              <button
                key={style.id}
                type="button"
                onClick={() => setActiveStyle(style.id)}
                className={`shrink-0 px-5 py-4 text-xs uppercase tracking-[0.16em] border-r border-[#D6E4F5] transition-colors cursor-pointer ${
                  isActive
                    ? "bg-[#1446A0] text-white font-semibold"
                    : "text-[#33445E] hover:text-[#1446A0]"
                }`}
              >
                {t(style.title)}
              </button>
            );
          })}
        </div>

        <div className="relative w-full bg-[#0A1D3B] text-white">
          <div className="relative h-[360px] sm:h-[420px] w-full overflow-hidden">
            <img
              src={currentMobileStyle.image}
              alt={t(currentMobileStyle.title)}
              className="h-full w-full object-cover object-top"
            />
            <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0A1D3B] via-[#0A1D3B]/45 to-transparent" />
          </div>

          <div className="p-6 sm:p-8 bg-[#0A1D3B]">
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#93C5FD]">
              {t(currentMobileStyle.tagline)}
            </p>
            <h3 className="mt-2 font-display text-3xl text-white">
              {t(currentMobileStyle.title)}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#DCEAFE]/85">
              {t(currentMobileStyle.description)}
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {currentMobileStyle.formats.map((fmt, i) => (
                <span
                  key={i}
                  className="border border-[#93C5FD]/40 px-2.5 py-1 text-[11px] text-[#E0EEFF]"
                >
                  {t(fmt)}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Full-Width 5-Look Spectrum Strip (Unclipped Full Lineup + Natural Human Copy) */}
      <div className="w-full grid grid-cols-1 lg:grid-cols-12 bg-[#EAF3FE] text-[#0A1D3B] border-t border-[#D6E4F5] items-center">
        <div className="lg:col-span-5 px-5 sm:px-8 lg:px-14 py-10 lg:py-12">
          <p className="text-xs uppercase tracking-[0.22em] text-[#1446A0] font-semibold">
            {locale === "vi"
              ? "Biến hoá theo từng không gian sự kiện"
              : "Tailored to Every Stage"}
          </p>
          <p className="mt-3 font-display text-2xl sm:text-3xl leading-snug font-medium text-[#0A1D3B]">
            {locale === "vi"
              ? "Dịu dàng trong tà áo dài ngoại giao, chỉn chu giữa hội trường doanh nghiệp, lộng lẫy ở đêm gala và hết mình khi đứng trước hàng ngàn khán giả."
              : "Graceful in traditional áo dài, composed in corporate conferences, radiant at evening galas, and full of life on open-air stages."}
          </p>
        </div>
        <div className="lg:col-span-7 w-full bg-[#EAF3FE] flex items-end justify-center overflow-hidden">
          <img
            src="/images/editorial/style-lineup.webp"
            alt="MC Quỳnh Nhi multi-look lineup"
            className="w-full h-auto max-h-[500px] object-contain object-bottom block"
          />
        </div>
      </div>
    </section>
  );
}
