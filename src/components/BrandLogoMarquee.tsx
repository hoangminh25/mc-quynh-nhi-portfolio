"use client";

import { useLanguage } from "./LanguageContext";

interface BrandLogoItem {
  id: string;
  name: string;
  src: string;
  sizeClass?: string;
}

const ROW_ONE: BrandLogoItem[] = [
  { id: "hsbc", name: "HSBC", src: "/images/logos/hsbc.svg", sizeClass: "max-h-7 sm:max-h-8 max-w-[132px]" },
  { id: "3m", name: "3M", src: "/images/logos/3m.svg", sizeClass: "max-h-7 sm:max-h-8 max-w-[92px]" },
  { id: "lg", name: "LG", src: "/images/logos/lg.svg", sizeClass: "max-h-7 sm:max-h-8 max-w-[104px]" },
  { id: "lenovo", name: "Lenovo", src: "/images/logos/lenovo.svg", sizeClass: "max-h-6 sm:max-h-7 max-w-[126px]" },
  { id: "intel", name: "Intel", src: "/images/logos/intel.svg", sizeClass: "max-h-7 sm:max-h-8 max-w-[108px]" },
  { id: "epson", name: "Epson", src: "/images/logos/epson.svg", sizeClass: "max-h-6 sm:max-h-7 max-w-[122px]" },
  {
    id: "konica-minolta",
    name: "Konica Minolta",
    src: "/images/logos/konica-minolta.svg",
    sizeClass: "max-h-10 sm:max-h-11 max-w-[136px]",
  },
  { id: "bitdefender", name: "Bitdefender", src: "/images/logos/bitdefender.svg", sizeClass: "max-h-6 sm:max-h-7 max-w-[138px]" },
  { id: "spotify", name: "Spotify", src: "/images/logos/spotify.svg", sizeClass: "max-h-7 sm:max-h-8 max-w-[128px]" },
  { id: "suzuki", name: "Suzuki", src: "/images/logos/suzuki.svg", sizeClass: "max-h-10 sm:max-h-11 max-w-[122px]" },
  { id: "shopee", name: "Shopee", src: "/images/logos/shopee.svg", sizeClass: "max-h-10 sm:max-h-11 max-w-[116px]" },
  {
    id: "marriott",
    name: "Marriott International",
    src: "/images/logos/marriott.svg",
    sizeClass: "max-h-8 sm:max-h-9 max-w-[144px]",
  },
  { id: "byd", name: "BYD", src: "/images/logos/byd.svg", sizeClass: "max-h-6 sm:max-h-7 max-w-[112px]" },
];

const ROW_TWO: BrandLogoItem[] = [
  { id: "fpt", name: "FPT", src: "/images/logos/fpt.svg", sizeClass: "max-h-8 sm:max-h-9 max-w-[108px]" },
  { id: "vtv9", name: "VTV9", src: "/images/logos/vtv9.svg", sizeClass: "max-h-7 sm:max-h-8 max-w-[118px]" },
  { id: "vnpt", name: "VNPT", src: "/images/logos/vnpt.svg", sizeClass: "max-h-10 sm:max-h-11 max-w-[118px]" },
  {
    id: "long-chau",
    name: "FPT Long Châu",
    src: "/images/logos/long-chau.svg",
    sizeClass: "max-h-8 sm:max-h-9 max-w-[154px]",
  },
  { id: "tcl", name: "TCL", src: "/images/logos/tcl.svg", sizeClass: "max-h-8 sm:max-h-9 max-w-[96px]" },
  { id: "eurofins", name: "Eurofins", src: "/images/logos/eurofins.svg", sizeClass: "max-h-7 sm:max-h-8 max-w-[138px]" },
  { id: "jinkosolar", name: "JinkoSolar", src: "/images/logos/jinkosolar.png", sizeClass: "max-h-8 sm:max-h-9 max-w-[136px]" },
  { id: "goodwe", name: "GoodWe", src: "/images/logos/goodwe.svg", sizeClass: "max-h-6 sm:max-h-7 max-w-[132px]" },
  {
    id: "thermomix",
    name: "Thermomix Vorwerk",
    src: "/images/logos/thermomix.png",
    sizeClass: "max-h-10 sm:max-h-11 max-w-[126px]",
  },
  { id: "ueh", name: "UEH University", src: "/images/logos/ueh.png", sizeClass: "max-h-10 sm:max-h-11 max-w-[124px]" },
  { id: "dhg-pharma", name: "DHG Pharma", src: "/images/logos/dhg-pharma.svg", sizeClass: "max-h-8 sm:max-h-9 max-w-[148px]" },
  { id: "imexpharm", name: "Imexpharm", src: "/images/logos/imexpharm.svg", sizeClass: "max-h-9 sm:max-h-10 max-w-[146px]" },
  {
    id: "zuellig-pharma",
    name: "Zuellig Pharma",
    src: "/images/logos/zuellig-pharma.svg",
    sizeClass: "max-h-9 sm:max-h-10 max-w-[146px]",
  },
];

function LogoTrack({
  items,
  reverse = false,
}: {
  items: BrandLogoItem[];
  reverse?: boolean;
}) {
  return (
    <div className={reverse ? "animate-marquee-reverse" : "animate-marquee"}>
      {[0, 1].map((dup) => (
        <div
          key={dup}
          aria-hidden={dup === 1}
          className="flex shrink-0 items-center gap-3.5 sm:gap-4 pr-3.5 sm:pr-4"
        >
          {items.map((brand) => (
            <div
              key={`${dup}-${brand.id}`}
              title={brand.name}
              className="group flex h-16 sm:h-[68px] min-w-[142px] sm:min-w-[158px] items-center justify-center rounded-xl border border-[#D6E4F5] bg-white px-5 shadow-[0_2px_10px_rgba(15,41,82,0.04)] transition-all duration-300 hover:border-[#93C5FD] hover:shadow-[0_6px_18px_rgba(11,94,215,0.09)]"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={brand.src}
                alt={brand.name}
                decoding="async"
                className={`w-auto object-contain select-none transition-transform duration-300 group-hover:scale-[1.04] ${
                  brand.sizeClass ?? "max-h-8 sm:max-h-9 max-w-[132px]"
                }`}
              />
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

export function BrandLogoMarquee() {
  const { locale } = useLanguage();

  return (
    <div className="w-full bg-[#F4F8FD] text-[#0A1D3B] py-12 border-y border-[#D6E4F5]">
      <div className="px-5 sm:px-8 lg:px-14 mb-7 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#0B5ED7]">
          {locale === "vi"
            ? "ĐƯỢC TIN TƯỞNG BỞI HƠN 200 NHÃN HÀNG VÀ ĐƠN VỊ TỔ CHỨC"
            : "TRUSTED BY OVER 200 GLOBAL BRANDS AND INSTITUTIONS"}
        </p>
        <span className="text-xs font-medium text-[#475569]">
          {locale === "vi"
            ? "Tài chính, Công nghệ, Y khoa, Ngoại giao và Lifestyle"
            : "Finance, Tech, Healthcare, Diplomacy and Lifestyle"}
        </span>
      </div>

      <div className="marquee-wrapper relative space-y-3.5 sm:space-y-4 overflow-hidden select-none">
        {/* Soft horizontal edge fades matching #F4F8FD mist */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 sm:w-20 bg-gradient-to-r from-[#F4F8FD] to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 sm:w-20 bg-gradient-to-l from-[#F4F8FD] to-transparent"
        />

        <LogoTrack items={ROW_ONE} />
        <LogoTrack items={ROW_TWO} reverse />
      </div>
    </div>
  );
}
