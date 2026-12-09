# Sổ Tay Công Thức Toán Học, Thông Số Kỹ Thuật & Danh Mục 142 Chuyên Đề UX/UI Song Ngữ (EN/VI)

> [!IMPORTANT]

---

## I. Hồ Sơ Kênh Nguồn & Cấu Trúc Bộ Giáo Trình

### 2. Tổ chức 4 Tập Giáo Trình Chi Tiết (12 Học Phần · 142 Bài Giảng Nguyên Bản)

| Tập | Tệp Giáo Trình | Học Phần Bao Gồm | Số Bài | Dung Lượng | Nội Dung Trọng Tâm |
|:---:|---|---|:---:|---:|---|
| **Tập 1** | `references/` trong từng skill chuyên ngành tương ứng | **Học phần 01 – 04** | **43 bài** | `411 KB` | Tư duy UX vs UI, 14 Định luật UX, Từ điển UI, Hệ thống Lưới 4/8/12 cột, 7 Công thức toán học UI, Khoảng cách Mobile/iOS, Typography & Chuyên đề Màu sắc / Dark Mode UI |
| **Tập 2** | `references/` trong từng skill chuyên ngành tương ứng | **Học phần 05 – 08** | **39 bài** | `399 KB` | Giải phẫu Buttons, Touch Targets, Segmented Control, Icons, Cards; Kiến trúc Điều hướng, Search UX, So sánh UI Patterns; Biểu mẫu (Forms), Empty/Loading States & UX Writing (`Bad → Good → Great`) |
| **Tập 3** | `references/` trong từng skill chuyên ngành tương ứng | **Học phần 09** | **35 bài** | `343 KB` | Toàn bộ quy chuẩn Clean UI, Minimal Design, các cặp đối chiếu trực quan `Do's & Don'ts` và Bộ Checklist Kiểm duyệt lỗi thiết kế trước khi bàn giao |
| **Tập 4** | `references/` trong từng skill chuyên ngành tương ứng | **Học phần 10 – 12** | **25 bài** | `284 KB` | Mổ xẻ 7 Case Study Redesign (`Before vs After`), Thực hành 5 Hiệu ứng Figma nâng cao, Xây dựng Design System, Xu hướng 2026, Portfolio Senior & Đại Danh bạ 150+ Công cụ/Website |

---

## II. Lộ Trình Học Tập Chuẩn Từ Cơ Bản Đến Senior (Learning Roadmap)

```mermaid
flowchart TD
    subgraph V1["Tập 1: Nền Tảng Cốt Lõi & Thị Giác (43 Bài)"]
        HP01["HP 01: Tư duy UX/UI, 14 Định luật UX & Thuật ngữ (15 bài)"]
        HP02["HP 02: Hệ thống Lưới, Bố cục & Khoảng cách 4pt/8pt (13 bài)"]
        HP03["HP 03: Nghệ thuật Chữ Typography & Căn lề (3 bài)"]
        HP04["HP 04: Lý thuyết Màu sắc, Bảng màu & Dark Mode UI (12 bài)"]
        HP01 --> HP02 --> HP03 --> HP04
    end

    subgraph V2["Tập 2: Components, Luồng Tương Tác & Ngôn Từ (39 Bài)"]
        HP05["HP 05: Buttons, Touch Area, Segmented, Icons & Cards (14 bài)"]
        HP06["HP 06: Navigation, Search UX & Chọn UI Patterns (12 bài)"]
        HP07["HP 07: Forms, Input Specs, Empty & Loading States (8 bài)"]
        HP08["HP 08: UX Writing & Nâng cấp Bad -> Good -> Great (5 bài)"]
        HP05 --> HP06 --> HP07 --> HP08
    end

    subgraph V3["Tập 3: Tinh Chỉnh Thẩm Mỹ & Kiểm Định QA (35 Bài)"]
        HP09["HP 09: Quy chuẩn Clean UI, Do's & Don'ts & QA Checklist (35 bài)"]
    end

    subgraph V4["Tập 4: Thực Chiến Hệ Thống, Figma & Sự Nghiệp (25 Bài)"]
        HP10["HP 10: Phân tích 7 Case Study Before vs After Redesign (7 bài)"]
        HP11["HP 11: Hiệu ứng Figma, Design System & Trends 2026 (10 bài)"]
        HP12["HP 12: Portfolio Senior, Case Study & 150+ Công cụ (8 bài)"]
        HP10 --> HP11 --> HP12
    end

    HP04 --> HP05
    HP08 --> HP09
    HP09 --> HP10
```

---

## III. Sổ Tay Đúc Kết Công Thức Toán Học & Thông Số Kỹ Thuật Cốt Lõi (Master Cheat-Sheet)

> [!TIP]
> Phần này tổng hợp nhanh các **hằng số kỹ thuật, công thức toán học và quy tắc ra quyết định** xuất hiện lặp đi lặp lại như "luật bất thành văn" xuyên suốt 142 bài giảng trên ``. Để xem từng ví dụ minh họa cụ thể trong từng mục quy chuẩn, hãy mở Tập tương ứng ở Mục IV.

### 1. Bảy Công Thức Toán Học Vàng Trong Thiết Kế UI
1. **Công thức Bo góc Đồng tâm (Concentric Corner Radius)**:
   $$R_{\text{outer}} = R_{\text{inner}} + P \quad \Longleftrightarrow \quad R_{\text{inner}} = R_{\text{outer}} - P$$
   *(Ví dụ chuẩn: Thẻ ngoài `24px`, padding `8px` → ảnh/nút bên trong bo góc `16px`; hoặc thẻ ngoài `32px`, padding `12px` → phần tử trong bo góc `20px`; tỷ lệ an toàn phổ biến là `1:2` khi padding đồng bộ).*
2. **Công thức Chiều cao Dòng (Line Height)**:
   $$\text{Line Height (Body)} = \text{Font Size} \times (1.4 \text{ đến } 1.6) \quad \text{và} \quad \text{Line Height (Heading)} = \text{Font Size} \times (1.1 \text{ đến } 1.25)$$
   *(Độ dài dòng lý tưởng: `45–75` ký tự/dòng cho Desktop, `35–50` ký tự/dòng cho Mobile; luôn căn trái văn bản từ 3 dòng trở lên).*
3. **Công thức Thang Chữ Hình học (Modular Type Scale)**:
   $$\text{Size}_{k+1} = \text{Size}_k \times r \quad (r = 1.200 \text{ Minor Third}, \; 1.250 \text{ Major Third}, \text{ hoặc } 1.333 \text{ Perfect Fourth})$$
