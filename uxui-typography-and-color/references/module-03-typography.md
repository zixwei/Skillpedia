# Học Phần 03: Nghệ Thuật Chữ (Typography), Căn Lề & Phân Cấp Sắc Độ Mực

> [!NOTE]
> **Trọng tâm Học phần 03**: Kiểm soát khả năng đọc (readability & legibility) và phân cấp thông tin bằng chữ: hiểu cơ chế chuyển động mắt khi đọc văn bản căn trái so với căn giữa; tuyển chọn các bộ Google Fonts miễn phí tối ưu nhất cho giao diện số; và áp dụng hệ thống 3 sắc độ mực (Three Inks) thay cho màu đen tuyền Chuẩn hệ thống gây chói mắt.

| Mã Chuyên Đề | Chủ Đề & Quy Chuẩn Thiết Kế |
|:---:|---|
| `03.01` | Never Align text to the center in UI Design — Tại Sao Không Nên Căn Giữa Văn Bản Dài Trong Thiết Kế Giao Diện? |
| `03.02` | Steal these 7 Fonts for your UI designs — Tuyển tập các Bộ Google Fonts Miễn phí Tốt nhất cho Thiết kế UI |
| `03.03` | Text Color Tips in UI Design — Nghệ Thuật Phối Màu Chữ Trong UI: Vì Sao Không Nên Dùng Đen Tuyền `#000000`? |

### [Chuyên đề 03.01] Never Align text to the center in UI Design — Tại Sao Không Nên Căn Giữa Văn Bản Dài Trong Thiết Kế Giao Diện?


