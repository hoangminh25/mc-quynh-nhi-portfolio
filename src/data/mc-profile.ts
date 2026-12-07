export type Locale = "vi" | "en";

export interface LocalizedText {
  vi: string;
  en: string;
}

export type EventCategory =
  | "all"
  | "diplomacy"
  | "tech"
  | "brand"
  | "medical"
  | "corporate"
  | "entertainment";

export type HostingStyleId =
  | "diplomatic"
  | "conference"
  | "gala"
  | "festival"
  | "wedding";

export interface AwardItem {
  id: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  year: string;
  description: LocalizedText;
  image: string;
  videoId?: string;
}

export interface HostingStyleItem {
  id: HostingStyleId;
  title: LocalizedText;
  tagline: LocalizedText;
  description: LocalizedText;
  formats: LocalizedText[];
  toneTags: LocalizedText[];
  image: string;
}

export interface EventCaseStudy {
  id: string;
  title: LocalizedText;
  client: string;
  category: Exclude<EventCategory, "all">;
  languageBadge: "Bilingual VI–EN" | "Tiếng Việt" | "English";
  dateOrYear: string;
  venueOrContext: LocalizedText;
  summary: LocalizedText;
  cover: string;
  coverPosition?: string;
  posterImage: string;
  videoId?: string;
  featured?: boolean;
}

export interface ShowreelClip {
  id: string;
  title: LocalizedText;
  clientOrProgram: string;
  group: "spotlight" | "en" | "vi";
  languageLabel: string;
  categoryLabel: LocalizedText;
  fileId: string;
  poster: string;
  posterPosition?: string;
}

export const PROFILE_INFO = {
  fullName: "Nguyễn Huỳnh Quỳnh Nhi",
  stageName: {
    vi: "MC Song Ngữ Quỳnh Nhi",
    en: "Bilingual MC Quỳnh Nhi",
  },
  dob: "17/02/1999",
  accent: {
    vi: "Miền Nam truyền cảm · Song ngữ Việt – Anh",
    en: "Warm Southern Vietnamese · Fluent English",
  },
  height: "1m68",
  weight: "48kg",
  base: {
    vi: "TP. Hồ Chí Minh (Nhận sự kiện toàn quốc & quốc tế)",
    en: "Ho Chi Minh City (Nationwide & International)",
  },
  skills: {
    vi: [
      "MC Song ngữ Anh – Việt",
      "Hội nghị & Diễn đàn Quốc tế",
      "Sự kiện Thương hiệu & Doanh nghiệp",
      "Contemporary Wedding",
      "Livestream Tài chính – Ngân hàng",
      "Biên đạo & Dàn dựng Sân khấu",
    ],
    en: [
      "Bilingual EN – VI Hosting",
      "International Conferences & Forums",
      "Corporate & Brand Launches",
      "Contemporary Weddings",
      "Banking & FinTech Livestreams",
      "Stage Direction & Choreography",
    ],
  },
  philosophyQuote: {
    vi: "“Tôi không chỉ dẫn chương trình — Tôi dẫn dắt cảm xúc.”",
    en: "“I'm not just hosting an event — I'm guiding emotion.”",
  },
  personalHighlight: {
    vi: [
      "Với Quỳnh Nhi, sức hút của một người dẫn chương trình không nằm ở những lời hoa mỹ, mà ở khả năng lắng nghe nhịp đập của khán phòng và giữ cho cảm xúc chảy trọn vẹn từ phút khai mạc đến lời chào kết.",
      "Sở hữu chất giọng miền Nam ấm áp cùng sự linh hoạt trong ngôn ngữ Việt – Anh, Quỳnh Nhi luôn dành thời gian tìm hiểu sâu câu chuyện của từng nhãn hàng trước khi bước lên sân khấu. Nhờ vậy, dù đứng trước bàn tiệc ngoại giao trang trọng, hội nghị công nghệ – y khoa chuyên sâu hay sân khấu giải trí sôi động, cô đều có thể trò chuyện tự nhiên và chạm đến từng vị khách mời.",
    ],
    en: [
      "To Quỳnh Nhi, true stage presence is never about reciting polished lines—it is about sensing the room's heartbeat and carrying its emotion effortlessly from the opening cue to the final applause.",
      "With a warm Southern Vietnamese voice and natural English fluency, she immerses herself in every brand's story long before stepping onstage. Whether guiding a diplomatic reception, moderating a technical or medical forum, or igniting a festive crowd, she makes every guest feel genuinely spoken to.",
    ],
  },
  hostingPhilosophy: {
    vi: "MC Quỳnh Nhi không đóng khung mình ở bất kỳ phong cách dẫn nhất định nào: vừa sang trọng, chuẩn mực trong hội nghị ngoại giao, vừa rực rỡ ở các đêm Gala Luxury, lại sẵn sàng bùng nổ năng lượng trẻ trung tại các lễ hội âm nhạc và Teambuilding doanh nghiệp.",
    en: "MC Quỳnh Nhi never confines herself to a single mold—shifting effortlessly from poised diplomatic protocol and formal medical congresses to radiant luxury galas, modern bilingual weddings, and high-energy outdoor festivals.",
  },
  closingQuote: {
    vi: "Mỗi cuộc gặp gỡ là một cơ duyên, mỗi hành trình đồng hành là một dấu ấn đáng nhớ. Trân trọng cảm ơn Quý Đối tác và Quý Khách hàng đã tin tưởng lựa chọn MC Quỳnh Nhi.",
    en: "Every encounter is a meaningful connection; every journey together leaves a lasting mark. Sincere thanks to our Partners and Clients for trusting MC Quỳnh Nhi.",
  },
  stats: [
    {
      value: 200,
      suffix: "+",
      label: { vi: "Nhãn hàng đồng hành", en: "Partner Brands" },
    },
    {
      value: 300,
      suffix: "+",
      label: { vi: "Khách hàng & Sự kiện", en: "Clients & Events" },
    },
    {
      value: 3,
      prefix: "0",
      suffix: "+",
      label: { vi: "Năm kinh nghiệm MC Song ngữ", en: "Years Bilingual Hosting" },
    },
    {
      value: 8,
      prefix: "0",
      suffix: "+",
      label: { vi: "Năm biên đạo & Sân khấu", en: "Years Stage & Choreography" },
    },
  ],
  // Cập nhật thông tin liên hệ trực tiếp tại đây
  contact: {
    hotlineDisplay: "09xx xxx xxx",
    email: "booking@mcquynhnhi.vn",
  },
};

export const BRAND_LOGOS: string[] = [
  "HSBC",
  "3M",
  "LG",
  "Lenovo",
  "Intel",
  "VNPT",
  "FPT",
  "Epson",
  "Konica Minolta",
  "Bitdefender",
  "GoodWe",
  "Jinko Solar",
  "BYD Energy",
  "ShopeeFood",
  "Spotify",
  "Suzuki",
  "Long Châu",
  "Dược Hậu Giang",
  "Imexpharm",
  "Zuellig Pharma",
  "JW Marriott",
  "VTV9",
  "UBND TP.HCM",
  "Sở KH&CN TP.HCM",
  "MMA Vietnam",
  "UEH",
  "Gamuda Land",
  "Eurofins Gentis",
  "BNI",
  "TCL",
  "Thermomix",
  "Vietsunshine",
];