4. **Công thức Hệ thống Lưới Điểm 4pt / 8pt (Spatial Rhythm)**:
   $$\text{Spacing} = 8n \text{ px} \; (8, 16, 24, 32, 40, 48, 64\dots) \quad \text{hoặc tinh chỉnh vi mô } 4n \text{ px} \; (4, 12, 20\dots)$$
   *(Quy tắc Gần gũi / Luật Nội–Ngoại: Khoảng đệm bên trong `Internal Padding` luôn phải nhỏ hơn hoặc bằng khoảng cách bên ngoài `External Margin` giữa các khối độc lập).*
5. **Công thức Chiều cao Thành phần Điều khiển Phân đoạn / Nút (Component Height)**:
   $$\text{Total Height} = \text{Icon Size} + 2 \times \text{Vertical Padding}$$
   *(Ví dụ Segmented Control: `24px = 12 + 2×6`, `28px = 16 + 2×6`, `32px = 20 + 2×6`, `40px = 20 + 2×10`, `48px = 24 + 2×12`).*
6. **Công thức Phân bổ Màu sắc 60–30–10 (Color Balance)**:
   $$60\% \text{ Neutral / Background} \;+\; 30\% \text{ Secondary / Surface} \;+\; 10\% \text{ Primary Brand / Accent CTA}$$
7. **Công thức Tỷ lệ Tương phản WCAG (Contrast Ratio)**:
   $$\text{Contrast Ratio} = \frac{L_1 + 0.05}{L_2 + 0.05}$$
   - Văn bản thường (`< 18pt` thường hoặc `< 14pt` đậm): tối thiểu **`4.5:1`** (WCAG AA), khuyến nghị **`7:1`** (WCAG AAA).
   - Văn bản lớn (`>= 18pt` hoặc `>= 14pt` bold) & thành phần UI/viền ô nhập liệu: tối thiểu **`3.0:1`**.

### 2. Bảng Quy Chuẩn Hệ Thống Lưới (Grids) & Khoảng Cách Mobile / iOS

| Hạng Mục Thông Số | Điện Thoại (Mobile / iOS `375×812px`) | Máy Tính Bảng (Tablet) | Máy Tính Để Bàn (Desktop `1440px`) | Nguồn Bài Giảng |
|---|---|---|---|---|
| **Số cột lưới (Columns)** | `4 cột` | `8 cột` | `12 cột` | Chuẩn hệ thống |
| **Lề hai bên màn hình (Side Margins)** | `16px` (`20px` cho màn lớn; tối thiểu `4–16px` tùy card) | `32px` | `Auto` (khung nội dung `1140–1280px`) | Chuẩn hệ thống |
| **Rãnh giữa các cột (Gutter)** | `16px` | `24px` | `24px` (`24–32px`) | Chuẩn hệ thống |
| **Thanh trạng thái (iOS Status Bar)** | Cao `>= 44px` (iPhone tai thỏ / Dynamic Island `44–59px`) | `24–44px` | — | Chuẩn hệ thống |
| **Thanh điều hướng trên (Top Nav Bar)** | Cao `44–56px` (tổng vùng đỉnh ~`96px` kèm khoảng hở `8px`) | `56–64px` | Cao `64–80px` (tối đa `6–8` mục chính) | Chuẩn hệ thống |
| **Thanh điều hướng đáy (Bottom Tab Bar)** | Khung `375×83px` (nội dung `49–62px` + Home Indicator `21–34px`), `3–5` tab | Sidebar / Rail | Sidebar `240–280px` (thu gọn `64–72px`) | Chuẩn hệ thống |
| **Khoảng cách Tiêu đề → Nội dung** | `8px – 16px` (gắn kết chặt hơn khoảng cách tới mục trước) | `12px – 16px` | `16px – 24px` | Chuẩn hệ thống |
| **Khoảng cách giữa các Thẻ (Card Gap)** | `12px – 16px` (nhóm con liên quan sát nhau: `4–8px`) | `16px – 20px` | `24px` | Chuẩn hệ thống |
| **Khoảng cách giữa các Phân khu (Sections)** | `24px – 32px` (`20–32px`) | `40px – 56px` | `64px – 120px` | Chuẩn hệ thống |
| **Vùng chạm tối thiểu (Touch Target)** | **`44×44pt`** (Apple HIG) / **`48×48dp`** (Material Design), hở nhau `>= 8px` | `44×44pt` | `32–40px` (click chuột) | Chuẩn hệ thống |

### 3. Bảng Quy Chuẩn Màu Sắc, Độ Mực Chữ & Dark Mode UI

| Quy Tắc Thiết Kế | Tuyệt Đối Tránh (`Don't ❌`) | Quy Chuẩn Khuyên Dùng (`Do ✅`) | Nguồn Bài Giảng |
|---|---|---|---|
| **Màu chữ trên nền sáng (Three Inks)** | Đen tuyền Chuẩn hệ thống hoặc xám nhạt mù mờ `#A0A0A0` | **Mực chính (Primary)**: `#1F2328` / `#0A2540` / `#37352F` · **Mực phụ (Secondary)**: `#59636E` · **Mực gợi ý (Muted)**: `#818B98` | Chuẩn hệ thống |
| **Màu nguyên bản (Pure Colors)** | `#FF0000`, `#00FF00`, `#0000FF`, `#FFFF00`, `#FF00FF`, `#FFFFFF` gắt mắt | Pha chỉnh Hue/Saturation nhẹ: Đỏ `#E53935`, Xanh lá `#09B24D`/`#37CA50`, Nền sáng ấm/lạnh `#FCF8F7`, `#F7F9FA`, `#F8F7FA` | Chuẩn hệ thống |
| **Nền gốc Dark Mode (Base Surface)** | Đen tuyệt đối Chuẩn hệ thống (gây lóa viền OLED smearing & mỏi mắt) | Xám than sâu Chuẩn hệ thống (`0dp`), `#0B0B0C`, `#0E0E10`, `#1A1A1A`, `#1D2127` hoặc pha sắc thương hiệu rất tối `#03000D` / `#110F1B` | Chuẩn hệ thống |
| **Độ nổi Dark Mode (Elevation = Lighter)** | Đổ bóng đen đậm trên nền tối (vô tác dụng) hoặc đảo ngược bóng trắng | Càng nổi cao càng sáng hơn bằng lớp phủ trắng (`White Overlay`): `0dp #121212` → `1dp +5% (#1E1E1E)` → `4dp +9% (#272727)` → `8dp +12% (#2E2E2E)` → `24dp +16% (#383838)` | Chuẩn hệ thống |
| **Màu nhấn & Chữ trên Dark Mode** | Tím/xanh bão hòa 100% (`#6200EE` — chỉ đạt `2.5:1` trên Chuẩn hệ thống), chữ trắng 100% | Khử bão hòa về pastel sáng (`#BB86FC`/`#BC95FF` — đạt `7.1:1`); chữ trắng theo độ mờ: Tiêu đề `87–90%`, Nội dung `70–78%`, Phụ chú `50–60%` | Chuẩn hệ thống |

