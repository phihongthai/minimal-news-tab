# Minimal News Tab (Chrome Extension)

Chrome extension thay thế trang New Tab bằng bảng tin RSS hiệu năng cao, không thuật toán gợi ý, không quảng cáo, tối ưu cho kỹ sư / DevOps / đầu tư vĩ mô.

## Tính năng chính
- **Tốc độ < 10ms:** Đọc dữ liệu từ `chrome.storage.local` ngay khi mở tab mới. Cache tự động refresh ngầm sau mỗi 15 phút mà không chặn UI.
- **Không dính CORS:** Khai báo `host_permissions: ["*://*/*"]` trong Manifest V3 cho phép fetch XML/RSS trực tiếp từ mọi domain.
- **Phân chia 4 cột mạch lạc:**
  1. `Systems & Security`: Hacker News, Ars Technica, The Register, Krebs on Security.
  2. `Markets & Macro`: MarketWatch Realtime, Wall Street Journal World News.
  3. `Engineering & Craft`: Cloudflare Blog, Simon Willison, Dan Luu.
  4. `Substack & Deep Dives`: The Pragmatic Engineer, ByteByteGo, Astral Codex Ten, The Overshoot.
- **Đồng bộ trực tiếp Trang chủ cá nhân Substack:** Sử dụng quyền `cookies` trong Chrome để tự động gọi API `https://substack.com/api/v1/reader/posts` với session đã đăng nhập của bạn. Toàn bộ các tác giả bạn follow sẽ đổ thẳng về cột Substack mà không cần thêm từng link lẻ.
- **Biểu đồ đường cong nhiệt độ 7 ngày:** Tích hợp trạm Open-Meteo Hà Nội với biểu đồ Bezier thể hiện trực quan diễn biến nhiệt độ ngày/đêm.
- **Bộ lọc tìm kiếm tức thì (`/` hoặc `Cmd + K`):** Lọc bài viết thời gian thực trên toàn bộ các cột.
- **Đánh dấu đã đọc:** Click bài nào sẽ tự động mờ bài đó đi để dễ phân biệt.
- **Quản lý Feed linh hoạt:** Nút `Feeds` góc trên cho phép thêm/xóa feed, test URL trực tiếp trước khi lưu, Reset về mặc định, hoặc Export/Import JSON để sao lưu.

## Cách cài đặt vào Chrome (Chỉ mất 30 giây)
1. Mở Chrome, gõ vào thanh địa chỉ: `chrome://extensions/`
2. Bật công tắc **"Developer mode"** (Chế độ dành cho nhà phát triển) ở góc trên bên phải.
3. Bấm nút **"Load unpacked"** (Tải tiện ích đã giải nén) ở góc trên bên trái.
4. Chọn thư mục:
   ```
   /Users/phihongthai/minimal-news-tab
   ```
5. Mở một tab mới (`Cmd + T`) để trải nghiệm.