export const AWARDS: AwardItem[] = [
  {
    id: "mc-skill-hub-2026",
    title: {
      vi: "Quán Quân MC Skill Hub 2026",
      en: "Champion — MC Skill Hub 2026",
    },
    subtitle: {
      vi: "Giải Nhất Toàn Cuộc Thi · Phần Thi Tango Song Ngữ",
      en: "Grand Winner · Bilingual Stage Showcase",
    },
    year: "2026",
    description: {
      vi: "Chinh phục hội đồng giám khảo chuyên môn bằng bản lĩnh làm chủ sân khấu, khả năng chuyển ngữ Anh – Việt tức thời và chiều sâu cảm xúc trong đêm Chung kết.",
      en: "Crowned Grand Champion after captivating the judging panel with commanding stage presence, seamless Vietnamese–English transitions, and emotional storytelling.",
    },
    image: "/images/editorial/award-champion.webp",
    videoId: "1rIhz9lNU1hM3itPmeUDi6H3EURMG51AA",
  },
  {
    id: "emc-luxury-bilingual",
    title: {
      vi: "Giải Thưởng EMC — Luxury Bilingual MC",
      en: "EMC Award — Luxury Bilingual MC",
    },
    subtitle: {
      vi: "Danh Hiệu MC Sang Trọng & Song Ngữ Tiêu Biểu",
      en: "Signature Luxury & Bilingual Event Host Distinction",
    },
    year: "2025",
    description: {
      vi: "Ghi nhận phong thái thanh lịch, chuẩn mực ngoại giao và gu thẩm mỹ sân khấu phù hợp với các sự kiện cao cấp của tập đoàn đa quốc gia.",
      en: "Honored for refined stage elegance, executive poise, and vocal warmth tailored to luxury brand launches and multinational galas.",
    },
    image: "/images/editorial/award-emc.webp",
  },
  {
    id: "the-tvface-2025",
    title: {
      vi: "Top 30 — The TVFace 2025 (HTV)",
      en: "Top 30 — The TVFace 2025 (HTV)",
    },
    subtitle: {
      vi: "Gương Mặt Truyền Hình 2025 — Đài Truyền Hình TP.HCM",
      en: "Television Face Contest — Ho Chi Minh City Television",
    },
    year: "2025",
    description: {
      vi: "Khẳng định tư duy biên tập truyền hình, khả năng tương tác ống kính sắc bén và kỹ năng xử lý tình huống trực tiếp trước hàng ngàn khán giả.",
      en: "Recognized at HTV's flagship presenter competition for editorial sharpness, on-camera charisma, and live broadcast composure.",
    },
    image: "/images/editorial/award-tvface.webp",
  },
  {
    id: "nn1-mic-academy",
    title: {
      vi: "Á Quân 1 — MC Toàn Năng",
      en: "1st Runner-Up — Versatile MC",
    },
    subtitle: {
      vi: "NN1 Mic Academy · Cuộc Thi MC Toàn Năng Lần 1",
      en: "NN1 Mic Academy · All-Round MC Competition",
    },
    year: "2025",
    description: {
      vi: "Minh chứng cho sự đa năng ở mọi thể loại sân khấu từ chính luận trang trọng đến talkshow và hoạt náo giải trí.",
      en: "Validated across diverse stage formats—from formal corporate ceremonies to unscripted talkshows and audience activation.",
    },
    image: "/images/editorial/award-nn1.webp",
  },
];

export const HOSTING_STYLES: HostingStyleItem[] = [
  {
    id: "diplomatic",
    title: {
      vi: "Ngoại Giao & Chính Phủ",
      en: "Diplomatic & State Protocol",
    },
    tagline: {
      vi: "Chuẩn mực nghi thức · Trang trọng · Đối ngoại quốc tế",
      en: "Protocol Precision · Dignified Poise · Bilateral Ties",
    },
    description: {
      vi: "Dẫn dắt các buổi tiếp đón đoàn ngoại giao, lễ ra mắt nền tảng cấp thành phố và chương trình nghệ thuật nhà nước với thần thái chuẩn mực, phát âm danh xưng và tên riêng quốc tế chính xác.",
      en: "Commanding official receptions, municipal launches, and state cultural programs with strict protocol accuracy, dignified pacing, and exact pronunciation of international dignitaries.",
    },
    formats: [
      { vi: "Đón đoàn Ngoại giao", en: "Diplomatic Receptions" },
      { vi: "Sự kiện UBND & Sở Ngành", en: "Government Launches" },
      { vi: "Lễ Khởi công – Khánh thành", en: "Groundbreaking & Ribbon-Cutting" },
    ],
    toneTags: [
      { vi: "Áo dài truyền thống", en: "Formal Áo Dài" },
      { vi: "Song ngữ chuẩn mực", en: "Formal Bilingual" },
    ],
    image: "/images/editorial/style-diplomatic.webp",
  },
  {
    id: "conference",
    title: {
      vi: "Hội Nghị, AI & Y Khoa",
      en: "Tech, AI & Medical Congress",
    },
    tagline: {
      vi: "Sắc bén thuật ngữ · Điều phối Q&A · Chuyên sâu B2B",
      en: "Domain Fluency · Executive Q&A · B2B Authority",
    },
    description: {
      vi: "Làm chủ thuật ngữ chuyên ngành Công nghệ AI, An ninh mạng, Y khoa – Dược phẩm và Tài chính. Điều phối mượt mà các phiên tọa đàm (Panel Discussion) cùng diễn giả trong nước và quốc tế.",
      en: "Fluent in AI, cybersecurity, enterprise IT, pharmaceutical, and medical congress terminology while moderating live bilingual panels and shareholder meetings.",
    },
    formats: [
      { vi: "Hội nghị Y khoa & Dược", en: "Medical & Pharma Congresses" },
      { vi: "Diễn đàn AI & An ninh mạng", en: "AI & Cybersecurity Forums" },
      { vi: "Đại hội Cổ đông & Talkshow", en: "AGM & Executive Panels" },
    ],
    toneTags: [
      { vi: "Smart Business Suit", en: "Executive Tailoring" },
      { vi: "Dẫn dắt Panel Q&A", en: "Panel Moderation" },
    ],
    image: "/images/editorial/style-conference.webp",
  },
  {
    id: "gala",
    title: {
      vi: "Luxury Gala & Brand Launch",
      en: "Luxury Gala & Brand Launch",
    },
    tagline: {
      vi: "Thanh lịch · Tôn vinh thương hiệu · Bùng nổ cao trào",
      en: "Editorial Glamour · Brand Elevation · Key-Moment Pacing",
    },
    description: {
      vi: "Nâng tầm giá trị sản phẩm mới và đêm tiệc tri ân khách hàng VIP bằng chất giọng truyền cảm, khả năng đẩy cao trào khoảnh khắc key-moment và kết nối cảm xúc cùng ban lãnh đạo.",
      en: "Elevating flagship product reveals and VIP gala dinners with warm storytelling, crisp English–Vietnamese delivery, and unforgettable key-moment choreography.",
    },
    formats: [
      { vi: "Khai trương Thương hiệu Quốc tế", en: "Global Brand Openings" },
      { vi: "Ra mắt Sản phẩm Cao cấp", en: "Luxury Product Launches" },
      { vi: "Gala Dinner & Lễ Vinh danh", en: "Gala Dinners & Awards" },
    ],
    toneTags: [
      { vi: "Dạ hội Couture", en: "Couture Evening Gown" },
      { vi: "Key-Moment Cue", en: "Precision Stage Cue" },
    ],
    image: "/images/editorial/style-gala.webp",
  },
  {
    id: "festival",
    title: {
      vi: "Lễ Hội, Âm Nhạc & Hoạt Náo",
      en: "Festivals, Music & Activation",
    },
    tagline: {
      vi: "Nhiệt huyết sân khấu lớn · Tương tác đám đông",
      en: "Crowd Energy · Mainstage Flow · Brand Activation",
    },
    description: {
      vi: "Khuấy động hàng ngàn khán giả tại Phố đi bộ Nguyễn Huệ, đại hội âm nhạc – ẩm thực và giải đấu thể thao với nguồn năng lượng tươi trẻ, bắt nhịp nhanh và ứng biến linh hoạt.",
      en: "Igniting thousands of attendees across Nguyen Hue Walking Street concerts, mega brand activations, and sports tournaments with infectious energy and nimble improvisation.",
    },
    formats: [
      { vi: "Festival & Countdown", en: "Festivals & Countdowns" },
      { vi: "Brand Activation & Công chiếu phim", en: "Activations & Film Premieres" },
      { vi: "Giải Thể thao & UniTour", en: "Sports & University Tours" },
    ],
    toneTags: [
      { vi: "Năng lượng bùng nổ", en: "High-Voltage Crowd" },
      { vi: "Ứng biến linh hoạt", en: "Live Improvisation" },
    ],
    image: "/images/editorial/style-festival.webp",
  },
  {
    id: "wedding",
    title: {
      vi: "Tiệc Cưới & Teambuilding",
      en: "Contemporary Wedding & Bonding",
    },
    tagline: {
      vi: "Tinh tế chạm cảm xúc · Kết nối tập thể gắn kết",
      en: "Intimate Storytelling · Modern Bilingual Ceremonies",
    },
    description: {
      vi: "Biến nghi lễ tiệc cưới song ngữ trở thành câu chuyện tình yêu tinh tế không rập khuôn, đồng thời dẫn dắt các hoạt động Teambuilding ngoài trời đầy gắn kết cho các tập đoàn lớn.",
      en: "Crafting heartfelt, un-clichéd bilingual wedding ceremonies for modern couples alongside energizing corporate teambuilding retreats.",
    },
    formats: [
      { vi: "Tiệc cưới Song ngữ Hiện đại", en: "Bilingual Contemporary Weddings" },
      { vi: "Teambuilding Doanh nghiệp", en: "Corporate Teambuilding" },
      { vi: "Tiệc Thôi nôi & Gia đình VIP", en: "Private Milestone Celebrations" },
    ],
    toneTags: [
      { vi: "Dẫn dắt cảm xúc", en: "Heartfelt Narration" },
      { vi: "Hoạt náo gắn kết", en: "Team Bonding" },
    ],
    image: "/images/editorial/style-wedding.webp",
  },
];