### 4. Bảng Quy Chuẩn Giải Phẫu Buttons, Input Fields & Khung Chọn UI Patterns

- **Quy chuẩn Button chuẩn Hệ thống **:
  - **Kích thước**: `Small (32–40px, chữ 12–14px)` · `Medium (44–48px, chữ 15–16px, line-height 24px)` · `Large (52–56px, chữ 16–17px)`.
  - **Padding ngang rộng gấp ~2 lần padding dọc**: Ví dụ `12px` dọc × `20–24px` ngang (hoặc `14–16px` dọc × `24–32px` ngang). Icon bên trong `20–24px`, cách chữ `6–8px`.
  - **Phân cấp trên 1 màn hình**: Chỉ có **DUY NHẤT 1 nút đặc (Filled Primary Button)** cho hành động chính; hành động phụ dùng **Outline / Ghost / Secondary Surface**; hành động hủy/ít quan trọng dùng **Text / Tertiary Link**. Đặt nút hành động chính bên phải (trong cặp nút ngang) hoặc dưới đáy vùng ngón cái.
  - **6 Trạng thái bắt buộc**: `Default`, `Hover`, `Active / Pressed`, `Focused` (viền focus ring), `Loading / Progress` (spinner giữ nguyên chiều rộng nút), `Disabled`.
  - **Nhãn nút (Button Copywriting)**: Bắt đầu bằng **Động từ cụ thể + Kết quả**, gói gọn trong `1–2` từ trên `1` dòng duy nhất, dùng `Sentence case` hoặc `Title Case` (tránh `ALL CAPS`), tuyệt đối bỏ `OK / Yes / No` mơ hồ (ví dụ: thay `Are you sure? [Yes] [No]` bằng `Delete project? [Cancel] [Delete project]`).

- **Quy chuẩn Ô Nhập Liệu & Biểu Mẫu (Input Field & Form)**:
  - **Không bao giờ dùng Placeholder thay cho Label**! Cấu trúc chuẩn từ trên xuống: `Label` đặt phía trên ô (`14–15px Semibold`) → Khung `Input` cao `48–56px`, bo góc `8–12px`, viền `1.5px` đủ tương phản (`#79747E` trên nền `#FFFFFF`, không dùng `#E5E5E5` quá mờ), chữ nhập tối thiểu **`16px`** (ngăn Safari iOS tự phóng to màn hình!) → `Placeholder` chỉ nêu ví dụ định dạng (hoặc để trống) → `Hint / Error message` nằm cố định bên dưới ô (`12–13px`).
  - **Biểu mẫu 1 cột duy nhất (Single-Column Form)**, nhóm các trường liên quan, **đánh dấu `(Optional)` cho trường không bắt buộc** thay vì rải dấu sao đỏ `*` khắp nơi, chọn đúng kiểu bàn phím di động (`type="email"`, `inputmode="numeric"`), và kiểm tra lỗi tức thì ngay tại trường vừa nhập (**Inline Validation**).

- **Ma trận Ra Quyết Định Chọn UI Patterns **:
  - **Carousel vs Grid (Chuẩn hệ thống)**: Xem từng mục một theo câu chuyện/khám phá → **Carousel** (luôn để lộ một phần thẻ kế tiếp — *peek*); cần so sánh nhiều mục cùng lúc (giá, thông số) → **Grid**.
  - **Pagination vs Infinite Scroll (Chuẩn hệ thống)**: Tìm kiếm có mục đích, cần quay lại trang cụ thể và chạm được tới Footer (TMĐT, B2B, Google) → **Pagination**; lướt giải trí liên tục không điểm dừng (Mạng xã hội, Feed cảm hứng) → **Infinite Scroll**.
  - **Modal vs Bottom Sheet (Chuẩn hệ thống)**: Quyết định hệ trọng buộc dừng lại xác nhận (`Block it?`) với 1–2 nút → **Modal**; duyệt danh sách tùy chọn phụ thuộc màn hình hiện tại và có thể vuốt đóng dễ dàng bằng một tay (`Browse it?`) → **Bottom Sheet**.
  - **Radio Buttons / Segmented vs Dropdown (Chuẩn hệ thống)**: Có **`<= 5` lựa chọn** → hiển thị trực tiếp bằng **Radio Buttons / Cards / Segmented Control**; có **`>= 6` lựa chọn** mới dùng **Dropdown**; nếu danh sách quá dài (`> 15–20` mục như Quốc gia) → dùng **Searchable Combobox**; nếu nhập nhanh hơn chọn (Năm sinh `1999`, Số lượng) → dùng **Text / Stepper Input**; nếu là giá trị bật/tắt tức thì → dùng **Toggle Switch** (không kèm nút Save).

- **Ba Công Thức Vàng Cho UX Writing, Empty States & Loading States**:
  - **Thông báo lỗi chuẩn Senior (Chuẩn hệ thống)**: **`Chuyện gì đã xảy ra (What happened) + Lý do vì sao (Why) + Bước hành động tiếp theo (What to do next)`** — tuyệt đối không đổ lỗi cho người dùng hay ném mã lỗi kỹ thuật khô khan (`Error 403 / Invalid input`).
  - **Trạng thái Rỗng (Empty State — Chuẩn hệ thống)**: **`Ngữ cảnh giải thích vì sao trống (Context) + Định hướng giá trị (Direction) + Nút hành động tạo mới ngay (Primary Action CTA)`**.
  - **Trạng thái Tải (Loading State — Chuẩn hệ thống)**: Tải bố cục trang (`< 3s`) → dùng **Skeleton Screen** (không dùng vòng xoay spinner trơ trọi); tác vụ nặng lâu (`> 3–5s`) → dùng **Progress Bar kèm % hoặc bước cụ thể**; thao tác chạm nhẹ (Like, Bookmark, Toggle) → dùng **Optimistic UI** (cập nhật giao diện ngay lập tức, đồng bộ ngầm phía sau).

---

## IV. Mục Lục Toàn Bộ 12 Học Phần & 142 Bài Giảng Nguyên Bản (`Bài 001` – `Bài 142`)

### Học Phần 01: Nền Tảng Tư Duy UX/UI, Nguyên Lý Cốt Lõi & Tâm Lý Học Hành Vi (UX Laws & Glossary)

