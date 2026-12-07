import type { Metadata } from "next";
import { Be_Vietnam_Pro, Cormorant_Garamond } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

const beVietnam = Be_Vietnam_Pro({
  subsets: ["latin", "vietnamese"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://mcquynhnhi.vn"
  ),
  title: "MC Song Ngữ Quỳnh Nhi — Official Portfolio",
  description:
    "Official Bilingual MC Portfolio of Nguyễn Huỳnh Quỳnh Nhi — Quán Quân MC Skill Hub 2026, Giải Thưởng EMC Luxury Bilingual MC, Top 30 HTV The TVFace 2025. Đồng hành cùng hơn 200+ nhãn hàng tại Việt Nam và quốc tế.",
  keywords: [
    "MC Quỳnh Nhi",
    "MC Song Ngữ Quỳnh Nhi",
    "MC sự kiện TP.HCM",
    "Bilingual MC Vietnam",
    "MC hội nghị",
    "MC Gala Dinner",
    "MC Skill Hub 2026",
  ],
  openGraph: {
    title: "MC Song Ngữ Quỳnh Nhi — Official Portfolio",
    description:
      "“Tôi không chỉ dẫn chương trình — Tôi dẫn dắt cảm xúc.” Khám phá hành trình, phong cách dẫn dắt và showreel thực tế của MC Song Ngữ Quỳnh Nhi.",
    type: "website",
    images: [
      {
        url: "/images/editorial/hero-portrait.webp",
        width: 1680,
        height: 1694,
        alt: "MC Song Ngữ Quỳnh Nhi",
      },
    ],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="vi"
      className={`${cormorant.variable} ${beVietnam.variable} scroll-smooth antialiased`}
    >
      <body className="min-h-screen w-full overflow-x-hidden bg-white text-[#0A1D3B] font-sans selection:bg-[#1446A0] selection:text-white">
        {children}
      </body>
    </html>
  );
}
