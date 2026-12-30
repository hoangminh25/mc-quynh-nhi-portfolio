export type Locale = "vi" | "en";

export interface LocalizedText {
  vi: string;
  en: string;
}

export type EventCategory =
  | "all"
  | "diplomacy"
  | "tech"
  | "yep"
  | "brand"
  | "medical"
  | "corporate"
  | "entertainment";

export type HostingStyleId =
  | "conference"
  | "sports"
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

export interface EventLocalVideo {
  id: string;
  src: string;
  title: LocalizedText;
  poster?: string;
}

export interface EventCaseStudy {
  id: string;
  title: LocalizedText;
  client: string;
  category: Exclude<EventCategory, "all">;
  secondaryCategories?: Exclude<EventCategory, "all">[];
  languageBadge: "Bilingual VI/EN" | "Tiếng Việt" | "English";
  dateOrYear: string;
  venueOrContext: LocalizedText;
  summary: LocalizedText;
  cover: string;
  coverPosition?: string;
  coverFit?: "cover" | "contain";
  posterImage: string;
  gallery?: string[];
  localVideos?: EventLocalVideo[];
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
  fileId?: string;
  videoSrc?: string;
  orientation?: "portrait" | "landscape";
  sourceQuality?: "hd" | "sd";
  poster: string;
  posterPosition?: string;
  posterFit?: "cover" | "contain";
}

const makeGallery = (folder: string, count: number): string[] =>
  Array.from({ length: count }, (_, idx) => {
    const num = String(idx + 1).padStart(2, "0");
    return `/images/events-gallery/${folder}/${num}.webp`;
  });