- **Nội dung Quy chuẩn Chi tiết**:

  - **Mục 1 (Tổng quan chuyên đề)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Tác giả trên đỉnh: ``
      - Phụ đề: `Finding the Right Balance`
      - Tiêu đề chính (đặt trong khung bounding box màu vàng kèm con trỏ soạn thảo văn bản bôi chọn dòng cuối): `Never Align Text to the Center`

  - **Mục 2 (`1 / 7` — Cái bẫy của sự đối xứng giả tạo)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Header: `` · Đánh số: `1 / 7`
      - Nội dung: `Designers often use center-aligned text, as it appears symmetrical.`
    - **Phân tích trực quan & Bài học UX/UI**: mục minh họa vẽ một trục dọc màu vàng xuyên qua chính giữa khối chữ. Nhiều Designer mới vào nghề thích căn giữa (`text-align: center`) mọi đoạn văn vì nhìn từ xa khối chữ có vẻ cân xứng hai bên, nhưng đối xứng hình học không đồng nghĩa với dễ đọc (readability).

  - **Mục 3 (`2 / 7` — Quy chuẩn hàng trăm năm của ngành xuất bản)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Header: `` · Đánh số: `2 / 7`
      - Nội dung: `But left-aligned text is much easier to read. That's why it's used in books.`
    - **Phân tích trực quan & Bài học UX/UI**: Trục dọc màu vàng dời về sát mép trái khối chữ. Sách in, báo chí và tài liệu dài trong các ngôn ngữ đọc từ trái sang phải (LTR) luôn căn trái vì nó tối ưu hóa sinh lý học chuyển động của mắt người.

  - **Mục 4 (`3 / 7` — Hiện tượng "răng cưa hai bên" khi căn giữa)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Header: `` · Đánh số: `3 / 7`
      - Nội dung: `When you center the text from the sides, gaps are formed.`
    - **Phân tích trực quan & Bài học UX/UI**: Đường viền màu vàng vẽ theo mép chữ tạo thành bậc thang lồi lõm thất thường ở **cả bên trái lẫn bên phải** (double ragged edges), tạo ra các khoảng trống thụt thò phá vỡ cấu trúc lưới của giao diện.

  - **Mục 5 (`4 / 7` — Căn trái gom phần dư về một phía duy nhất)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Header: `` · Đánh số: `4 / 7`
      - Nội dung: `But if you align the text with the left edge, the ‘gap’ exists only on the right side.`
    - **Phân tích trực quan & Bài học UX/UI**: Khi căn trái (`flush left, ragged right`), toàn bộ phần độ dài chênh lệch giữa các dòng được đẩy gọn về phía bên phải, trả lại một cạnh trái thẳng tắp tuyệt đối.

  - **Mục 6 (`5 / 7` — Tạo đường gióng thị giác liên kết toàn bố cục)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Header: `` · Đánh số: `5 / 7`
      - Nội dung: `Along the left edge, a line is also formed, which the eyes can easily extend and establish ratio with other design elements.`
    - **Giải thích & Bài học UX/UI**: Cạnh trái thẳng tắp của đoạn văn tự động hình thành một **đường gióng ngầm (implicit vertical grid line)** giúp mắt người dùng nối thẳng lên tiêu đề, icon, form input hoặc nút CTA bên dưới, tạo nên tỷ lệ bố cục chặt chẽ mà không cần kẻ khung viền.

  - **Mục 7 (`6 / 7` — Ma sát chuyển dòng Saccadic khi đọc chữ căn giữa)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Header: `` · Đánh số: `6 / 7`
      - Nội dung: `When we read centered text, it's difficult for our eyes to find the beginning of the next line.`
    - **Phân tích trực quan (Eye-tracking Mechanics)**: mục minh họa đánh dấu 4 mũi tên vàng `↓` ở đầu 4 dòng chữ (`When` → `text,` → `eyes` → `of`): mỗi dòng bắt đầu ở một tọa độ ngang `X` hoàn toàn khác nhau! Sau khi đọc hết dòng trên, mắt thực hiện cú nhảy quét ngược (*return sweep saccade*) nhưng không có điểm neo cố định nên phải mất thêm vài mili-giây "dò tìm" đầu dòng tiếp theo, gây mỏi mắt nhanh chóng khi đọc từ 3 dòng trở lên.

  - **Mục 8 (`7 / 7` — Tốc độ quét mắt tối ưu của chữ căn trái)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Header: `` · Đánh số: `7 / 7`
      - Nội dung: `But with left-aligned text, the eyes quickly return to the necessary point. This makes text easier to perceive.`
    - **Phân tích trực quan & Quy tắc áp dụng thực tế**: 5 mũi tên vàng `↓` ở đầu 5 dòng (`But` → `text,` → `return` → `point.` → `easier`) xếp chồng thành **1 cột thẳng đứng duy nhất**. Mắt quay về điểm đầu dòng mới theo phản xạ tự động với ma sát bằng 0.
      - **Quy tắc thực chiến**: Chỉ căn giữa cho tiêu đề Hero ngắn (1–2 dòng) hoặc phụ đề rất ngắn (< 10–12 từ); với mọi đoạn văn từ **3 dòng trở lên**, bắt buộc dùng **căn trái (`left-aligned`)**.

---

---

### [Chuyên đề 03.02] Steal these 7 Fonts for your UI designs — Tuyển tập các Bộ Google Fonts Miễn phí Tốt nhất cho Thiết kế UI


#### Nội dung Quy chuẩn Chi tiết

- **Mục 1 (Tổng quan chuyên đề)**:
  - **Quy tắc & Nhãn chuẩn (English Spec)**:
    - Top bar: `©2025 // JANUARY` | ``
    - Pill badge: `CAROUSELS`
    - Title: `My 7 favorite Google` / **`FONTS`**
    - Sticker cam: `free to use`
  - **Giải thích & Bài học UX/UI**: Danh sách các bộ font Sans-serif mã nguồn mở hoàn toàn miễn phí thương mại trên **Google Fonts**, có chiều cao chữ thường (x-height) lớn, nét chữ hiện đại và độ đọc xuất sắc trên mọi kích thước màn hình UI.

