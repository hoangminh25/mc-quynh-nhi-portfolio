"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useLanguage } from "./LanguageContext";

const NAV_LINKS = [
  { href: "#identity", vi: "Câu chuyện", en: "Story" },
  { href: "#awards", vi: "Thành tựu", en: "Honours" },
  { href: "#styles", vi: "Phong cách", en: "Styles" },
  { href: "#portfolio", vi: "Sự kiện", en: "Portfolio" },
  { href: "#showreel", vi: "Showreel", en: "Showreel" },
];

export function Navbar({ showContact = false }: { showContact?: boolean }) {
  const { locale, setLocale } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navLinks = showContact
    ? [...NAV_LINKS, { href: "#closing", vi: "Liên hệ", en: "Contact" }]
    : NAV_LINKS;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 w-full transition-all duration-500 ${
          scrolled
            ? "border-b border-[#D6E4F5] bg-white/92 backdrop-blur-xl py-3.5 shadow-[0_6px_30px_rgba(10,29,59,0.06)]"
            : "bg-gradient-to-b from-white/90 via-white/55 to-transparent py-5"
        }`}
      >
        <div className="w-full px-5 sm:px-8 lg:px-14 flex items-center justify-between gap-4">
          {/* Portrait Brand Logo */}
          <a
            href="#hero"
            className="group flex items-center gap-3 text-left focus:outline-none"
          >
            <div className="h-10 w-10 rounded-full overflow-hidden border border-[#1446A0]/60 bg-[#EFF6FF] shrink-0 shadow-xs transition-transform duration-300 group-hover:scale-105">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/editorial/avatar-logo.webp"
                alt="MC Quỳnh Nhi"
                className="h-full w-full object-cover object-[50%_20%]"
              />
            </div>
            <div className="leading-tight">
              <div className="font-display text-lg sm:text-xl tracking-wide text-[#0A1D3B] font-semibold">
                QUỲNH NHI
              </div>
              <div className="text-[10px] tracking-[0.26em] uppercase text-[#1446A0]">
                {locale === "vi" ? "MC Song Ngữ" : "Bilingual MC"}
              </div>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-7 xl:gap-10">
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-xs uppercase tracking-[0.18em] text-[#33445E] hover:text-[#1446A0] font-medium transition-colors"
              >
                {item[locale]}
              </a>
            ))}
          </nav>

          {/* Actions: VI | EN Switcher & Mobile Menu */}
          <div className="flex items-center gap-3">
            <div
              role="group"
              aria-label="Language switcher"
              className="flex items-center border border-[#BFDBFE] bg-[#EFF6FF] p-0.5 text-[11px] font-semibold tracking-wider"
            >
              <button
                type="button"
                onClick={() => setLocale("vi")}
                className={`px-3 py-1.5 transition-colors cursor-pointer ${
                  locale === "vi"
                    ? "bg-[#1446A0] text-white"
                    : "text-[#33445E] hover:text-[#1446A0]"
                }`}
              >
                VI
              </button>
              <button
                type="button"
                onClick={() => setLocale("en")}
                className={`px-3 py-1.5 transition-colors cursor-pointer ${
                  locale === "en"
                    ? "bg-[#1446A0] text-white"
                    : "text-[#33445E] hover:text-[#1446A0]"
                }`}
              >
                EN
              </button>
            </div>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              className="lg:hidden p-2 border border-[#D6E4F5] bg-white text-[#0A1D3B] hover:border-[#1446A0] hover:text-[#1446A0] cursor-pointer"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Fullscreen Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-white/98 backdrop-blur-2xl flex flex-col justify-between p-6 sm:p-10 text-[#0A1D3B]"
          >
            <div className="flex items-center justify-between border-b border-[#D6E4F5] pb-4">
              <span className="font-display text-2xl font-semibold text-[#1446A0]">
                MC QUỲNH NHI
              </span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="p-2 border border-[#D6E4F5] text-[#0A1D3B] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex flex-col gap-6 my-auto">
              {navLinks.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="group block"
                >
                  <span className="font-display text-3xl sm:text-4xl text-[#0A1D3B] group-hover:text-[#1446A0] transition-colors">
                    {item[locale]}
                  </span>
                </a>
              ))}
            </div>

            <div className="border-t border-[#D6E4F5] pt-5 flex items-center justify-between text-xs uppercase tracking-[0.18em] text-[#647896]">
              <span>MC Song Ngữ Quỳnh Nhi</span>
              <span>VI / EN</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