export const PROFILE_INFO = {
  fullName: "Nguyễn Huỳnh Quỳnh Nhi",
  stageName: {
    vi: "MC Song Ngữ Quỳnh Nhi",
    en: "Bilingual MC Quỳnh Nhi",
  },
  dob: "17/02/1999",
  accent: {
    vi: "Miền Nam truyền cảm, song ngữ Việt và Anh",
    en: "Warm Southern Vietnamese, fluent English",
  },
  height: "1m68",
  weight: "48kg",
  base: {
    vi: "TP. Hồ Chí Minh (Nhận sự kiện toàn quốc và quốc tế)",
    en: "Ho Chi Minh City (Nationwide and International)",
  },
  skills: {
    vi: [
      "MC song ngữ Anh và Việt",
      "Hội nghị và diễn đàn quốc tế",
      "Sự kiện thương hiệu và doanh nghiệp",
      "Tiệc cưới song ngữ hiện đại",
      "Livestream tài chính và ngân hàng",
      "Biên đạo và dàn dựng sân khấu",
    ],
    en: [
      "Bilingual EN / VI hosting",
      "International conferences and forums",
      "Corporate and brand launches",
      "Contemporary bilingual weddings",
      "Banking and fintech livestreams",
      "Stage direction and choreography",
    ],
  },
  philosophyQuote: {
    vi: "“Tôi không chỉ dẫn chương trình, tôi dẫn dắt cảm xúc.”",
    en: "“I'm not just hosting an event, I'm guiding emotion.”",
  },
  heroIntro: {
    vi: "Quán quân MC Skill Hub và Top 30 The TVFace 2025. Đồng hành cùng các thương hiệu, tập đoàn quốc tế như HSBC, 3M, LG, Lenovo, Intel, VNPT, FPT đến các chương trình đối ngoại cấp Nhà\u00A0nước tại\u00A0TP.HCM\u00A0và\u00A0toàn\u00A0quốc.",
    en: "Champion of MC Skill Hub and Top 30 The TVFace 2025. Partnering with international brands and corporations such as HSBC, 3M, LG, Lenovo, Intel, VNPT, and FPT, as well as state-level diplomatic programs across Vietnam.",
  },
  personalHighlight: {
    vi: [
      "Với Quỳnh Nhi, sức hút của người dẫn chương trình nằm ở sự lắng nghe khán phòng và giữ mạch cảm xúc liền lạc từ phút mở màn cho đến lời chào kết.",
      "Sở hữu chất giọng miền Nam ấm áp và khả năng sử dụng song ngữ Việt và Anh linh hoạt, Quỳnh Nhi luôn tìm hiểu kỹ câu chuyện của từng nhãn hàng trước khi lên sân khấu. Nhờ vậy, từ tiệc ngoại giao trang trọng, hội nghị công nghệ hay y khoa chuyên sâu đến sân khấu ngoài trời sôi động, cô luôn trò chuyện tự nhiên và kết nối gần gũi với khách mời.",
    ],
    en: [
      "To Quỳnh Nhi, stage presence comes from tuning in to the room and carrying its energy smoothly from the opening cue to the final applause.",
      "With a warm Southern Vietnamese voice and natural English fluency, she studies each brand's story closely before stepping onstage. Whether guiding a diplomatic reception, moderating an AI or medical forum, or energizing an outdoor crowd, she speaks to guests naturally and memorably.",
    ],
  },
  hostingPhilosophy: {
    vi: "Quỳnh Nhi giữ sự chỉn chu trong các hội nghị đối ngoại, nét rạng rỡ ở những đêm gala tri ân, nhưng cũng sẵn sàng hết mình tại các lễ hội âm nhạc và team building cùng doanh nghiệp.",
    en: "MC Quỳnh Nhi adapts comfortably across formats, moving from diplomatic protocol and technical conferences to evening galas, bilingual weddings, and outdoor festivals.",
  },
  closingQuote: {
    vi: "Mỗi cuộc gặp gỡ là một cơ duyên, mỗi hành trình đồng hành là một dấu ấn đáng nhớ. Trân trọng cảm ơn Quý Đối tác và Quý Khách hàng đã tin tưởng lựa chọn MC Quỳnh Nhi.",
    en: "Every encounter is a meaningful connection, and every journey together leaves a lasting memory. Sincere thanks to our partners and clients for trusting MC Quỳnh Nhi.",
  },
  stats: [
    {
      value: 200,
      suffix: "+",
      label: { vi: "Nhãn hàng đồng hành", en: "Partner brands" },
    },
    {
      value: 300,
      suffix: "+",
      label: { vi: "Khách hàng và sự kiện", en: "Clients and events" },
    },
    {
      value: 3,
      prefix: "0",
      suffix: "+",
      label: { vi: "Năm kinh nghiệm MC song ngữ", en: "Years bilingual hosting" },
    },
    {
      value: 8,
      prefix: "0",
      suffix: "+",
      label: { vi: "Năm biên đạo và sân khấu", en: "Years stage and choreography" },
    },
  ],
  contact: {
    hotlineDisplay: "0898085646",
    hotlineHref: "https://zalo.me/0898085646",
    email: "nguyenhuynhquynhnhi@gmail.com",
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
  "MMA Vietnam",
  "UEH",
  "Gamuda Land",
  "Eurofins Gentis",
  "BNI",
  "TCL",
  "Thermomix",
  "Vietsunshine",
  "QNAP",
  "Google",
  "Cheil Vietnam",
];

export const AWARDS: AwardItem[] = [
  {
    id: "mc-skill-hub-2026",
    title: {
      vi: "Quán quân MC Skill Hub 2026",
      en: "Champion, MC Skill Hub 2026",
    },
    subtitle: {
      vi: "Giải Nhất toàn cuộc thi với phần thi Tango song ngữ",
      en: "Grand Winner with Bilingual Tango Showcase",
    },
    year: "2026",
    description: {
      vi: "Giành ngôi vị Quán quân trong đêm Chung kết nhờ khả năng làm chủ sân khấu, chuyển ngữ Anh và Việt linh hoạt cùng phần dẫn giàu cảm xúc.",
      en: "Crowned Grand Champion in the finale for confident stage command, smooth Vietnamese and English transitions, and expressive storytelling.",
    },
    image: "/images/editorial/award-champion.webp",
    videoId: "1rIhz9lNU1hM3itPmeUDi6H3EURMG51AA",
  },
  {
    id: "emc-luxury-bilingual",
    title: {
      vi: "Giải thưởng EMC Luxury Bilingual MC",
      en: "EMC Award: Luxury Bilingual MC",
    },
    subtitle: {
      vi: "Danh hiệu MC sang trọng và song ngữ tiêu biểu",
      en: "Signature Luxury and Bilingual Event Host Distinction",
    },
    year: "2025",
    description: {
      vi: "Ghi nhận phong thái thanh lịch, chuẩn mực giao tiếp và hình ảnh sân khấu phù hợp với các sự kiện của tập đoàn đa quốc gia.",
      en: "Honored for refined stage elegance, executive poise, and vocal warmth tailored to brand launches and multinational galas.",
    },
    image: "/images/editorial/award-emc.webp",
  },
  {
    id: "the-tvface-2025",
    title: {
      vi: "Top 30 The TVFace 2025 (HTV)",
      en: "Top 30 The TVFace 2025 (HTV)",
    },
    subtitle: {
      vi: "Gương mặt truyền hình 2025, Đài Truyền hình TP.HCM",
      en: "Television Face Contest, Ho Chi Minh City Television",
    },
    year: "2025",
    description: {
      vi: "Ghi dấu ấn về tư duy biên tập truyền hình, khả năng tương tác ống kính và xử lý tình huống trực tiếp trước đông đảo khán giả.",
      en: "Recognized at HTV's presenter competition for editorial focus, on-camera presence, and live broadcast composure.",
    },
    image: "/images/editorial/award-tvface.webp",
  },
  {
    id: "nn1-mic-academy",
    title: {
      vi: "Á quân 1 MC Toàn năng",
      en: "1st Runner-Up, Versatile MC",
    },
    subtitle: {
      vi: "NN1 Mic Academy, cuộc thi MC Toàn năng lần 1",
      en: "NN1 Mic Academy All-Round MC Competition",
    },
    year: "2025",
    description: {
      vi: "Thể hiện sự linh hoạt qua nhiều thể loại sân khấu từ lễ kỷ niệm trang trọng đến talkshow và hoạt náo sự kiện.",
      en: "Demonstrated versatility across stage formats from formal corporate ceremonies to talkshows and live audience engagement.",
    },
    image: "/images/editorial/award-nn1.webp",
  },
];

export const HOSTING_STYLES: HostingStyleItem[] = [
  {
    id: "conference",
    title: {
      vi: "Hội nghị, AI và Y khoa",
      en: "Tech, AI and Medical Congress",
    },
    tagline: {
      vi: "Nắm chắc thuật ngữ, điều phối Q&A, chuyên sâu B2B",
      en: "Domain fluency, executive Q&A, B2B forums",
    },
    description: {
      vi: "Làm chủ thuật ngữ chuyên ngành công nghệ AI, an ninh mạng, y khoa, dược phẩm và tài chính. Điều phối mạch lạc các phiên thảo luận cùng diễn giả trong nước và quốc tế.",
      en: "Comfortable with AI, cybersecurity, enterprise IT, pharmaceutical, and medical congress terminology while moderating live bilingual panels and shareholder meetings.",
    },
    formats: [
      { vi: "Hội nghị y khoa và dược", en: "Medical and pharma congresses" },
      { vi: "Diễn đàn AI và an ninh mạng", en: "AI and cybersecurity forums" },
      { vi: "Đại hội cổ đông và talkshow", en: "AGM and executive panels" },
    ],
    toneTags: [
      { vi: "Business suit thanh lịch", en: "Executive tailoring" },
      { vi: "Dẫn dắt panel Q&A", en: "Panel moderation" },
    ],
    image: "/images/editorial/style-conference.webp",
  },
  {
    id: "sports",
    title: {
      vi: "Thể thao và Giải đấu Quốc tế",
      en: "Sports and International Tournaments",
    },
    tagline: {
      vi: "Năng lượng thể thao, song ngữ linh hoạt, bùng nổ sân đấu",
      en: "Athletic energy, fluent English hosting, arena presence",
    },
    description: {
      vi: "Đồng hành cùng các giải đấu thể thao chuyên nghiệp trong nước và quốc tế từ Pickleball, bóng chuyền đến ngày hội thể thao thành phố. Truyền tải trọn vẹn tinh thần thi đấu máu lửa và kết nối gần gũi cùng vận động viên, khán giả.",
      en: "Hosting national and international sporting tournaments from Pickleball opens and volleyball galas to citywide sports festivals, bringing athletic poise, crisp English delivery, and authentic crowd connection.",
    },
    formats: [
      { vi: "Giải Pickleball và thể thao quốc tế", en: "International Pickleball and sports opens" },
      { vi: "Lễ khai mạc và trao giải", en: "Opening and awards ceremonies" },
      { vi: "Sport day và team building tiếng Anh", en: "English sport days and team building" },
    ],
    toneTags: [
      { vi: "Trang phục thể thao năng động", en: "Athletic sporty look" },
      { vi: "Dẫn 100% tiếng Anh và song ngữ", en: "English and bilingual hosting" },
    ],
    image: "/images/editorial/style-sports.webp",
  },
  {
    id: "gala",
    title: {
      vi: "Gala Dinner và Ra mắt thương hiệu",
      en: "Luxury Gala and Brand Launch",
    },
    tagline: {
      vi: "Thanh lịch, tôn vinh thương hiệu, bắt nhịp cao trào",
      en: "Editorial glamour, brand spotlight, key-moment pacing",
    },
    description: {
      vi: "Giúp các màn ra mắt sản phẩm mới và tiệc tri ân khách hàng trở nên đáng nhớ bằng giọng nói ấm áp, nhịp dẫn chắc chắn và sự kết nối tự nhiên cùng ban lãnh đạo.",
      en: "Supporting product reveals and VIP gala dinners with warm storytelling, crisp Vietnamese and English delivery, and well-timed key moments.",
    },
    formats: [
      { vi: "Khai trương thương hiệu quốc tế", en: "Global brand openings" },
      { vi: "Ra mắt sản phẩm mới", en: "Product launches" },
      { vi: "Gala Dinner và Year End Party", en: "Gala dinners and Year End Party" },
    ],
    toneTags: [
      { vi: "Dạ hội Couture", en: "Couture evening gown" },
      { vi: "Dẫn nhịp key-moment", en: "Precision stage cue" },
    ],
    image: "/images/editorial/style-gala.webp",
  },
  {
    id: "festival",
    title: {
      vi: "Lễ hội, Âm nhạc và Hoạt náo",
      en: "Festivals, Music and Activation",
    },
    tagline: {
      vi: "Nhiệt huyết sân khấu lớn, tương tác khán giả",
      en: "Crowd energy, mainstage flow, brand activation",
    },
    description: {
      vi: "Khuấy động hàng ngàn khán giả tại Phố đi bộ Nguyễn Huệ, các lễ hội ẩm thực âm nhạc và giải thể thao với tinh thần trẻ trung, bắt nhịp nhanh và ứng biến linh hoạt.",
      en: "Engaging large audiences across Nguyen Hue Walking Street events, brand festivals, and sports days with lively energy and quick improvisation.",
    },
    formats: [
      { vi: "Lễ hội và Countdown", en: "Festivals and countdowns" },
      { vi: "Brand activation và công chiếu", en: "Activations and premieres" },
      { vi: "Giải thể thao và UniTour", en: "Sports and campus tours" },
    ],
    toneTags: [
      { vi: "Năng lượng tươi trẻ", en: "High energy crowd" },
      { vi: "Ứng biến linh hoạt", en: "Live improvisation" },
    ],
    image: "/images/editorial/style-festival.webp",
  },
  {
    id: "wedding",
    title: {
      vi: "Tiệc cưới và Team Building",
      en: "Contemporary Wedding and Team Building",
    },
    tagline: {
      vi: "Tinh tế chạm cảm xúc, gắn kết tập thể",
      en: "Intimate storytelling and team bonding",
    },
    description: {
      vi: "Dẫn dắt lễ cưới song ngữ gần gũi, chân thành cho các cặp đôi hiện đại, đồng thời tổ chức và kết nối sôi nổi các hoạt động team building ngoài trời cùng doanh nghiệp.",
      en: "Hosting warm, personal bilingual wedding ceremonies alongside energetic outdoor sports and corporate team building programs.",
    },
    formats: [
      { vi: "Tiệc cưới song ngữ hiện đại", en: "Bilingual contemporary weddings" },
      { vi: "Team building doanh nghiệp", en: "Corporate team building" },
      { vi: "Tiệc kỷ niệm gia đình", en: "Private milestone celebrations" },
    ],
    toneTags: [
      { vi: "Kể chuyện cảm xúc", en: "Heartfelt narration" },
      { vi: "Hoạt náo gắn kết", en: "Team bonding" },
    ],
    image: "/images/editorial/style-wedding.webp",
  },
];

export const PORTFOLIO_CATEGORIES: { id: EventCategory; label: LocalizedText }[] = [
  { id: "all", label: { vi: "Tất cả dự án", en: "All projects" } },
  { id: "diplomacy", label: { vi: "Ngoại giao và Văn hóa", en: "Diplomacy and Culture" } },
  { id: "tech", label: { vi: "Công nghệ, AI và Viễn thông", en: "Tech, AI and Telecom" } },
  { id: "yep", label: { vi: "Year End Party", en: "Year End Party" } },
  { id: "brand", label: { vi: "Thương hiệu và Tài chính", en: "Brands and Banking" } },
  { id: "medical", label: { vi: "Y khoa và Dược phẩm", en: "Medical and Pharma" } },
  { id: "corporate", label: { vi: "Doanh nghiệp và Năng lượng", en: "Corporate and Energy" } },
  { id: "entertainment", label: { vi: "Giải trí, Lễ hội và Thể thao", en: "Festivals and Sports" } },
];

export const FEATURED_EVENTS: EventCaseStudy[] = [
  {
    id: "app-asia-pickleball-open-2026",
    title: {
      vi: "Lễ Khai mạc Giải Pickleball Quốc tế Novaland APP Asia Ho Chi Minh City Open 2026",
      en: "Novaland APP Asia Ho Chi Minh City Open 2026 Opening Ceremony",
    },
    client: "Novaland, APP Asia Tour, SEVA, VPF",
    category: "entertainment",
    languageBadge: "English",
    dateOrYear: "10-13/12/2026",
    venueOrContext: {
      vi: "VIAS Pickleball Academy TP.HCM, giải Pickleball quốc tế APP Asia Tour",
      en: "VIAS Pickleball Academy HCMC, APP Asia Tour International Pickleball Championship",
    },
    summary: {
      vi: "Dẫn dắt bằng tiếng Anh toàn bộ Lễ Khai mạc Giải Pickleball Quốc tế Novaland APP Asia Ho Chi Minh City Open 2026, chào đón các vận động viên quốc tế, ban tổ chức và khởi động 4 ngày tranh tài sôi động tại TP.HCM.",
      en: "Hosted the Opening Ceremony of the Novaland APP Asia Ho Chi Minh City Open 2026 in English, welcoming international athletes, tournament officials, and launching four days of championship play in Ho Chi Minh City.",
    },
    cover: "/images/events/app-asia-pickleball-open-2026.webp",
    coverPosition: "object-[50%_25%]",
    coverFit: "contain",
    posterImage: "/images/events/app-asia-pickleball-open-2026.webp",
    gallery: makeGallery("app-asia-pickleball-open-2026", 8),
    localVideos: [
      {
        id: "app-asia-pickleball-clip",
        src: "/videos/app-asia-pickleball-2026.mp4",
        title: {
          vi: "Dẫn tiếng Anh Lễ Khai mạc Novaland APP Asia HCMC Open 2026",
          en: "English Hosting at Novaland APP Asia HCMC Open 2026 Opening Ceremony",
        },
        poster: "/images/events/app-asia-pickleball-open-2026.webp",
      },
    ],
    featured: true,
  },
  {
    id: "hotel-nikko-saigon-15-years",
    title: {
      vi: "Lễ Kỷ niệm 15 năm thành lập Hotel Nikko Saigon (2011 - 2026)",
      en: "Hotel Nikko Saigon 15 Years of Omotenashi: Timeless Elegance (2011 - 2026)",
    },
    client: "Hotel Nikko Saigon",
    category: "brand",
    secondaryCategories: ["corporate"],
    languageBadge: "Bilingual VI/EN",
    dateOrYear: "2026",
    venueOrContext: {
      vi: "Khách sạn 5 sao Hotel Nikko Saigon, chủ đề 15 Years of Omotenashi: Timeless Elegance",
      en: "5-Star Hotel Nikko Saigon Grand Ballroom, 15 Years of Omotenashi: Timeless Elegance",
    },
    summary: {
      vi: "Đồng dẫn song ngữ Việt và Anh đêm tiệc kỷ niệm 15 năm Hotel Nikko Saigon với chủ đề Dấu ấn thanh lịch vượt thời gian, kết nối nghi lễ đập rượu sake truyền thống Nhật Bản Kagami-biraki, vinh danh nhân sự gắn bó và tri ân đối tác.",
      en: "Co-hosted Hotel Nikko Saigon's 15th Anniversary Gala in Vietnamese and English, guiding the traditional Japanese Kagami-biraki sake barrel ceremony, long-service honors, and executive appreciation.",
    },
    cover: "/images/events/hotel-nikko-saigon-15-years.webp",
    coverPosition: "object-[50%_25%]",
    posterImage: "/images/events/hotel-nikko-saigon-15-years.webp",
    gallery: makeGallery("hotel-nikko-saigon-15-years", 11),
    localVideos: [
      {
        id: "hotel-nikko-15-clip",
        src: "/videos/hotel-nikko-saigon-15-years.mp4",
        title: {
          vi: "Dẫn song ngữ nghi lễ Kagami-biraki tại Hotel Nikko Saigon 15 năm",
          en: "Bilingual Kagami-biraki Ceremony at Hotel Nikko Saigon 15th Anniversary",
        },
        poster: "/images/events/hotel-nikko-saigon-15-years.webp",
      },
    ],
    featured: true,
  },
  {
    id: "hcmc-sports-hub-2026",
    title: {
      vi: "Lễ Khai mạc Không gian trưng bày Khoảnh khắc Thể thao (HCMC Sports Hub 2026)",
      en: "HCMC Sports Hub 2026: Sports Moments Exhibition Opening Ceremony",
    },
    client: "UBND TP.HCM và Sở Văn hóa và Thể thao TP.HCM",
    category: "diplomacy",
    secondaryCategories: ["entertainment"],
    languageBadge: "Tiếng Việt",
    dateOrYear: "2026",
    venueOrContext: {
      vi: "Ngày hội Vinh danh Thể thao Thành phố 2026 tại trung tâm TP.HCM, hướng tới Đại hội Thể thao Toàn quốc lần thứ X",
      en: "Ho Chi Minh City Sports Honors Festival 2026 in downtown HCMC, celebrating the 10th National Sports Games",
    },
    summary: {
      vi: "Đảm nhận vai trò MC cho Lễ Khai mạc Không gian trưng bày hình ảnh, trình chiếu video Khoảnh khắc Thể thao thuộc Ngày hội Vinh danh Thể thao TP.HCM 2026, đồng hành cùng lãnh đạo Thành phố, huấn luyện viên và các vận động viên tiêu biểu.",
      en: "Hosted the opening ceremony of the Sports Moments Exhibition and HCMC Sports Hub showcase under Ho Chi Minh City's 2026 Sports Honors Festival, welcoming city leaders, coaches, and national athletes.",
    },
    cover: "/images/events/hcmc-sports-hub-2026.webp",
    coverPosition: "object-[65%_20%]",
    posterImage: "/images/events/hcmc-sports-hub-2026.webp",
    gallery: makeGallery("hcmc-sports-hub-2026", 10),
    localVideos: [
      {
        id: "hcmc-sports-hub-clip",
        src: "/videos/hcmc-sports-hub-2026.mp4",
        title: {
          vi: "Dẫn Lễ Khai mạc Không gian trưng bày thành tựu thể thao TP.HCM 2026",
          en: "Hosting HCMC Sports Hub 2026 Exhibition Opening Ceremony",
        },
        poster: "/images/events/hcmc-sports-hub-2026.webp",
      },
    ],
    featured: true,
  },
  {
    id: "thpt-an-nhon-tay-50-years",
    title: {
      vi: "Lễ Kỷ niệm 50 năm Thành lập Trường THPT An Nhơn Tây (1976 - 2026)",
      en: "50th Anniversary Celebration of An Nhon Tay High School (1976 - 2026)",
    },
    client: "Sở Giáo dục và Đào tạo TP.HCM, Trường THPT An Nhơn Tây",
    category: "diplomacy",
    languageBadge: "Tiếng Việt",
    dateOrYear: "2026",
    venueOrContext: {
      vi: "Trường THPT An Nhơn Tây TP.HCM, chủ đề Dòng chảy 50 năm",
      en: "An Nhon Tay High School HCMC, 50-Year Heritage Celebration",
    },
    summary: {
      vi: "Đồng dẫn chương trình Lễ Kỷ niệm 50 năm thành lập và phát triển Trường THPT An Nhơn Tây với chủ đề Dòng chảy 50 năm, kết nối trang trọng nghi thức chào cờ, phát biểu lãnh đạo và tri ân các thế hệ thầy cô, học sinh.",
      en: "Co-hosted the 50th Anniversary Celebration of An Nhon Tay High School under the theme Flow of 50 Years, guiding official ceremonies, leadership addresses, and multi-generational alumni tributes.",
    },
    cover: "/images/events/thpt-an-nhon-tay-50-years.webp",
    coverPosition: "object-[50%_20%]",
    posterImage: "/images/events/thpt-an-nhon-tay-50-years.webp",
    gallery: makeGallery("thpt-an-nhon-tay-50-years", 9),
    localVideos: [
      {
        id: "thpt-an-nhon-tay-clip",
        src: "/videos/thpt-an-nhon-tay-50-years.mp4",
        title: {
          vi: "Dẫn đôi Lễ Kỷ niệm 50 năm Trường THPT An Nhơn Tây",
          en: "Co-Hosting An Nhon Tay High School 50th Anniversary",
        },
        poster: "/images/events/thpt-an-nhon-tay-50-years.webp",
      },
    ],
    featured: true,
  },
  {
    id: "qnap-ai-world-tour",
    title: {
      vi: "Hội thảo AI quốc tế QNAP World Tour Vietnam",
      en: "QNAP World Tour Vietnam International AI Conference",
    },
    client: "QNAP Systems, Network Optix, Seagate",
    category: "tech",
    secondaryCategories: ["corporate"],
    languageBadge: "Bilingual VI/EN",
    dateOrYear: "13/11/2026",
    venueOrContext: {
      vi: "TP. Hồ Chí Minh, hội nghị giải pháp lưu trữ và AI doanh nghiệp",
      en: "Ho Chi Minh City, Enterprise Storage and AI Solution Summit",
    },
    summary: {
      vi: "Đồng dẫn song ngữ Việt và Anh suốt chương trình QNAP World Tour Vietnam, giới thiệu hệ sinh thái lưu trữ thông minh, AI nhận diện và giải pháp từ Network Optix, Seagate cùng đội ngũ chuyên gia quốc tế.",
      en: "Co-hosted QNAP World Tour Vietnam in Vietnamese and English, guiding enterprise storage, AI surveillance, and partner keynotes alongside QNAP, Network Optix, and Seagate specialists.",
    },
    cover: "/images/events/qnap-ai-world-tour.webp",
    coverPosition: "object-[50%_20%]",
    posterImage: "/images/events/qnap-ai-world-tour.webp",
    gallery: makeGallery("qnap-ai-world-tour", 18),
    localVideos: [
      {
        id: "qnap-clip-1",
        src: "/videos/qnap-1.mp4",
        title: {
          vi: "Highlight hội thảo QNAP World Tour Vietnam (Phần 1)",
          en: "QNAP World Tour Vietnam Highlight (Part 1)",
        },
        poster: "/images/events-gallery/qnap-ai-world-tour/01.webp",
      },
      {
        id: "qnap-clip-2",
        src: "/videos/qnap-2.mp4",
        title: {
          vi: "Dẫn sân khấu hội thảo QNAP World Tour Vietnam (Phần 2)",
          en: "QNAP World Tour Vietnam Stage Reel (Part 2)",
        },
        poster: "/images/events-gallery/qnap-ai-world-tour/02.webp",
      },
    ],
    featured: true,
  },
  {
    id: "yep-cheil-vn",
    title: {
      vi: "Year End Party 2026 của Cheil Vietnam",
      en: "Cheil Vietnam Year End Dinner 2026",
    },
    client: "Cheil Vietnam",
    category: "yep",
    secondaryCategories: ["corporate"],
    languageBadge: "Bilingual VI/EN",
    dateOrYear: "2026",
    venueOrContext: {
      vi: "Year End 2026 Dinner dành cho tập thể Cheil Vietnam",
      en: "Year End 2026 Dinner hosted for Cheil Vietnam",
    },
    summary: {
      vi: "Dẫn dắt song ngữ đêm Year End 2026 Dinner của tập đoàn truyền thông sáng tạo Cheil Vietnam, kết nối phần phát biểu tri ân của ban lãnh đạo Hàn Quốc và Việt Nam cùng không khí quay thưởng sôi nổi.",
      en: "Hosted Cheil Vietnam's Year End 2026 Dinner in dual Vietnamese and English, guiding leadership remarks, team awards, and lively lucky draws.",
    },
    cover: "/images/events/yep-cheil-vn.webp",
    coverPosition: "object-[50%_20%]",
    posterImage: "/images/events/yep-cheil-vn.webp",
    gallery: makeGallery("yep-cheil-vn", 19),
    localVideos: [
      {
        id: "yep-cheil-clip",
        src: "/videos/yep-cheil-2026.mp4",
        title: {
          vi: "Khoảnh khắc sân khấu Year End 2026 Cheil Vietnam",
          en: "Cheil Vietnam Year End 2026 Stage Moments",
        },
        poster: "/images/events/yep-cheil-vn.webp",
      },
    ],
    featured: true,
  },
  {
    id: "google-cybersecurity-workshop",
    title: {
      vi: "Workshop Google tại Ngày hội Sinh viên An ninh mạng 2026",
      en: "Google Workshop at Cybersecurity Student Concert 2026",
    },
    client: "Google, Bộ Công An, NCA, IEC Consulting",
    category: "tech",
    secondaryCategories: ["diplomacy"],
    languageBadge: "Bilingual VI/EN",
    dateOrYear: "31/10/2026",
    venueOrContext: {
      vi: "Khu Du lịch Văn hóa Suối Tiên, chuyên đề Cyber Vanguard",
      en: "Suoi Tien Cultural Park, Cyber Vanguard Workshop Stage",
    },
    summary: {
      vi: "Dẫn dắt workshop chuyên đề Lá chắn trực tuyến sinh viên trong khuôn khổ Ngày hội Sinh viên An ninh mạng 2026, đồng hành cùng Google, Bộ Công An, Bộ GD&ĐT và các phần tương tác trực tiếp cùng sinh viên.",
      en: "Hosted the Cyber Vanguard security workshop at the Cybersecurity Student Concert 2026 in partnership with Google, the Ministry of Public Security, NCA, and university student teams.",
    },
    cover: "/images/events/google-cybersecurity-workshop.webp",
    coverPosition: "object-[50%_20%]",
    posterImage: "/images/events/google-cybersecurity-workshop.webp",
    gallery: makeGallery("google-cybersecurity-workshop", 7),
    localVideos: [
      {
        id: "workshop-gg-clip",
        src: "/videos/workshop-gg.mp4",
        title: {
          vi: "Toàn cảnh dẫn dắt Workshop Google và Ngày hội An ninh mạng 2026",
          en: "Google Cybersecurity Workshop Live Hosting Reel",
        },
        poster: "/images/events/google-cybersecurity-workshop.webp",
      },
    ],
    featured: true,
  },
  {
    id: "tdm-neo-vietnam-launch",
    title: {
      vi: "Lễ ra mắt tai nghe TDM.Neo đầu tiên tại Việt Nam",
      en: "First TDM.Neo Product Launch in Vietnam",
    },
    client: "TDM.Neo",
    category: "brand",
    secondaryCategories: ["tech"],
    languageBadge: "Bilingual VI/EN",
    dateOrYear: "2026",
    venueOrContext: {
      vi: "Official Launch Vietnam, sự kiện giới thiệu tai nghe TDM.Neo",
      en: "Official Launch Vietnam, TDM.Neo Headphone Showcase",
    },
    summary: {
      vi: "Dẫn song ngữ sự kiện ra mắt sản phẩm tai nghe TDM.Neo lần đầu tiên tại Việt Nam, đồng hành cùng đội ngũ sáng lập quốc tế qua phần trình bày ý tưởng, trải nghiệm sản phẩm và giao lưu báo chí.",
      en: "Anchored the first Vietnam launch event for TDM.Neo headphones in Vietnamese and English alongside the international founding team and tech guests.",
    },
    cover: "/images/events/tdm-neo-vietnam-launch.webp",
    coverPosition: "object-[50%_20%]",
    posterImage: "/images/events/tdm-neo-vietnam-launch.webp",
    gallery: makeGallery("tdm-neo-vietnam-launch", 10),
    localVideos: [
      {
        id: "tdm-neo-clip",
        src: "/videos/tdm-neo.mp4",
        title: {
          vi: "Lễ ra mắt tai nghe TDM.Neo tại Việt Nam",
          en: "TDM.Neo Official Launch in Vietnam",
        },
        poster: "/images/events/tdm-neo-vietnam-launch.webp",
      },
    ],
  },
  {
    id: "sport-teambuilding-english",
    title: {
      vi: "Sport và Team Building thể thao 100% tiếng Anh",
      en: "100% English Sport and Corporate Team Building",
    },
    client: "Doanh nghiệp quốc tế",
    category: "entertainment",
    secondaryCategories: ["corporate"],
    languageBadge: "English",
    dateOrYear: "2026",
    venueOrContext: {
      vi: "Chương trình thể thao và gắn kết đội ngũ hoàn toàn bằng tiếng Anh",
      en: "Full-English corporate sports and interactive team bonding program",
    },
    summary: {
      vi: "Dẫn dắt toàn bộ chuỗi hoạt động thể thao và thử thách gắn kết tập thể bằng 100% tiếng Anh, giữ nhịp năng lượng tích cực, kết nối tự nhiên các thành viên đa quốc tịch.",
      en: "Hosted all sports activities and interactive team challenges 100% in English, energizing international participants with clear instructions and upbeat stage presence.",
    },
    cover: "/images/events/sport-teambuilding-english.webp",
    coverPosition: "object-[50%_18%]",
    posterImage: "/images/events/sport-teambuilding-english.webp",
    gallery: makeGallery("sport-teambuilding-english", 5),
    localVideos: [
      {
        id: "sport-en-clip",
        src: "/videos/sport-teambuilding-en.mp4",
        title: {
          vi: "Dẫn team building thể thao 100% tiếng Anh",
          en: "100% English Sport Team Building Live Clip",
        },
        poster: "/images/events/sport-teambuilding-english.webp",
      },
    ],
  },
  {
    id: "slovakia-vietnam",
    title: {
      vi: "Chương trình nghệ thuật giao lưu hữu nghị Slovakia và Việt Nam",
      en: "Slovakia and Vietnam Cultural and Diplomatic Friendship Gala",
    },
    client: "UBND TP.HCM và Bộ Văn hóa CH Slovakia",
    category: "diplomacy",
    languageBadge: "Bilingual VI/EN",
    dateOrYear: "14/04/2026",
    venueOrContext: {
      vi: "Đón tiếp Bộ trưởng Bộ Văn hóa Cộng hòa Slovakia tại TP.HCM",
      en: "Official welcome reception for Slovakia's Minister of Culture in HCMC",
    },
    summary: {
      vi: "Đảm nhận vai trò MC song ngữ dẫn dắt chương trình nghệ thuật đối ngoại chào mừng Bà Martina Šimkovičová cùng lãnh đạo TP.HCM.",
      en: "Led the bilingual diplomatic ceremony welcoming Minister Martina Šimkovičová alongside Ho Chi Minh City leadership.",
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
      vi: "Lễ khai trương văn phòng HSBC Phú Mỹ Hưng",
      en: "HSBC Phu My Hung Grand Opening Ceremony",
    },
    client: "HSBC Vietnam",
    category: "brand",
    languageBadge: "Bilingual VI/EN",
    dateOrYear: "04/03/2026",
    venueOrContext: {
      vi: "Chi nhánh Phú Mỹ Hưng, TP.HCM",
      en: "Phu My Hung Branch, Ho Chi Minh City",
    },
    summary: {
      vi: "Dẫn song ngữ Anh và Việt nghi thức khai trương chi nhánh mới của ngân hàng HSBC trước ban giám đốc quốc tế và khách hàng ưu tiên.",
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
      vi: "Khai trương 3M Pro Shop và 3M Training Việt Nam",
      en: "3M Pro Shop and 3M Training Center Grand Opening",
    },
    client: "3M Vietnam",
    category: "brand",
    languageBadge: "Bilingual VI/EN",
    dateOrYear: "20/06/2026",
    venueOrContext: {
      vi: "3M Pro Shop đầu tiên tại Việt Nam",
      en: "First flagship 3M Pro Shop and Training Center in Vietnam",
    },
    summary: {
      vi: "Dẫn dắt lễ khai trương chuỗi 3M Pro Shop đầu tiên tại Việt Nam với phong thái sang trọng và phần giao lưu cùng các chuyên gia toàn cầu.",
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
      vi: "Chuỗi hội thảo Vietsunshine 2026 Partner Connect",
      en: "Vietsunshine 2026 Tech Series Partner Connect",
    },
    client: "Vietsunshine, Everpure, Trellix, Rubrik, Akamai, OPSWAT",
    category: "tech",
    languageBadge: "Bilingual VI/EN",
    dateOrYear: "15/07/2026",
    venueOrContext: {
      vi: "Hội nghị an ninh mạng và hạ tầng dữ liệu doanh nghiệp",
      en: "Enterprise cybersecurity and cloud infrastructure summit",
    },
    summary: {
      vi: "Đồng hành cùng chuỗi hội thảo công nghệ quy tụ 5 hãng bảo mật hàng đầu thế giới, điều phối song ngữ các phiên keynote chuyên sâu.",
      en: "Hosted Vietsunshine's multi-vendor summit featuring Everpure, Trellix, Rubrik, Akamai, and OPSWAT.",
    },
    cover: "/images/events/vietsunshine-2026.webp",
    posterImage: "/images/posters/page-18.webp",
    videoId: "1avDtPprCmWB6C6yrFiXlGy7E94nBZFyp",
  },
  {
    id: "viges-2026",
    title: {
      vi: "Hội nghị Nội soi Tiêu hóa toàn quốc lần II (VIGES 2026)",
      en: "2nd Vietnam Interventional Gastroenterological Endoscopy Congress (VIGES 2026)",
    },
    client: "VIGES và Fujifilm Medical",
    category: "medical",
    languageBadge: "Bilingual VI/EN",
    dateOrYear: "05/2026",
    venueOrContext: {
      vi: "Lễ khai mạc và bế mạc hội nghị y khoa toàn quốc",
      en: "Opening and closing ceremonies, national medical congress",
    },
    summary: {
      vi: "Dẫn dắt phiên khai mạc, vinh danh diễn giả và đêm Gala Dinner trước hàng trăm giáo sư, bác sĩ đầu ngành trong nước và Nhật Bản.",
      en: "Led opening and closing plenary ceremonies plus Gala Dinner for gastroenterology specialists from Vietnam and Japan.",
    },
    cover: "/images/events/viges-2026.webp",
    posterImage: "/images/posters/page-09.webp",
  },
  {
    id: "mma-ueh-ai",
    title: {
      vi: "Hội thảo AI cùng MMA Vietnam và Đại học Kinh tế TP.HCM (UEH)",
      en: "AI and Future Marketers Symposium (MMA Vietnam and UEH)",
    },
    client: "MMA Vietnam và UEH",
    category: "tech",
    languageBadge: "Bilingual VI/EN",
    dateOrYear: "2026",
    venueOrContext: {
      vi: "Hội trường lớn UEH, điều phối Q&A cùng chuyên gia Marketing và AI",
      en: "UEH Grand Auditorium, Q&A moderation with Marketing and AI leaders",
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
      vi: "Phố đi bộ Nguyễn Huệ: Giao lưu Ngày Văn hóa Việt Nam",
      en: "Nguyen Hue Walking Street: Vietnam Culture Day Showcase",
    },
    client: "Trung tâm Văn hóa Nghệ thuật TP.HCM",
    category: "diplomacy",
    languageBadge: "Bilingual VI/EN",
    dateOrYear: "2026",
    venueOrContext: {
      vi: "Sân khấu ngoài trời Phố đi bộ Nguyễn Huệ, TP.HCM",
      en: "Open-air mainstage on Nguyen Hue Walking Street, HCMC",
    },
    summary: {
      vi: "Dẫn song ngữ Việt và Anh trong chương trình Ngày Văn hóa Việt Nam 2026 tại Phố đi bộ Nguyễn Huệ, lan tỏa nét đẹp văn hóa dân tộc tới du khách quốc tế và công chúng.",
      en: "Showcased Vietnam Culture Day 2026 bilingually on Nguyen Hue Walking Street before local audiences and international visitors.",
    },
    cover: "/images/events/pho-di-bo-nguyen-hue.webp",
    posterImage: "/images/posters/page-12.webp",
    localVideos: [
      {
        id: "ngay-van-hoa-vn-2026",
        src: "/videos/ngay-van-hoa-vn-2026.mp4",
        title: {
          vi: "Ngày Văn hóa Việt Nam 2026 tại Phố đi bộ Nguyễn Huệ",
          en: "Vietnam Culture Day 2026 at Nguyen Hue Walking Street",
        },
        poster: "/images/events/pho-di-bo-nguyen-hue.webp",
      },
    ],
  },
  {
    id: "jinko-solar-byd",
    title: {
      vi: "Năng lượng xanh: Vinh danh những nhà kiến tạo",
      en: "Green Energy Gala (Jinko Solar, Nam Viet Hung and BYD)",
    },
    client: "Jinko Solar, Nam Việt Hưng, BYD Energy Storage",
    category: "corporate",
    secondaryCategories: ["tech"],
    languageBadge: "Bilingual VI/EN",
    dateOrYear: "22/05/2026",
    venueOrContext: {
      vi: "Hợp lực kiến tạo tương lai xanh, TP.HCM",
      en: "Co-creating a sustainable green future, Ho Chi Minh City",
    },
    summary: {
      vi: "Dẫn song ngữ hội nghị kỹ thuật năng lượng mặt trời và lễ vinh danh đối tác chiến lược của Nam Việt Hưng, Jinko Solar và BYD Energy.",
      en: "Hosted the technical solar conference and partner awards gala for Nam Viet Hung, Jinko Solar, and BYD Energy Storage.",
    },
    cover: "/images/events/jinko-solar-byd.webp",
    posterImage: "/images/posters/page-17.webp",
    localVideos: [
      {
        id: "nam-viet-hung-clip",
        src: "/videos/nam-viet-hung.mp4",
        title: {
          vi: "Đêm gala Năng lượng xanh cùng Nam Việt Hưng",
          en: "Green Energy Gala with Nam Viet Hung",
        },
        poster: "/images/events/jinko-solar-byd.webp",
      },
    ],
  },
  {
    id: "linerase-collagen",
    title: {
      vi: "Hội thảo khoa học thẩm mỹ Collagen Type I (Linerase)",
      en: "Aesthetic Medicine Congress: Linerase Collagen Type I",
    },
    client: "Linerase Vietnam và Hội Thẩm mỹ Nội khoa",
    category: "medical",
    languageBadge: "Bilingual VI/EN",
    dateOrYear: "28/07/2026",
    venueOrContext: {
      vi: "Hội thảo khoa học và đào tạo y khoa liên tục CME",
      en: "CME-certified scientific symposium and clinical training",
    },
    summary: {
      vi: "Dẫn dắt hội thảo khoa học chuyên sâu về cơ chế tái tạo mô và da với sự tham gia của các bác sĩ da liễu và chuyên gia quốc tế.",
      en: "Hosted a scientific medical symposium with dermatologists and international aesthetic medicine experts.",
    },
    cover: "/images/events/linerase-collagen.webp",
    posterImage: "/images/posters/page-13.webp",
  },
  {
    id: "thanh-tan-industrial",
    title: {
      vi: "Lễ khởi công Cụm công nghiệp Thạnh Tân",
      en: "Thanh Tan Industrial Cluster Groundbreaking Ceremony",
    },
    client: "Cụm công nghiệp Thạnh Tân",
    category: "corporate",
    languageBadge: "Tiếng Việt",
    dateOrYear: "26/01/2026",
    venueOrContext: {
      vi: "Nghi thức xúc cát khởi công và đón tiếp lãnh đạo địa phương",
      en: "Official groundbreaking protocol and local leadership reception",
    },
    summary: {
      vi: "Điều phối trang trọng các nghi thức khởi công dự án hạ tầng công nghiệp trọng điểm cùng đội lân sư rồng và pháo hoa sân khấu.",
      en: "Directed formal groundbreaking protocol and VIP ribbon ceremonies for an industrial infrastructure development.",
    },
    cover: "/images/events/thanh-tan-industrial.webp",
    posterImage: "/images/posters/page-15.webp",
  },
  {
    id: "ai-tro-ly-da-nhiem",
    title: {
      vi: "Ra mắt sản phẩm AI Trợ lý đa nhiệm (HLB và Sổ Bán Hàng)",
      en: "AI Multi-Task Assistant Launch (HLB and SoBanHang)",
    },
    client: "HLB và Sổ Bán Hàng",
    category: "tech",
    languageBadge: "Tiếng Việt",
    dateOrYear: "2026",
    venueOrContext: {
      vi: "Sự kiện giới thiệu giải pháp trợ lý AI cho nhà bán hàng",
      en: "AI assistant keynote and live product demo showcase",
    },
    summary: {
      vi: "Dẫn dắt phần trình diễn trực tiếp các tính năng AI tự động hóa bán hàng và chăm sóc khách hàng trước cộng đồng doanh nghiệp SME.",
      en: "Anchored live product demos highlighting AI automation tools for SMEs and digital merchants.",
    },
    cover: "/images/events/ai-tro-ly-da-nhiem.webp",
    posterImage: "/images/posters/page-16.webp",
  },
  {
    id: "yep-thalo-jsc",
    title: {
      vi: "Year End Party Thalo JSC 2025",
      en: "Thalo JSC Year End Party 2025",
    },
    client: "Thalo JSC",
    category: "yep",
    secondaryCategories: ["corporate"],
    languageBadge: "Tiếng Việt",
    dateOrYear: "2025",
    venueOrContext: {
      vi: "Đêm tiệc tổng kết và vinh danh nhân sự xuất sắc",
      en: "Annual celebration, talent showcase and recognition gala",
    },
    summary: {
      vi: "Dẫn dắt đêm tiệc tất niên ấm cúng nhưng rực rỡ sắc đỏ, kết nối ban lãnh đạo cùng các tiết mục văn nghệ nội bộ.",
      en: "Energized the annual red-tie gala celebrating team achievements, leadership speeches, and employee performances.",
    },
    cover: "/images/events/yep-thalo-jsc.webp",
    posterImage: "/images/posters/page-19.webp",
  },
  {
    id: "baoquyen-aimpoint-australia",
    title: {
      vi: "Lễ ký kết chiến lược giáo dục Bảo Quyên và Aimpoint Australia",
      en: "Strategic Education Partnership: Bao Quyen and Aimpoint Australia",
    },
    client: "Bảo Quyên Education và Aimpoint Australia",
    category: "brand",
    languageBadge: "Bilingual VI/EN",
    dateOrYear: "2025",
    venueOrContext: {
      vi: "Cầu nối giữa các trường nghề Việt Nam và đối tác Australia",
      en: "Bilateral vocational education signing ceremony",
    },
    summary: {
      vi: "Đảm nhiệm MC song ngữ cho lễ ký kết hợp tác đào tạo và lộ trình việc làm quốc tế giữa đối tác Việt Nam và Úc.",
      en: "Bilingual ceremony host for the Vietnam and Australia vocational education MOU signing.",
    },
    cover: "/images/events/baoquyen-aimpoint-australia.webp",
    posterImage: "/images/posters/page-20.webp",
  },
  {
    id: "lg-vua-y-bar",
    title: {
      vi: "Ra mắt sản phẩm LG: Trải nghiệm Vừa Ý Bar",
      en: "LG Luxury Appliance Launch: Vua Y Experience Bar",
    },
    client: "LG Electronics Vietnam",
    category: "brand",
    languageBadge: "Tiếng Việt",
    dateOrYear: "2025",
    venueOrContext: {
      vi: "Không gian trải nghiệm bếp thông minh và pha chế tương tác",
      en: "Boutique smart home and interactive lifestyle experience",
    },
    summary: {
      vi: "Dẫn dắt trải nghiệm lifestyle kết hợp cùng bartender và khách mời báo chí trong chuỗi ra mắt tủ lạnh cao cấp LG.",
      en: "Curated an intimate lifestyle reveal blending smart home demos and mixology for press and VIP guests.",
    },
    cover: "/images/events/lg-vua-y-bar.webp",
    posterImage: "/images/posters/page-21.webp",
    videoId: "1Vb9LuFLjK6QyGjmKGOZvKxF3ygiLPkUY",
  },
  {
    id: "epson-mai-nguyen",
    title: {
      vi: "Hội thảo trải nghiệm công nghệ in ấn Epson và Mai Nguyên",
      en: "Epson and Mai Nguyen Printing Technology Seminar",
    },
    client: "Epson Vietnam và Mai Nguyên",
    category: "tech",
    languageBadge: "Tiếng Việt",
    dateOrYear: "11/2025",
    venueOrContext: {
      vi: "Capella Parkview, hội nghị khách hàng và trải nghiệm thiết bị",
      en: "Capella Parkview, enterprise printing solutions showcase",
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
    languageBadge: "Bilingual VI/EN",
    dateOrYear: "03/01/2026",
    venueOrContext: {
      vi: "Novotel Saigon Centre, hội thảo và tiệc tri ân khách hàng",
      en: "Novotel Saigon Centre, executive seminar and appreciation gala",
    },
    summary: {
      vi: "Dẫn song ngữ hội thảo định hình lộ trình năng lượng sạch 2026 và đêm tiệc tri ân đối tác chiến lược tại khách sạn 5 sao.",
      en: "Anchored GoodWe's 2026 strategic roadmap seminar and partner appreciation dinner bilingually.",
    },
    cover: "/images/events/goodwe-vietnam-2026.webp",
    posterImage: "/images/posters/page-25.webp",
    videoId: "19JSmJif_uc2Uxp0ncsu_ivzpBHM1-a7x",
  },
  {
    id: "vntt-day-2025",
    title: {
      vi: "Lễ vinh danh và Year End Party VNTT Day 2025",
      en: "VNTT Day 2025 Recognition and Year End Gala",
    },
    client: "VNTT (Vietnam Technology and Telecommunication JSC)",
    category: "tech",
    secondaryCategories: ["yep"],
    languageBadge: "Tiếng Việt",
    dateOrYear: "09/01/2026",
    venueOrContext: {
      vi: "Tiệc ngoài trời quy mô hàng trăm khách mời doanh nghiệp",
      en: "Large-scale outdoor corporate gala and awards",
    },
    summary: {
      vi: "Điều phối đêm vinh danh thành tựu công nghệ viễn thông và phần nâng ly chúc mừng năm mới cùng pháo hoa sân khấu.",
      en: "Led awards recognition and celebratory countdown moments for Vietnam Technology and Telecommunication JSC.",
    },
    cover: "/images/events/vntt-day-2025.webp",
    posterImage: "/images/posters/page-26.webp",
  },
  {
    id: "vnpt-trusted-data",
    title: {
      vi: "VNPT Trusted Data Forum 2026",
      en: "VNPT Trusted Data Forum 2026: Cyber Immunity",
    },
    client: "VNPT (eContract, Cloud, Cyber Immunity)",
    category: "tech",
    languageBadge: "Tiếng Việt",
    dateOrYear: "30/12/2025",
    venueOrContext: {
      vi: "Diễn đàn Tương lai dữ liệu doanh nghiệp và giá trị pháp lý",
      en: "Enterprise data integrity and legal compliance forum",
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
      vi: "Hội thảo Dược cùng Nhà thuốc Long Châu và TriKhangPharma",
      en: "Clinical Pharmacy Seminar (Long Chau and TriKhangPharma)",
    },
    client: "Hệ thống Nhà thuốc FPT Long Châu và TriKhangPharma",
    category: "medical",
    languageBadge: "Tiếng Việt",
    dateOrYear: "27/03/2026",
    venueOrContext: {
      vi: "Đào tạo chuyên môn dược sĩ hệ thống Long Châu",
      en: "Pharmacist clinical training and medical symposium",
    },
    summary: {
      vi: "Điều phối chương trình đào tạo y khoa chuẩn xác cùng đội ngũ chuyên gia tiêu hóa và hàng trăm dược sĩ FPT Long Châu.",
      en: "Delivered clear academic pacing for clinical pharmacist training hosted by FPT Long Chau and TriKhangPharma.",
    },
    cover: "/images/events/long-chau-trikhang.webp",
    posterImage: "/images/posters/page-28.webp",
    videoId: "1fdeSgWJxBDdqpE0PRUyJtPQ8mzaJODky",
  },
  {
    id: "esky-dong-tam",
    title: {
      vi: "Lễ ra mắt trạm sạc di động ESKY và ký kết Đồng Tâm",
      en: "ESKY Mobile EV Charging Launch and Dong Tam Signing",
    },
    client: "ESKY và Tập đoàn Đồng Tâm",
    category: "corporate",
    languageBadge: "Tiếng Việt",
    dateOrYear: "03/2026",
    venueOrContext: {
      vi: "Lễ ra mắt công nghệ hạ tầng xanh và ký kết hợp tác chiến lược",
      en: "Green mobility technology reveal and corporate alliance",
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
      vi: "Gala Dinner Accurio Day 2025 của Konica Minolta",
      en: "Konica Minolta Accurio Day 2025 Gala Dinner",
    },
    client: "Konica Minolta Vietnam",
    category: "tech",
    languageBadge: "Bilingual VI/EN",
    dateOrYear: "21/08/2025",
    venueOrContext: {
      vi: "Kỷ niệm 20 năm công nghệ in kỹ thuật số, TP.HCM",
      en: "20 Years of Print Possibilities executive gala",
    },
    summary: {
      vi: "Dẫn song ngữ đêm Gala Dinner và khóa đào tạo kỹ thuật viên toàn quốc của tập đoàn Konica Minolta.",
      en: "Hosted Konica Minolta's Accurio Day Gala Dinner and technical summit in Vietnamese and English.",
    },
    cover: "/images/events/konica-minolta-accurio.webp",
    posterImage: "/images/posters/page-30.webp",
  },
  {
    id: "lenovo-intel-gala",
    title: {
      vi: "Team building và Gala Dinner Lenovo Việt Nam cùng Intel",
      en: "Lenovo Vietnam and Intel Team Building and AI Gala",
    },
    client: "Lenovo Vietnam và Intel",
    category: "entertainment",
    languageBadge: "Tiếng Việt",
    dateOrYear: "2025",
    venueOrContext: {
      vi: "Chuỗi hoạt động ngoài trời ban ngày và Gala buổi tối",
      en: "Full-day outdoor team building and evening gala dinner",
    },
    summary: {
      vi: "Biến hóa linh hoạt từ MC hoạt náo ngoài trời năng động ban ngày sang phong thái thanh lịch dẫn dắt Gala công nghệ buổi tối cho Lenovo và Intel.",
      en: "Transitioned seamlessly from energetic outdoor host by day to evening gala emcee for Lenovo and Intel.",
    },
    cover: "/images/events/lenovo-intel-gala.webp",
    posterImage: "/images/posters/page-31.webp",
    videoId: "165dLgrulxbq-34Wl_AVaaePNMmdZv82m",
  },
  {
    id: "hose-supplies-teambuilding",
    title: {
      vi: "Team Building Hose Supplies VN tại Vân Phong Bay",
      en: "Hose Supplies VN Beach Team Building at Van Phong Bay",
    },
    client: "Hose Supplies VN",
    category: "corporate",
    languageBadge: "Tiếng Việt",
    dateOrYear: "18/01/2026",
    venueOrContext: {
      vi: "Hoạt náo bãi biển và gắn kết tập thể Together We Shine",
      en: "Coastal corporate retreat and team activation",
    },
    summary: {
      vi: "Dẫn dắt chuỗi trò chơi đồng đội bãi biển sôi động, gắn kết tinh thần tập thể cho toàn bộ nhân sự doanh nghiệp.",
      en: "Directed energetic beach challenges and team unity activities at Van Phong Bay.",
    },
    cover: "/images/events/hose-supplies-teambuilding.webp",
    posterImage: "/images/posters/page-32.webp",
  },
  {
    id: "countdown-con-dao-2026",
    title: {
      vi: "Countdown Côn Đảo 2026: Đảo xanh vươn mình chào xuân mới",
      en: "Con Dao New Year Countdown 2026 State Art Program",
    },
    client: "UBND Đặc khu Côn Đảo",
    category: "diplomacy",
    languageBadge: "Tiếng Việt",
    dateOrYear: "2026",
    venueOrContext: {
      vi: "Chương trình nghệ thuật Đón Xuân Bính Ngọ 2026",
      en: "Municipal New Year Eve and Spring broadcast stage",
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
      vi: "Đại hội ShopeeFood 2025 Mega Fest",
      en: "ShopeeFood Mega Fest 2025",
    },
    client: "ShopeeFood Vietnam",
    category: "entertainment",
    languageBadge: "Tiếng Việt",
    dateOrYear: "18/10/2025",
    venueOrContext: {
      vi: "Công viên Sáng Tạo TP.HCM, từ 9h đến 23h",
      en: "Creative Park HCMC, all-day festival from 9 AM to 11 PM",
    },
    summary: {
      vi: "Giữ lửa cho ngày hội Gen Z sôi động suốt 14 tiếng với hàng loạt minigame sân khấu, tương tác cùng nghệ sĩ và nhãn hàng tài trợ.",
      en: "Fueled ShopeeFood's 14-hour mega festival with vibrant stage activations, brand games, and artist interactions.",
    },
    cover: "/images/events/shopeefood-mega-fest.webp",
    posterImage: "/images/posters/page-34.webp",
  },
];

export const SHOWREEL_CLIPS: ShowreelClip[] = [
  // Spotlight (Default view: 4 new event clips at the top starting with THPT An Nhon Tay, followed by Voice Check clips)
  {
    id: "clip-thpt-an-nhon-tay-50-years",
    title: {
      vi: "Lễ Kỷ niệm 50 năm Trường THPT An Nhơn Tây: Dòng chảy 50 năm",
      en: "An Nhon Tay High School 50th Anniversary Celebration",
    },
    clientOrProgram: "Trường THPT An Nhơn Tây",
    group: "spotlight",
    languageLabel: "Tiếng Việt",
    categoryLabel: { vi: "Kiểm chứng chất giọng", en: "Voice check" },
    videoSrc: "/videos/thpt-an-nhon-tay-50-years.mp4",
    orientation: "landscape",
    poster: "/images/events/thpt-an-nhon-tay-50-years.webp",
    posterPosition: "object-[50%_20%]",
  },
  {
    id: "clip-app-asia-pickleball-2026",
    title: {
      vi: "Lễ Khai mạc Giải Pickleball Quốc tế Novaland APP Asia HCMC Open 2026",
      en: "Novaland APP Asia Ho Chi Minh City Open 2026 Opening Ceremony",
    },
    clientOrProgram: "Novaland và APP Asia Tour",
    group: "spotlight",
    languageLabel: "English",
    categoryLabel: { vi: "Thể thao quốc tế", en: "International Sports" },
    videoSrc: "/videos/app-asia-pickleball-2026.mp4",
    orientation: "portrait",
    poster: "/images/events/app-asia-pickleball-open-2026.webp",
    posterPosition: "object-[50%_25%]",
    posterFit: "contain",
  },
  {
    id: "clip-hotel-nikko-15-years",
    title: {
      vi: "Kỷ niệm 15 năm Hotel Nikko Saigon: 15 Years of Omotenashi",
      en: "Hotel Nikko Saigon 15 Years of Omotenashi Anniversary Gala",
    },
    clientOrProgram: "Hotel Nikko Saigon",
    group: "spotlight",
    languageLabel: "Song ngữ VI/EN",
    categoryLabel: { vi: "Gala Luxury 5 sao", en: "5-Star Anniversary Gala" },
    videoSrc: "/videos/hotel-nikko-saigon-15-years.mp4",
    orientation: "landscape",
    poster: "/images/events/hotel-nikko-saigon-15-years.webp",
    posterPosition: "object-[50%_25%]",
  },
  {
    id: "clip-hcmc-sports-hub-2026",
    title: {
      vi: "Lễ Khai mạc Không gian trưng bày Khoảnh khắc Thể thao TP.HCM 2026",
      en: "HCMC Sports Hub 2026 Exhibition Opening Ceremony",
    },
    clientOrProgram: "UBND và Sở VH-TT TP.HCM",
    group: "spotlight",
    languageLabel: "Tiếng Việt",
    categoryLabel: { vi: "Chương trình Thành phố", en: "City Official Event" },
    videoSrc: "/videos/hcmc-sports-hub-2026.mp4",
    orientation: "portrait",
    poster: "/images/events/hcmc-sports-hub-2026.webp",
    posterPosition: "object-[65%_20%]",
  },
  {
    id: "clip-voice-check-1",
    title: {
      vi: "Kiểm chứng chất giọng: Dẫn đôi Gala Dinner tại Tây Ninh",
      en: "Live Voice Check: Bilingual Gala Dinner Co-Hosting in Tay Ninh",
    },
    clientOrProgram: "Gala Dinner Tây Ninh",
    group: "spotlight",
    languageLabel: "Tiếng Việt",
    categoryLabel: { vi: "Kiểm chứng chất giọng", en: "Voice check" },
    videoSrc: "/videos/voice-check-1.mp4",
    orientation: "landscape",
    sourceQuality: "sd",
    poster: "/images/posters/voice-check-1.webp",
    posterPosition: "object-[50%_20%]",
  },
  {
    id: "clip-voice-check-2",
    title: {
      vi: "Kiểm chứng chất giọng: Lễ ra mắt Fidus Max Vietnam 2026",
      en: "Live Voice Check: Pylontech and DAT Fidus Max Launch 2026",
    },
    clientOrProgram: "Pylontech và DAT",
    group: "spotlight",
    languageLabel: "Tiếng Việt",
    categoryLabel: { vi: "Kiểm chứng chất giọng", en: "Voice check" },
    videoSrc: "/videos/voice-check-2.mp4",
    orientation: "landscape",
    sourceQuality: "sd",
    poster: "/images/posters/voice-check-2.webp",
    posterPosition: "object-[50%_15%]",
  },
  {
    id: "clip-champion-tango",
    title: {
      vi: "Chung kết Quán quân MC Skill Hub: Tango song ngữ",
      en: "MC Skill Hub Champion Finale: Bilingual Tango Showcase",
    },
    clientOrProgram: "MC Skill Hub 2026",
    group: "spotlight",
    languageLabel: "Song ngữ VI/EN",
    categoryLabel: { vi: "Quán quân sân khấu", en: "Champion Finale" },
    fileId: "1rIhz9lNU1hM3itPmeUDi6H3EURMG51AA",
    orientation: "landscape",
    poster: "/images/editorial/award-champion.webp",
    posterPosition: "object-top",
  },
  {
    id: "clip-banking-livestream",
    title: {
      vi: "Livestream chuyên đề Tài chính và Ngân hàng",
      en: "Corporate Banking and Finance Livestream Broadcast",
    },
    clientOrProgram: "Ngân hàng và Tài chính",
    group: "spotlight",
    languageLabel: "Livestream Studio",
    categoryLabel: { vi: "Tài chính trực tiếp", en: "Live Broadcast" },
    fileId: "1L5uRe73PPEU8Guy1OBtiagLHPOEcoCC_",
    orientation: "landscape",
    poster: "/images/editorial/about-portrait.webp",
    posterPosition: "object-[50%_16%]",
  },

  // English / Bilingual
  {
    id: "clip-en-phodibo",
    title: {
      vi: "Ngày Văn hóa Việt Nam 2026 tại Phố đi bộ Nguyễn Huệ",
      en: "Vietnam Culture Day 2026 at Nguyen Hue Walking Street",
    },
    clientOrProgram: "Phố đi bộ Nguyễn Huệ",
    group: "en",
    languageLabel: "Song ngữ VI/EN",
    categoryLabel: { vi: "Văn hóa và Ngoài trời", en: "Festival and Culture" },
    videoSrc: "/videos/ngay-van-hoa-vn-2026.mp4",
    orientation: "portrait",
    poster: "/images/events/pho-di-bo-nguyen-hue.webp",
    posterPosition: "object-[50%_20%]",
  },
  {
    id: "clip-en-qnap",
    title: {
      vi: "Hội thảo AI quốc tế QNAP World Tour Vietnam",
      en: "QNAP World Tour Vietnam International AI Conference",
    },
    clientOrProgram: "QNAP Systems",
    group: "en",
    languageLabel: "Song ngữ VI/EN",
    categoryLabel: { vi: "Hội thảo AI quốc tế", en: "AI Conference" },
    videoSrc: "/videos/qnap-1.mp4",
    orientation: "portrait",
    poster: "/images/events/qnap-ai-world-tour.webp",
    posterPosition: "object-[50%_20%]",
  },
  {
    id: "clip-en-workshop-gg",
    title: {
      vi: "Workshop Google tại Ngày hội Sinh viên An ninh mạng 2026",
      en: "Google Workshop at Cybersecurity Student Concert 2026",
    },
    clientOrProgram: "Google và Bộ Công An",
    group: "en",
    languageLabel: "Song ngữ VI/EN",
    categoryLabel: { vi: "An ninh mạng", en: "Cybersecurity" },
    videoSrc: "/videos/workshop-gg.mp4",
    orientation: "portrait",
    poster: "/images/events/google-cybersecurity-workshop.webp",
    posterPosition: "object-[50%_20%]",
  },
  {
    id: "clip-en-yep-cheil",
    title: {
      vi: "Year End Party 2026 của Cheil Vietnam",
      en: "Cheil Vietnam Year End Dinner 2026",
    },
    clientOrProgram: "Cheil Vietnam",
    group: "en",
    languageLabel: "Song ngữ VI/EN",
    categoryLabel: { vi: "Year End Party", en: "Year End Party" },
    videoSrc: "/videos/yep-cheil-2026.mp4",
    orientation: "portrait",
    poster: "/images/events/yep-cheil-vn.webp",
    posterPosition: "object-[50%_20%]",
  },
  {
    id: "clip-en-tdm-neo",
    title: {
      vi: "Lễ ra mắt tai nghe TDM.Neo đầu tiên tại Việt Nam",
      en: "First TDM.Neo Product Launch in Vietnam",
    },
    clientOrProgram: "TDM.Neo",
    group: "en",
    languageLabel: "Song ngữ VI/EN",
    categoryLabel: { vi: "Ra mắt sản phẩm", en: "Product Launch" },
    videoSrc: "/videos/tdm-neo.mp4",
    orientation: "portrait",
    poster: "/images/events/tdm-neo-vietnam-launch.webp",
    posterPosition: "object-[50%_20%]",
  },
  {
    id: "clip-en-sport-teambuilding",
    title: {
      vi: "Sport và Team Building thể thao 100% tiếng Anh",
      en: "100% English Sport and Team Building",
    },
    clientOrProgram: "Team Building quốc tế",
    group: "en",
    languageLabel: "100% English",
    categoryLabel: { vi: "Thể thao tiếng Anh", en: "English Sports" },
    videoSrc: "/videos/sport-teambuilding-en.mp4",
    orientation: "portrait",
    poster: "/images/events/sport-teambuilding-english.webp",
    posterPosition: "object-[50%_18%]",
  },
  {
    id: "clip-en-slovakia",
    title: {
      vi: "Đón đoàn ngoại giao Cộng hòa Slovakia tại TP.HCM",
      en: "Slovakia Cultural Delegation Official Welcome Reception",
    },
    clientOrProgram: "UBND TP.HCM và CH Slovakia",
    group: "en",
    languageLabel: "Song ngữ VI/EN",
    categoryLabel: { vi: "Ngoại giao quốc tế", en: "Diplomacy" },
    fileId: "1kp6ckY9g_mM2Y-42GmbhMqrZatkwvRR2",
    orientation: "landscape",
    poster: "/images/editorial/flagship-slovakia.webp",
    posterPosition: "object-[50%_25%]",
  },
  {
    id: "clip-en-hsbc",
    title: {
      vi: "Khai trương song ngữ văn phòng HSBC Phú Mỹ Hưng",
      en: "HSBC Phu My Hung Bilingual Grand Opening",
    },
    clientOrProgram: "HSBC Vietnam",
    group: "en",
    languageLabel: "Song ngữ VI/EN",
    categoryLabel: { vi: "Ngân hàng quốc tế", en: "Banking Launch" },
    fileId: "1J2c-G28Rp7oZW55TUDXp1Dg3E_k5h8Jh",
    orientation: "landscape",
    poster: "/images/editorial/flagship-hsbc.webp",
    posterPosition: "object-[50%_25%]",
  },
  {
    id: "clip-en-3m",
    title: {
      vi: "Khai trương 3M Pro Shop đầu tiên tại Việt Nam",
      en: "3M Pro Shop Vietnam Debut Grand Opening",
    },
    clientOrProgram: "3M Vietnam",
    group: "en",
    languageLabel: "Song ngữ VI/EN",
    categoryLabel: { vi: "Thương hiệu toàn cầu", en: "Brand Launch" },
    fileId: "1AjEspmP4kV6OOLVLVrtd4g8K89xIJRqo",
    orientation: "landscape",
    poster: "/images/editorial/flagship-3m.webp",
    posterPosition: "object-top",
  },
  {
    id: "clip-en-vietsunshine",
    title: {
      vi: "Hội thảo công nghệ bảo mật Vietsunshine",
      en: "Vietsunshine Cybersecurity Technology Summit",
    },
    clientOrProgram: "Vietsunshine",
    group: "en",
    languageLabel: "Song ngữ VI/EN",
    categoryLabel: { vi: "Công nghệ và An ninh mạng", en: "Enterprise Tech" },
    fileId: "1avDtPprCmWB6C6yrFiXlGy7E94nBZFyp",
    orientation: "landscape",
    poster: "/images/editorial/flagship-vietsunshine.webp",
    posterPosition: "object-[50%_20%]",
  },
  {
    id: "clip-en-bitdefender",
    title: {
      vi: "Hội thảo an ninh mạng Bitdefender Vietnam",
      en: "Bitdefender Vietnam Executive Tech Seminar",
    },
    clientOrProgram: "Bitdefender",
    group: "en",
    languageLabel: "Song ngữ VI/EN",
    categoryLabel: { vi: "An ninh mạng", en: "Cybersecurity" },
    fileId: "1ujcIErnZqe4LHrBa4nfV_Ef2AJtylw0q",
    orientation: "landscape",
    poster: "/images/editorial/style-conference.webp",
    posterPosition: "object-top",
  },
  {
    id: "clip-en-goodwe",
    title: {
      vi: "Hội thảo năng lượng GoodWe Vietnam",
      en: "GoodWe Vietnam Path Forward Seminar and Gala",
    },
    clientOrProgram: "GoodWe",
    group: "en",
    languageLabel: "Song ngữ VI/EN",
    categoryLabel: { vi: "Năng lượng sạch", en: "Clean Energy" },
    fileId: "19JSmJif_uc2Uxp0ncsu_ivzpBHM1-a7x",
    orientation: "landscape",
    poster: "/images/events/goodwe-vietnam-2026.webp",
    posterPosition: "object-top",
  },
  {
    id: "clip-en-dhg",
    title: {
      vi: "Đại hội đồng cổ đông Dược Hậu Giang",
      en: "DHG Pharma Annual General Meeting of Shareholders",
    },
    clientOrProgram: "Dược Hậu Giang (DHG Pharma)",
    group: "en",
    languageLabel: "Song ngữ VI/EN",
    categoryLabel: { vi: "Đại hội cổ đông", en: "Shareholder AGM" },
    fileId: "1f7yC_xYe0cx54OK2JrKqYnq3epLR-dGr",
    orientation: "landscape",
    poster: "/images/editorial/flagship-viges.webp",
    posterPosition: "object-[50%_20%]",
  },
  {
    id: "clip-en-tcl-shopee",
    title: {
      vi: "Ra mắt sản phẩm mới TCL cùng Shopee",
      en: "TCL and Shopee Bilingual Product Launch",
    },
    clientOrProgram: "TCL và Shopee",
    group: "en",
    languageLabel: "Song ngữ VI/EN",
    categoryLabel: { vi: "Thương mại và Điện tử", en: "Consumer Electronics" },
    fileId: "1l_LwpSei7Y_AOfOephGM6c7g2vV9xk_p",
    orientation: "landscape",
    poster: "/images/editorial/style-gala.webp",
    posterPosition: "object-top",
  },
  {
    id: "clip-en-jw-marriott",
    title: {
      vi: "Sự kiện doanh nghiệp tại JW Marriott",
      en: "Luxury Corporate Gala at JW Marriott",
    },
    clientOrProgram: "JW Marriott",
    group: "en",
    languageLabel: "Song ngữ VI/EN",
    categoryLabel: { vi: "Gala Luxury 5 sao", en: "5-Star Gala" },
    fileId: "1K0cqTYGqIvbYu6eVeQSr8qLGjBYIGFjl",
    orientation: "landscape",
    poster: "/images/editorial/style-wedding.webp",
    posterPosition: "object-top",
  },
  {
    id: "clip-en-globelink",
    title: {
      vi: "Year End Party Globelink Logistics 2026",
      en: "Globelink 2026 Logistics Year End Party",
    },
    clientOrProgram: "Globelink Logistics",
    group: "en",
    languageLabel: "Song ngữ VI/EN",
    categoryLabel: { vi: "Logistics và Year End Party", en: "Year End Party" },
    fileId: "1Hsz_i8QwgV0MBcVwQ4W13ojdsGK1wLGD",
    orientation: "landscape",
    poster: "/images/events/yep-thalo-jsc.webp",
    posterPosition: "object-top",
  },

  // Vietnamese
  {
    id: "clip-vi-namviethung",
    title: {
      vi: "Năng lượng xanh: Vinh danh những nhà kiến tạo (Nam Việt Hưng)",
      en: "Green Energy Gala: Honoring the Creators (Nam Viet Hung)",
    },
    clientOrProgram: "Nam Việt Hưng và Jinko Solar",
    group: "vi",
    languageLabel: "Tiếng Việt",
    categoryLabel: { vi: "Năng lượng xanh", en: "Green Energy" },
    videoSrc: "/videos/nam-viet-hung.mp4",
    orientation: "portrait",
    poster: "/images/events/jinko-solar-byd.webp",
    posterPosition: "object-[50%_20%]",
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
    categoryLabel: { vi: "Viễn thông và Dữ liệu", en: "Telecom and Data" },
    fileId: "1tnVKFRCAzlsspLFl55j5lvW0pDAt2NQy",
    orientation: "landscape",
    poster: "/images/events/vnpt-trusted-data.webp",
    posterPosition: "object-top",
  },
  {
    id: "clip-vi-mma-ueh",
    title: {
      vi: "Talkshow AI cùng MMA Vietnam và Đại học UEH",
      en: "MMA Vietnam and UEH AI Marketing Talkshow",
    },
    clientOrProgram: "MMA Vietnam và UEH",
    group: "vi",
    languageLabel: "Tiếng Việt",
    categoryLabel: { vi: "Talkshow trí tuệ nhân tạo", en: "AI Talkshow" },
    fileId: "1gYAU5Ex5Ql2Zm5c9jZR0hxTK9kDKrl9a",
    orientation: "landscape",
    poster: "/images/events/mma-ueh-ai.webp",
    posterPosition: "object-top",
  },
  {
    id: "clip-vi-longchau",
    title: {
      vi: "Hội thảo Dược cùng Hệ thống Nhà thuốc Long Châu",
      en: "FPT Long Chau Clinical Pharmacy Seminar",
    },
    clientOrProgram: "FPT Long Châu",
    group: "vi",
    languageLabel: "Tiếng Việt",
    categoryLabel: { vi: "Y khoa và Dược phẩm", en: "Healthcare" },
    fileId: "1fdeSgWJxBDdqpE0PRUyJtPQ8mzaJODky",
    orientation: "landscape",
    poster: "/images/events/long-chau-trikhang.webp",
    posterPosition: "object-top",
  },
  {
    id: "clip-vi-lg",
    title: {
      vi: "Ra mắt tủ lạnh cao cấp LG: Vừa Ý Bar",
      en: "LG Flagship Appliance Launch",
    },
    clientOrProgram: "LG Electronics Vietnam",
    group: "vi",
    languageLabel: "Tiếng Việt",
    categoryLabel: { vi: "Ra mắt sản phẩm", en: "Product Launch" },
    fileId: "1Vb9LuFLjK6QyGjmKGOZvKxF3ygiLPkUY",
    orientation: "landscape",
    poster: "/images/events/lg-vua-y-bar.webp",
    posterPosition: "object-top",
  },
  {
    id: "clip-vi-suzuki",
    title: {
      vi: "Lễ ra mắt xe ô tô Suzuki Fronx",
      en: "Suzuki Fronx Automotive Launch Event",
    },
    clientOrProgram: "Suzuki Vietnam",
    group: "vi",
    languageLabel: "Tiếng Việt",
    categoryLabel: { vi: "Ô tô và Khai trương", en: "Automotive" },
    fileId: "1dp3UhMYXV4N3N9oNXeFYo2iftvX4srX3",
    orientation: "landscape",
    poster: "/images/events/konica-minolta-accurio.webp",
    posterPosition: "object-top",
  },
  {
    id: "clip-vi-condao",
    title: {
      vi: "Countdown Côn Đảo 2026: Chương trình Nhà nước",
      en: "Con Dao 2026 Countdown Mainstage",
    },
    clientOrProgram: "UBND Đặc khu Côn Đảo",
    group: "vi",
    languageLabel: "Tiếng Việt",
    categoryLabel: { vi: "Lễ hội Countdown", en: "Countdown Gala" },
    fileId: "1vXobBEexRlS3YW1C8eg44ivEYHZO1Jb6",
    orientation: "landscape",
    poster: "/images/events/countdown-con-dao-2026.webp",
    posterPosition: "object-[50%_30%]",
  },
  {
    id: "clip-vi-spotify",
    title: {
      vi: "Sự kiện âm nhạc Spotify và Dương Domic",
      en: "Spotify and Duong Domic Music Activation",
    },
    clientOrProgram: "Spotify Vietnam",
    group: "vi",
    languageLabel: "Tiếng Việt",
    categoryLabel: { vi: "Âm nhạc và Giải trí", en: "Music and Brand" },
    fileId: "18FgrDT7AoLxUexFynXlwA0ZbI18GAyZQ",
    orientation: "landscape",
    poster: "/images/editorial/style-festival.webp",
    posterPosition: "object-top",
  },
  {
    id: "clip-vi-blackphone2",
    title: {
      vi: "Lễ công chiếu phim điện ảnh Black Phone 2",
      en: "Black Phone 2 Red-Carpet Film Premiere",
    },
    clientOrProgram: "Black Phone 2 Premiere",
    group: "vi",
    languageLabel: "Tiếng Việt",
    categoryLabel: { vi: "Công chiếu phim", en: "Film Premiere" },
    fileId: "1k4ySNxrHYZ2lprk5RVwz89RAOCOvLan4",
    orientation: "landscape",
    poster: "/images/events/shopeefood-mega-fest.webp",
    posterPosition: "object-top",
  },
  {
    id: "clip-vi-binhdien",
    title: {
      vi: "Gala Giải bóng chuyền quốc tế Cúp Bình Điền trên VTV9",
      en: "VTV9 International Cup Binh Dien Gala",
    },
    clientOrProgram: "Bình Điền và VTV9",
    group: "vi",
    languageLabel: "Tiếng Việt",
    categoryLabel: { vi: "Gala thể thao VTV9", en: "Sports Gala" },
    fileId: "1FI466VZ43jQd6YYCAWZ_j61CazGq7REf",
    orientation: "landscape",
    poster: "/images/events/sport-teambuilding-english.webp",
    posterPosition: "object-[50%_18%]",
  },
  {
    id: "clip-vi-fpt",
    title: {
      vi: "Chuỗi sự kiện công nghệ FPT UniTour 2026",
      en: "FPT UniTour 2026 Campus Talkshow",
    },
    clientOrProgram: "FPT Corporation",
    group: "vi",
    languageLabel: "Tiếng Việt",
    categoryLabel: { vi: "UniTour công nghệ", en: "Campus Tour" },
    fileId: "1At5jxM488xh_2-4_9UOLqFrpSmtK-v9Q",
    orientation: "landscape",
    poster: "/images/events/ai-tro-ly-da-nhiem.webp",
    posterPosition: "object-top",
  },
  {
    id: "clip-vi-lenovo",
    title: {
      vi: "Team building Lenovo Việt Nam",
      en: "Lenovo Vietnam Team Building Activation",
    },
    clientOrProgram: "Lenovo Vietnam",
    group: "vi",
    languageLabel: "Tiếng Việt",
    categoryLabel: { vi: "Team building doanh nghiệp", en: "Team Building" },
    fileId: "165dLgrulxbq-34Wl_AVaaePNMmdZv82m",
    orientation: "landscape",
    poster: "/images/events/lenovo-intel-gala.webp",
    posterPosition: "object-top",
  },
];
