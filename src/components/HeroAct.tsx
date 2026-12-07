"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowDownRight, Play, Sparkles } from "lucide-react";
import { PROFILE_INFO } from "@/data/mc-profile";
import { useLanguage } from "./LanguageContext";

function AnimatedCounter({
  value,
  prefix = "",
  suffix = "",
}: {
  value: number;
  prefix?: string;
  suffix?: string;
}) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true });
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    if (!inView) return;
    let frame = 0;
    const totalFrames = 28;
    const timer = setInterval(() => {
      frame += 1;
      const progress = Math.min(1, frame / totalFrames);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(eased * value));
      if (frame >= totalFrames) {
        clearInterval(timer);
      }
    }, 28);
    return () => clearInterval(timer);
  }, [inView, value]);

  return (
    <span ref={ref}>
      {prefix && display < 10 ? prefix : ""}
      {display}
      {suffix}
    </span>
  );
}

export function HeroAct() {
  const { locale, t } = useLanguage();

  return (
    <section
      id="hero"
      className="relative w-full min-h-screen flex flex-col justify-between overflow-hidden bg-gradient-to-br from-[#FFFFFF] via-[#F4F8FD] to-[#E6F1FE] text-[#0A1D3B] pt-24"
    >
      {/* Soft luminous atmospheric sky-blue washes */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -left-24 top-20 h-[420px] w-[420px] rounded-full bg-[#93C5FD]/20 blur-[110px]" />
        <div className="hidden lg:block absolute right-[6%] top-[10%] h-[540px] w-[540px] rounded-full bg-[#60A5FA]/22 blur-[120px]" />
      </div>

      {/* Edge-to-edge split hero body */}
      <div className="relative z-10 w-full flex-1 grid grid-cols-1 lg:grid-cols-12 items-center">
        {/* Left: Editorial Headline & Storytelling CTAs */}
        <div className="lg:col-span-7 px-5 sm:px-8 lg:pl-14 lg:pr-8 py-10 lg:py-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="inline-flex items-center gap-2.5 border border-[#BFDBFE] bg-white/90 backdrop-blur-md px-3.5 py-1.5 text-[11px] uppercase tracking-[0.26em] text-[#1446A0] shadow-xs"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#1446A0] animate-pulse" />
            <span>
              {locale === "vi"
                ? "OFFICIAL PORTFOLIO · LUXURY BILINGUAL MC (VI / EN)"
                : "OFFICIAL PORTFOLIO · LUXURY BILINGUAL MC (VI / EN)"}
            </span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.12 }}
            className="mt-7"
          >
            <p className="font-display italic text-2xl sm:text-3xl lg:text-4xl text-[#1446A0] tracking-wide">
              {locale === "vi" ? "MC Song Ngữ" : "Bilingual Event Host"}
            </p>
            <h1 className="font-display text-5xl sm:text-7xl xl:text-[5.5rem] font-semibold leading-[0.94] tracking-tight text-[#0A1D3B] mt-2">
              QUỲNH NHI
            </h1>
          </motion.div>

          <motion.blockquote
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.24 }}
            className="mt-6 max-w-2xl border-l-2 border-[#1446A0] pl-5 font-display italic text-xl sm:text-2xl lg:text-[1.7rem] leading-snug text-[#1E3A6D]"
          >
            {t(PROFILE_INFO.philosophyQuote)}
          </motion.blockquote>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.32 }}
            className="mt-5 max-w-xl text-sm sm:text-base leading-relaxed text-[#33445E]"
          >
            {locale === "vi"
              ? "Quán Quân MC Skill Hub 2026 & Giải thưởng EMC Luxury Bilingual MC. Đồng hành cùng HSBC, 3M, LG, Lenovo, Intel, VNPT, FPT và các chương trình đối ngoại cấp Nhà nước tại TP.HCM & toàn quốc."
              : "Champion of MC Skill Hub 2026 & EMC Luxury Bilingual MC Award. Trusted by HSBC, 3M, LG, Lenovo, Intel, VNPT, FPT, and bilateral diplomatic ceremonies across Vietnam."}
          </motion.p>

          {/* Clean Storytelling Action Buttons (Showreel + Portfolio only) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.4 }}
            className="mt-8 flex flex-wrap items-center gap-3.5"
          >
            <a
              href="#showreel"
              className="inline-flex items-center gap-2.5 bg-[#1446A0] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-white hover:bg-[#0A1D3B] transition-colors shadow-[0_10px_24px_rgba(20,70,160,0.22)]"
            >
              <Play className="w-4 h-4 fill-current" />
              <span>
                {locale === "vi" ? "Xem Showreel Thực Tế" : "Watch Live Showreel"}
              </span>
            </a>

            <a
              href="#portfolio"
              className="inline-flex items-center gap-2.5 border border-[#1446A0] bg-white/85 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#1446A0] hover:bg-[#EFF6FF] transition-colors"
            >
              <Sparkles className="w-4 h-4" />
              <span>
                {locale === "vi" ? "Khám Phá Sự Kiện" : "Explore Events"}
              </span>
            </a>
          </motion.div>
        </div>

        {/* Right: Edge-to-Edge Studio Portrait seamlessly blended with soft ice-white fades (100% unclipped head) */}
        <motion.div
          initial={{ opacity: 0, scale: 1.03 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.0, delay: 0.15 }}
          className="lg:col-span-5 relative min-h-[460px] sm:min-h-[560px] lg:h-[calc(100vh-170px)] lg:max-h-[760px] w-full overflow-hidden"
        >
          <img
            src="/images/editorial/hero-portrait.webp"
            alt="MC Song Ngữ Quỳnh Nhi"
            className="h-full w-full object-cover object-top"
          />
          {/* Subtle left & bottom fades only — zero top haze over head */}
          <div className="absolute inset-y-0 left-0 bg-gradient-to-r from-[#F1F7FE] via-transparent to-transparent lg:w-1/5 pointer-events-none" />
          <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-white/95 via-white/35 to-transparent pointer-events-none" />

          {/* Floating credential badge */}
          <a
            href="#awards"
            className="group absolute bottom-6 right-5 sm:right-8 lg:right-14 flex items-center gap-3 border border-[#BFDBFE] bg-white/90 backdrop-blur-md px-4 py-3 text-left shadow-[0_12px_32px_rgba(10,29,59,0.1)] hover:border-[#1446A0] transition-colors"
          >
            <div>
              <p className="text-[10px] uppercase tracking-[0.22em] text-[#1446A0] font-semibold">
                {locale === "vi" ? "Danh Hiệu Nổi Bật" : "Featured Honour"}
              </p>
              <p className="font-display text-lg font-semibold text-[#0A1D3B]">
                {locale === "vi"
                  ? "Quán Quân MC Skill Hub 2026"
                  : "Champion MC Skill Hub 2026"}
              </p>
            </div>
            <ArrowDownRight className="w-4 h-4 text-[#1446A0] group-hover:translate-x-0.5 group-hover:translate-y-0.5 transition-transform" />
          </a>
        </motion.div>
      </div>

      {/* Bottom 100vw Architectural KPI Strip */}
      <div className="relative z-10 w-full border-t border-[#D6E4F5] bg-white/95 backdrop-blur-md">
        <div className="w-full grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 divide-x divide-[#D6E4F5]">
          {PROFILE_INFO.stats.map((stat, idx) => (
            <div
              key={idx}
              className="px-5 sm:px-8 lg:px-14 py-6 sm:py-7 flex flex-col justify-between"
            >
              <div className="font-display text-4xl sm:text-5xl font-semibold text-[#1446A0]">
                <AnimatedCounter
                  value={stat.value}
                  prefix={stat.prefix}
                  suffix={stat.suffix}
                />
              </div>
              <p className="mt-1.5 text-xs sm:text-sm uppercase tracking-[0.16em] text-[#33445E]">
                {t(stat.label)}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
