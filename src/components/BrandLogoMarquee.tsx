"use client";

import React from "react";
import {
  si3m,
  siBitdefender,
  siEpson,
  siHsbc,
  siIntel,
  siLenovo,
  siLg,
  siMarriott,
  siShopee,
  siSpotify,
  siSuzuki,
} from "simple-icons";
import { useLanguage } from "./LanguageContext";

interface SimpleIconDef {
  path: string;
  title: string;
}

interface BrandLogoEntry {
  id: string;
  render: () => React.ReactNode;
}

function SimpleLogoTile({
  icon,
  label,
  hideLabel = false,
}: {
  icon: SimpleIconDef;
  label?: string;
  hideLabel?: boolean;
}) {
  return (
    <div className="flex items-center gap-3">
      <svg
        role="img"
        aria-label={icon.title}
        viewBox="0 0 24 24"
        className="h-6 w-6 sm:h-7 sm:w-7 fill-white shrink-0"
      >
        <path d={icon.path} />
      </svg>
      {!hideLabel && (
        <span className="text-xs sm:text-sm font-semibold tracking-[0.16em] uppercase text-white/95 whitespace-nowrap">
          {label ?? icon.title}
        </span>
      )}
    </div>
  );
}

const ROW_ONE_LOGOS: BrandLogoEntry[] = [
  {
    id: "hsbc",
    render: () => <SimpleLogoTile icon={siHsbc} label="HSBC" />,
  },
  {
    id: "3m",
    render: () => <SimpleLogoTile icon={si3m} label="3M" />,
  },
  {
    id: "lg",
    render: () => <SimpleLogoTile icon={siLg} label="LG Electronics" />,
  },
  {
    id: "lenovo",
    render: () => <SimpleLogoTile icon={siLenovo} hideLabel />,
  },
  {
    id: "intel",
    render: () => <SimpleLogoTile icon={siIntel} hideLabel />,
  },
  {
    id: "vnpt",
    render: () => (
      <div className="flex items-center gap-2.5">
        <svg viewBox="0 0 36 36" className="h-6 w-6 shrink-0" fill="none">
          <circle cx="18" cy="18" r="15" stroke="#93C5FD" strokeWidth="2.2" />
          <path
            d="M11 23C14 14 22 10 27 12C23 16 17 20 11 23Z"
            fill="white"
          />
          <circle cx="24" cy="14" r="2.2" fill="#93C5FD" />
        </svg>
        <span className="text-sm font-bold tracking-[0.2em] text-white">
          VNPT
        </span>
      </div>
    ),
  },
  {
    id: "fpt",
    render: () => (
      <div className="flex items-center gap-2.5">
        <svg viewBox="0 0 42 28" className="h-6 w-9 shrink-0" fill="none">
          <path
            d="M3 22L10 6H21L14 22H3Z"
            stroke="white"
            strokeWidth="2"
            fill="rgba(255,255,255,0.16)"
          />
          <path
            d="M15 22L22 6H33L26 22H15Z"
            stroke="#93C5FD"
            strokeWidth="2"
          />
          <circle cx="35" cy="9" r="3" fill="white" />
        </svg>
        <span className="text-sm font-bold tracking-[0.22em] text-white">
          FPT
        </span>
      </div>
    ),
  },
  {
    id: "epson",
    render: () => <SimpleLogoTile icon={siEpson} hideLabel />,
  },
  {
    id: "konica-minolta",
    render: () => (
      <div className="flex items-center gap-2.5">
        <svg viewBox="0 0 32 32" className="h-6 w-6 shrink-0" fill="none">
          <circle cx="16" cy="16" r="13" fill="white" fillOpacity="0.16" stroke="white" strokeWidth="1.6" />
          <path d="M5 12H27M4 16H28M5 20H27" stroke="#93C5FD" strokeWidth="2" />
        </svg>
        <span className="text-xs font-semibold tracking-[0.18em] text-white">
          KONICA MINOLTA
        </span>
      </div>
    ),
  },
  {
    id: "bitdefender",
    render: () => <SimpleLogoTile icon={siBitdefender} label="Bitdefender" />,
  },
  {
    id: "spotify",
    render: () => <SimpleLogoTile icon={siSpotify} label="Spotify" />,
  },
  {
    id: "suzuki",
    render: () => <SimpleLogoTile icon={siSuzuki} label="SUZUKI" />,
  },
  {
    id: "shopeefood",
    render: () => <SimpleLogoTile icon={siShopee} label="ShopeeFood" />,
  },
  {
    id: "jw-marriott",
    render: () => <SimpleLogoTile icon={siMarriott} label="JW Marriott" />,
  },
  {
    id: "goodwe",
    render: () => (
      <div className="flex items-center gap-2.5">
        <svg viewBox="0 0 32 32" className="h-6 w-6 shrink-0" fill="none">
          <path
            d="M16 4A12 12 0 1 0 28 16H17"
            stroke="white"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <circle cx="22" cy="11" r="2.4" fill="#93C5FD" />
        </svg>
        <span className="text-xs sm:text-sm font-bold tracking-[0.2em] text-white">
          GOODWE
        </span>
      </div>
    ),
  },
  {
    id: "jinko-solar",
    render: () => (
      <div className="flex items-center gap-2.5">
        <svg viewBox="0 0 32 32" className="h-6 w-6 shrink-0" fill="none">
          <circle cx="16" cy="14" r="5" stroke="#93C5FD" strokeWidth="2" />
          <path d="M6 25L16 20L26 25" stroke="white" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
        <span className="text-xs font-semibold tracking-[0.18em] text-white">
          JINKO SOLAR
        </span>
      </div>
    ),
  },
];