> Tài liệu chi tiết: `references/` trong từng skill chuyên ngành tương ứng

| Chuyên Đề | Nội Dung Quy Chuẩn |
|:---:|---|
| **Chuyên đề 001** (`01.01`) | UX vs UI Design — Phân Biệt Toàn Diện Giữa Thiết Kế UX Và Thiết Kế UI Qua 6 Góc Nhìn Trực Quan |
| **Chuyên đề 002** (`01.02`) | How to think like a senior UX Designer — Tư Duy Như Một Senior UX Designer (Phần 2: Thiết Kế Cho Đời Thực Hỗn Loạn) |
| **Chuyên đề 003** (`01.03`) | UX/UI Design Principles — 4 Nguyên lý Thiết kế UI/UX Thiết yếu |
| **Chuyên đề 004** (`01.04`) | UX/UI Principles Every designer should know — 5 Nguyên Lý UX/UI Cốt Lõi Mọi Nhà Thiết Kế Cần Nắm Vững |
| **Chuyên đề 005** (`01.05`) | UX Design Laws every designer should know! — 5 Định Luật Tâm Lý Học UX Mọi Designer Phải Thuộc Lòng |
| **Chuyên đề 006** (`01.06`) | 5 UX Laws with real examples — 5 Định Luật UX Kèm Ví Dụ Thực Tế (Phần 6) |
| **Chuyên đề 007** (`01.07`) | 5 UX/UI Concepts every designer should know! — 5 Khái Niệm UX/UI Mọi Designer Cần Nắm Vững (Học Thay Vì Lướt Mạng Vô Định) |
| **Chuyên đề 008** (`01.08`) | 6 UX/UI Laws every designer should know! — 6 Định Luật UX/UI Kinh Điển Mọi Designer Phải Nằm Lòng |
| **Chuyên đề 009** (`01.09`) | Laws of UI/UX Design — 4 Định Luật Tâm Lý Học Cốt Lõi Trong Thiết Kế UI/UX (Volume 3) |
| **Chuyên đề 010** (`01.10`) | 10 UX Design Laws every designer should know! — 10 Định luật UX mọi Designer cần nắm vững |
| **Chuyên đề 011** (`01.11`) | 10 UX/UI Laws every designer should know — 10 Định luật UX/UI cốt lõi qua Ví dụ Trực quan |
| **Chuyên đề 012** (`01.12`) | 5 Laws of UX/UI Design — Hiểu rõ 5 Định luật UX nền tảng (Phần 1) |
| **Chuyên đề 013** (`01.13`) | Key UX/UI Design Terms — Thuật Ngữ Thiết Kế UX/UI Cốt Lõi (Phần 2: UX Glossary) |
| **Chuyên đề 014** (`01.14`) | UI terms every designer should know — 14 Thuật ngữ Thành phần UI mọi Designer phải nắm rõ |
| **Chuyên đề 015** (`01.15`) | Most Common UI Design Elements — 14 Thành Phần Giao Diện UI Phổ Biến Nhất Mọi Designer Phải Nắm Vững |

### Học Phần 02: Hệ Thống Lưới, Bố Cục Giao Diện & Quy Chuẩn Khoảng Cách (Grids, Layouts & Spacing System)

> Tài liệu chi tiết: `references/` trong từng skill chuyên ngành tương ứng

| Chuyên Đề | Nội Dung Quy Chuẩn |
|:---:|---|
| **Chuyên đề 016** (`02.01`) | Grids Tips in UI Design — Hệ Thống Lưới Chuẩn Cho Mobile, Tablet & Desktop (Grids Are Not Always 12) |
| **Chuyên đề 017** (`02.02`) | All you need to know about UI Layouts — Cẩm Nang Toàn Diện Về Các Bố Cục Giao Diện (UI Layouts) Cốt Lõi |
| **Chuyên đề 018** (`02.03`) | 7 UI Design Formulas every designer should know! — 7 Công Thức Thiết Kế UI Mọi Designer Đều Phải Biết |
| **Chuyên đề 019** (`02.04`) | Spacing Tips in mobile UI design — 7 Quy Tắc Khoảng Cách (Margins & Paddings) Cốt Lõi Trong Thiết Kế Mobile UI |
| **Chuyên đề 020** (`02.05`) | Spacing Tips in UI Design — 6 Quy Tắc Khoảng Cách (Spacing) Biến Giao Diện Từ Junior Lên Senior |
| **Chuyên đề 021** (`02.06`) | Spacing Guide in UI Design — Hướng dẫn Khoảng cách (Spacing) Thực chiến trên Giao diện iOS |
| **Chuyên đề 022** (`02.07`) | Spacing Guide for mobile UI Design — Cẩm Nang Thông Số Khoảng Cách (Spacing & Padding) Chuẩn Cho Mobile UI |
| **Chuyên đề 023** (`02.08`) | Spacing Guide in UI Design — Cẩm nang toàn diện về Khoảng cách (Spacing) trong Thiết kế UI |
| **Chuyên đề 024** (`02.09`) | UI Design spacing tips — Bí quyết làm chủ khoảng cách (Spacing) chuẩn chỉnh cho ứng dụng iOS |
| **Chuyên đề 025** (`02.10`) | Stop adding containers to your UI Designs — Ngừng Lạm Dụng Khung Hộp (Containers): Dùng Khoảng Trắng Để Phân Nhóm Giao Diện |
| **Chuyên đề 026** (`02.11`) | Tips for Images in UI Design — 5 Mẹo Bố Cục Hình Ảnh Đỉnh Cao Trong Thiết Kế UI |
| **Chuyên đề 027** (`02.12`) | 7 Hero sections to inspire for your next UI Designs — Tuyển Tập Thiết Kế Hero Section Hiện Đại & Ấn Tượng Đáng Lưu Lại Tham Khảo |
| **Chuyên đề 028** (`02.13`) | Hero sections for UI Designers — 8 Mẫu Thiết kế Hero Section Đột phá cho Website Đa Lĩnh vực |

### Học Phần 03: Nghệ Thuật Chữ (Typography), Căn Lề & Phân Cấp Sắc Độ Mực

> Tài liệu chi tiết: `references/` trong từng skill chuyên ngành tương ứng

| Chuyên Đề | Nội Dung Quy Chuẩn |
|:---:|---|
| **Chuyên đề 029** (`03.01`) | Never Align text to the center in UI Design — Tại Sao Không Nên Căn Giữa Văn Bản Dài Trong Thiết Kế Giao Diện? |
| **Chuyên đề 030** (`03.02`) | Steal these 7 Fonts for your UI designs — Tuyển tập các Bộ Google Fonts Miễn phí Tốt nhất cho Thiết kế UI |
| **Chuyên đề 031** (`03.03`) | Text Color Tips in UI Design — Nghệ Thuật Phối Màu Chữ Trong UI: Vì Sao Không Nên Dùng Đen Tuyền `#000000`? |

