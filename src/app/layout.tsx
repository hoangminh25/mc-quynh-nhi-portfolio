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
    process.env.NEXT_PUBLIC_SITE_URL ||
      (process.env.VERCEL_PROJECT_PRODUCTION_URL
        ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
        : "https://mc-quynh-nhi-portfolio.vercel.app")
  ),
  title: "MC Song Ngữ Quỳnh Nhi | Official Portfolio",
  description:
    "Portfolio chính thức của MC Nguyễn Huỳnh Quỳnh Nhi: Quán quân MC Skill Hub và Top 30 The TVFace 2025. Đồng hành cùng các thương hiệu, tập đoàn quốc tế như HSBC, 3M, LG, Lenovo, Intel, VNPT, FPT đến các chương trình đối ngoại cấp Nhà nước.",
  keywords: [
    "MC Quỳnh Nhi",
    "MC Song Ngữ Quỳnh Nhi",
    "MC sự kiện TP.HCM",
    "Bilingual MC Vietnam",
    "MC hội nghị",
    "MC Gala Dinner",
    "MC Skill Hub",
  ],
  openGraph: {
    url: "/",
    siteName: "MC Song Ngữ Quỳnh Nhi",
    locale: "vi_VN",
    title: "MC Song Ngữ Quỳnh Nhi | Official Portfolio",
    description:
      "“Tôi không chỉ dẫn chương trình, tôi dẫn dắt cảm xúc.” Khám phá hành trình, phong cách dẫn dắt và showreel thực tế của MC Song Ngữ Quỳnh Nhi.",
    type: "website",
    images: [
      {
        url: "/images/og-preview.jpg",
        width: 1200,
        height: 630,
        alt: "MC Song Ngữ Quỳnh Nhi Official Portfolio",
        type: "image/jpeg",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "MC Song Ngữ Quỳnh Nhi | Official Portfolio",
    description:
      "Quán quân MC Skill Hub và Top 30 The TVFace 2025. Khám phá hành trình, phong cách dẫn dắt và showreel thực tế của MC Song Ngữ Quỳnh Nhi.",
    images: ["/images/og-preview.jpg"],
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