const ROW_TWO_LOGOS: BrandLogoEntry[] = [
  {
    id: "byd",
    render: () => (
      <div className="flex items-center gap-2.5">
        <svg viewBox="0 0 46 24" className="h-5 w-10 shrink-0" fill="none">
          <rect
            x="1.5"
            y="1.5"
            width="43"
            height="21"
            rx="10.5"
            stroke="#93C5FD"
            strokeWidth="2"
          />
          <text
            x="23"
            y="16"
            textAnchor="middle"
            fill="white"
            fontSize="11"
            fontWeight="700"
            letterSpacing="2"
          >
            BYD
          </text>
        </svg>
        <span className="text-xs tracking-[0.18em] uppercase text-[#DCEAFE]">
          Energy Storage
        </span>
      </div>
    ),
  },
  {
    id: "vtv9",
    render: () => (
      <div className="flex items-center gap-2.5">
        <svg viewBox="0 0 36 28" className="h-6 w-8 shrink-0" fill="none">
          <rect x="2" y="4" width="22" height="20" rx="4" stroke="white" strokeWidth="2" />
          <circle cx="28" cy="14" r="6" fill="#93C5FD" />
        </svg>
        <span className="text-sm font-bold tracking-[0.2em] text-white">
          VTV9
        </span>
      </div>
    ),
  },
  {
    id: "long-chau",
    render: () => (
      <div className="flex items-center gap-2.5">
        <svg viewBox="0 0 32 32" className="h-6 w-6 shrink-0" fill="none">
          <rect x="13" y="5" width="6" height="22" rx="1.5" fill="white" />
          <rect x="5" y="13" width="22" height="6" rx="1.5" fill="#93C5FD" />
        </svg>
        <span className="text-xs font-semibold tracking-[0.16em] uppercase text-white">
          Long Châu Pharma
        </span>
      </div>
    ),
  },
  {
    id: "dhg",
    render: () => (
      <div className="flex items-center gap-2.5">
        <svg viewBox="0 0 32 32" className="h-6 w-6 shrink-0" fill="none">
          <polygon points="16,4 28,26 4,26" stroke="#93C5FD" strokeWidth="2" />
          <circle cx="16" cy="18" r="3" fill="white" />
        </svg>
        <span className="text-xs font-semibold tracking-[0.16em] uppercase text-white">
          DHG Pharma
        </span>
      </div>
    ),
  },
  {
    id: "imexpharm",
    render: () => (
      <div className="flex items-center gap-2.5">
        <svg viewBox="0 0 32 32" className="h-6 w-6 shrink-0" fill="none">
          <rect x="5" y="5" width="22" height="22" rx="5" stroke="white" strokeWidth="1.8" />
          <path d="M16 10V22M10 16H22" stroke="#93C5FD" strokeWidth="2.2" />
        </svg>
        <span className="text-xs font-semibold tracking-[0.18em] uppercase text-white">
          IMEXPHARM
        </span>
      </div>
    ),
  },
  {
    id: "zuellig",
    render: () => (
      <div className="flex items-center gap-2.5">
        <svg viewBox="0 0 32 32" className="h-6 w-6 shrink-0" fill="none">
          <path d="M7 9H25L7 23H25" stroke="white" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <span className="text-xs font-semibold tracking-[0.16em] uppercase text-white">
          Zuellig Pharma
        </span>
      </div>
    ),
  },
  {
    id: "ubnd-tphcm",
    render: () => (
      <div className="flex items-center gap-2.5">
        <svg viewBox="0 0 32 32" className="h-6 w-6 shrink-0" fill="none">
          <circle cx="16" cy="16" r="12" stroke="#93C5FD" strokeWidth="1.8" />
          <polygon
            points="16,8 18.2,13.4 24,13.8 19.5,17.5 21,23 16,19.8 11,23 12.5,17.5 8,13.8 13.8,13.4"
            fill="white"
          />
        </svg>
        <span className="text-xs font-semibold tracking-[0.16em] uppercase text-white">
          UBND & Sở KH&CN TP.HCM
        </span>
      </div>
    ),
  },
  {
    id: "mma-ueh",
    render: () => (
      <div className="flex items-center gap-2.5">
        <svg viewBox="0 0 32 32" className="h-6 w-6 shrink-0" fill="none">
          <path d="M5 24V8L16 17L27 8V24" stroke="white" strokeWidth="2.2" strokeLinejoin="round" />
        </svg>
        <span className="text-xs font-semibold tracking-[0.16em] uppercase text-white">
          MMA Vietnam × UEH
        </span>
      </div>
    ),
  },
  {
    id: "vietsunshine",
    render: () => (
      <div className="flex items-center gap-2.5">
        <svg viewBox="0 0 32 32" className="h-6 w-6 shrink-0" fill="none">
          <circle cx="16" cy="16" r="6" fill="#93C5FD" />
          <path
            d="M16 3V7M16 25V29M3 16H7M25 16H29M6.8 6.8L9.6 9.6M22.4 22.4L25.2 25.2M25.2 6.8L22.4 9.6M9.6 22.4L6.8 25.2"
            stroke="white"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
        <span className="text-xs font-semibold tracking-[0.16em] uppercase text-white">
          VIETSUNSHINE
        </span>
      </div>
    ),
  },
  {
    id: "gamuda-land",
    render: () => (
      <div className="flex items-center gap-2.5">
        <svg viewBox="0 0 32 32" className="h-6 w-6 shrink-0" fill="none">
          <rect x="6" y="8" width="8" height="18" stroke="white" strokeWidth="2" />
          <rect x="18" y="4" width="8" height="22" stroke="#93C5FD" strokeWidth="2" />
        </svg>
        <span className="text-xs font-semibold tracking-[0.16em] uppercase text-white">
          GAMUDA LAND
        </span>
      </div>
    ),
  },
  {
    id: "eurofins",
    render: () => (
      <div className="flex items-center gap-2.5">
        <svg viewBox="0 0 32 32" className="h-6 w-6 shrink-0" fill="none">
          <circle cx="16" cy="16" r="11" stroke="white" strokeWidth="2" strokeDasharray="4 3" />
          <circle cx="16" cy="16" r="4" fill="#93C5FD" />
        </svg>
        <span className="text-xs font-semibold tracking-[0.16em] uppercase text-white">
          EUROFINS GENTIS
        </span>
      </div>
    ),
  },
  {
    id: "tcl",
    render: () => (
      <div className="flex items-center gap-2.5">
        <svg viewBox="0 0 44 24" className="h-5 w-10 shrink-0" fill="none">
          <rect x="1.5" y="2" width="41" height="20" rx="2" stroke="white" strokeWidth="2" />
          <text
            x="22"
            y="16"
            textAnchor="middle"
            fill="#93C5FD"
            fontSize="11"
            fontWeight="800"
            letterSpacing="2"
          >
            TCL
          </text>
        </svg>
        <span className="text-xs tracking-[0.16em] uppercase text-[#DCEAFE]">
          Electronics
        </span>
      </div>
    ),
  },
  {
    id: "thermomix",
    render: () => (
      <div className="flex items-center gap-2.5">
        <svg viewBox="0 0 32 32" className="h-6 w-6 shrink-0" fill="none">
          <path d="M8 12H24L21 26H11L8 12Z" stroke="white" strokeWidth="2" />
          <path d="M12 8H20" stroke="#93C5FD" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
        <span className="text-xs font-semibold tracking-[0.16em] uppercase text-white">
          Thermomix
        </span>
      </div>
    ),
  },
  {
    id: "bni",
    render: () => (
      <div className="flex items-center gap-2.5">
        <svg viewBox="0 0 44 24" className="h-5 w-10 shrink-0" fill="none">
          <rect x="1.5" y="2" width="41" height="20" rx="3" fill="white" fillOpacity="0.14" stroke="#93C5FD" strokeWidth="1.8" />
          <text
            x="22"
            y="16"
            textAnchor="middle"
            fill="white"
            fontSize="11"
            fontWeight="800"
            letterSpacing="2"
          >
            BNI
          </text>
        </svg>
        <span className="text-xs tracking-[0.16em] uppercase text-[#DCEAFE]">
          Vietnam
        </span>
      </div>
    ),
  },
];