### Học Phần 04: Lý Thuyết Màu Sắc, Bảng Màu Thực Chiến & Chuyên Đề Dark Mode UI

> Tài liệu chi tiết: `references/` trong từng skill chuyên ngành tương ứng

| Chuyên Đề | Nội Dung Quy Chuẩn |
|:---:|---|
| **Chuyên đề 032** (`04.01`) | The Ultimate Colors guide in UI Design — Cẩm Nang Toàn Diện Hệ Thống Màu Sắc Trong Thiết Kế UI (Phần 2) |
| **Chuyên đề 033** (`04.02`) | The ultimate colors guide in UI Design — Cẩm Nang Toàn Tập Hệ Thống Màu Sắc Thực Dụng Trong Thiết Kế UI |
| **Chuyên đề 034** (`04.03`) | Color theory in UX/UI Design — Lý thuyết Màu sắc Ứng dụng trong Thiết kế Giao diện (Phần 2) |
| **Chuyên đề 035** (`04.04`) | Color theory in UX/UI Design — Lý thuyết màu sắc ứng dụng cho người mới bắt đầu trong thiết kế UI/UX (Phần 2) |
| **Chuyên đề 036** (`04.05`) | Stop using pure colors in UI Design — Ngừng sử dụng màu nguyên bản (Pure Colors) trong Thiết kế UI |
| **Chuyên đề 037** (`04.06`) | UI Color Palettes for your UI Designs — 5 Bảng Phối Màu UI Thực Chiến Kèm Mã HEX |
| **Chuyên đề 038** (`04.07`) | Dark mode Tips in UI Design — Lớp Học Chuyên Sâu Thiết Kế Giao Diện Chế Độ Tối (Dark Mode Masterclass) |
| **Chuyên đề 039** (`04.08`) | UI Dark mode guide — Hệ thống 10 Mã màu & Độ nổi (Elevation) Chuẩn cho Giao diện Dark Mode |
| **Chuyên đề 040** (`04.09`) | Dark UI theme Ideas — 4 Ý tưởng Phối màu Bề mặt, Chữ, Đổ bóng & Màu nhấn cho Dark UI |
| **Chuyên đề 041** (`04.10`) | Tips for dark mode in UI Design — 5 Kỹ thuật Chuyên sâu Thiết kế Dark Mode Chuyên nghiệp trong Figma |
| **Chuyên đề 042** (`04.11`) | Tips to enhance dark UI Design — 6 Nguyên tắc Nâng tầm Trải nghiệm Giao diện Dark UI |
| **Chuyên đề 043** (`04.12`) | Aura effects in UI Design — 5 Hiệu Ứng Nền Aura & Họa Tiết Bề Mặt Nâng Tầm Thiết Kế Dark Mode Website |

### Học Phần 05: Giải Phẫu Thành Phần Cốt Lõi — Buttons, Vùng Chạm, Segmented Control, Icons & Cards

> Tài liệu chi tiết: `references/` trong từng skill chuyên ngành tương ứng

| Chuyên Đề | Nội Dung Quy Chuẩn |
|:---:|---|
| **Chuyên đề 044** (`05.01`) | Stop These buttons Mistakes in UI Design — Ngừng Ngay 5 Lỗi Thiết Kế Nút Bấm (Buttons) Phổ Biến Trong UI |
| **Chuyên đề 045** (`05.02`) | Buttons Tips in UI Design — 6 Nguyên Tắc Thiết Kế Nút Bấm Chuyên Nghiệp (Your Buttons Look Junior — Junior vs Senior) |
| **Chuyên đề 046** (`05.03`) | Buttons Guide in UI Design — Cẩm Nang Toàn Diện Về Giải Phẫu, Kích Thước, Trạng Thái, Phân Loại & Hình Dáng Nút Bấm (Ultimate Guide to Perfect Buttons) |
| **Chuyên đề 047** (`05.04`) | Buttons Tips in UI Design — Nghệ Thuật UX Writing Trên Nút Bấm (Buttons Are Not "OK") |
| **Chuyên đề 048** (`05.05`) | Buttons Guide in UI Design — Cẩm Nang Toàn Diện Thiết Kế Nút Bấm Hoàn Hảo (Ultimate Guide to Perfect Buttons) |
| **Chuyên đề 049** (`05.06`) | Types of Buttons in UX/UI Design — Các Loại Nút Bấm Phổ Biến Trong Thiết Kế UI/UX |
| **Chuyên đề 050** (`05.07`) | Quick Guide for UI Design Buttons — Cẩm nang Toàn diện Thiết kế Nút bấm (UI Buttons) trong Figma |
| **Chuyên đề 051** (`05.08`) | How to design better buttons in UI Design — Cách thiết kế nút bấm (Buttons) chuẩn chỉnh hơn trong UI Design |
| **Chuyên đề 052** (`05.09`) | Buttons guide in UI Design — Cẩm Nang Toàn Diện Thiết Kế Nút Bấm (Buttons) Trong UI |
| **Chuyên đề 053** (`05.10`) | Taps area Tips in UI Design — Quy Chuẩn Vùng Chạm Cảm Ứng (Touch Targets & Thumb Zone Specs) |
| **Chuyên đề 054** (`05.11`) | Secmented Control Tips in UI Design — Bí Quyết Thiết Kế Segmented Control (Thanh Chuyển Đổi Phân Đoạn) Chuẩn Hệ Thống UI |
| **Chuyên đề 055** (`05.12`) | Icons Tips in UI Design — 6 Quy Tắc Thiết Kế & Sử Dụng Icon Chuẩn Senior UI Designer |
| **Chuyên đề 056** (`05.13`) | Cards Tips In UI Design — 6 Nguyên Tắc Thiết Kế Thẻ Giao Diện Đẳng Cấp Senior (Your Cards Look Junior — Junior vs Senior) |
| **Chuyên đề 057** (`05.14`) | 10 UI Design Components explained — Giải Thích Chi Tiết 10 Thành Phần Giao Diện (UI Components) Cốt Lõi |

### Học Phần 06: Kiến Trúc Điều Hướng, Trải Nghiệm Tìm Kiếm (Search UX) & Quyết Định Chọn UI Patterns

> Tài liệu chi tiết: `references/` trong từng skill chuyên ngành tương ứng