- **Mục 2 (`01. Ubranist` — Google Font: `Urbanist`)**:
  - **Quy tắc & Nhãn chuẩn (English Spec)**:
    - Header: `` `` | ``
    - `01.` / **`Ubranist`** *(chữ gốc trên mẫu thiết kế in nhầm vị trí chữ `r` từ tên chuẩn **Urbanist**)*
    - Specimen: `The quick brown fox jumps over the lazy dog`
  - **Đặc điểm & Ứng dụng UI**: Geometric Sans-serif trung tính lấy cảm hứng từ chủ nghĩa Hiện đại, tỷ lệ hình học gọn gàng, cực kỳ hợp cho cả tiêu đề lớn (Display/Hero) lẫn giao diện ứng dụng Fintech, SaaS tối giản.

- **Mục 3 (`02. DM Sans`)**:
  - **Quy tắc & Nhãn chuẩn (English Spec)**:
    - Header: `` `` | ``
    - `02.` / **`DM Sans`**
    - Specimen: `The quick brown fox jumps over the lazy dog`
  - **Đặc điểm & Ứng dụng UI**: Low-contrast Geometric Sans-serif được tối ưu riêng cho cỡ chữ nhỏ trên màn hình kỹ thuật số (UI labels, mobile cards, dashboards), thân thiện nhưng vẫn sắc sảo chuyên nghiệp.

- **Mục 4 (`03. Manrope`)**:
  - **Quy tắc & Nhãn chuẩn (English Spec)**:
    - Header: `` `` | ``
    - `03.` / **`Manrope`**
    - Specimen: `The quick brown fox jumps over the lazy dog`
  - **Đặc điểm & Ứng dụng UI**: Lai tinh tế giữa Grotesque, Geometric và Humanist bán khép (semi-condensed/open apertures), hiển thị con số (tabular numerals) cực kỳ rõ nét cho các bảng thống kê, ngân hàng số và dashboard dữ liệu.

- **Mục 5 (`04. Outfit`)**:
  - **Quy tắc & Nhãn chuẩn (English Spec)**:
    - Header: `` `` | ``
    - `04.` / **`Outfit`** *(trình bày chữ trắng trên nền cột sọc đen)*
    - Specimen: `The quick brown fox jumps over the lazy dog`
  - **Đặc điểm & Ứng dụng UI**: Geometric Sans-serif tròn trịa, hiện đại với dải độ đậm (weights) phong phú từ Thin đến Black, rất hợp cho thương hiệu công nghệ, startup AI và các tiêu đề trên nền Dark Mode.

- **Mục 6 (`05. Public Sans`)**:
  - **Quy tắc & Nhãn chuẩn (English Spec)**:
    - Header: `` `` | ``
    - `05.` / **`Public Sans`**
    - Specimen: `The quick brown fox jumps over the lazy dog`
  - **Đặc điểm & Ứng dụng UI**: Phông chữ trung tính mạnh mẽ phát triển từ Libre Franklin (thuộc Hệ thống Thiết kế Web Hoa Kỳ USWDS), mang độ tin cậy cao, siêu dễ đọc cho biểu mẫu dài, cổng thông tin, y tế và hành chính/doanh nghiệp.

- **Mục 7 (`06. Inter`)**:
  - **Quy tắc & Nhãn chuẩn (English Spec)**:
    - Header: `` `` | ``
    - `06.` / **`Inter`**
    - Specimen: `The quick brown fox jumps over the lazy dog`
  - **Đặc điểm & Ứng dụng UI**: "Tiêu chuẩn vàng" của thiết kế giao diện phần mềm hiện đại (do Rasmus Andersson thiết kế chuyên biệt cho màn hình máy tính), sở hữu x-height cao và hỗ trợ đầy đủ OpenType features cho UI phức tạp.

- **Mục 8 (`07. Sora`)**:
  - **Quy tắc & Nhãn chuẩn (English Spec)**:
    - Header: `` `` | ``
    - `07.` / **`Sora`** *(trình bày chữ trắng trên nền xanh dương điện)*
    - Specimen: `The quick brown fox jumps over the lazy dog`
  - **Đặc điểm & Ứng dụng UI**: Phông chữ công nghệ mang hơi hướng Web3/Fintech sắc nét với lòng chữ rộng thoáng, giữ độ giòn rõ ngay cả ở cỡ chữ nhỏ trên nút bấm (`14–16px`) lẫn tiêu đề lớn.