export const PORTFOLIO_CATEGORIES: { id: EventCategory; label: LocalizedText }[] = [
  { id: "all", label: { vi: "Tất Cả Dự Án", en: "All Projects" } },
  { id: "diplomacy", label: { vi: "Ngoại Giao & Văn Hoá", en: "Diplomacy & Culture" } },
  { id: "tech", label: { vi: "Công Nghệ, AI & Viễn Thông", en: "Tech, AI & Telecom" } },
  { id: "brand", label: { vi: "Thương Hiệu & Tài Chính", en: "Brands & Banking" } },
  { id: "medical", label: { vi: "Y Khoa & Dược Phẩm", en: "Medical & Pharma" } },
  { id: "corporate", label: { vi: "Doanh Nghiệp & Năng Lượng", en: "Corporate & Energy" } },
  { id: "entertainment", label: { vi: "Giải Trí, Lễ Hội & Thể Thao", en: "Festivals & Sports" } },
];

export const FEATURED_EVENTS: EventCaseStudy[] = [
  {
    id: "slovakia-vietnam",
    title: {
      vi: "Nghệ Thuật Giao Lưu Hợp Tác Hữu Nghị Slovakia & Việt Nam",
      en: "Slovakia – Vietnam Cultural & Diplomatic Friendship Gala",
    },
    client: "UBND TP.HCM × Bộ Văn Hoá CH Slovakia",
    category: "diplomacy",
    languageBadge: "Bilingual VI–EN",
    dateOrYear: "14/04/2026",
    venueOrContext: {
      vi: "Đón tiếp Bộ trưởng Bộ Văn hóa Cộng hòa Slovakia tại TP.HCM",
      en: "Official Welcome Reception for Slovakia's Minister of Culture in HCMC",
    },
    summary: {
      vi: "Đảm nhận vai trò MC Song ngữ dẫn dắt chương trình nghệ thuật đối ngoại cấp cao chào mừng Bà Martina Šimkovičová cùng lãnh đạo TP.HCM.",
      en: "Led the official bilingual diplomatic ceremony welcoming Minister Martina Šimkovičová and Ho Chi Minh City leadership.",
    },
    cover: "/images/editorial/flagship-slovakia.webp",
    coverPosition: "object-[50%_30%]",
    posterImage: "/images/posters/page-08.webp",
    videoId: "1kp6ckY9g_mM2Y-42GmbhMqrZatkwvRR2",
    featured: true,
  },
  {
    id: "hsbc-phu-my-hung",
    title: {
      vi: "Lễ Khai Trương Văn Phòng HSBC Phú Mỹ Hưng",
      en: "HSBC Phu My Hung Grand Opening Ceremony",
    },
    client: "HSBC Vietnam",
    category: "brand",
    languageBadge: "Bilingual VI–EN",
    dateOrYear: "04/03/2026",
    venueOrContext: {
      vi: "Nâng cấp trải nghiệm, nâng tầm vị thế — TP.HCM",
      en: "Enhanced Experience, Elevated Presence — HCMC",
    },
    summary: {
      vi: "Dẫn song ngữ Anh – Việt nghi thức khai trương chi nhánh mới của ngân hàng toàn cầu HSBC trước ban giám đốc quốc tế và khách hàng ưu tiên.",
      en: "Hosted HSBC's bilingual ribbon-cutting ceremony for international executives and premier banking guests.",
    },
    cover: "/images/editorial/flagship-hsbc.webp",
    coverPosition: "object-[50%_20%]",
    posterImage: "/images/posters/page-24.webp",
    videoId: "1J2c-G28Rp7oZW55TUDXp1Dg3E_k5h8Jh",
    featured: true,
  },
  {
    id: "3m-pro-shop",
    title: {
      vi: "Khai Trương 3M Pro Shop & 3M Training Việt Nam",
      en: "3M Pro Shop & 3M Training Center Grand Opening",
    },
    client: "3M Vietnam",
    category: "brand",
    languageBadge: "Bilingual VI–EN",
    dateOrYear: "20/06/2026",
    venueOrContext: {
      vi: "Sự kiện khai trương 3M Pro Shop đầu tiên tại Việt Nam",
      en: "First Flagship 3M Pro Shop & Training Center in Vietnam",
    },
    summary: {
      vi: "Dẫn dắt lễ khai trương chuỗi 3M Pro Shop đầu tiên tại Việt Nam với phong thái sang trọng, kết nối mượt mà phần phát biểu từ chuyên gia toàn cầu.",
      en: "Anchored 3M Vietnam's debut flagship launch with poised bilingual pacing and executive stage interviews.",
    },
    cover: "/images/editorial/flagship-3m.webp",
    coverPosition: "object-top",
    posterImage: "/images/posters/page-14.webp",
    videoId: "1AjEspmP4kV6OOLVLVrtd4g8K89xIJRqo",
    featured: true,
  },
  {
    id: "vietsunshine-2026",
    title: {
      vi: "Chuỗi Hội Thảo Vietsunshine 2026 — Partner Connect",
      en: "Vietsunshine 2026 Tech Series — Partner Connect",
    },
    client: "Vietsunshine · Everpure · Trellix · Rubrik · Akamai · OPSWAT",
    category: "tech",
    languageBadge: "Bilingual VI–EN",
    dateOrYear: "15/07/2026",
    venueOrContext: {
      vi: "Hội nghị An ninh mạng & Hạ tầng Dữ liệu Doanh nghiệp",
      en: "Enterprise Cybersecurity & Cloud Infrastructure Summit",
    },
    summary: {
      vi: "Đồng hành cùng chuỗi hội thảo công nghệ quy tụ 5 hãng bảo mật hàng đầu thế giới, điều phối song ngữ các phiên keynote chuyên sâu.",
      en: "Hosted Vietsunshine's multi-vendor summit featuring Everpure, Trellix, Rubrik, Akamai, and OPSWAT.",
    },
    cover: "/images/events/vietsunshine-2026.webp",
    posterImage: "/images/posters/page-18.webp",
    videoId: "1avDtPprCmWB6C6yrFiXlGy7E94nBZFyp",
    featured: true,
  },
  {
    id: "viges-2026",
    title: {
      vi: "Hội Nghị Nội Soi Tiêu Hoá Toàn Quốc Lần II — VIGES 2026",
      en: "2nd Vietnam Interventional Gastroenterological Endoscopy Congress — VIGES 2026",
    },
    client: "VIGES · Fujifilm Medical",
    category: "medical",
    languageBadge: "Bilingual VI–EN",
    dateOrYear: "05/2026",
    venueOrContext: {
      vi: "Lễ Khai mạc & Bế mạc Hội nghị Y khoa Toàn quốc",
      en: "Opening & Closing Ceremonies · National Medical Congress",
    },
    summary: {
      vi: "Dẫn dắt phiên khai mạc, vinh danh diễn giả và đêm Gala Dinner trước hàng trăm giáo sư, bác sĩ đầu ngành trong nước và Nhật Bản.",
      en: "Led opening and closing plenary ceremonies plus Gala Dinner for leading gastroenterology specialists from Vietnam and Japan.",
    },
    cover: "/images/events/viges-2026.webp",
    posterImage: "/images/posters/page-09.webp",
    featured: true,
  },
  {
    id: "techport-tphcm",
    title: {
      vi: "Lễ Ra Mắt Sàn Giao Dịch Công Nghệ TP.HCM — TECHPORT",
      en: "Launch Ceremony of HCMC Technology Exchange Platform — TECHPORT",
    },
    client: "UBND TP.HCM & Sở Khoa Học & Công Nghệ TP.HCM",
    category: "diplomacy",
    languageBadge: "Tiếng Việt",
    dateOrYear: "20/03/2026",
    venueOrContext: {
      vi: "Sự kiện chuyển giao & thương mại hóa công nghệ cấp Thành phố",
      en: "Municipal Science & Technology Exchange Official Launch",
    },
    summary: {
      vi: "Thực hiện nghi thức ra mắt phiên bản mới Sàn giao dịch Công nghệ TP.HCM với sự tham dự của lãnh đạo thành phố, viện nghiên cứu và doanh nghiệp.",
      en: "Anchored the official government launch of TECHPORT's new platform with municipal leaders and research institutions.",
    },
    cover: "/images/events/techport-tphcm.webp",
    posterImage: "/images/posters/page-10.webp",
    videoId: "1JpqoaesDSvSUnyPcJe-UaLaQDsWH9X0V",
  },
  {
    id: "mma-ueh-ai",
    title: {
      vi: "Hội Thảo AI — MMA Vietnam & Đại Học Kinh Tế TP.HCM (UEH)",
      en: "AI & Future Marketers Symposium — MMA Vietnam × UEH",
    },
    client: "MMA Vietnam × UEH",
    category: "tech",
    languageBadge: "Bilingual VI–EN",
    dateOrYear: "2026",
    venueOrContext: {
      vi: "Hội trường lớn UEH · Điều phối Q&A cùng chuyên gia Marketing & AI",
      en: "UEH Grand Auditorium · Moderating Q&A with Marketing & AI Leaders",
    },
    summary: {
      vi: "Dẫn dắt chương trình và điều phối phiên Q&A chuyên đề trí tuệ nhân tạo ứng dụng trong tiếp thị hiện đại.",
      en: "Moderated keynote talks and live Q&A panels exploring AI transformation in modern marketing.",
    },
    cover: "/images/events/mma-ueh-ai.webp",
    posterImage: "/images/posters/page-11.webp",
    videoId: "1gYAU5Ex5Ql2Zm5c9jZR0hxTK9kDKrl9a",
  },
  {
    id: "pho-di-bo-nguyen-hue",
    title: {
      vi: "Phố Đi Bộ Nguyễn Huệ — Giao Lưu Văn Hoá Nghệ Thuật",
      en: "Nguyen Hue Walking Street — Cultural & Art Exchange",
    },
    client: "Trung tâm Văn hoá Nghệ thuật TP.HCM",
    category: "diplomacy",
    languageBadge: "Bilingual VI–EN",
    dateOrYear: "2025",
    venueOrContext: {
      vi: "Sân khấu ngoài trời trước UBND TP.HCM với hàng ngàn khán giả",
      en: "Open-air mainstage in front of Ho Chi Minh City Hall",
    },
    summary: {
      vi: "Truyền tải nét đẹp văn hóa dân tộc bằng cả tiếng Việt và tiếng Anh tới du khách quốc tế và công chúng ngay tại trung tâm thành phố.",
      en: "Showcased Vietnamese cultural performances bilingually to thousands of locals and international visitors.",
    },
    cover: "/images/events/pho-di-bo-nguyen-hue.webp",
    posterImage: "/images/posters/page-12.webp",
    videoId: "1AVYwRpwvAaEzDBEFXVHgHU07NG1zGvp7",
  },
  {
    id: "linerase-collagen",
    title: {
      vi: "Hội Thảo Khoa Học Thẩm Mỹ — Collagen Type I (Linerase)",
      en: "Aesthetic Medicine Congress — Linerase Collagen Type I",
    },
    client: "Linerase Vietnam · Hội Thẩm Mỹ Nội Khoa",
    category: "medical",
    languageBadge: "Bilingual VI–EN",
    dateOrYear: "28/07/2026",
    venueOrContext: {
      vi: "Hội thảo khoa học & đào tạo y khoa liên tục CME",
      en: "CME-Certified Scientific Symposium & Clinical Training",
    },
    summary: {
      vi: "Dẫn dắt hội thảo khoa học chuyên sâu về cơ chế tái tạo mô – da với sự tham gia của các bác sĩ da liễu và chuyên gia quốc tế.",
      en: "Hosted a scientific medical symposium with dermatologists and international aesthetic medicine experts.",
    },
    cover: "/images/events/linerase-collagen.webp",
    posterImage: "/images/posters/page-13.webp",
  },
  {
    id: "thanh-tan-industrial",
    title: {
      vi: "Lễ Khởi Công Cụm Công Nghiệp Thạnh Tân",
      en: "Thanh Tan Industrial Cluster Groundbreaking Ceremony",
    },
    client: "Cụm Công Nghiệp Thạnh Tân",
    category: "corporate",
    languageBadge: "Tiếng Việt",
    dateOrYear: "26/01/2026",
    venueOrContext: {
      vi: "Nghi thức xúc cát khởi công & đón tiếp lãnh đạo địa phương",
      en: "Official Groundbreaking Protocol & Local Leadership Reception",
    },
    summary: {
      vi: "Điều phối trang trọng các nghi thức khởi công dự án hạ tầng công nghiệp trọng điểm cùng đội lân sư rồng và pháo hoa sân khấu.",
      en: "Directed formal groundbreaking protocol and VIP ribbon ceremonies for a major industrial development.",
    },
    cover: "/images/events/thanh-tan-industrial.webp",
    posterImage: "/images/posters/page-15.webp",
  },
  {
    id: "ai-tro-ly-da-nhiem",
    title: {
      vi: "Ra Mắt Sản Phẩm AI Trợ Lý Đa Nhiệm (HLB × Sổ Bán Hàng)",
      en: "AI Multi-Task Assistant Product Launch (HLB × SoBanHang)",
    },
    client: "HLB × SoBanHang",
    category: "tech",
    languageBadge: "Tiếng Việt",
    dateOrYear: "2026",
    venueOrContext: {
      vi: "Sự kiện giới thiệu giải pháp trợ lý AI cho nhà bán hàng",
      en: "AI Assistant Keynote & Live Product Demo Showcase",
    },
    summary: {
      vi: "Dẫn dắt phần trình diễn trực tiếp các tính năng AI tự động hóa bán hàng và chăm sóc khách hàng trước cộng đồng doanh nghiệp SME.",
      en: "Anchored live product demos highlighting AI automation tools for SMEs and digital merchants.",
    },
    cover: "/images/events/ai-tro-ly-da-nhiem.webp",
    posterImage: "/images/posters/page-16.webp",
  },
  {
    id: "jinko-solar-byd",
    title: {
      vi: "Năng Lượng Xanh — Vinh Danh Những Nhà Kiến Tạo",
      en: "Green Energy Gala — Jinko Solar × Nam Viet Hung × BYD",
    },
    client: "Jinko Solar · Nam Việt Hưng · BYD Energy Storage",
    category: "corporate",
    languageBadge: "Bilingual VI–EN",
    dateOrYear: "22/05/2026",
    venueOrContext: {
      vi: "Hợp Lực Kiến Tạo Tương Lai Xanh · TP.HCM",
      en: "Co-Creating a Sustainable Green Future · HCMC",
    },
    summary: {
      vi: "Dẫn song ngữ hội nghị kỹ thuật năng lượng mặt trời và lễ vinh danh đối tác chiến lược của Jinko Solar và BYD Energy.",
      en: "Hosted the technical solar conference and partner awards gala for Jinko Solar and BYD Energy Storage.",
    },
    cover: "/images/events/jinko-solar-byd.webp",
    posterImage: "/images/posters/page-17.webp",
  },
  {
    id: "yep-thalo-jsc",
    title: {
      vi: "Year End Party — Thalo JSC 2025",
      en: "Thalo JSC Year End Party 2025 — Red Carpet Gala",
    },
    client: "Thalo JSC",
    category: "corporate",
    languageBadge: "Tiếng Việt",
    dateOrYear: "2025",
    venueOrContext: {
      vi: "Đêm tiệc tổng kết & vinh danh nhân sự xuất sắc",
      en: "Annual Celebration, Talent Showcase & Recognition Gala",
    },
    summary: {
      vi: "Dẫn dắt đêm tiệc tất niên ấm cúng nhưng rực rỡ sắc đỏ, kết nối ban lãnh đạo và các tiết mục văn nghệ nội bộ.",
      en: "Energized the annual red-tie gala celebrating team achievements, leadership speeches, and employee performances.",
    },
    cover: "/images/events/yep-thalo-jsc.webp",
    posterImage: "/images/posters/page-19.webp",
  },
  {
    id: "baoquyen-aimpoint-australia",
    title: {
      vi: "Lễ Ký Kết Chiến Lược Giáo Dục — Bảo Quyên & Aimpoint Australia",
      en: "Strategic Education Partnership — Bao Quyen & Aimpoint Australia",
    },
    client: "Bảo Quyên Education × Aimpoint Australia",
    category: "brand",
    languageBadge: "Bilingual VI–EN",
    dateOrYear: "2025",
    venueOrContext: {
      vi: "Cầu nối giữa các trường nghề Việt Nam và đối tác Australia",
      en: "Bilateral Vocational Education Signing Ceremony (Vietnam – Australia)",
    },
    summary: {
      vi: "Đảm nhiệm MC Song ngữ cho lễ ký kết hợp tác đào tạo và lộ trình việc làm quốc tế giữa đối tác Việt Nam và Úc.",
      en: "Bilingual ceremony host for the Vietnam–Australia vocational education and career pathway MOU signing.",
    },
    cover: "/images/events/baoquyen-aimpoint-australia.webp",
    posterImage: "/images/posters/page-20.webp",
  },
  {
    id: "lg-vua-y-bar",
    title: {
      vi: "Ra Mắt Sản Phẩm LG — Trải Nghiệm Vừa Ý Bar",
      en: "LG Luxury Appliance Launch — Vua Y Experience Bar",
    },
    client: "LG Electronics Vietnam",
    category: "brand",
    languageBadge: "Tiếng Việt",
    dateOrYear: "2025",
    venueOrContext: {
      vi: "Không gian trải nghiệm bếp thông minh & pha chế tương tác",
      en: "Boutique Smart Home & Interactive Lifestyle Experience",
    },
    summary: {
      vi: "Dẫn dắt trải nghiệm lifestyle tinh tế kết hợp cùng bartender và khách mời báo chí trong chuỗi ra mắt tủ lạnh cao cấp LG.",
      en: "Curated an intimate lifestyle reveal blending smart home demos and bespoke mixology for press and VIP guests.",
    },
    cover: "/images/events/lg-vua-y-bar.webp",
    posterImage: "/images/posters/page-21.webp",
    videoId: "1Vb9LuFLjK6QyGjmKGOZvKxF3ygiLPkUY",
  },
  {
    id: "thanh-am-tu-hao",
    title: {
      vi: "Chương Trình Ca Nhạc Nghệ Thuật — Thanh Âm Tự Hào",
      en: "Art & Patriotic Music Concert — Sounds of Pride",
    },
    client: "Chương Trình Nghệ Thuật Đặc Biệt",
    category: "diplomacy",
    languageBadge: "Tiếng Việt",
    dateOrYear: "2025",
    venueOrContext: {
      vi: "Nhà hát lớn · Dẫn dắt mạch cảm xúc chương trình nghệ thuật",
      en: "Grand Theater · Cultural & Musical Showcase",
    },
    summary: {
      vi: "Xuất hiện duyên dáng trong tà áo dài vàng sao đỏ, kết nối liền mạch các tiết mục múa nghệ thuật và ca nhạc truyền thống.",
      en: "Presented a deeply moving concert honoring Vietnamese heritage and contemporary musical talent.",
    },
    cover: "/images/events/thanh-am-tu-hao.webp",
    posterImage: "/images/posters/page-22.webp",
  },
  {
    id: "epson-mai-nguyen",
    title: {
      vi: "Hội Thảo Trải Nghiệm Công Nghệ In Ấn — Epson & Mai Nguyên",
      en: "Epson & Mai Nguyen Printing Technology Innovation Seminar",
    },
    client: "Epson Vietnam × Mai Nguyên",
    category: "tech",
    languageBadge: "Tiếng Việt",
    dateOrYear: "11/2025",
    venueOrContext: {
      vi: "Capella Parkview · Hội nghị khách hàng & trải nghiệm thiết bị",
      en: "Capella Parkview · Enterprise Printing Solutions Showcase",
    },
    summary: {
      vi: "Giới thiệu hệ sinh thái máy in công nghiệp Epson, điều phối lễ vinh danh đại lý xuất sắc và phần bốc thăm may mắn.",
      en: "Hosted Epson's enterprise hardware launch, partner recognition ceremony, and interactive customer showcase.",
    },
    cover: "/images/events/epson-mai-nguyen.webp",
    posterImage: "/images/posters/page-23.webp",
  },
  {
    id: "goodwe-vietnam-2026",
    title: {
      vi: "GoodWe's Path Forward in Vietnam: Into 2026",
      en: "GoodWe's Path Forward in Vietnam: Into 2026",
    },
    client: "GoodWe Solar Vietnam",
    category: "corporate",
    languageBadge: "Bilingual VI–EN",
    dateOrYear: "03/01/2026",
    venueOrContext: {
      vi: "Novotel Saigon Centre · Hội thảo & Tiệc tri ân khách hàng",
      en: "Novotel Saigon Centre · Executive Seminar & Appreciation Gala",
    },
    summary: {
      vi: "Dẫn song ngữ hội thảo định hình lộ trình năng lượng sạch 2026 và đêm tiệc tri ân đối tác chiến lược tại khách sạn 5 sao.",
      en: "Anchored GoodWe's 2026 strategic roadmap seminar and five-star partner appreciation dinner bilingually.",
    },
    cover: "/images/events/goodwe-vietnam-2026.webp",
    posterImage: "/images/posters/page-25.webp",
    videoId: "19JSmJif_uc2Uxp0ncsu_ivzpBHM1-a7x",
  },
  {
    id: "vntt-day-2025",
    title: {
      vi: "Lễ Vinh Danh & YEP — VNTT Day 2025",
      en: "VNTT Day 2025 — Recognition & Year End Gala",
    },
    client: "VNTT (Vietnam Technology & Telecommunication JSC)",
    category: "tech",
    languageBadge: "Tiếng Việt",
    dateOrYear: "09/01/2026",
    venueOrContext: {
      vi: "Tiệc ngoài trời quy mô hàng trăm khách mời doanh nghiệp",
      en: "Large-Scale Outdoor Corporate Gala & Awards",
    },
    summary: {
      vi: "Điều phối đêm vinh danh thành tựu công nghệ viễn thông và phần nâng ly chúc mừng năm mới cùng pháo hoa sân khấu.",
      en: "Led awards recognition and celebratory countdown moments for Vietnam Technology & Telecommunication JSC.",
    },
    cover: "/images/events/vntt-day-2025.webp",
    posterImage: "/images/posters/page-26.webp",
  },
  {
    id: "vnpt-trusted-data",
    title: {
      vi: "VNPT Trusted Data Forum 2026",
      en: "VNPT Trusted Data Forum 2026 — Cyber Immunity",
    },
    client: "VNPT (eContract · Cloud · Cyber Immunity)",
    category: "tech",
    languageBadge: "Tiếng Việt",
    dateOrYear: "30/12/2025",
    venueOrContext: {
      vi: "Diễn đàn Tương lai Dữ liệu Doanh nghiệp & Giá trị Pháp lý",
      en: "Enterprise Data Integrity & Legal Compliance Forum",
    },
    summary: {
      vi: "Dẫn dắt diễn đàn công nghệ và tiệc trưa kết nối tri ân khách hàng doanh nghiệp của Tập đoàn Bưu chính Viễn thông VNPT.",
      en: "Hosted VNPT's enterprise cybersecurity forum and executive networking luncheon in Ho Chi Minh City.",
    },
    cover: "/images/events/vnpt-trusted-data.webp",
    posterImage: "/images/posters/page-27.webp",
    videoId: "1tnVKFRCAzlsspLFl55j5lvW0pDAt2NQy",
  },
  {
    id: "long-chau-trikhang",
    title: {
      vi: "Hội Thảo Dược — Nhà Thuốc Long Châu × TriKhangPharma",
      en: "Clinical Pharmacy Seminar — Long Chau × TriKhangPharma",
    },
    client: "Hệ thống Nhà Thuốc FPT Long Châu × TriKhangPharma",
    category: "medical",
    languageBadge: "Tiếng Việt",
    dateOrYear: "27/03/2026",
    venueOrContext: {
      vi: "Đào tạo chuyên môn dược sĩ hệ thống Long Châu",
      en: "Pharmacist Clinical Training & Medical Symposium",
    },
    summary: {
      vi: "Điều phối chương trình đào tạo y khoa chuẩn xác cùng đội ngũ chuyên gia tiêu hóa và hàng trăm dược sĩ FPT Long Châu.",
      en: "Delivered crisp academic pacing for clinical pharmacist training hosted by FPT Long Chau and TriKhangPharma.",
    },
    cover: "/images/events/long-chau-trikhang.webp",
    posterImage: "/images/posters/page-28.webp",
    videoId: "1fdeSgWJxBDdqpE0PRUyJtPQ8mzaJODky",
  },
  {
    id: "esky-dong-tam",
    title: {
      vi: "Lễ Ra Mắt Trạm Sạc Di Động ESKY & Ký Kết Đồng Tâm",
      en: "ESKY Mobile EV Charging Launch × Dong Tam Strategic Signing",
    },
    client: "ESKY × Tập đoàn Đồng Tâm",
    category: "corporate",
    languageBadge: "Tiếng Việt",
    dateOrYear: "03/2026",
    venueOrContext: {
      vi: "Lễ ra mắt công nghệ hạ tầng xanh & ký kết hợp tác chiến lược",
      en: "Green Mobility Technology Reveal & Corporate Alliance",
    },
    summary: {
      vi: "Dẫn dắt lễ ký kết hợp tác chiến lược giữa ESKY và Đồng Tâm Group cùng phần trình diễn số liệu vận hành trạm sạc.",
      en: "Anchored the strategic partnership launch between ESKY and Dong Tam Group with executive data presentations.",
    },
    cover: "/images/events/esky-dong-tam.webp",
    posterImage: "/images/posters/page-29.webp",
  },
  {
    id: "konica-minolta-accurio",
    title: {
      vi: "Gala Dinner Accurio Day 2025 — Konica Minolta",
      en: "Konica Minolta — Accurio Day 2025 Gala Dinner",
    },
    client: "Konica Minolta Vietnam",
    category: "tech",
    languageBadge: "Bilingual VI–EN",
    dateOrYear: "21/08/2025",
    venueOrContext: {
      vi: "Reach Your Ambition — Kỷ niệm 20 năm công nghệ in kỹ thuật số",
      en: "20 Years of Print Possibilities — Executive Gala",
    },
    summary: {
      vi: "Tỏa sáng trong đầm dạ hội xanh cobalt, dẫn song ngữ đêm Gala Dinner và khóa đào tạo kỹ thuật viên toàn quốc của Konica Minolta.",
      en: "Hosted Konica Minolta's flagship Accurio Day Gala Dinner and technical summit in dual Vietnamese–English.",
    },
    cover: "/images/events/konica-minolta-accurio.webp",
    posterImage: "/images/posters/page-30.webp",
  },
  {
    id: "lenovo-intel-gala",
    title: {
      vi: "Teambuilding & Gala Dinner Lenovo Việt Nam × Intel",
      en: "Lenovo Vietnam × Intel — Teambuilding & AI Gala",
    },
    client: "Lenovo Vietnam × Intel",
    category: "entertainment",
    languageBadge: "Tiếng Việt",
    dateOrYear: "2025",
    venueOrContext: {
      vi: "Scale Your AI Success — Chuỗi hoạt động ban ngày & Gala buổi tối",
      en: "Full-Day Outdoor Teambuilding Transitioning into Luxury Gala",
    },
    summary: {
      vi: "Biến hóa linh hoạt từ MC hoạt náo ngoài trời năng động ban ngày sang nữ MC lộng lẫy dẫn dắt Gala công nghệ buổi tối cho Lenovo & Intel.",
      en: "Seamlessly shifted from energetic outdoor teambuilding host by day to glamorous evening gala emcee for Lenovo & Intel.",
    },
    cover: "/images/events/lenovo-intel-gala.webp",
    posterImage: "/images/posters/page-31.webp",
    videoId: "165dLgrulxbq-34Wl_AVaaePNMmdZv82m",
  },
  {
    id: "hose-supplies-teambuilding",
    title: {
      vi: "Team Building Hose Supplies VN — Vân Phong Bay",
      en: "Hose Supplies VN Beach Teambuilding — Van Phong Bay",
    },
    client: "Hose Supplies VN",
    category: "corporate",
    languageBadge: "Tiếng Việt",
    dateOrYear: "18/01/2026",
    venueOrContext: {
      vi: "Hoạt náo bãi biển & gắn kết tinh thần Together We Shine",
      en: "Coastal Corporate Retreat & Team Activation",
    },
    summary: {
      vi: "Dẫn dắt chuỗi trò chơi đồng đội bãi biển sôi động, nâng cao tinh thần đoàn kết cho toàn thể nhân sự doanh nghiệp.",
      en: "Directed high-energy beach challenges and team unity activities at Van Phong Bay.",
    },
    cover: "/images/events/hose-supplies-teambuilding.webp",
    posterImage: "/images/posters/page-32.webp",
  },
  {
    id: "countdown-con-dao-2026",
    title: {
      vi: "Countdown Côn Đảo 2026 — Đảo Xanh Vươn Mình Chào Xuân Mới",
      en: "Con Dao New Year Countdown 2026 — State Art Program",
    },
    client: "UBND Đặc Khu Côn Đảo",
    category: "diplomacy",
    languageBadge: "Tiếng Việt",
    dateOrYear: "2026",
    venueOrContext: {
      vi: "Chương trình nghệ thuật Đón Xuân Bính Ngọ 2026",
      en: "Municipal New Year Eve & Spring Broadcast Stage",
    },
    summary: {
      vi: "Đồng dẫn chương trình nghệ thuật quy mô lớn chào đón năm mới tại Côn Đảo cùng dàn nghệ sĩ và đông đảo người dân, du khách.",
      en: "Co-hosted Con Dao's flagship Countdown and Spring Art Show before thousands of residents and visitors.",
    },
    cover: "/images/events/countdown-con-dao-2026.webp",
    posterImage: "/images/posters/page-33.webp",
    videoId: "1vXobBEexRlS3YW1C8eg44ivEYHZO1Jb6",
  },
  {
    id: "shopeefood-mega-fest",
    title: {
      vi: "Đại Hội ShopeeFood 2025 — Mega Fest",
      en: "ShopeeFood Mega Fest 2025 — Creative Park",
    },
    client: "ShopeeFood Vietnam",
    category: "entertainment",
    languageBadge: "Tiếng Việt",
    dateOrYear: "18/10/2025",
    venueOrContext: {
      vi: "Công viên Sáng Tạo TP.HCM · Đại tiệc từ 09:00 – 23:00",
      en: "Creative Park HCMC · All-Day Youth & Brand Festival",
    },
    summary: {
      vi: "Truyền lửa cho ngày hội Gen Z sôi động suốt 14 tiếng với hàng loạt minigame sân khấu, tương tác cùng nghệ sĩ và nhãn hàng tài trợ.",
      en: "Fueled ShopeeFood's 14-hour mega festival with vibrant stage activations, brand games, and artist interactions.",
    },
    cover: "/images/events/shopeefood-mega-fest.webp",
    posterImage: "/images/posters/page-34.webp",
  },
  {
    id: "giai-the-thao-cau-long",
    title: {
      vi: "Đại Hội Thể Thao Cầu Lông Mở Rộng",
      en: "Open Badminton Championship & Sports Gala",
    },
    client: "Giải Đấu Thể Thao Toàn Quốc",
    category: "entertainment",
    languageBadge: "Tiếng Việt",
    dateOrYear: "2025",
    venueOrContext: {
      vi: "Khai mạc, bình luận trực tiếp & lễ trao cúp vô địch",
      en: "Opening Ceremony, Courtside Hosting & Trophy Presentation",
    },
    summary: {
      vi: "Dẫn dắt lễ khai mạc và trao giải thể thao với phong cách khỏe khoắn, trẻ trung và khuấy động tinh thần fair-play.",
      en: "Hosted tournament opening ceremonies and trophy presentations with athletic energy and polished pacing.",
    },
    cover: "/images/events/giai-the-thao-cau-long.webp",
    posterImage: "/images/posters/page-35.webp",
  },
];