| Chuyên Đề | Nội Dung Quy Chuẩn |
|:---:|---|
| **Chuyên đề 058** (`06.01`) | Navigation Tips in UI Design — 6 Quy Tắc Thiết Kế Điều Hướng (Navigation) Giúp Giao Diện Thoát Mác "Junior" |
| **Chuyên đề 059** (`06.02`) | Tips for better UI Navigations — 6 Mẹo Thiết Kế Thanh Điều Hướng Website (Web Navigation) Chuẩn Chuyên Nghiệp |
| **Chuyên đề 060** (`06.03`) | Sidebars tips in UI Design — Cẩm nang Thiết kế Thanh Điều hướng Dọc (Sidebar) Chuẩn SaaS & Web App |
| **Chuyên đề 061** (`06.04`) | App navbars Tips in UI Design — Hướng Dẫn Từng Bước Thiết Kế Thanh Điều Hướng Ứng Dụng (App Navigation Bar) Hoàn Hảo Trong Figma |
| **Chuyên đề 062** (`06.05`) | 7 Tips for better Navbars in UI Design — 7 Nguyên Tắc Thiết Kế Thanh Điều Hướng Đáy (Bottom Navigation) Trên Mobile |
| **Chuyên đề 063** (`06.06`) | 10 mobile navigation Ideas for UI Designers — 10 Ý Tưởng Thanh Điều Hướng Di Động (Mobile Navigation) Cho UI Designer |
| **Chuyên đề 064** (`06.07`) | Search Tips in UI Design — 6 Nguyên Tắc Thiết Kế Trải Nghiệm Tìm Kiếm (Search UX) Đẳng Cấp Senior |
| **Chuyên đề 065** (`06.08`) | Carousel VS Grid in UX/UI Design — Khi Nào Dùng Carousel, Khi Nào Dùng Grid Trong Thiết Kế UX/UI? |
| **Chuyên đề 066** (`06.09`) | Pagination VS Infinite scroll in UI Design — Phân Trang (Pagination) Hay Cuộn Vô Tận (Infinite Scroll)? |
| **Chuyên đề 067** (`06.10`) | Modal VS Sheet in UI Design — Phân Biệt Khi Nào Dùng Modal Và Khi Nào Dùng Bottom Sheet |
| **Chuyên đề 068** (`06.11`) | Dropdowns Vs Radio Buttons in UI Design — Khi Nào Dùng Dropdown, Khi Nào Dùng Radio Button? (Quy Tắc Con Số 5 & 6) |
| **Chuyên đề 069** (`06.12`) | When not to use dropdowns in UX/UI Design — Khi Nào KHÔNG Nên Dùng Dropdown Trong Thiết Kế UX/UI |

### Học Phần 07: Thiết Kế Biểu Mẫu (Forms), Ô Nhập Liệu, Cài Đặt & Trạng Thái Hệ Thống (Empty & Loading States)

> Tài liệu chi tiết: `references/` trong từng skill chuyên ngành tương ứng

| Chuyên Đề | Nội Dung Quy Chuẩn |
|:---:|---|
| **Chuyên đề 070** (`07.01`) | Forms Tips in UI Design — 6 Bí Quyết Thiết Kế Biểu Mẫu (Forms) Chuẩn Senior UI/UX |
| **Chuyên đề 071** (`07.02`) | Placeholder Tips in UI Design — Quy Chuẩn Thiết Kế Placeholder & Ô Nhập Liệu (Input Field Specs) |
| **Chuyên đề 072** (`07.03`) | How to design better forms in UI Design — Hướng dẫn trực quan cách thiết kế Biểu mẫu (Forms) chuẩn UX kèm ví dụ thực tế |
| **Chuyên đề 073** (`07.04`) | Tips to design Better forms in UI Design — Tránh ngay 9 lỗi thiết kế Biểu mẫu (Form Design Mistakes) phổ biến trong UI |
| **Chuyên đề 074** (`07.05`) | Profile settings Tips in UI Design — Các mẹo Thiết kế Màn hình Cài đặt Hồ sơ (Profile Settings) Tối ưu UX |
| **Chuyên đề 075** (`07.06`) | Empty states guide in UI Design — Công thức 3 Thành phần Thiết kế Trạng thái Trống (Empty States) Chuẩn UX |
| **Chuyên đề 076** (`07.07`) | How to design better empty states in UI Design — Cách Thiết Kế Trạng Thái Rỗng (Empty States) Chuẩn UX Trong UI Design |
| **Chuyên đề 077** (`07.08`) | Loading Tips for UI Designers — Thiết Kế Trạng Thái Chờ Tải Mượt Mà (Skeleton, Progress & Optimistic UI) |

### Học Phần 08: Nghệ Thuật UX Writing, Microcopy & Thực Chiến Nâng Cấp Bad → Good → Great

> Tài liệu chi tiết: `references/` trong từng skill chuyên ngành tương ứng

| Chuyên Đề | Nội Dung Quy Chuẩn |
|:---:|---|
| **Chuyên đề 078** (`08.01`) | Bad, Good VS Great UI Design — Nâng Cấp UX Microcopy & Giao Diện Từ Tệ (Bad) → Tốt (Good) → Xuất Sắc (Great) (Phần 1) |
| **Chuyên đề 079** (`08.02`) | Bad, Good and Great UI Design — Nâng Cấp UX Writing, Hộp Thoại & AI Prompt Từ Bad → Good → Great (Phần 2) |
| **Chuyên đề 080** (`08.03`) | Bad, Good and Great UI Design — Nâng Cấp UX Writing & Giao Diện Từ Tệ Lên Xuất Sắc Qua 5 Thành Phần Thực Tế + Công Thức Vàng |
| **Chuyên đề 081** (`08.04`) | Bad, Good and Great UI Design — Thực Chiến Nâng Cấp 4 Tình Huống UI & UX Writing Từ Tệ Lên Xuất Sắc (Tooltip, Delete Dialog, Push Notification, Portfolio Headline) |
| **Chuyên đề 082** (`08.05`) | Bad, good and great Copywriting in UI Design — Nghệ Thuật Viết UX Copywriting Cho Thông Báo Lỗi: Từ Tệ (Bad), Tốt (Good) Đến Xuất Sắc (Great) |

### Học Phần 09: Hệ Thống Quy Chuẩn Clean UI, Do's & Don'ts & Bộ Checklist Kiểm Duyệt Lỗi Thực Chiến

> Tài liệu chi tiết: `references/` trong từng skill chuyên ngành tương ứng