export function BrandLogoMarquee() {
  const { locale } = useLanguage();

  return (
    <div className="w-full bg-[#0F2952] text-white py-12 border-b border-[#1D407A]">
      <div className="px-5 sm:px-8 lg:px-14 mb-7 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <p className="text-xs uppercase tracking-[0.26em] text-[#93C5FD]">
          {locale === "vi"
            ? "ĐƯỢC TIN TƯỞNG BỞI 200+ NHÃN HÀNG & ĐƠN VỊ TỔ CHỨC"
            : "TRUSTED BY 200+ GLOBAL BRANDS & INSTITUTIONS"}
        </p>
        <span className="text-xs text-[#DCEAFE]/70">
          {locale === "vi"
            ? "Tài chính · Công nghệ · Y khoa · Ngoại giao · Lifestyle"
            : "Finance · Tech · Healthcare · Diplomacy · Lifestyle"}
        </span>
      </div>

      <div className="marquee-wrapper space-y-3.5 overflow-hidden select-none">
        <div className="animate-marquee">
          {[...ROW_ONE_LOGOS, ...ROW_ONE_LOGOS].map((brand, idx) => (
            <div
              key={`r1-${brand.id}-${idx}`}
              className="mx-2 sm:mx-2.5 h-14 sm:h-16 px-6 sm:px-7 border border-[#93C5FD]/25 bg-white/[0.06] hover:bg-white/[0.13] hover:border-[#93C5FD]/60 transition-all flex items-center justify-center shrink-0"
            >
              {brand.render()}
            </div>
          ))}
        </div>

        <div className="animate-marquee-reverse">
          {[...ROW_TWO_LOGOS, ...ROW_TWO_LOGOS].map((brand, idx) => (
            <div
              key={`r2-${brand.id}-${idx}`}
              className="mx-2 sm:mx-2.5 h-14 sm:h-16 px-6 sm:px-7 border border-[#60A5FA]/20 bg-white/[0.03] hover:bg-white/[0.11] hover:border-[#93C5FD]/55 transition-all flex items-center justify-center shrink-0"
            >
              {brand.render()}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
