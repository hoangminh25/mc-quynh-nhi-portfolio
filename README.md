# MC Song Ngữ Quỳnh Nhi — Official Portfolio

Website portfolio chính thức dành cho **MC Song Ngữ (Việt – Anh) Quỳnh Nhi**, thiết kế theo phong cách storytelling tràn viền với tone **Trắng – Xanh dương** sang trọng, tối ưu cho các nhãn hàng và đơn vị tổ chức sự kiện xem hồ sơ, dự án thực tế và showreel sân khấu.

## Tính năng chính
- **Song ngữ trực tiếp (`VI | EN`)**: Chuyển đổi toàn bộ nội dung trang tức thì giữa tiếng Việt và tiếng Anh.
- **Full-Width Storytelling**:
  - **Hero & KPI**: Chân dung studio kết hợp thống kê số liệu (`200+ Nhãn hàng`, `300+ Khách hàng & Sự kiện`, `03+ Năm MC Song ngữ`, `08+ Năm Biên đạo & Sân khấu`).
  - **Chân dung & Bản lĩnh**: Hồ sơ thông tin cá nhân, chất giọng và kỹ năng dẫn dắt chuyên sâu.
  - **Thành tựu & Danh hiệu**: Quán Quân MC Skill Hub 2026, Giải Thưởng EMC — Luxury Bilingual MC, Top 30 The TVFace 2025 (HTV), Á Quân 1 MC Toàn Năng.
  - **5 Phong cách sân khấu**: Ngoại giao & Chính phủ, Hội nghị AI & Y khoa, Luxury Gala & Brand Launch, Lễ hội & Hoạt náo, Tiệc cưới & Teambuilding.
  - **Marquee Logo Nhãn Hàng & Kho Dự Án (28 sự kiện)**: Dải logo SVG nhãn hàng 2 chiều, câu chuyện Flagship, bộ lọc 7 nhóm ngành và Case Study Modal xem ảnh & video thực tế.
  - **Broadcast Showreel Theater**: Trình phát video sân khấu với chuyển khung `16:9` / `9:16` và cuộn phim sự kiện trực quan.

## Công nghệ sử dụng
- **Next.js 16** (App Router) & **React 19**
- **TypeScript**
- **Tailwind CSS v4**
- **Framer Motion** & **Lucide Icons**
- **Simple Icons** (`simple-icons`) cho logo SVG nhãn hàng

## Chạy dự án trên máy cá nhân

```bash
npm install
npm run dev
```

*(Trên Windows PowerShell bị chặn `.ps1`, dùng `npm.cmd install` và `npm.cmd run dev`.)*

Mở trình duyệt tại `http://localhost:3000`.

## Tùy chỉnh thông tin liên hệ
Mọi dữ liệu hồ sơ, sự kiện, clip showreel và thông tin liên hệ (`hotlineDisplay`, `email`) nằm tại:
- `src/data/mc-profile.ts` (`PROFILE_INFO.contact`)