export const SHOWREEL_CLIPS: ShowreelClip[] = [
  // Spotlight
  {
    id: "clip-champion-tango",
    title: {
      vi: "Chung Kết Quán Quân MC Skill Hub — Tango Song Ngữ",
      en: "MC Skill Hub Champion Finale — Bilingual Tango Showcase",
    },
    clientOrProgram: "MC Skill Hub 2026",
    group: "spotlight",
    languageLabel: "Bilingual VI–EN",
    categoryLabel: { vi: "Quán Quân · Sân khấu Nghệ thuật", en: "Champion · Stage Finale" },
    fileId: "1rIhz9lNU1hM3itPmeUDi6H3EURMG51AA",
    poster: "/images/editorial/award-champion.webp",
    posterPosition: "object-top",
  },
  {
    id: "clip-banking-livestream",
    title: {
      vi: "Livestream Chuyên Đề Tài Chính — Ngân Hàng",
      en: "Corporate Banking & Finance Livestream Broadcast",
    },
    clientOrProgram: "Ngân Hàng & Tài Chính",
    group: "spotlight",
    languageLabel: "Livestream Studio",
    categoryLabel: { vi: "Tài chính · Phát sóng trực tiếp", en: "Banking · Live Broadcast" },
    fileId: "1L5uRe73PPEU8Guy1OBtiagLHPOEcoCC_",
    poster: "/images/editorial/about-portrait.webp",
    posterPosition: "object-top",
  },

  // English / Bilingual
  {
    id: "clip-en-slovakia",
    title: {
      vi: "Đón Đoàn Ngoại Giao Cộng Hòa Slovakia tại TP.HCM",
      en: "Slovakia Cultural Delegation Official Welcome Reception",
    },
    clientOrProgram: "UBND TP.HCM × CH Slovakia",
    group: "en",
    languageLabel: "English / VI–EN",
    categoryLabel: { vi: "Ngoại Giao Quốc Tế", en: "Diplomacy" },
    fileId: "1kp6ckY9g_mM2Y-42GmbhMqrZatkwvRR2",
    poster: "/images/editorial/flagship-slovakia.webp",
    posterPosition: "object-[50%_25%]",
  },
  {
    id: "clip-en-hsbc",
    title: {
      vi: "Khai Trương Song Ngữ Văn Phòng HSBC Phú Mỹ Hưng",
      en: "HSBC Phu My Hung Bilingual Grand Opening",
    },
    clientOrProgram: "HSBC Vietnam",
    group: "en",
    languageLabel: "Bilingual VI–EN",
    categoryLabel: { vi: "Ngân hàng Quốc tế", en: "Banking Launch" },
    fileId: "1J2c-G28Rp7oZW55TUDXp1Dg3E_k5h8Jh",
    poster: "/images/editorial/flagship-hsbc.webp",
    posterPosition: "object-[50%_25%]",
  },
  {
    id: "clip-en-3m",
    title: {
      vi: "Khai Trương 3M Pro Shop Đầu Tiên Tại Việt Nam",
      en: "3M Pro Shop Vietnam Debut Grand Opening",
    },
    clientOrProgram: "3M Vietnam",
    group: "en",
    languageLabel: "Bilingual VI–EN",
    categoryLabel: { vi: "Thương hiệu Toàn cầu", en: "Brand Launch" },
    fileId: "1AjEspmP4kV6OOLVLVrtd4g8K89xIJRqo",
    poster: "/images/editorial/flagship-3m.webp",
    posterPosition: "object-top",
  },
  {
    id: "clip-en-vietsunshine",
    title: {
      vi: "Hội Thảo Công Nghệ Bảo Mật Vietsunshine",
      en: "Vietsunshine Cybersecurity Technology Summit",
    },
    clientOrProgram: "Vietsunshine",
    group: "en",
    languageLabel: "Bilingual VI–EN",
    categoryLabel: { vi: "Công Nghệ & An Ninh Mạng", en: "Enterprise Tech" },
    fileId: "1avDtPprCmWB6C6yrFiXlGy7E94nBZFyp",
    poster: "/images/editorial/flagship-vietsunshine.webp",
    posterPosition: "object-[50%_20%]",
  },
  {
    id: "clip-en-bitdefender",
    title: {
      vi: "Hội Thảo An Ninh Mạng Bitdefender Vietnam",
      en: "Bitdefender Vietnam Executive Tech Seminar",
    },
    clientOrProgram: "Bitdefender",
    group: "en",
    languageLabel: "Bilingual VI–EN",
    categoryLabel: { vi: "An Ninh Mạng", en: "Cybersecurity" },
    fileId: "1ujcIErnZqe4LHrBa4nfV_Ef2AJtylw0q",
    poster: "/images/editorial/style-conference.webp",
    posterPosition: "object-top",
  },
  {
    id: "clip-en-goodwe",
    title: {
      vi: "Hội Thảo Năng Lượng GoodWe Vietnam",
      en: "GoodWe Vietnam Path Forward Seminar & Gala",
    },
    clientOrProgram: "GoodWe",
    group: "en",
    languageLabel: "Bilingual VI–EN",
    categoryLabel: { vi: "Năng Lượng Sạch", en: "Clean Energy" },
    fileId: "19JSmJif_uc2Uxp0ncsu_ivzpBHM1-a7x",
    poster: "/images/events/goodwe-vietnam-2026.webp",
    posterPosition: "object-top",
  },
  {
    id: "clip-en-dhg",
    title: {
      vi: "Đại Hội Đồng Cổ Đông — Dược Hậu Giang",
      en: "DHG Pharma Annual General Meeting of Shareholders",
    },
    clientOrProgram: "Dược Hậu Giang (DHG Pharma)",
    group: "en",
    languageLabel: "Bilingual VI–EN",
    categoryLabel: { vi: "Đại hội Cổ đông · Dược", en: "Shareholder AGM" },
    fileId: "1f7yC_xYe0cx54OK2JrKqYnq3epLR-dGr",
    poster: "/images/editorial/flagship-viges.webp",
    posterPosition: "object-[50%_20%]",
  },
  {
    id: "clip-en-tcl-shopee",
    title: {
      vi: "Ra Mắt Sản Phẩm Mới TCL × Shopee",
      en: "TCL × Shopee Bilingual Product Launch",
    },
    clientOrProgram: "TCL × Shopee",
    group: "en",
    languageLabel: "Bilingual VI–EN",
    categoryLabel: { vi: "Thương mại & Điện tử", en: "Consumer Electronics" },
    fileId: "1l_LwpSei7Y_AOfOephGM6c7g2vV9xk_p",
    poster: "/images/editorial/style-gala.webp",
    posterPosition: "object-top",
  },
  {
    id: "clip-en-jw-marriott",
    title: {
      vi: "Sự Kiện Doanh Nghiệp Tại JW Marriott",
      en: "Luxury Corporate Gala at JW Marriott",
    },
    clientOrProgram: "JW Marriott",
    group: "en",
    languageLabel: "Bilingual VI–EN",
    categoryLabel: { vi: "Gala Luxury 5 Sao", en: "5-Star Gala" },
    fileId: "1K0cqTYGqIvbYu6eVeQSr8qLGjBYIGFjl",
    poster: "/images/editorial/style-wedding.webp",
    posterPosition: "object-top",
  },
  {
    id: "clip-en-globelink",
    title: {
      vi: "Year End Party — Globelink Logistics 2026",
      en: "Globelink 2026 Logistics Year End Party",
    },
    clientOrProgram: "Globelink Logistics",
    group: "en",
    languageLabel: "Bilingual VI–EN",
    categoryLabel: { vi: "Logistics · Year End Party", en: "Corporate Gala" },
    fileId: "1Hsz_i8QwgV0MBcVwQ4W13ojdsGK1wLGD",
    poster: "/images/events/yep-thalo-jsc.webp",
    posterPosition: "object-top",
  },
  {
    id: "clip-en-phodibo",
    title: {
      vi: "Giao Lưu Văn Hoá Nghệ Thuật — Phố Đi Bộ Nguyễn Huệ",
      en: "Nguyen Hue Walking Street Cultural Art Showcase",
    },
    clientOrProgram: "TP.HCM Cultural Stage",
    group: "en",
    languageLabel: "Bilingual VI–EN",
    categoryLabel: { vi: "Văn hoá · Sân khấu ngoài trời", en: "Festival & Culture" },
    fileId: "1AVYwRpwvAaEzDBEFXVHgHU07NG1zGvp7",
    poster: "/images/editorial/flagship-night-crowd.webp",
    posterPosition: "object-[50%_20%]",
  },

  // Vietnamese
  {
    id: "clip-vi-techport",
    title: {
      vi: "Lễ Ra Mắt Sàn Giao Dịch Công Nghệ — Sở KH&CN TP.HCM",
      en: "HCMC Department of Science & Tech — TECHPORT Launch",
    },
    clientOrProgram: "Sở KH&CN TP.HCM",
    group: "vi",
    languageLabel: "Tiếng Việt",
    categoryLabel: { vi: "Chính phủ & Công nghệ", en: "Gov & Innovation" },
    fileId: "1JpqoaesDSvSUnyPcJe-UaLaQDsWH9X0V",
    poster: "/images/editorial/style-diplomatic.webp",
    posterPosition: "object-top",
  },
  {
    id: "clip-vi-vnpt",
    title: {
      vi: "VNPT Trusted Data Forum 2026",
      en: "VNPT Trusted Data Forum 2026",
    },
    clientOrProgram: "VNPT Group",
    group: "vi",
    languageLabel: "Tiếng Việt",
    categoryLabel: { vi: "Viễn thông & Dữ liệu", en: "Telecom & Data" },
    fileId: "1tnVKFRCAzlsspLFl55j5lvW0pDAt2NQy",
    poster: "/images/events/vnpt-trusted-data.webp",
    posterPosition: "object-top",
  },
  {
    id: "clip-vi-mma-ueh",
    title: {
      vi: "Talkshow AI — MMA Vietnam & Đại Học UEH",
      en: "MMA Vietnam & UEH AI Marketing Talkshow",
    },
    clientOrProgram: "MMA Vietnam × UEH",
    group: "vi",
    languageLabel: "Tiếng Việt",
    categoryLabel: { vi: "Talkshow · Trí tuệ nhân tạo", en: "AI Talkshow" },
    fileId: "1gYAU5Ex5Ql2Zm5c9jZR0hxTK9kDKrl9a",
    poster: "/images/events/mma-ueh-ai.webp",
    posterPosition: "object-top",
  },
  {
    id: "clip-vi-longchau",
    title: {
      vi: "Hội Thảo Dược — Hệ Thống Nhà Thuốc Long Châu",
      en: "FPT Long Chau Clinical Pharmacy Seminar",
    },
    clientOrProgram: "FPT Long Châu",
    group: "vi",
    languageLabel: "Tiếng Việt",
    categoryLabel: { vi: "Y Khoa & Dược Phẩm", en: "Healthcare" },
    fileId: "1fdeSgWJxBDdqpE0PRUyJtPQ8mzaJODky",
    poster: "/images/events/long-chau-trikhang.webp",
    posterPosition: "object-top",
  },
  {
    id: "clip-vi-lg",
    title: {
      vi: "Ra Mắt Tủ Lạnh Cao Cấp LG — Vừa Ý Bar",
      en: "LG Flagship Appliance Launch",
    },
    clientOrProgram: "LG Electronics Vietnam",
    group: "vi",
    languageLabel: "Tiếng Việt",
    categoryLabel: { vi: "Ra mắt Sản phẩm", en: "Product Launch" },
    fileId: "1Vb9LuFLjK6QyGjmKGOZvKxF3ygiLPkUY",
    poster: "/images/events/lg-vua-y-bar.webp",
    posterPosition: "object-top",
  },
  {
    id: "clip-vi-suzuki",
    title: {
      vi: "Lễ Ra Mắt Xe Ô Tô Suzuki Fronx",
      en: "Suzuki Fronx Automotive Launch Event",
    },
    clientOrProgram: "Suzuki Vietnam",
    group: "vi",
    languageLabel: "Tiếng Việt",
    categoryLabel: { vi: "Ô tô · Khai trương", en: "Automotive" },
    fileId: "1dp3UhMYXV4N3N9oNXeFYo2iftvX4srX3",
    poster: "/images/events/konica-minolta-accurio.webp",
    posterPosition: "object-top",
  },
  {
    id: "clip-vi-condao",
    title: {
      vi: "Countdown Côn Đảo 2026 — Chương Trình Nhà Nước",
      en: "Con Dao 2026 Countdown Mainstage",
    },
    clientOrProgram: "UBND Đặc Khu Côn Đảo",
    group: "vi",
    languageLabel: "Tiếng Việt",
    categoryLabel: { vi: "Lễ hội · Countdown", en: "Countdown Gala" },
    fileId: "1vXobBEexRlS3YW1C8eg44ivEYHZO1Jb6",
    poster: "/images/events/countdown-con-dao-2026.webp",
    posterPosition: "object-[50%_30%]",
  },
  {
    id: "clip-vi-spotify",
    title: {
      vi: "Sự Kiện Âm Nhạc Spotify & Dương Domic",
      en: "Spotify × Duong Domic Music Activation",
    },
    clientOrProgram: "Spotify Vietnam",
    group: "vi",
    languageLabel: "Tiếng Việt",
    categoryLabel: { vi: "Âm nhạc & Giải trí", en: "Music & Brand" },
    fileId: "18FgrDT7AoLxUexFynXlwA0ZbI18GAyZQ",
    poster: "/images/editorial/style-festival.webp",
    posterPosition: "object-top",
  },
  {
    id: "clip-vi-blackphone2",
    title: {
      vi: "Lễ Công Chiếu Phim Điện Ảnh Black Phone 2",
      en: "Black Phone 2 Red-Carpet Film Premiere",
    },
    clientOrProgram: "Black Phone 2 Premiere",
    group: "vi",
    languageLabel: "Tiếng Việt",
    categoryLabel: { vi: "Công chiếu Phim", en: "Film Premiere" },
    fileId: "1k4ySNxrHYZ2lprk5RVwz89RAOCOvLan4",
    poster: "/images/events/thanh-am-tu-hao.webp",
    posterPosition: "object-top",
  },
  {
    id: "clip-vi-binhdien",
    title: {
      vi: "Gala Giải Bóng Chuyền Quốc Tế Cúp Bình Điền — VTV9",
      en: "VTV9 International Cup Binh Dien Gala",
    },
    clientOrProgram: "Bình Điền × VTV9",
    group: "vi",
    languageLabel: "Tiếng Việt",
    categoryLabel: { vi: "Gala Thể thao · VTV9", en: "Sports Gala" },
    fileId: "1FI466VZ43jQd6YYCAWZ_j61CazGq7REf",
    poster: "/images/events/giai-the-thao-cau-long.webp",
    posterPosition: "object-top",
  },
  {
    id: "clip-vi-fpt",
    title: {
      vi: "Chuỗi Sự Kiện Công Nghệ FPT UniTour 2026",
      en: "FPT UniTour 2026 Campus Talkshow",
    },
    clientOrProgram: "FPT Corporation",
    group: "vi",
    languageLabel: "Tiếng Việt",
    categoryLabel: { vi: "Unitour · Công nghệ", en: "Campus Tour" },
    fileId: "1At5jxM488xh_2-4_9UOLqFrpSmtK-v9Q",
    poster: "/images/events/ai-tro-ly-da-nhiem.webp",
    posterPosition: "object-top",
  },
  {
    id: "clip-vi-lenovo",
    title: {
      vi: "Teambuilding Lenovo Việt Nam",
      en: "Lenovo Vietnam Teambuilding Activation",
    },
    clientOrProgram: "Lenovo Vietnam",
    group: "vi",
    languageLabel: "Tiếng Việt",
    categoryLabel: { vi: "Teambuilding Doanh nghiệp", en: "Teambuilding" },
    fileId: "165dLgrulxbq-34Wl_AVaaePNMmdZv82m",
    poster: "/images/events/lenovo-intel-gala.webp",
    posterPosition: "object-top",
  },
];
