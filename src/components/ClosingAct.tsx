"use client";

import React from "react";
import { Mail, MapPin, Phone, Sparkles } from "lucide-react";
import { PROFILE_INFO } from "@/data/mc-profile";
import { useLanguage } from "./LanguageContext";

export function ClosingAct({ showContact = false }: { showContact?: boolean }) {
  const { locale, t } = useLanguage();

  return (
    <section
      id="closing"
      className="relative w-full bg-gradient-to-r from-white via-[#F4F8FD] to-[#E6F1FE] text-[#0A1D3B] border-t border-[#D6E4F5]"
    >
      {/* Poetic Appreciation Split Band */}
      <div className="w-full grid grid-cols-1 lg:grid-cols-12 items-stretch">
        <div className="lg:col-span-5 relative h-[480px] sm:h-[560px] lg:h-auto lg:min-h-[620px] overflow-hidden bg-[#E8F1FC]">
          <img
            src="/images/editorial/closing-portrait.webp"
            alt="MC Song Ngữ Quỳnh Nhi"
            className="h-full w-full lg:absolute lg:inset-0 object-cover object-top"
          />
          <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-[#F4F8FD]/90 to-transparent hidden lg:block pointer-events-none" />
          <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#F4F8FD] via-transparent to-transparent lg:hidden pointer-events-none" />
        </div>

        <div className="lg:col-span-7 px-5 sm:px-10 lg:px-16 xl:px-20 py-14 lg:py-20 flex flex-col justify-center">
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.26em] text-[#1446A0] font-semibold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>
              {locale === "vi" ? "LỜI CẢM ƠN" : "APPRECIATION"}
            </span>
          </div>

          <blockquote className="mt-5 font-display italic text-2xl sm:text-3xl lg:text-4xl leading-snug text-[#0A1D3B] text-balance">
            “{t(PROFILE_INFO.closingQuote)}”
          </blockquote>

          <p className="mt-6 text-xs uppercase tracking-[0.22em] text-[#1446A0] font-semibold">
            {t(PROFILE_INFO.stageName)}
          </p>

          {/* Clean Contact Summary Row (Only rendered on /contact route) */}
          {showContact && (
            <div className="mt-10 pt-8 border-t border-[#D6E4F5] grid grid-cols-1 sm:grid-cols-3 gap-5 text-sm text-[#33445E]">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#1446A0] mt-0.5 shrink-0" />
                <div>
                  <p className="text-[10px] uppercase tracking-[0.18em] text-[#647896]">
                    {locale === "vi" ? "Khu vực" : "Location"}
                  </p>
                  <p className="mt-0.5 font-medium text-[#0A1D3B]">
                    {locale === "vi" ? "TP.HCM và toàn quốc" : "HCMC and Nationwide"}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-[#1446A0] mt-0.5 shrink-0" />
                <div>
                  <p className="text-[10px] uppercase tracking-[0.18em] text-[#647896]">
                    Hotline / Zalo
                  </p>
                  <a
                    href={PROFILE_INFO.contact.hotlineHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-0.5 inline-block font-medium text-[#0A1D3B] hover:text-[#1446A0] transition-colors"
                  >
                    {PROFILE_INFO.contact.hotlineDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-[#1446A0] mt-0.5 shrink-0" />
                <div className="min-w-0">
                  <p className="text-[10px] uppercase tracking-[0.18em] text-[#647896]">
                    Email
                  </p>
                  <a
                    href={`mailto:${PROFILE_INFO.contact.email}`}
                    className="mt-0.5 inline-block break-all sm:break-normal font-medium text-[#0A1D3B] hover:text-[#1446A0] transition-colors"
                  >
                    {PROFILE_INFO.contact.email}
                  </a>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Minimalist Full-Width Footer */}
      <footer className="w-full border-t border-[#1D407A] bg-[#0A1D3B] px-5 sm:px-8 lg:px-14 py-7 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#DCEAFE]/80">
        <div className="flex flex-wrap items-center gap-3">
          <span className="font-display text-lg font-semibold text-white">
            MC QUỲNH NHI
          </span>
          <span className="h-3.5 w-px bg-[#60A5FA]/50" aria-hidden="true" />
          <span>Nguyễn Huỳnh Quỳnh Nhi, MC song ngữ Việt / Anh</span>
        </div>

        <a
          href="#hero"
          className="uppercase tracking-[0.18em] text-[#93C5FD] hover:text-white transition-colors"
        >
          {locale === "vi" ? "Về đầu trang" : "Back to top"}
        </a>
      </footer>
    </section>
  );
}
