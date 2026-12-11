# Phat Hoang — Portfolio

Next.js 15 · React 19 · TypeScript · Tailwind CSS

## Chạy local

```bash
npm install
npm run dev
```

Mở http://localhost:3000

## Chỉnh nội dung

Toàn bộ chữ nằm trong `data/content.ts`: thông tin cá nhân, số liệu, dự án, case study, giới thiệu, kỹ năng.

- CV: `public/PhatHoang_FrontendDeveloper_CV.pdf` (hiện là bản không có số điện thoại).
- GitHub: điền `profile.github` (để trống thì link tự ẩn).
- Link demo/code của dự án: điền `demoUrl` / `codeUrl` (để trống thì không hiện). `demoUrl` bắt đầu bằng `/` sẽ mở trong chính trang này.

## Ghi chú

- BrandOps và BrandLens là hai project cá nhân dùng dữ liệu sinh ra (không phải dữ liệu công ty); khi deploy xong thì điền `demoUrl` / `codeUrl`.
- Hai khung tương tác ở phần Case study (ma trận phân quyền, luồng duyệt chi) là ví dụ minh hoạ, không phải dữ liệu thật.
- Thư mục `_to_delete/` chứa code cũ (concept tarot, và hai trang demo Workbench/Dashboard đã gỡ); có thể xoá.

## Deploy

Đẩy lên GitHub rồi import vào Vercel (không cần cấu hình thêm).

## Logo, favicon and share image

- `app/icon.svg`, `app/favicon.ico`, `app/apple-icon.png`: favicon files, picked up automatically by Next.js.
- `app/opengraph-image.png` (and `twitter-image.png`): the picture shown when the link is shared.
- `public/brand/`: logo files (mark and wordmark, dark and light versions).
- Set `NEXT_PUBLIC_SITE_URL` (for example `https://your-domain.com`) before deploying so the share image uses your real address. On Vercel the production URL is detected automatically.
