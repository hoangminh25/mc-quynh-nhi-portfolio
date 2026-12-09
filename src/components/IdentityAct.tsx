"use client";

import React from "react";
import { motion } from "framer-motion";
import { Check, MapPin, Mic2, Ruler, Sparkles } from "lucide-react";
import { PROFILE_INFO } from "@/data/mc-profile";
import { useLanguage } from "./LanguageContext";

export function IdentityAct() {
  const { locale, t } = useLanguage();

  const factRows = [
    {
      label: { vi: "Họ và tên", en: "Full name" },
      value: PROFILE_INFO.fullName,
    },
    {
      label: { vi: "Ngày sinh", en: "Date of birth" },
      value: PROFILE_INFO.dob,
    },
    {
      label: { vi: "Chất giọng và ngôn ngữ", en: "Voice and languages" },
      value: t(PROFILE_INFO.accent),
    },
    {
      label: { vi: "Hình thể sân khấu", en: "Stage presence" },
      value: `${PROFILE_INFO.height}, ${PROFILE_INFO.weight}`,
    },
    {
      label: { vi: "Khu vực hoạt động", en: "Operating base" },
      value: t(PROFILE_INFO.base),
    },
  ];

  return (
    <section
      id="identity"
      className="relative w-full bg-white text-[#0A1D3B] border-t border-[#D6E4F5] overflow-hidden"
    >
      {/* Full-bleed 50/50 Split */}
      <div className="w-full grid grid-cols-1 lg:grid-cols-12 items-stretch">
        {/* Left Edge-to-Edge Portrait (White Business Suit) */}
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8 }}
          className="lg:col-span-5 relative min-h-[500px] lg:min-h-[680px] w-full overflow-hidden bg-[#E8F1FC]"
        >
          <img
            src="/images/editorial/about-portrait.webp"
            alt="Nguyễn Huỳnh Quỳnh Nhi Portrait"
            className="h-full w-full lg:absolute lg:inset-0 object-cover object-[50%_15%]"
          />
          <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#0A1D3B]/90 via-[#0A1D3B]/35 to-transparent pointer-events-none" />

          {/* Editorial overlay quote at bottom left */}
          <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-10 text-white">
            <div className="inline-flex items-center gap-2 border border-[#93C5FD]/50 bg-[#0A1D3B]/80 backdrop-blur-md px-3 py-1 text-[10px] uppercase tracking-[0.22em] text-[#BFDBFE]">
              <Sparkles className="w-3 h-3" />
              <span>OFFICIAL PROFILE</span>
            </div>
            <p className="mt-3 font-display text-2xl sm:text-3xl italic text-[#E0EEFF]">
              {t(PROFILE_INFO.philosophyQuote)}
            </p>
          </div>
        </motion.div>

        {/* Right Editorial Narrative & Fact Sheet */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8 }}
          className="lg:col-span-7 px-5 sm:px-10 lg:px-16 xl:px-20 py-16 lg:py-24 flex flex-col justify-between bg-white"
        >
          <div>
            <div className="flex items-center gap-3 text-xs uppercase tracking-[0.24em] text-[#1446A0] font-semibold">
              <span>
                {locale === "vi"
                  ? "CHÂN DUNG VÀ HÀNH TRÌNH"
                  : "IDENTITY AND STAGE CRAFT"}
              </span>
              <span className="h-px w-12 bg-[#1446A0]/40" />
            </div>

            <h2 className="mt-4 font-display text-4xl sm:text-5xl xl:text-6xl font-semibold leading-[1.06] text-[#0A1D3B] text-balance">
              {locale === "vi"
                ? "Tinh tế chạm cảm xúc, vững vàng làm chủ sân khấu"
                : "Emotional Resonance Meets Stage Command"}
            </h2>

            <div className="mt-6 space-y-4 text-base sm:text-[17px] leading-relaxed text-[#33445E]">
              {PROFILE_INFO.personalHighlight[locale].map((para, index) => (
                <p key={index}>{para}</p>
              ))}
            </div>

            {/* Architectural 2-Column Fact Sheet */}
            <div className="mt-10 border-t border-[#D6E4F5]">
              {factRows.map((row, idx) => (
                <div
                  key={idx}
                  className="grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4 py-4 border-b border-[#D6E4F5] items-baseline"
                >
                  <div className="sm:col-span-5 text-xs uppercase tracking-[0.18em] text-[#647896]">
                    {t(row.label)}
                  </div>
                  <div className="sm:col-span-7 font-medium text-[#0A1D3B]">
                    {row.value}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Skills + Secondary Smiling Visual Strip */}
          <div className="mt-10 pt-8 border-t border-[#D6E4F5] grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            <div className="md:col-span-8">
              <p className="text-xs uppercase tracking-[0.22em] text-[#1446A0] font-semibold mb-3.5">
                {locale === "vi"
                  ? "Năng lực dẫn dắt chuyên sâu"
                  : "Core Hosting Disciplines"}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {PROFILE_INFO.skills[locale].map((skill) => (
                  <div
                    key={skill}
                    className="flex items-center gap-2 text-sm text-[#1E3A6D]"
                  >
                    <Check className="w-4 h-4 text-[#1446A0] shrink-0" />
                    <span>{skill}</span>
                  </div>
                ))}
              </div>
              <div className="mt-6 flex flex-wrap gap-4 text-xs text-[#647896]">
                <span className="inline-flex items-center gap-1.5">
                  <Mic2 className="w-3.5 h-3.5 text-[#1446A0]" />
                  {locale === "vi" ? "Song ngữ Việt / Anh" : "Bilingual VI / EN"}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Ruler className="w-3.5 h-3.5 text-[#1446A0]" />
                  1m68, 48kg
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#1446A0]" />
                  {locale === "vi" ? "TP.HCM và toàn quốc" : "HCMC and Nationwide"}
                </span>
              </div>
            </div>

            <div className="md:col-span-4 aspect-[4/4.6] overflow-hidden border border-[#D6E4F5] bg-[#F4F8FD]">
              <img
                src="/images/editorial/about-smile.webp"
                alt="MC Quỳnh Nhi portrait"
                className="h-full w-full object-cover object-[50%_15%] hover:scale-105 transition-transform duration-700"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