| Chuyên Đề | Nội Dung Quy Chuẩn |
|:---:|---|
| **Chuyên đề 083** (`09.01`) | 5 Tips to design clean UI — 5 Nguyên Tắc Thiết Kế Giao Diện Sạch Sẽ, Tinh Gọn (Clean Interface) |
| **Chuyên đề 084** (`09.02`) | Avoid these 5 UI Design Mistakes — Tránh Ngay 5 Lỗi Thẩm Mỹ & Phân Cấp Khiến Giao Diện UI Trông Nghiệp Dư |
| **Chuyên đề 085** (`09.03`) | Avoid these UI Design Mistakes — Dừng Ngay 5 Sai Lầm Thiết Kế UX/UI Phổ Biến Này |
| **Chuyên đề 086** (`09.04`) | Clean UI Design Tips — 5 Cách Dọn Sạch Nhiễu Thị Giác Giúp Mọi Giao Diện Trông Tinh Tế Hơn Ngay Lập Tức |
| **Chuyên đề 087** (`09.05`) | Simple Rules for clean UI Design — Các Quy Tắc Đơn Giản Để Thiết Kế Giao Diện Tối Giản & Sạch Sẽ (Rules of Minimal Design) |
| **Chuyên đề 088** (`09.06`) | UI Design Tips Part 2 — 7 Mẹo Thiết Kế Giao Diện UI Thực Chiến (Phần 2) |
| **Chuyên đề 089** (`09.07`) | 4 Important UI Design Tips — 4 Cách Khắc Phục Nhanh Khi Giao Diện UI Trông "Sai Sai" (Contrast, Spacing, Texture, Rhythm) |
| **Chuyên đề 090** (`09.08`) | 5 UI Design Mistakes you should avoid part 2 — 5 Sai Lầm Thiết Kế UI Cần Tránh (Phần 2) |
| **Chuyên đề 091** (`09.09`) | Avoid these 5 UI Design Mistakes part 1 — 5 Sai Lầm Thiết Kế UI Cần Tránh (Phần 1) |
| **Chuyên đề 092** (`09.10`) | Dos and Don'ts of UX/UI Design — 5 Quy Tắc Nên Và Không Nên Kiểm Tra Trước Khi Bàn Giao Thiết Kế |
| **Chuyên đề 093** (`09.11`) | Quick UI Design Tips — 6 Mẹo Thiết Kế Giao Diện Thân Thiện Với Người Dùng (Tips for User Friendly Design) |
| **Chuyên đề 094** (`09.12`) | 5 Key steps to clean UI Design — 5 Bước Cốt Lõi Để Thiết Kế Giao Diện Sạch Sẽ, Chuẩn Mực |
| **Chuyên đề 095** (`09.13`) | Avoid these UI Design Mistakes — Khắc phục các Lỗi Thiết kế Khiến Giao diện Trông Nghiệp dư |
| **Chuyên đề 096** (`09.14`) | Check these 6 things in your UI Designs — Kiểm Tra 6 Chi Tiết Này Trước Khi Bấm Gửi File Thiết Kế UI |
| **Chuyên đề 097** (`09.15`) | Quick UI Design Tips — Mẹo Thiết Kế UI Nhanh: Vì Sao Giao Diện Trông Rẻ Tiền & Cách Khắc Phục |
| **Chuyên đề 098** (`09.16`) | Avoid these 5 UI Design Mistakes — Tránh Ngay 5 Lỗi Thiết Kế UI Người Mới Thường Mắc Phải |
| **Chuyên đề 099** (`09.17`) | Clean UI design golden rules — 6 Quy Tắc Vàng Để Thiết Kế Giao Diện UI Sạch & Tinh Tế |
| **Chuyên đề 100** (`09.18`) | Stop these UX/UI Design Mistakes — Dừng Ngay 7 Sai Lầm Về Màu Sắc, Tương Phản & Bố Cục Làm Hỏng Thiết Kế Tốt |
| **Chuyên đề 101** (`09.19`) | UI Design Mistakes you should avoid — Những Sai Lầm Thiết Kế UI Cần Tránh Để Nâng Tầm Giao Diện Ngay Lập Tức |
| **Chuyên đề 102** (`09.20`) | Stop these UX/UI Design Mistakes — Dừng Ngay 5 Sai Lầm Thiết Kế UX/UI Trên Ứng Dụng Di Động (App UX/UI) |
| **Chuyên đề 103** (`09.21`) | Tips for clean UI Design — 5 Tinh Chỉnh Đơn Giản Giúp Giao Diện UI Sạch Sẽ & Rõ Ràng Tức Thì |
| **Chuyên đề 104** (`09.22`) | 8 Tips to Improve your UI Designs — 8 Mẹo nâng cấp Thiết kế UI chuyên nghiệp |
| **Chuyên đề 105** (`09.23`) | Dos and Don'ts of UI Design — Những điều Nên và Không nên trong Thiết kế UI |
| **Chuyên đề 106** (`09.24`) | Tips to improve your UI Designs — 7 Mẹo thực chiến nâng tầm Thiết kế UI |
| **Chuyên đề 107** (`09.25`) | 5 Quick UI design tips — Tại sao UI của bạn trông "rẻ tiền" và 5 cách khắc phục triệt để |
| **Chuyên đề 108** (`09.26`) | 5 UX/UI Design Tips — Thoát khỏi Thiết kế Tệ với 5 Nguyên tắc Thực chiến |
| **Chuyên đề 109** (`09.27`) | UI Design Dos and Don'ts — Những điều Nên và Không nên trong Thiết kế UI (Phần 6) |
| **Chuyên đề 110** (`09.28`) | Quick UI Design Tips Part 2 — Mẹo thiết kế UI nhanh & hiệu quả (Phần 2) |
| **Chuyên đề 111** (`09.29`) | 8 UI Design Tips — Các mẹo thiết kế UI nhanh nhưng cực kỳ hiệu quả (`Quick UI Design Tips # 1`) |
| **Chuyên đề 112** (`09.30`) | UX/UI Design Tips and Tweaks — Cách nâng tầm UX ứng dụng di động thông qua các tinh chỉnh UI chuẩn xác |
| **Chuyên đề 113** (`09.31`) | Dos and Don'ts of UI Design — Những điều Nên và Không nên trong Thiết kế UI |
| **Chuyên đề 114** (`09.32`) | 8 UI Design Tips for clean apps — 8 Mẹo thiết kế UI giúp giao diện ứng dụng sạch sẽ, tinh gọn và hiện đại hơn |
| **Chuyên đề 115** (`09.33`) | Dos and Don'ts of UI Design — Những Điều Nên Và Không Nên Làm Trong Thiết Kế UI (Phần 6) |
| **Chuyên đề 116** (`09.34`) | UX/UI Design Tips For better Designs — Các Mẹo Thiết Kế UX/UI Giúp Giao Diện Tốt Hơn Gấp Bội |
| **Chuyên đề 117** (`09.35`) | Dos and Don'ts of UX/UI Design — Những Điều Nên Và Không Nên Làm Trong Thiết Kế UX/UI |

