"use client";

import React, { useEffect, useState } from "react";
import { useLanguage } from "./LanguageContext";

const CHAPTERS = [
  { id: "hero", vi: "Mở màn", en: "Prologue" },
  { id: "identity", vi: "Chân dung", en: "Identity" },
  { id: "awards", vi: "Thành tựu", en: "Honours" },
  { id: "styles", vi: "Phong cách", en: "Styles" },
  { id: "portfolio", vi: "Dự án", en: "Portfolio" },
  { id: "showreel", vi: "Showreel", en: "Showreel" },
];

export function ChapterRail() {
  const { locale } = useLanguage();
  const [activeId, setActiveId] = useState("hero");

  useEffect(() => {
    const sections = CHAPTERS.map((c) => document.getElementById(c.id)).filter(
      (el): el is HTMLElement => Boolean(el)
    );
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-30% 0px -45% 0px", threshold: [0.1, 0.35, 0.6] }
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  return (
    <aside
      aria-label="Story chapters"
      className="fixed right-4 top-1/2 -translate-y-1/2 z-40 hidden xl:flex flex-col items-end gap-3 pointer-events-none"
    >
      <div className="pointer-events-auto flex flex-col items-end gap-3 bg-white/85 backdrop-blur-md border border-[#D6E4F5] shadow-[0_10px_30px_rgba(10,29,59,0.08)] px-3 py-4">
        {CHAPTERS.map((ch) => {
          const isActive = activeId === ch.id;
          return (
            <a
              key={ch.id}
              href={`#${ch.id}`}
              className="group flex items-center gap-2.5 text-[10px] tracking-[0.2em] uppercase transition-all"
            >
              <span
                className={`transition-all duration-300 ${
                  isActive
                    ? "opacity-100 text-[#1446A0] font-semibold translate-x-0"
                    : "opacity-0 group-hover:opacity-90 text-[#33445E] translate-x-1 group-hover:translate-x-0"
                }`}
              >
                {ch[locale]}
              </span>
              <span
                className={`h-[2px] transition-all duration-300 ${
                  isActive
                    ? "w-6 bg-[#1446A0]"
                    : "w-2.5 bg-[#BFDBFE] group-hover:w-4 group-hover:bg-[#1446A0]"
                }`}
              />
            </a>
          );
        })}
      </div>
    </aside>
  );
}