- **Mục 9 (Bonus Font #8 — `Space Grotesk`)**:
  - **Quy tắc & Nhãn chuẩn (English Spec)**:
    - Header: `` `` | ``
    - **`Space Grotesk`** *(trình bày chữ trắng trên nền cột sọc đen)*
    - Specimen: `The quick brown fox jumps over the lazy dog`
  - **Đặc điểm & Ứng dụng UI**: Biến thể tỷ lệ (proportional) phát triển từ Space Mono, giữ lại những nét cá tính kỹ thuật độc đáo (quirky ink-traps & terminals) cực kỳ nổi bật cho portfolio sáng tạo, developer tools và landing page công nghệ.

---

---

### [Chuyên đề 03.03] Text Color Tips in UI Design — Nghệ Thuật Phối Màu Chữ Trong UI: Vì Sao Không Nên Dùng Đen Tuyền Chuẩn hệ thống?


- **Nội dung Quy chuẩn Chi tiết**:

  - **Mục 1 (`01 / 07` — Cover: `TEXT IS NOT #000000`)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Nửa trên (nền xám tím nhạt): `TEXT IS NOT`
      - Nửa dưới (nền trắng `#FFFFFF`): Chuẩn hệ thống
      - Footer: `` · `01 / 07`

  - **Mục 2 (`02 / 07` — `FIX 01 · INK: SOFTEN THE BLACK`)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Top header: `FIX 01 · INK` · Tiêu đề: `SOFTEN THE BLACK`
      - So sánh 2 thẻ bài viết (`Why we ship on Fridays` · `Priya Nair` · `6 min read` · `Small releases are easier to review, easier to roll back and far less stressful for the whole team.` · `We started with one Friday release a month. Six months later, nobody remembers why we were afraid of them.`):
        - Trái (`Pure black`): `✕ #000000`
        - Phải (`GitHub's text color`): `✓ #1F2328`
      - Footer: `` · `02 / 07`
    - **Giải thích & Thông số kỹ thuật**:
      - Chữ đen tuyền Chuẩn hệ thống đặt trên nền trắng tinh `#FFFFFF` tạo độ tương phản cực đại `21:1`, gây hiện tượng lóa viền quang học (halation/eye strain) khi đọc văn bản dài trên màn hình tự phát sáng. Làm dịu màu mực xuống xám than đậm như màu chữ chuẩn của **GitHub (`#1F2328`)** giữ trọn độ sắc nét (tương phản `~16:1`, vượt xa chuẩn WCAG AAA `7:1`) nhưng êm mắt như mực in trên giấy.

  - **Mục 3 (`03 / 07` — `FIX 02 · BRAND: TINT IT TOWARD YOUR BRAND`)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Top header: `FIX 02 · BRAND` · Tiêu đề: `TINT IT TOWARD YOUR BRAND`
      - So sánh 2 thẻ bảng giá (`Standard` · `A complete payments platform with no setup or hidden fees.` · `[Get Started >]` · `$24 per month` · `✓ Unlimited projects` · `✓ 50 GB of storage`):
        - Trái (`Cold next to blue`): `✕ #000000`
        - Phải (`Same family as the blue`): `✓ #0A2540`
      - Footer: `` · `03 / 07`
    - **Giải thích & Thông số kỹ thuật**:
      - Pha một chút sắc độ (hue) của màu thương hiệu vào màu chữ tối (ví dụ: khi nút CTA có màu xanh dương, dùng màu xanh đen đậm **`#0A2540` — màu chữ biểu tượng của Stripe**) giúp chữ, nút bấm và icon hòa quyện trong cùng một họ màu sang trọng, thay vì đen thuần Chuẩn hệ thống bị tách rời lạc lõng.

  - **Mục 4 (`04 / 07` — `FIX 03 · LEVELS: THREE INKS NOT ONE`)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Top header: `FIX 03 · LEVELS` · Tiêu đề: `THREE INKS NOT ONE`
      - So sánh 2 thẻ danh sách `Issues` + nút xanh lá `[New Issue]` (`Checkout fails on Safari 18 — #412 opened 2 hours ago`, `Add dark mode to settings — #409 opened yesterday`, `Retry failed webhooks — #405 opened on Monday`, `Old billing API cleanup — #391 archived`):
        - Trái (`All #000000` — `✕ one black`): Mọi tiêu đề, mã issue, thời gian mở và mục đã lưu trữ đều một màu đen Chuẩn hệ thống ngang bằng nhau, không có thứ bậc ưu tiên.
        - Phải (`#1F2328 · #59636E · #818B98` — `✓ three inks, three jobs`):
          - **Primary Ink (`#1F2328`)**: Tiêu đề chính (`Issues` và tên các lỗi đang mở).
          - **Secondary Ink (`#59636E`)**: Thông tin bổ trợ cấp 2 (`#412 opened 2 hours ago`, `#409 opened yesterday`, `#405 opened on Monday`).
          - **Tertiary / Muted Ink (`#818B98`)**: Mục ít quan trọng hoặc đã đóng/lưu trữ (`Old billing API cleanup` / `#391 archived`).
      - Footer: `` · `04 / 07`
    - **Thông số kỹ thuật (Hệ thống 3 cấp độ màu chữ chuẩn GitHub Primer)**:
      - Cấp 1 (Primary Text): **`#1F2328`**
      - Cấp 2 (Secondary / Metadata Text): **`#59636E`**
      - Cấp 3 (Tertiary / Disabled / Archived Text): **`#818B98`**

  - **Mục 5 (`05 / 07` — `FIX 04 · LIMIT: DON'T GO TOO FAR`)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Top header: `FIX 04 · LIMIT` · Tiêu đề: `DON’T GO TOO FAR`
      - So sánh 2 thẻ ghi chú (`Launch notes` · `We ship on Tuesday. Your order page is the last piece, so here is what is left.` · `Before Tuesday`: `Final copy review`, `Test the receipt email`, `Tell the support team` · `After launch`: `Send the changelog`, `Read the first replies`):
        - Trái (`#A0A0A0`): Badge đỏ `✕ Hard to read`
        - Phải (`#37352F`): Badge xanh lá `✓ Easy to read`
      - Footer: `` · `05 / 07`
    - **Giải thích & Cảnh báo khả năng tiếp cận**:
      - "Làm dịu màu đen" tuyệt đối không có nghĩa là biến chữ nội dung thành màu xám mờ! Mã màu **`#A0A0A0`** trên nền trắng chỉ đạt tỷ lệ tương phản `~2.6:1` (rớt thảm hại chuẩn WCAG AA `4.5:1`), khiến người dùng mỏi mắt không đọc nổi. Hãy dừng ở ngưỡng than ấm đậm như **`#37352F`** (tương phản `~12.4:1` — ấm áp nhưng cực kỳ rõ chữ).

  - **Mục 6 (`06 / 07` — `CHEAT SHEET: STEAL THESE 6`)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Top header: `CHEAT SHEET` · Tiêu đề: `STEAL THESE 6`
      - Danh sách **6 mã màu chữ tối (Off-Black Text Colors) chuẩn công nghiệp** từ 6 hệ thống thiết kế nổi tiếng thế giới:
        1. **`#37352F`** — `Notion` (Đen nâu ấm đặc trưng cho sản phẩm đọc/viết tài liệu)
        2. **Chuẩn hệ thống** — `Medium` (Đen xám trung tính chuẩn báo chí/editorial dài hơi)
        3. **`#1F2328`** — `GitHub` (Đen xám lạnh sắc nét cho giao diện công cụ/developer)
        4. **`#1D1B20`** — `Material 3` (Màu `On-Surface` tối tiêu chuẩn của Google Material Design 3)
        5. **`#0A2540`** — `Stripe` (Xanh navy đậm pha màu thương hiệu cho Fintech/SaaS)
        6. **Chuẩn hệ thống** — `Tailwind gray 900` (Xanh xám đậm đa dụng chuẩn Tailwind CSS)
      - Footer: `` · `06 / 07`

---

---