### Học Phần 10: Phân Tích Chuyên Sâu Case Study Tái Thiết Kế Giao Diện (Before vs After Redesign)

> Tài liệu chi tiết: `references/` trong từng skill chuyên ngành tương ứng

| Chuyên Đề | Nội Dung Quy Chuẩn |
|:---:|---|
| **Chuyên đề 118** (`10.01`) | Before VS After UI Design — Phân Tích Chuyên Sâu Tái Thiết Kế (Redesign) Trang Chi Tiết Sản Phẩm Nội Thất E-Commerce |
| **Chuyên đề 119** (`10.02`) | Before VS After UI Design — Phân Tích Tái Thiết Kế (Redesign) Trình Phát Nhạc Di Động (Music Player UI) |
| **Chuyên đề 120** (`10.03`) | Before VS After UI Design — Phân Tích Redesign Trang Tìm Kiếm Giày E-Commerce (Before vs After) |
| **Chuyên đề 121** (`10.04`) | Before VS After UI Design — Phân Tích Cải Tiến Giao Diện Đăng Ký Ứng Dụng Du Lịch Wayfare (Before vs After Sign-Up Flow) |
| **Chuyên đề 122** (`10.05`) | Before VS After UI Design — Phân Tích Cải Tiến Dashboard Ứng Dụng Quản Lý Chi Tiêu Cá Nhân Penny (Before vs After Mobile Finance UI) |
| **Chuyên đề 123** (`10.06`) | Before VS After UI Design — Thiết Kế Lại Trang Chi Tiết Sản Phẩm Thương Mại Điện Tử (E-Commerce Product Page Redesign) |
| **Chuyên đề 124** (`10.07`) | Before and after UI Redesign — Phân Tích Thực Chiến Thiết Kế Lại Giao Diện Ứng Dụng Đặt Phòng Du Lịch (Before & After UI Redesign) |

### Học Phần 11: Kỹ Thuật Figma Thực Chiến, Xây Dựng Design System & Xu Hướng Thiết Kế 2026

> Tài liệu chi tiết: `references/` trong từng skill chuyên ngành tương ứng

| Chuyên Đề | Nội Dung Quy Chuẩn |
|:---:|---|
| **Chuyên đề 125** (`11.01`) | How to build a design system — Hướng dẫn 5 bước xây dựng Design System bền vững (Không bị vỡ sau 3 tháng) |
| **Chuyên đề 126** (`11.02`) | How to build a UI design system with Claude — Quy trình 7 bước Xây dựng Design System tự động với Claude Design |
| **Chuyên đề 127** (`11.03`) | 5 UI Design Styles you should know — 5 Phong Cách Thiết Kế UI Bạn Cần Biết |
| **Chuyên đề 128** (`11.04`) | 2026 UX/UI Design trends — 6 Xu Hướng Thiết Kế UI/UX Năm 2026 Thực Sự Mang Lại Cảm Giác Mới Mẻ |
| **Chuyên đề 129** (`11.05`) | Top UX/UI Trends in 2026 — 8 Xu Hướng Thiết Kế AI & UX/UI Đáng Chú Ý Nhất Năm 2026 |
| **Chuyên đề 130** (`11.06`) | How to create this linear blur effect in Figma — Hướng Dẫn Tạo Hiệu Ứng Làm Mờ Chuyển Tiếp Mượt Mà (Seamless Linear Blur) Trong Figma |
| **Chuyên đề 131** (`11.07`) | How to create this UI AI button style in Figma — Hướng dẫn từng bước tạo Nút bấm "Generate AI" phát sáng trong Figma |
| **Chuyên đề 132** (`11.08`) | How to create blur effect in Figma: UI Cards — Cách tạo hiệu ứng làm mờ chuyển tiếp (Progressive Blur) cho thẻ UI trong Figma |
| **Chuyên đề 133** (`11.09`) | How to design this blur effect in Figma — Cách thiết kế hiệu ứng Progressive Layer Blur phát sáng cực nghệ trong Figma chỉ với 3 bước |
| **Chuyên đề 134** (`11.10`) | How to design this icon effect in Figma — Hướng Dẫn Thiết Kế Hiệu Ứng Icon Kính Phát Sáng 3D Trong Figma |

### Học Phần 12: Xây Dựng Portfolio, Viết Case Study Đẳng Cấp Senior & Đại Danh Bạ 150+ Công Cụ / Tài Nguyên UX/UI

> Tài liệu chi tiết: `references/` trong từng skill chuyên ngành tương ứng

| Chuyên Đề | Nội Dung Quy Chuẩn |
|:---:|---|
| **Chuyên đề 135** (`12.01`) | Case Study Tips for UI Designers — 6 Bí Quyết Viết UX/UI Case Study Đẳng Cấp Senior Chinh Phục Nhà Tuyển Dụng |
| **Chuyên đề 136** (`12.02`) | UX/UI Design Portfolio Tips — 10 Cách Đập Tan Sự An Toàn Nhạt Nhòa Để Portfolio UX/UI Nổi Bật & Giành Vé Phỏng Vấn Năm 2026 |
| **Chuyên đề 137** (`12.03`) | Junior VS Senior UX/UI Design Portfolio — So Sánh Portfolio Thiết Kế UX/UI Giữa Junior Và Senior |
| **Chuyên đề 138** (`12.04`) | Free vs Paid 16 UI/UX Tools — So Sánh Đối Đầu 16 Công Cụ UI/UX Trả Phí Và Miễn Phí |
| **Chuyên đề 139** (`12.05`) | Top 100 Websites for UX/UI Designers — Danh Bạ 100 Website Tài Nguyên Bắt Buộc Phải Biết Cho UX/UI Designer |
| **Chuyên đề 140** (`12.06`) | 8 Websites for UX/UI Designers — 8 Website Cảm hứng & Tài nguyên nên mở thường trực cho UI Designer |
| **Chuyên đề 141** (`12.07`) | +20 UI Design Resources every designer should know — 22 Kho Tài nguyên UI Design Đỉnh cao (UI Kits, Illustrations, Patterns & Học tập) |
| **Chuyên đề 142** (`12.08`) | Insane Websites for UX/UI Designers — 6 Trang Web Cực Đỉnh Dành Cho Nhà Thiết Kế UX/UI (Phần 1) |
