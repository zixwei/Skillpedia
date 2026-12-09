# Học Phần 02: Hệ Thống Lưới, Bố Cục Giao Diện & Quy Chuẩn Khoảng Cách (Grids, Layouts & Spacing System)

> [!NOTE]
> **Trọng tâm Học phần 02**: Làm chủ toán học không gian trong thiết kế giao diện: thiết lập hệ thống lưới chuẩn cho Mobile (4 cột), Tablet (8 cột) và Desktop (12 cột); vận dụng 7 công thức toán học UI cốt lõi (đồng tâm góc bo, tỷ lệ chữ, hệ thống 4pt/8pt); nắm trọn thông số khoảng cách chuẩn từng pixel trên ứng dụng di động iOS/Android; loại bỏ thói quen đóng khung thừa (over-containerization); và tối ưu bố cục hình ảnh cũng như Hero Section cho trang đích.

| Mã Chuyên Đề | Chủ Đề & Quy Chuẩn Thiết Kế |
|:---:|---|
| `02.01` | Grids Tips in UI Design — Hệ Thống Lưới Chuẩn Cho Mobile, Tablet & Desktop (Grids Are Not Always 12) |
| `02.02` | All you need to know about UI Layouts — Cẩm Nang Toàn Diện Về Các Bố Cục Giao Diện (UI Layouts) Cốt Lõi |
| `02.03` | 7 UI Design Formulas every designer should know! — 7 Công Thức Thiết Kế UI Mọi Designer Đều Phải Biết |
| `02.04` | Spacing Tips in mobile UI design — 7 Quy Tắc Khoảng Cách (Margins & Paddings) Cốt Lõi Trong Thiết Kế Mobile UI |
| `02.05` | Spacing Tips in UI Design — 6 Quy Tắc Khoảng Cách (Spacing) Biến Giao Diện Từ Junior Lên Senior |
| `02.06` | Spacing Guide in UI Design — Hướng dẫn Khoảng cách (Spacing) Thực chiến trên Giao diện iOS |
| `02.07` | Spacing Guide for mobile UI Design — Cẩm Nang Thông Số Khoảng Cách (Spacing & Padding) Chuẩn Cho Mobile UI |
| `02.08` | Spacing Guide in UI Design — Cẩm nang toàn diện về Khoảng cách (Spacing) trong Thiết kế UI |
| `02.09` | UI Design spacing tips — Bí quyết làm chủ khoảng cách (Spacing) chuẩn chỉnh cho ứng dụng iOS |
| `02.10` | Stop adding containers to your UI Designs — Ngừng Lạm Dụng Khung Hộp (Containers): Dùng Khoảng Trắng Để Phân Nhóm Giao Diện |
| `02.11` | Tips for Images in UI Design — 5 Mẹo Bố Cục Hình Ảnh Đỉnh Cao Trong Thiết Kế UI |
| `02.12` | 7 Hero sections to inspire for your next UI Designs — Tuyển Tập Thiết Kế Hero Section Hiện Đại & Ấn Tượng Đáng Lưu Lại Tham Khảo |
| `02.13` | Hero sections for UI Designers — 8 Mẫu Thiết kế Hero Section Đột phá cho Website Đa Lĩnh vực |

### [Chuyên đề 02.01] Grids Tips in UI Design — Hệ Thống Lưới Chuẩn Cho Mobile, Tablet & Desktop (Grids Are Not Always 12)

  - **Post ID**: `7707939807996988724`
  - **Âm nhạc**: `No Way Back - Prodbyecho`

- **Nội dung Quy chuẩn Chi tiết**:

  - **Mục 1 (`01 / 07` — Cover / Trang bìa)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Tiêu đề nửa trên (nền trắng): `GRIDS ARE NOT`
      - Con số nửa dưới (trên nền 12 cột lưới tím `#8E75FF`): `12`
      - Footer: `` | `01 / 07`
    - **Giải thích & Bài học UX/UI**: Phá bỏ ngộ nhận phổ biến nhất của người mới học UI: nghe nói "lưới 12 cột (12-column grid) là chuẩn công nghiệp" rồi áp dụng máy móc 12 cột cho mọi thiết bị kể cả màn hình điện thoại nhỏ hẹp!

  - **Mục 2 (`02 / 07` — `FIX 01 · PHONE`: Điện thoại dùng lưới 4 cột)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Header: `FIX 01 · PHONE` · Tiêu đề: `PHONES GET 4` · Footer: `` | `02 / 07`
      - Nhãn dưới mockup trái: `✕ 12 columns · no room`
      - Nhãn dưới mockup phải: `✓ 4 columns`
      - Microcopy trong màn hình ứng dụng đặt phòng du lịch (`9:41`):
        - Thanh tìm kiếm: `Q Lisbon · Nov 12 to 16`
        - Tiêu đề mục: `Stays in Lisbon`
        - **Trái (`✕ 12 columns`)**: Chia 3 cột thẻ nhỏ bị cắt cụt chữ: `Alfama riv...` (`$128 night`), `Graça terr...` (`$96 night`), `Baixa tram...` (`$84 night`), `Chiado suite` (`$160 night`), `Belém hou...` (`$142 night`), `Mouraria r...` (`$72 night`).
        - **Phải (`✓ 4 columns`)**: Chia 2 cột thẻ rộng rãi (mỗi thẻ chiếm 2 cột lưới): `Alfama river loft` (`$128 night`), `Graça terrace flat` (`$96 night`).
    - **Giải thích & Bài học UX/UI**: Trên màn hình điện thoại (`375px–430px`), chia 12 cột khiến mỗi cột chỉ rộng vài chục pixel, kéo theo xu hướng nhồi nhét 3 cột thẻ quá hẹp làm ảnh bé tí và tiêu đề bị cắt dấu `...` liên tục. Lưới **4 cột** là chuẩn vàng cho Mobile (dễ dàng chia 1 cột full-width hoặc 2 cột cân đối 2+2).

  - **Mục 3 (`03 / 07` — `FIX 02 · TABLET`: Máy tính bảng dùng lưới 8 cột)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Header: `FIX 02 · TABLET` · Tiêu đề: `TABLETS GET 8` · Footer: `` | `03 / 07`
      - Header trong màn hình Tablet: `Stays in Lisbon` | `Q Nov 12 to 16`
      - **Mockup trên (`✕ 12 columns · cards too thin`)**: Nhồi 6 thẻ dọc gầy gò trên một hàng (mỗi thẻ 2 cột của lưới 12): `Alfama riv...` (`$128 night`), `Graça terr...` (`$96 night`), `Baixa tra...` (`$84 night`), `Chiado su...` (`$160 night`), `Belém ho...` (`$142 night`), `Mouraria r...` (`$72 night`).
      - **Mockup dưới (`✓ 8 columns · cards with room`)**: Xếp 4 thẻ cân đối trên một hàng (mỗi thẻ 2 cột của lưới 8): `Alfama river loft` (`$128 night`), `Graça terrace flat` (`$96 night`), `Baixa tram studio` (`$84 night`), `Chiado suite` (`$160 night`).
    - **Giải thích & Bài học UX/UI**: Trên Tablet (`768px–1024px`), lưới **8 cột** cho độ linh hoạt hoàn hảo (chia 1, 2, hoặc 4 thẻ mỗi hàng) giúp ảnh phòng ốc giữ được tỷ lệ ngang đẹp mắt và hiển thị trọn vẹn tên phòng không bị cắt chữ.

  - **Mục 4 (`04 / 07` — `FIX 03 · MARGIN`: Lề ngoài phải mở rộng theo màn hình)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Header: `FIX 03 · MARGIN` · Tiêu đề: `MARGINS GROW` · Footer: `` | `04 / 07`
      - Trình duyệt web: `northwind.co/story`
      - Thanh điều hướng: `Northwind` | `Product` · `Pricing` · `Story`
      - Tiêu đề trang: `Our story`
      - Đoạn văn bản: `Northwind started in 2014 with three people and one rule: ship the small thing first. Today we build tools for teams of every size, and we still ship the small thing first.`
      - Nhãn dưới trình duyệt trên: `✕ 16 px margins · text hits the edge`
      - Nhãn dưới trình duyệt dưới: `✓ wide margins · a centered body`
    - **Giải thích & Thông số kỹ thuật**: Đừng giữ nguyên `margin: 16px` của điện thoại khi thiết kế giao diện Desktop! Trên màn hình rộng (`1280px–1440px+`), nếu lề hai bên chỉ có `16px`, chữ và thanh điều hướng sẽ dính sát mép cửa sổ trình duyệt, dòng văn bản kéo dài quá mức gây mỏi mắt khi đọc. Hãy dùng **lề rộng tự động căn giữa (`margin: auto` với `max-width` cố định)** để thu gọn khối nội dung vào trung tâm màn hình và giữ độ dài dòng chữ lý tưởng (`60–75` ký tự/dòng).

  - **Mục 5 (`05 / 07` — `FIX 04 · GUTTER`: Khoảng cách cột phải tuân thủ hệ lưới 8pt)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Header: `FIX 04 · GUTTER` · Tiêu đề: `GUTTERS ON THE 8 GRID` · Footer: `` | `05 / 07`
      - Nhãn trên 2 thẻ: `Off the grid` (trái) vs `On the 8 grid` (phải)
      - Nhãn dưới 2 thẻ: `✕ 13 px` (trái, redline badge đỏ `13`) vs `✓ 24 px` (phải, redline badge đỏ `24`)
      - Nội dung lưới thẻ 2x2 trong cả 2 khung:
        - Tiêu đề: `Saved stays`
        - 4 thẻ: `Alfama river loft` (`$128 night`), `Graça terrace flat` (`$96 night`), `Baixa tram studio` (`$84 night`), `Chiado suite` (`$160 night`).
    - **Giải thích & Thông số kỹ thuật**: Tránh tuyệt đối các số lẻ tùy hứng như `13px` cho khoảng hở giữa các cột (gutter). Mọi thông số `gutter` và `margin` nên là bội số của **Hệ lưới 8 điểm (8pt Grid System)** — như `16px` (`2 × 8`) trên Mobile và `24px` (`3 × 8`) hoặc `32px` (`4 × 8`) trên Tablet/Desktop — để đảm bảo nhịp điệu thị giác thoáng đãng và đồng nhất khi code CSS/Figma Auto Layout.

  - **Mục 6 (`06 / 07` — `CHEAT SHEET`: Bảng Thông Số Lưới Chuẩn Để Áp Dụng Ngay)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Header: `CHEAT SHEET` · Tiêu đề: `STEAL THIS GRID` · Footer: `` | `06 / 07`
      - Bảng thông số kỹ thuật 4 cột (`SCREEN` | `COLUMNS` | `MARGIN` | `GUTTER`):

        | SCREEN | COLUMNS | MARGIN | GUTTER |
        | :--- | :--- | :--- | :--- |
        | **Phone** | `4` | `16` (`16px`) | `16` (`16px`) |
        | **Tablet** | `8` | `32` (`32px`) | `24` (`24px`) |
        | **Desktop** | `12` | `auto` | `24` (`24px`) |

    - **Giải thích ứng dụng thực tế**: Đây là bộ thông số Layout Grid tiêu chuẩn trong Figma cho thiết kế Responsive đa thiết bị:
      - **Phone (`375px–430px`)**: `4 columns`, `Margin: 16px`, `Gutter: 16px`.
      - **Tablet (`768px–1024px`)**: `8 columns`, `Margin: 32px`, `Gutter: 24px`.
      - **Desktop (`1280px–1440px+`)**: `12 columns`, `Margin: auto` (khóa `max-width` khối container chính giữa màn hình, ví dụ `1120px–1280px`), `Gutter: 24px`.

---

---

### [Chuyên đề 02.02] All you need to know about UI Layouts — Cẩm Nang Toàn Diện Về Các Bố Cục Giao Diện (UI Layouts) Cốt Lõi


- **Nội dung Quy chuẩn Chi tiết**:

  - **Mục 1 (Tổng quan chuyên đề)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Nhãn pill phía trên: `All you need to know about`
      - Tiêu đề lớn: `UI Layouts`
      - Phụ đề: `The essential UX design guide` (kèm hình minh họa màn hình ứng dụng di động dạng thẻ trực quan ở trung tâm).
    - **Giải thích & Bài học UX/UI**: Mở đầu chuỗi kiến thức tổng hợp các mẫu bố cục màn hình (screen layout archetypes) quan trọng nhất tạo nên xương sống của mọi sản phẩm số hiện đại.

  - **Mục 2 (`2.` — Bố cục Trang chủ / Homepage Layout)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Đánh số & điều hướng: `2.` · `Swipe ──>`
      - Tiêu đề: `Homepage Layout`
      - Định nghĩa: `The “entry point” of any app. It sets first impressions and directs users where to go next.`
      - Tiểu mục `When designing:`:
        - `Show only primary actions upfront`
        - `Keep hero space simple (not noisy)`
        - `Offer quick entry points (search, nav bar, CTA)`
      - Ví dụ trực quan (2 màn hình Mobile thực tế):
        1. **Màn hình trái (Headspace — Ứng dụng thiền định)**: Lời chào cá nhân hóa `Good Evening, Alex` → `Start your day` → lộ trình thẻ dọc có timeline đánh dấu trạng thái: `Getting Started with Headspace` (`Video · 1 min`), `Grounding Exercise to Ease Anxiety` (`Mindful Activity · 2 min`), `Meditation and Stress` (`Today's Meditation · 3-20 min`) + thanh Bottom Nav 3 mục (`Today`, `Explore`, `Alex`).
        2. **Màn hình phải (Netflix — Ứng dụng xem phim)**: Header `For Alex` kèm icon Download & Search → các dải băng chuyền ngang phân nhóm nội dung rõ ràng: `Familiar TV Favorites`, `Spanish-Language Movies & TV`, `Top 10 TV Shows in the U.S. Today` (kèm số thứ tự lớn `1`, `2`, `3`), `TV Dramas` + Bottom Nav.
    - **Giải thích & Bài học UX/UI**: Trang chủ là "cửa ngõ" định hướng hành vi, không phải nơi nhồi nhét toàn bộ tính năng. Hãy giữ khu vực đầu trang (hero space) thoáng đãng, ưu tiên hành động chính tiếp theo của người dùng (như bài tập trong ngày của Headspace hoặc danh sách xem tiếp của Netflix) và luôn để lộ các lối rẽ nhanh (thanh tìm kiếm, thanh điều hướng, CTA).

  - **Mục 3 (`3.` — Bố cục Thanh toán / Checkout & Payment Layouts)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Đánh số & điều hướng: `3.` · `Swipe ──>`
      - Tiêu đề: `Checkout / Payment Layouts`
      - Định nghĩa: `The most critical flow. Must minimize friction and build trust while guiding users step-by-step.`
      - Tiểu mục `When designing:`:
        - `Minimize steps (only what’s necessary)`
        - `Show progress (cart → address → payment → done)`
        - `Keep payment actions clear + secure`
      - Ví dụ trực quan (2 màn hình Mobile thực tế):
        1. **Màn hình trái (Etsy Checkout)**: Header `Cancel` | `Checkout` → Thanh tiến trình 3 bước rõ ràng `Shipping` (đã hoàn thành ✓) → `Payment` (chấm đen hiện tại) → `Review` → Tiêu đề `Choose a payment method` (`You will not be charged until you review this order on the next page.`) → Radio buttons chọn `Card` (`VISA`, Mastercard, Amex, Discover), `Pay with PayPal`, `Pay with Apple Pay`, Klarna trả góp, và mục `Gift cards & Etsy Credit` (`Redeem a gift card or Etsy Credit`).
        2. **Màn hình phải (Ứng dụng giao đồ ăn — Dharma Coffee, Ubud)**: Nút áp mã giảm giá `Apply promos before you order`, bảng `Payment summary` minh bạch từng dòng (`Price`, `Delivery fee`, `Service and other fees`, `Total payment 90.500`), khối cam kết `Free delivery guaranteed!`, và thanh sticky dưới đáy hiển thị phương thức thanh toán kèm nút CTA xanh lá nổi bật `Place delivery order`.
    - **Giải thích & Bài học UX/UI**: Checkout là luồng quyết định doanh thu nên mọi ma sát thừa đều dẫn đến bỏ giỏ hàng (cart abandonment). Phải luôn cho người dùng thấy thanh tiến trình (`progress stepper`), cam kết bảo mật/chưa trừ tiền ngay ("You will not be charged until you review..."), minh bạch chi phí phụ và ghim nút thanh toán chính cố định, rõ ràng.

  - **Mục 4 (`4.` — Bố cục Hồ sơ cá nhân / Profile Layout)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Đánh số & điều hướng: `4.` · `Swipe ──>`
      - Tiêu đề: `Profile Layout`
      - Định nghĩa: `Focused on personal data, identity, and preferences. Must balance info with editability.`
      - Tiểu mục `When designing:`:
        - `Highlight the most relevant info`
        - `Make “edit” actions obvious`
        - `Use hierarchy`
      - Ví dụ trực quan (4 màn hình Mobile thực tế đặt cạnh nhau):
        1. **Màn hình 1**: Header xanh lá `Profile` → Thẻ định danh `Alex Smith` (avatar chữ `AS`, 3 chỉ số thống kê ngang `Orders` / `Favorites` / `Credits`), nút đen `Edit` cạnh `Preference Settings`, danh sách cài đặt có icon dẫn hướng (`Personal info`, `Benefits`, `Rewards`, `Past orders`, `Redeem Promo Code`, `Payment`, `Payment history`).
        2. **Màn hình 2**: Thẻ thành viên tím đậm `Alex Smith` (`VIP member since July 2020`), bên dưới ưu tiên hiển thị ngay `Latest orders` (`See all`) và `Favorites` bằng hình ảnh sản phẩm trực quan.
        3. **Màn hình 3 (Form chỉnh sửa hồ sơ)**: Avatar tròn ở giữa kèm icon cây bút chỉnh sửa nhỏ ở góc dưới phải, các trường nhập liệu có nhãn rõ ràng (`Email`, `First name: Alex`, `Last name: Smith`, ngày sinh `DD / MM / YYYY`, `Gender`) và nút đen `Save` dưới đáy.
        4. **Màn hình 4 (Thiết lập hồ sơ ban đầu)**: `< Back` | `Skip >`, tiêu đề `Profile`, các trường rút gọn (`Name`, `Username`, `Bio`, `Link`) và nút đen `Import from Instagram`.
    - **Giải thích & Bài học UX/UI**: Bố cục trang cá nhân cần tách biệt rõ chế độ **Xem tổng quan** (ưu tiên định danh, hạng thành viên, đơn hàng gần nhất và nhóm cài đặt theo phân cấp) với chế độ **Chỉnh sửa** (nút `Edit` hoặc icon bút chì trên avatar phải dễ thấy ngay lập tức).

  - **Mục 5 (`5.` — Bố cục Bảng điều khiển / Dashboard Layout)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Đánh số & điều hướng: `5.` · `Swipe ──>`
      - Tiêu đề: `Dashboard Layout`
      - Định nghĩa: `The central hub. Shows key features, shortcuts, or summaries that help users start their journey.`
      - Tiểu mục `When designing:`:
        - `Prioritize clarity over quantity`
        - `Use visuals to reduce cognitive load`
        - `Keep most-used metrics on top`
      - Ví dụ trực quan (2 màn hình Mobile thực tế):
        1. **Màn hình trái (Lifesum — Theo dõi dinh dưỡng)**: Đưa chỉ số quan trọng nhất lên trên cùng bằng biểu đồ vòng tròn lớn (`273` kcal còn lại ở tâm, hai bên là `3143` đã nạp và `651` đã đốt), ngay dưới là 3 thanh tiến trình ngang cho `Carbs`, `Protein`, `Fat`, và thẻ `Day rating` kèm biểu tượng mặt cười trực quan.
        2. **Màn hình phải (Microsoft Bing / Rewards Hub)**: Hồ sơ `John Mobbin >` ở đầu trang, ngay dưới là hàng 3 thẻ tóm tắt chỉ số quan trọng nhất (`My Rewards`, `Daily points 0/203`, `Daily streak 0 days`), trạng thái `The new Bing — Approved`, rồi mới đến danh sách lối tắt dọc gọn gàng.
    - **Giải thích & Bài học UX/UI**: Sai lầm phổ biến khi làm Dashboard là cố nhét mọi con số lên màn hình đầu tiên. Hãy đặt chỉ số hay dùng nhất ở ngay phần đầu (top fold), chuyển dữ liệu thô thành vòng tròn tiến độ / thanh phần trăm để giảm tải nhận thức (cognitive load).

  - **Mục 6 (`6.` — Bố cục Tìm kiếm & Bộ lọc / Search & Filter Layout)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Đánh số & điều hướng: `6.` · `Swipe ──>`
      - Tiêu đề: `Search & Filter Layout`
      - Định nghĩa: `Helps users find exactly what they need in large sets of content. Must be intuitive and flexible.`
      - Tiểu mục `When designing:`:
        - `Keep search bar visible + predictable`
        - `Make filters easy to apply/remove`
        - `Show instant feedback`
      - Ví dụ trực quan (2 màn hình Mobile thực tế):
        1. **Màn hình trái (Super-app Search)**: Thanh tìm kiếm cố định trên đầu `Find services, food, or places` → phân vùng thông minh thành 3 khối: `Your history` (các chip lịch sử tìm kiếm gần đây), `Search by category` (`Restaurants`, `Places`, `Services`, `Bills` có icon màu đặc trưng), và `Trending searches` (các từ khóa phổ biến dạng pill).
        2. **Màn hình phải (Airbnb Search Modal)**: Chuyển đổi `Stays` | `Experiences` → Thẻ mở rộng `Where to?` kèm ô `Search destinations` và thẻ bản đồ chọn vùng nhanh (`I'm flexible`, `United States`, `France`) → Các hàng thu gọn `When` (`Any week`), `Who` (`Add guests`) → Thanh đáy cố định gồm `Clear all` (xóa nhanh bộ lọc) bên trái và nút hồng `Search` bên phải.
    - **Giải thích & Bài học UX/UI**: Giao diện tìm kiếm xuất sắc không để người dùng đối mặt với màn hình trắng: hãy gợi ý lịch sử/danh mục/xu hướng trước khi gõ, cho phép áp dụng và gỡ bỏ toàn bộ bộ lọc chỉ bằng 1 chạm (`Clear all`), đồng thời phản hồi kết quả tức thì.

  - **Mục 7 (`7.` — Bố cục Trang Chi tiết Sản phẩm / Product & Detail Page Layouts)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Đánh số & điều hướng: `7.` · `Swipe ──>`
      - Tiêu đề: `Product / Detail Page Layouts`
      - Định nghĩa: `Displays item information, images, pricing, and actions (add to cart, save, etc.).`
      - Tiểu mục `When designing:`:
        - `Show key info above the fold`
        - `Use visuals that support decision-making`
        - `Keep secondary info collapsible`
      - Ví dụ trực quan (2 màn hình Mobile thực tế):
        1. **Màn hình trái (Trang chi tiết nhà hàng `Bekal House`)**: Ảnh không gian chất lượng cao phủ nửa trên → Tên `Bekal House`, địa chỉ, giờ mở cửa, huy hiệu đánh giá xanh lá `4.5 ★` nằm gọn trên màn hình đầu (above the fold) → Hàng nút hành động nhanh (`Book a table`, chỉ đường, gọi điện) → Sticky bar dưới cùng gồm `Book a table` và nút nổi bật `Pay bill`.
        2. **Màn hình phải (Trang vé tham quan `Gardens by the Bay Ticket in Singapore`)**: Ảnh thực tế kèm nút xem `Gallery`, nhãn ưu đãi `Save 6%`, tên vé, điểm sao + lượt đặt (`4.7 ★`), các mục thông tin phụ thu gọn thành dòng điều hướng có mũi tên `>`, và thanh giá `US$ ...` cố định dưới đáy.
    - **Giải thích & Bài học UX/UI**: Trang chi tiết sản phẩm phải phục vụ **ra quyết định mua hàng**: toàn bộ thông tin cốt lõi (hình ảnh thực tế, tên, giá/ưu đãi, điểm đánh giá xã hội và nút CTA chính) phải xuất hiện ngay trong vùng nhìn đầu tiên (`above the fold`), trong khi thông tin chi tiết dài (chính sách, mô tả kỹ thuật) nên thu gọn dạng collapsible/accordion.

---

---

### [Chuyên đề 02.03] 7 UI Design Formulas every designer should know! — 7 Công Thức Thiết Kế UI Mọi Designer Đều Phải Biết

  - **Views**: 10.6K
  - **Likes / Comments / Saves / Date**: 466 Likes · 0 Comments · 610 Saves · 10-29
  - **Original Creator**: `` (LinkedIn: ``)
  - **Total mục minh họa**: 10 mục minh họa

- **Nội dung Quy chuẩn Chi tiết**:

  - **Mục 1 (Tổng quan chuyên đề)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Top label: `SWIPE TILL THE LAST FOR BONUS!`
      - Main headline: `7 DESIGN FORMULAS EVERY DESIGNER SHOULD KNOW`
      - Footer left: `MADE BY `
    - **Giải thích & Phân tích trực quan**:
      - mục minh họa bìa nền đen tối giản đặt trên lưới đường xoắn ốc Tỷ lệ vàng (Fibonacci / Golden Ratio wireframe), nhấn mạnh chữ `7` và `DESIGNER` bằng sắc hồng đỏ nổi bật trên nền chữ sans-serif trắng đậm để thu hút thị giác và gợi liên tưởng đến tính toán học chuẩn xác trong UI Design.

  - **Mục 2 (`F1` — Inner Radius Formula)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Top navigation bar: `F1` (active) · `02` · `03` · `04` · `05` · `06` · `07`
      - Heading: `Inner Radius` · Badge: `Formula`
      - Formula: `Inner radius = Outer radius – Padding`
      - Diagram 1 labels: `24px` (outer radius), `8px` (padding), `16px` (inner radius)
      - Diagram 2 labels: `32px` (outer radius), `12px` (padding), `20px` (inner radius)
      - Bottom note: `Nested corners should follow the outer curve. not repeat it....`
    - **Giải thích & Bài học UX/UI**:
      - Khi đặt một phần tử bo góc (như ảnh thumbnail, button, hoặc card con) nằm lọt lòng bên trong một khung chứa (card cha) cũng bo góc, **tuyệt đối không dùng cùng một giá trị `border-radius`** cho cả hai lớp. Nếu lặp lại cùng bán kính bo góc, khoảng hở ở phần góc cong sẽ phình to bất thường gây lệch tâm quang học. Trừ đi đúng khoảng `padding` giúp hai đường cong đồng tâm (concentric curves) song song hoàn hảo.
    - **Thông số kỹ thuật & Công thức**:
      - Công thức gốc: $\text{Inner Radius} = \text{Outer Radius} - \text{Padding}$ (`R_in = R_out - P`).
      - Ví dụ minh họa 1: `Outer radius = 24px`, `Padding = 8px` → `Inner radius = 16px` (`24px - 8px = 16px`).
      - Ví dụ minh họa 2: `Outer radius = 32px`, `Padding = 12px` → `Inner radius = 20px` (`32px - 12px = 20px`).

  - **Mục 3 (`F2` — Line Height Formula)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Top navigation bar: `01` · `F2` (active) · `03` · `04` · `05` · `06` · `07`
      - Heading: `Line Height` · Badge: `Formula`
      - Formula: `Line Height = Font size × 1.4 to 1.6`
      - Left specimen (Sai/Chật):
        - Sample text: `A TEXT TO SHOW YOU HOW LINE HEIGHT CHANGES`
        - Specs: `Font Size = 50` / `Line height = 40` / `(Random Digits aren't values)`
      - Right specimen (Đúng/Chuẩn):
        - Sample text: `A TEXT TO SHOW YOU HOW LINE HEIGHT CHANGES`
        - Specs: `Font Size = 50` / `Line height = 50*1.4 = 70` / `(adjust it from here if needed)`
      - Bottom note: `This range Just hits Perfect.`
    - **Giải thích & Phân tích trực quan**:
      - **Bên trái (Bad)**: Nhập bừa một con số ngẫu nhiên (`Line height = 40` nhỏ hơn cả `Font Size = 50`) khiến các dòng chữ in hoa đè sát vào nhau, gây ngộp mắt và khó quét dòng.
      - **Bên phải (Good)**: Nhân cỡ chữ với hệ số `1.4` đến `1.6` (`50 * 1.4 = 70`), tạo khoảng thở dọc cân đối giữa các dòng, sau đó tinh chỉnh nhẹ nếu cần tùy theo kiểu chữ.
    - **Thông số kỹ thuật & Công thức**:
      - Công thức: $\text{Line Height} = \text{Font Size} \times (1.4 \text{ đến } 1.6)$ (`140%`–`160%`).
      - Thông số mẫu đối chiếu: `Font Size = 50px` → Sai: `Line height = 40px`; Đúng: `Line height = 50 * 1.4 = 70px`.

  - **Mục 4 (`F3` — Font Size Scale Formula)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Top navigation bar: `01` · `02` · `F3` (active) · `04` · `05` · `06` · `07`
      - Heading: `Font Size Scale` · Badge: `Formula`
      - Formula: `Next size = Current size x 1.25 (or 1.333)`
      - Scale breakdown:
        - `Body = 16 px`
        - `Subheading (16 x 1.25) = 20 px`
        - `Heading (20 x 1.25) = 25 px`
        - `Display (25 x 1.25) = 31.25 32 px`
      - Sub-note: `Raw values from the formula are a guide. round to the nearest multiple of 4 before handing off.`
      - Bottom note: `A consistent scale feels intentional, not random.`
    - **Giải thích & Bài học UX/UI**:
      - Thay vì chọn cỡ chữ cảm tính, việc nhân luỹ tiến theo tỷ lệ âm nhạc **Major Third (`1.25`)** hoặc **Perfect Fourth (`1.333`)** tạo ra hệ thống phân cấp chữ (Typographic Hierarchy) có nhịp điệu tự nhiên, có chủ đích. Khi ra số lẻ thập phân, hãy làm tròn về bội số của `4` gần nhất trước khi bàn giao (handoff) cho lập trình viên.
    - **Thông số kỹ thuật & Công thức**:
      - Công thức: $\text{Next Size} = \text{Current Size} \times 1.25 \text{ (hoặc } 1.333\text{)}$.
      - Hệ thống mẫu (với hệ số `1.25`):
        - `Body` = `16px`
        - `Subheading` = `16 × 1.25 = 20px`
        - `Heading` = `20 × 1.25 = 25px`
        - `Display` = `25 × 1.25 = 31.25px` → làm tròn thành **`32px`** (bội số của `4`).

  - **Mục 5 (`F4` — Spacing Scale Formula)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Top navigation bar: `01` · `02` · `03` · `F4` (active) · `05` · `06` · `07`
      - Heading: `Spacing Scale` · Badge: `Formula`
      - Formula: `All spacing = multiples of 4px (or 8px)`
      - Left Figma Layout Grid panel (`Columns`):
        - `Count`: `12` · `Color`: `FF0000` `10 %` · `Type`: `Stretch` · `Width`: `Auto` · `Margin`: `150` · `Gutter`: `15`
        - Caption below: `Columns - 12` / `Gutter Width - 15px` / `Container width - 1140px`
      - Right Figma Layout Grid panel (`Columns`):
        - `Count`: `4` · `Color`: `FF0000` `10 %` · `Type`: `Stretch` · `Width`: `Auto` · `Margin`: `35` · `Gutter`: `20`
        - Caption below: `Columns - 4` / `Gutter Width - 20px` / `Container width = (auto)`
      - Bottom note: `It ensures visual harmony & Improves developer handoff`
    - **Giải thích & Bài học UX/UI**:
      - Mọi khoảng cách (`padding`, `margin`, `gap`, `gutter`) nên tuân thủ hệ lưới bội số của `4px` hoặc `8px` (`4, 8, 12, 16, 20, 24, 32...`). Quy tắc này giúp toàn bộ giao diện hài hòa về nhịp điệu không gian và đồng bộ dễ dàng với CSS spacing tokens (như Tailwind CSS / Design Tokens) khi bàn giao cho developer.
    - **Thông số kỹ thuật & Công thức**:
      - Công thức: $\text{Spacing} = 4n\text{ px}$ hoặc $8n\text{ px}$.
      - Thông số Figma Layout Grid minh họa:
        - Cấu hình Desktop 12 cột: `Count: 12`, `Color: #FF0000` (`10%`), `Type: Stretch`, `Width: Auto`, `Margin: 150`, `Gutter: 15px`, `Container width: 1140px`.
        - Cấu hình Mobile 4 cột (Gutter chuẩn bội số 4): `Count: 4`, `Color: #FF0000` (`10%`), `Type: Stretch`, `Width: Auto`, `Margin: 35`, `Gutter: 20px`, `Container width: auto`.

  - **Mục 6 (`F5` — Touch Target Size Formula)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Top navigation bar: `01` · `02` · `03` · `04` · `F5` (active) · `06` · `07`
      - Heading: `Touch Target Size` · Badge: `Formula`
      - Formula: `Minimum touch target = 44 × 44px`
      - Visual Figma bounding boxes: Icon bên trong `24 × 24`, vùng chạm bao ngoài `44 × 44`
      - Explanatory bullets:
        - `44 × 44 px → from Apple (iOS Human Interface Guidelines)`
        - `48 × 48 dp → from Google (Material Design)`
        - `These numbers come from average finger size (~7–10mm)`
      - Bottom note: `It's not just designing buttons it's optimizing movement.`
    - **Giải thích & Bài học UX/UI**:
      - Dù bản thân icon đồ họa bên trong chỉ rộng `24 × 24px`, vùng diện tích nhận thao tác chạm (hit area / padding container) bắt buộc phải đạt tối thiểu `44 × 44px` (iOS) hoặc `48 × 48dp` (Android) dựa trên kích thước đầu ngón tay trung bình của con người (`~7–10mm`). Điều này giúp tránh bấm nhầm (fat-finger error) và tối ưu hóa tốc độ vận động theo Định luật Fitts.
    - **Thông số kỹ thuật & Công thức**:
      - Icon size: `24 × 24px`.
      - Minimum Touch Target (Apple iOS HIG): `44 × 44px` (`44 × 44pt`).
      - Minimum Touch Target (Google Material Design): `48 × 48dp`.
      - Kích thước sinh trắc học đầu ngón tay người: `~7–10mm`.

  - **Mục 7 (`F6` — Optical Alignment)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Top navigation bar: `01` · `02` · `03` · `04` · `05` · `F6` (active) · `07`
      - Heading: `Optical Alignment` · Badge: `Error.`
      - Subtitle: `Sorry :) There's no formula for this....`
      - Top row: 3 shapes (Circle `100 × 100`, Square `100 × 100`, Triangle `100 × 100`) — Label: `Mathematical alignment`
      - Bottom row: 3 shapes (Circle `100 × 100`, Square `100 × 100`, Triangle `100 × 100` with optical overshoot beyond bounding box) — Label: `Optical alignment`
      - Bottom note: `Trust your eyes... then adjust the math.`
    - **Giải thích & Phân tích trực quan**:
      - **Mathematical alignment (Căn chỉnh toán học thuần túy — Hàng trên)**: Hình tròn, hình vuông và hình tam giác đều bị ép khít trong khung bao `100 × 100px`. Do hình tròn khuyết 4 góc và hình tam giác khuyết nửa trên, diện tích bề mặt thực tế của chúng nhỏ hơn hình vuông, khiến mắt người cảm thấy hình tròn và tam giác bị bé hơn hẳn.
      - **Optical alignment (Căn chỉnh quang học — Hàng dưới)**: Cho phép đỉnh và cạnh của hình tròn cùng hình tam giác tràn nhẹ ra ngoài đường biên `100 × 100px` (optical overshoot) để cân bằng **trọng lượng thị giác (visual weight)** ngang bằng với hình vuông. Không có công thức cứng nhắc nào thay thế được đôi mắt tinh tế của designer ở bước này.

  - **Mục 8 (`F7` — Color Contrast Formula)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Top navigation bar: `01` · `02` · `03` · `04` · `05` · `06` · `F7` (active)
      - Heading: `Color Contrast` · Badge: `Formula`
      - Formula:
        `Contrast ratio = (L1 + 0.05) / (L2 + 0.05)`
        `where L1 = lighter color luminance, L2 = darker`
      - Figma Color Picker UI labels:
        - Top bar: `3.04 : 1` · `✓ AA`
        - Popover: `Foreground` `#7A7A7A` · `Background` `#D9D9D9`
        - Bottom input: `Hex` · `7A7A7A` · `100 %`
      - Side notes:
        - `If you can't calculate it, use Figma graph...`
        - `Text → needs 4.5:1`
        - `Icons/UI → 3:1`
        - `Bg → more flexible`
      - Bottom note: `No excuses for unreadable text..`
    - **Giải thích & Bài học UX/UI**:
      - Độ tương phản màu sắc quyết định khả năng đọc (accessibility/readability). Nếu không tự tính bằng công thức độ chói tương đối (relative luminance) của W3C WCAG, bạn có thể dùng ngay công cụ kiểm tra tương phản tích hợp sẵn trong bảng chọn màu của Figma (Figma Contrast Graph).
    - **Thông số kỹ thuật & Công thức**:
      - Công thức WCAG Contrast Ratio: $\text{Contrast Ratio} = \frac{L_1 + 0.05}{L_2 + 0.05}$ (trong đó $L_1$ là độ chói tương đối của màu sáng hơn, $L_2$ là độ chói tương đối của màu tối hơn).
      - Ngưỡng chuẩn WCAG bắt buộc:
        - Văn bản thường (`Text`): tối thiểu **`4.5:1`**.
        - Biểu tượng & thành phần giao diện (`Icons/UI`): tối thiểu **`3:1`**.
        - Nền trang trí (`Bg`): linh hoạt hơn (`more flexible`).
      - Ví dụ trên Figma picker: `Foreground #7A7A7A` (`100%`) trên `Background #D9D9D9` chỉ đạt `3.04:1` (đạt ngưỡng `3:1` cho UI/Large Text nhưng chưa đủ `4.5:1` cho chữ nhỏ).

  - **Mục 9 (`Summary` — Bảng tổng kết 7 công thức)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Top pill: `Summary`
      - Bullet list:
        - `• Inner Radius → Outer R – Padding`
        - `• Line Height → Font size × 1.4 to 1.6`
        - `• Font Size Scale → Current size x 1.25`
        - `• Spacing Scale → multiples of (4 or 8)px`
        - `• Touch Target Size → 44 × 44px`
        - `• Optical alignment → Practicing is only way....`
        - `• Color Contrast → (L1 + 0.05) / (L2 + 0.05)`
      - Closing message:
        `Remember...`
        `Formulas only work when you use them.`
        `Next time you're designing a component...`
        `Open this carousel. Pick one formula. Apply it.`
        `That's the only way this becomes useful.`
    - **Giải thích & Bài học UX/UI**:
      - Tấm thẻ tóm tắt nhanh (cheat-sheet card) hệ thống hóa trọn vẹn 7 quy tắc cốt lõi kèm lời nhắc hành động: công thức chỉ phát huy giá trị khi được áp dụng trực tiếp vào từng component thực tế.

---

---

### [Chuyên đề 02.04] Spacing Tips in mobile UI design — 7 Quy Tắc Khoảng Cách (Margins & Paddings) Cốt Lõi Trong Thiết Kế Mobile UI


- **Nội dung Quy chuẩn Chi tiết**:

  - **Mục 1 (Tổng quan chuyên đề)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Phụ đề trên: `UI DESIGN TIPS`
      - Tiêu đề lớn: `Mobile UI Design`
      - Redline hai bên mép màn hình: `4-16px` (trái) · `4-16px` (phải)
      - Văn bản trên màn hình mẫu: `9:41` · `Choose your subscription plan` · `And get a 7-day free trial` · `Yearly` (`-66% discount`, `€ 94.80`, `every year`) · `Monthly` (`-53% discount`, `€ 10.90`, `every month`) · `Weekly` (`€ 5.90`, `every week`) · `You'll get:`.

  - **Mục 2 (Giới thiệu tầm quan trọng của Spacing)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Header: `#frontycom` · `Daily Tips`
      - Tiêu đề: `HOW SPACING SHAPES A BETTER MOBILE EXPERIENCE`
      - Nội dung: `Proper spacing in mobile UI brings clarity, balance, and better usability. A consistent system helps users interact with the interface effortlessly.`

  - **Mục 3 (`Rule 1` — Lề hai bên màn hình / Side Margins)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Header: `#frontycom` · `Daily Tips` · Nhãn: `Rule 1`
      - Tiêu đề: `SIDE MARGINS`
      - Nội dung: `Keep side margins between 4px and 16px to improve readability and separate content from the edges. Adjusting margins helps create hierarchy and a cleaner mobile interface.`
      - **Thông số kỹ thuật Redline**: Khoảng lề trái và lề phải màn hình (`Left & Right Screen Margins`): **`4–16px`** (thực tế phổ biến nhất là `16px` cho nội dung chính, và có thể giảm xuống `4–8px` cho các container/thẻ nổi sát viền).

  - **Mục 4 (`Rule 2` — Khoảng cách giữa Tiêu đề và Nội dung / Margins Between Title & Content)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Header: `#frontycom` · `Daily Tips` · Nhãn: `Rule 2`
      - Tiêu đề: `MARGINS BETWEEN TITLE & CONTENT`
      - Nội dung: `In this case, Iusually use a space of 12-16px to create a visible connection between the title and the content of the section. The amount of space depends on the type and size of the elements.` *(nguyên văn chữ dính `Iusually` trên mẫu thiết kế)*
      - **Thông số kỹ thuật Redline**: Khoảng cách dọc giữa cụm tiêu đề (`Choose your subscription plan` / `And get a 7-day free trial`) và danh sách thẻ bên dưới: **`12–16px`**.
    - **Bài học UX/UI**: Tuân thủ **Định luật Gần kề (Law of Proximity)**: khoảng cách giữa tiêu đề mục và nội dung của chính mục đó (`12–16px`) phải nhỏ hơn rõ rệt so với khoảng cách giữa hai mục khác nhau (`20–32px`) để não bộ hiểu tiêu đề thuộc về nhóm nào.

  - **Mục 5 (`Rule 3` — Khoảng cách giữa các Thẻ cùng nhóm / Margins Between Cards)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Header: `#frontycom` · `Daily Tips` · Nhãn: `Rule 3`
      - Tiêu đề: `MARGINS BETWEEN CARDS`
      - Nội dung: `Maintain 4–16px spacing between components to create a balanced grouping effect. Spacing choices should adapt to the element size and layout to keep the interface clean and organized.`
      - **Thông số kỹ thuật Redline**: Khoảng cách dọc (`gap`) giữa thẻ `Yearly` ↔ `Monthly` và `Monthly` ↔ `Weekly`: **`4–16px`** (thường là `8px` hoặc `12px` cho danh sách thẻ chọn gói).

  - **Mục 6 (`Rule 4` — Khoảng cách giữa các Phần lớn / Margins Between Sections)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Header: `#frontycom` · `Daily Tips` · Nhãn: `Rule 4`
      - Tiêu đề: `MARGINS BETWEEN SECTIONS`
      - Nội dung: `When titles and elements are not placed inside cards, larger spacing between sections helps create clear separation between content groups while maintaining a balanced and organized layout.`
      - Văn bản bổ sung trong phần dưới màn hình mẫu: `You'll get:` · `★ Unlimited access` · `★ 200GB storage` · `★ Sync all your devices` · nút xanh `Subscribe`.
      - **Thông số kỹ thuật Redline**: Khoảng cách dọc phân tách giữa khối danh sách gói cước ở trên và khối quyền lợi `You'll get:` ở dưới: **`20–32px`** (thường chuẩn hóa ở `24px` hoặc `32px`).

  - **Mục 7 (`Rule 5` — Khoảng cách giữa các Trường nhập liệu / Paddings Between Inputs)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Header: `#frontycom` · `Daily Tips` · Nhãn: `Rule 5`
      - Tiêu đề: `PADDINGS BETWEEN INPUTS`
      - Nội dung: `Keep 12–16px gaps between mobile input fields to create a cleaner form layout and avoid visual clutter caused by closely placed labels and fields.`
      - Văn bản trên màn hình mẫu: `Choose a payment method` · `You won't be charged until you review the order on the next page` · `● Credit Card` · `Mastercard xxxx xxxx xxxx 1234 ✓` · `Visa xxxx xxxx xxxx 9876` · `+ Add new card` · `☑ My billing address is the same as my shipping address`.
      - **Thông số kỹ thuật Redline**:
        - Khoảng cách giữa tiêu đề chính (`Choose a payment method`) và dòng phụ đề mô tả ngay dưới nó: **`4–8px`**
        - Khoảng cách giữa cụm tiêu đề/các trường input liền kề trong biểu mẫu: **`12–16px`**.

  - **Mục 8 (`Rule 6` — Khoảng đệm bên trong Thẻ / Tabs lựa chọn / Paddings Inside Tabs)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Header: `#frontycom` · `Daily Tips` · Nhãn: `Rule 6`
      - Tiêu đề: `PADDINGS INSIDE TABS`
      - Nội dung: `Use button-like spacing for tabs, and increase padding around toggle tabs to make them stand out from the background and feel easier to use.`
      - **Thông số kỹ thuật Redline bên trong thẻ/tab `Yearly` đang chọn**:
        - Padding trên / khoảng cách nhãn bên trái: **`6–8px`**
        - Padding dưới / đệm dọc bên trong tab: **`12–16px`**
        - Khoảng cách dọc giữa giá chính (`€ 94.80`) và đơn vị chu kỳ (`every year`) ở cột phải: **`4–6px`**.

  - **Mục 9 (`Rule 7` — Khoảng đệm bên trong Nút bấm / Paddings Inside Buttons)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Header: `#frontycom` · `Daily Tips` · Nhãn: `Rule 7`
      - Tiêu đề: `PADDINGS INSIDE BUTTONS`
      - Nội dung: `Keep 6–8px between the icon and label for clear visual balance. Use 12–16px vertical padding to achieve a comfortable touch target of 44–52px, while slightly larger horizontal padding helps maintain balanced button proportions.`
      - Văn bản trên màn hình mẫu sản phẩm: `Amazing T-Shirt` · `€ 12.00` · `The perfect T-shirt for when you want to feel comfortable but still stylish. Amazing for all occasions. Made of 100% cotton fabric in four colours. Its modern style gives a lighter look to the outfit. Perfect for the warmest days.` · `Size`: `XS` `S` (đang chọn xanh) `M` `L` `XL` · `Color` (4 chấm tròn màu) · Nút CTA xanh: `+ Add to bag`.
      - **Thông số kỹ thuật Redline trên nút `+ Add to bag` (100% đầy đủ)**:
        - Padding dọc trên & dưới (`Vertical padding`): **`12–16px`** → giúp tổng chiều cao nút tự động đạt vùng chạm thoải mái **`44–52px`**!
        - Padding ngang hai đầu trái & phải (`Horizontal padding`): **`16–24px`** (luôn lớn hơn vertical padding theo tỷ lệ ~`1.5x`–`2x` để nút cân đối ngang).
        - Khoảng cách giữa Icon dấu `+` và nhãn chữ `Add to bag` (`Icon-to-label gap`): **`6–8px`**.

---

---

### [Chuyên đề 02.05] Spacing Tips in UI Design — 6 Quy Tắc Khoảng Cách (Spacing) Biến Giao Diện Từ Junior Lên Senior


- **Nội dung Quy chuẩn Chi tiết**:

  - **Mục 1 (`01 / 09` — Cover: `Your spacing looks junior`)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Tiêu đề lớn (nền đen Chuẩn hệ thống): `Your spacing looks junior` (chữ `spacing` màu tím lavender `#B69CFF`)
      - Footer: `` · `01 / 09`

  - **Mục 2 (`02 / 09` — `NOTE 01: SPACE IN STEPS OF 8`)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Top header: `NOTE 01` · Tiêu đề: `SPACE IN STEPS OF 8`
      - So sánh `✕ JUNIOR` vs `✓ SENIOR` trên thẻ hồ sơ chuyên gia:
        - Nội dung thẻ: Ảnh bìa + Avatar · `Maya Chen` · `Product Designer at Fern & Co` · `Lisbon, Portugal` · `500+ connections` · 2 nút `[Connect]` (xanh dương) & `[Message]` (viền xanh) · `About` · `I design calm checkout flows for small online shops.`
      - Footer: `` · `02 / 09`
    - **Thông số kỹ thuật & Phân tích trực quan**:
      - `✕ JUNIOR` đặt khoảng cách bằng mắt một cách ngẫu nhiên (`3px`, `11px`, `19px`, `7px`), làm nhịp điệu dọc bị đứt gãy (khoảng hở dưới chức danh quá rộng trong khi cụm nút `[Connect]` lại dính sát tiêu đề `About`).
      - `✓ SENIOR` tuân thủ nghiêm ngặt **Hệ thống lưới 8 điểm (8pt Grid System)**: mọi `padding`, `margin` và `gap` đều nhảy theo bội số của `8` (`8px`, `16px`, `24px`, `32px`; dùng `4px` cho cặp tiêu đề - phụ đề sát nghĩa nhất), tạo nhịp điệu thị giác hài hòa và đồng bộ với mật độ điểm ảnh thiết bị.

  - **Mục 3 (`03 / 09` — `NOTE 02: TIE HEADINGS TO THEIR TEXT`)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Top header: `NOTE 02` · Tiêu đề: `TIE HEADINGS TO THEIR TEXT`
      - So sánh `✕ JUNIOR` vs `✓ SENIOR` trên màn hình `Settings`:
        - Nhóm 1 (`Account`): `Profile >`, `Password >`
        - Nhóm 2 (`Notifications`): `Push Alerts` (toggle bật xanh), `Email >`
      - Footer: `` · `03 / 09`
    - **Phân tích trực quan & Định luật Gần kề (Law of Proximity)**:
      - `✕ JUNIOR` đặt tiêu đề nhóm `Notifications` nằm chính giữa khoảng trống giữa thẻ `Account` ở trên và thẻ `Push Alerts` ở dưới (thậm chí hơi dính vào đáy thẻ trên), khiến mắt người dùng không rõ `Notifications` thuộc về khối nào.
      - `✓ SENIOR` áp dụng quy tắc **Khoảng cách Ngoài > Khoảng cách Trong (`Margin-Top > Margin-Bottom`)**: tăng khoảng cách phía trên `Notifications` (tách hẳn khỏi khối `Account`) và thu hẹp khoảng cách phía dưới `Notifications` (`~8px`) để "buộc chặt" tiêu đề vào đúng nhóm nội dung của nó.

  - **Mục 4 (`04 / 09` — `NOTE 03: LINE UP ON ONE MARGIN`)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Top header: `NOTE 03` · Tiêu đề: `LINE UP ON ONE MARGIN`
      - So sánh `✕ JUNIOR` vs `✓ SENIOR` trên thẻ chuyến đi `Trips`:
        - Nội dung thẻ: `Trips` · `Upcoming` · Ảnh tàu điện vàng ở phố cổ · `Lisbon` · `12 to 15 May · 2 guests` · nút đen `[Plan a Trip]`
      - Footer: `` · `04 / 09`
    - **Phân tích trực quan**:
      - `✕ JUNIOR` để lề trái thụt thò 3–4 nấc khác nhau: `Trips` sát mép trái hơn ảnh, `Lisbon` lệch một nấc khác, còn nút `[Plan a Trip]` lại bị bóp ngắn thụt vào trong.
      - `✓ SENIOR` khóa toàn bộ phần tử (`Trips`, `Upcoming`, cạnh trái/phải của tấm ảnh, `Lisbon`, ngày tháng và nút `[Plan a Trip]`) thẳng tắp trên **cùng một giá trị `padding` ngang duy nhất của thẻ** (ví dụ `padding: 20px`).

  - **Mục 5 (`05 / 09` — `NOTE 04: SAME GAP SAME THINGS`)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Top header: `NOTE 04` · Tiêu đề: `SAME GAP SAME THINGS`
      - So sánh `✕ JUNIOR` vs `✓ SENIOR` trên thẻ `Recommended topics`:
        - Các pill chủ đề: `Programming`, `Design`, `AI`, `Data Science`, `Writing`, `Art`, `Productivity`, `Startups`, `UX`, `Machine Learning`, `Health`, `Politics`, `Travel`, `Music` · link `See more topics`
      - Footer: `` · `05 / 09`
    - **Phân tích trực quan**:
      - `✕ JUNIOR` sắp tay từng tag khiến khe hở ngang dọc giữa các phần tử đồng cấp chỗ rộng chỗ hẹp thất thường.
      - `✓ SENIOR` dùng **Auto Layout Wrap** với hằng số khoảng cách đồng nhất cho mọi phần tử cùng cấp (ví dụ `column-gap: 8px; row-gap: 8px`), đảm bảo các phần tử giống nhau luôn cách nhau một khoảng bằng nhau tuyệt đối.

  - **Mục 6 (`06 / 09` — `NOTE 05: SPACE NOT LINES`)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Top header: `NOTE 05` · Tiêu đề: `SPACE NOT LINES`
      - So sánh `✕ JUNIOR` vs `✓ SENIOR` trên hóa đơn thanh toán:
        - Nội dung: `Pay Fern & Co` · `$47.49` · ảnh áo `Linen Shirt` `Qty 1` `$42.00` · `Delivery` `$3.99` · `Service Fee` `$1.50` · `Total Due` `$47.49`
      - Footer: `` · `06 / 09`
    - **Phân tích trực quan**:
      - `✕ JUNIOR` đóng khung viền lồng bên trong thẻ và kẻ vạch ngang ngăn cách giữa **tất cả các dòng**, biến một hóa đơn ngắn thành chiếc lồng nhiều vạch rối mắt.
      - `✓ SENIOR` bỏ khung viền thừa và xóa các vạch kẻ vụn vặt — dùng **khoảng trắng phân tầng** để tách tự nhiên khối tổng tiền đầu trang, sản phẩm và phí phụ, chỉ giữ lại **duy nhất 1 đường kẻ mảnh (`1px divider`) ngay phía trên dòng chốt `Total Due $47.49`** nơi thực sự cần ranh giới toán học.

  - **Mục 7 (`07 / 09` — `NOTE 06: CLEAR THE HOME BAR`)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Top header: `NOTE 06` · Tiêu đề: `CLEAR THE HOME BAR`
      - So sánh `✕ JUNIOR` vs `✓ SENIOR` trên chi tiết sản phẩm mobile:
        - Nội dung: Ảnh áo sơ mi treo móc · `Linen Shirt` · `Relaxed Fit, Sand` · `$42.00` · nút đen full-width `[Add to Bag]` · thanh gạch ngang **Home Indicator** của iOS ở đáy màn hình.
      - Footer: `` · `07 / 09`
    - **Thông số kỹ thuật & Phân tích trực quan**:
      - `✕ JUNIOR` đặt đáy nút `[Add to Bag]` dính sát rạt vào thanh gạch ngang Home Bar của iPhone, vừa gây bức bối thị giác vừa khiến người dùng dễ vuốt nhầm thoát ứng dụng khi định bấm mua hàng.
      - `✓ SENIOR` chừa khoảng đệm an toàn **Safe Area Bottom Inset (`24pt–34pt`)** bên dưới nút `[Add to Bag]` để tách bạch hoàn toàn vùng bấm CTA khỏi thanh điều hướng cử chỉ hệ điều hành.

  - **Mục 8 (`08 / 09` — `CHEAT SHEET: Six fixes`)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Top header: `CHEAT SHEET` · Tiêu đề: `Six fixes`
      - `01  Space in steps of 8`
      - `02  Tie headings to their text`
      - `03  Line up on one margin`
      - `04  Same gap, same things`
      - `05  Space, not lines`
      - `06  Clear the home bar`
      - Footer: `` · `08 / 09`

---

---

### [Chuyên đề 02.06] Spacing Guide in UI Design — Hướng dẫn Khoảng cách (Spacing) Thực chiến trên Giao diện iOS


#### Nội dung Quy chuẩn Chi tiết

- **Mục 1 (Tổng quan chuyên đề)**:
  - **Quy tắc & Nhãn chuẩn (English Spec)**:
    - Creator tag: `` / ``
    - Title: `how to quickly master` / `spacing in UI`
    - Subtitle: `best practices for iOS →`
    - UI Mockup (`SmartBank` Email Sign-in):
      - Status bar: `9:41`
      - Heading: `What's your email?`
      - Subtext: `Enter the email address you'd like to use to sign in to SmartBank.`
      - Input placeholder: `Email address`
      - Link text: `Have an account? Log in here.`
      - Legal disclaimer: `By registering, you accept our Terms & Conditions and Privacy Policy. Your data will be securely encrypted with TLS. 🔒`
      - Button: `Continue`
      - Redline callout badges: Trái: `96 px`, `80 px`, `16 px` | Phải: `8 px`, `56 px`
  - **Giải thích & Bài học UX/UI**: Giới thiệu phương pháp làm chủ hệ thống khoảng cách (spacing) chuẩn iOS thông qua việc mổ xẻ (deconstruct) từng lớp thành phần từ đỉnh màn hình xuống thanh điều hướng Home Indicator ở đáy màn hình trên một màn hình đăng ký ngân hàng số (`SmartBank`).

- **Mục 2 (`01. The intro` — đánh số góc phải `02.`)**:
  - **Quy tắc & Nhãn chuẩn (English Spec)**:
    - Header: `` `` | `02.`
    - Section number & Title: `01.` / `The intro`
    - Body: `We'll break down the spacing on a live example below. Personally, I find it best to learn design while replicating and analyzing designs. Let's go! 🙌`
    - Mockup text: `9:41` · `What's your email?` · `Enter the email address you'd like to use to sign in to SmartBank.` · `Email address` · `Have an account? Log in here.` · `By registering, you accept our Terms & Conditions and Privacy Policy. Your data will be securely encrypted with TLS. 🔒` · `Continue` · Keyboard predictive bar: `"Ios"` | `iOS` | `Ions`
  - **Giải thích & Bài học UX/UI**:
    - Cách nhanh nhất để rèn cảm quan spacing chuẩn xác là **sao chép lại (replicating) và đo đạc phân tích (analyzing)** các màn hình thực tế chất lượng cao.
    - **Phân tích trực quan**: Toàn bộ màn hình được đóng khung bằng các đường viền nét đứt (dashed containers) chia thành **4 cụm chức năng (functional groups)** rõ rệt theo quy luật Gần kề (Law of Proximity): (1) Khối tiêu đề & mô tả, (2) Khối ô nhập liệu & link đăng nhập phụ, (3) Khối điều khoản pháp lý & nút CTA `Continue`, (4) Khối bàn phím hệ thống iOS.

- **Mục 3 (`02. The status bar` — đánh số góc phải `03.`)**:
  - **Quy tắc & Nhãn chuẩn (English Spec)**:
    - Header: `` `` | `03.`
    - Section number & Title: `02.` / `The status bar`
    - Body: `We'll have to leave at least 44px for the status bar. Count down 44 points from the top border and don't put anything in this area apart from the status bar itself. That's the no-design zone!`
    - Redline badge: `44 px` (vùng phủ màu hồng nét đứt bao trọn thanh trạng thái `9:41`, sóng di động, Wi-Fi, pin).
  - **Thông số kỹ thuật & Công thức**:
    - **Chiều cao tối thiểu Status Bar iOS**: `>= 44px` (`44 points` tính từ mép trên cùng màn hình).
  - **Giải thích & Bài học UX/UI**: Khu vực `44px` đầu tiên từ cạnh trên màn hình iOS là **"no-design zone" (vùng cấm đặt nội dung tùy chỉnh)** — tuyệt đối không đặt nút bấm, tiêu đề hay thành phần giao diện nào đè lên vùng hệ thống này.

- **Mục 4 (`03. The navigation bar` — đánh số góc phải `04.`)**:
  - **Quy tắc & Nhãn chuẩn (English Spec)**:
    - Header: `` `` | `04.`
    - Section number & Title: `03.` / `The navigation bar`
    - Body: `This part usually takes around 56px depending on the content you use. In my example I used 44px to create the tap target for my back button and added 8px space between that and the text below.`
    - Redline badges:
      - Phía trên nút Back (`←`): `44x44 px`
      - Bên trái (tổng khoảng cách từ mép trên màn hình tới đỉnh tiêu đề): `96 px`
      - Bên phải: `56 px` (vùng thanh điều hướng chứa nút `←` và thanh tiến trình) và `8 px` (khoảng đệm dưới thanh điều hướng trước khi vào tiêu đề)
      - Nút góc dưới: `swipe next →`
  - **Thông số kỹ thuật & Công thức**:
    - **Chiều cao Navigation Bar tiêu chuẩn**: `~56px` (tùy nội dung).
    - **Vùng chạm (Tap Target) nút Back (`←`)**: `44x44 px` (đạt chuẩn tối thiểu `44x44pt` của Apple Human Interface Guidelines).
    - **Khoảng cách từ Navigation Bar xuống khối tiêu đề bên dưới**: `8px`.
    - **Tổng khoảng cách từ đỉnh màn hình xuống khối tiêu đề (Top Offset)**: `96 px` (`44px` status bar + `44px` tap target + `8px` gap = `96px`).

- **Mục 5 (`04. The text container` — đánh số góc phải `05.`)**:
  - **Quy tắc & Nhãn chuẩn (English Spec)**:
    - Header: `` `` | `05.`
    - Section number & Title: `04.` / `The text container`
    - Body: `For my text I used a 28px font size and left 8 px space between the title and the description. Entire text container takes around 80 px and is placed 96px from the top border.`
    - Redline badges:
      - Bên trái: `80 px` (tổng chiều cao toàn khối text container)
      - Bên phải: `8 px` (khoảng cách phía trên tiêu đề `What's your email?`) và `8 px` (khoảng cách giữa tiêu đề `What's your email?` và đoạn mô tả 2 dòng `Enter the email address you'd like to use to sign in to SmartBank.`)
      - Nút góc dưới: `swipe next →`
  - **Thông số kỹ thuật & Công thức**:
    - **Cỡ chữ tiêu đề chính (Title Font Size)**: `28px`.
    - **Khoảng cách nội bộ giữa Title và Description**: `8 px` (gắn kết chặt tiêu đề với phần giải thích đi kèm).
    - **Tổng chiều cao khối Text Container**: `~80 px`.
    - **Vị trí đặt khối Text Container**: Cách mép trên màn hình `96px`.

- **Mục 6 (`05. The input field` — đánh số góc phải `06.`)**:
  - **Quy tắc & Nhãn chuẩn (English Spec)**:
    - Header: `` `` | `06.`
    - Section number & Title: `05.` / `The input field`
    - Body: `I left 24px space between the text container and the input field to have enough breathing room. The input field alone has dimensions of 343x56px which leaves around 16px margins on both sides.`
    - Redline badges:
      - Bên trái: `24 px` (khoảng cách từ đáy khối mô tả đến đỉnh ô `Email address`), `16 px` (khoảng cách từ đáy ô `Email address` đến dòng chữ `Have an account? Log in here.`)
      - Bên phải: `56 px` (chiều cao ô input)
      - Cạnh dưới: `343 px` (chiều rộng ô input)
      - Nút góc dưới: `swipe next →`
  - **Thông số kỹ thuật & Công thức**:
    - **Khoảng cách giữa Text Container và Input Field**: `24px` (tạo không gian thở đủ thoáng để tách biệt vùng đọc và vùng tương tác).
    - **Kích thước ô Input Field**: `343 x 56 px` (chiều rộng `343px`, chiều cao `56px` dễ chạm bằng ngón cái).
    - **Lề ngang hai bên màn hình (Side Margins)**: `16px` mỗi bên (Công thức trên khung iPhone `375px`: `375px - (16px × 2) = 343px`).
    - **Khoảng cách từ Input Field xuống link phụ (`Have an account? Log in here.`)**: `16 px`.

- **Mục 7 (`06. Acceptance text & button` — đánh số góc phải `07.`)**:
  - **Quy tắc & Nhãn chuẩn (English Spec)**:
    - Header: `` `` | `07.`
    - Section number & Title: `06.` / `Acceptance text & button`
    - Body: `I left 24px between the acceptance text and the button to make it clear that the text is related to the button. I also added 16px of space between the button and the keyboard.`
    - Redline badges:
      - Bên trái: `80px` (khoảng trống lớn tách vùng form phía trên với dòng điều khoản pháp lý phía dưới), `24 px` (khoảng cách giữa dòng điều khoản `By registering, you accept our Terms & Conditions...` và nút `Continue`), `16 px` (khoảng cách giữa đáy nút `Continue` và thanh gợi ý từ của bàn phím `"Ios" | iOS | Ions`)
      - Bên phải: `56 px` (chiều cao nút `Continue`)
      - Cạnh dưới: `343 px` (chiều rộng nút `Continue`)
      - Nút góc dưới: `swipe next →`
  - **Thông số kỹ thuật & Công thức**:
    - **Khoảng cách tách biệt giữa vùng Input/Link trên và cụm CTA dưới**: `80px`.
    - **Khoảng cách giữa Acceptance Text (điều khoản) và Primary Button (`Continue`)**: `24px` (nhỏ hơn nhiều so với khoảng `80px` phía trên để thể hiện rõ điều khoản này gắn liền với hành động bấm nút).
    - **Kích thước nút CTA chính (`Continue`)**: `343 x 56 px` (đồng bộ kích thước với ô Input `343x56px`).
    - **Khoảng đệm từ đáy Button xuống đỉnh iOS Keyboard**: `16px` (tránh bấm nhầm vào hàng gợi ý từ trên bàn phím).

- **Mục 8 (`07. iOS Keyboard` — đánh số góc phải `08.`)**:
  - **Quy tắc & Nhãn chuẩn (English Spec)**:
    - Header: `` `` | `08.`
    - Section number & Title: `07.` / `iOS Keyboard`
    - Body: `To create my keyboard I used a pre-made component from the iOS UI Kit. Only thing you have to remember is to resize it to fit your frame ane leave around 34px of space for the home indicator.` *(giữ nguyên chữ gốc `ane` của tác giả)*
    - Redline badges:
      - Bên phải đáy: `34 px` (chiều cao vùng Home Indicator dưới hàng icon Emoji & Dictation Mic)
      - Cạnh dưới cùng: `375 px` (chiều rộng toàn màn hình iPhone)
      - Nút góc dưới: `swipe next →`
  - **Thông số kỹ thuật & Công thức**:
    - **Chiều rộng khung màn hình iOS chuẩn (Frame Width)**: `375 px`.
    - **Chiều cao vùng an toàn Home Indicator ở đáy (Bottom Safe Area)**: `~34px` tính từ đáy màn hình lên hết thanh gạch ngang Home Indicator.
  - **Giải thích & Bài học UX/UI**: Luôn lấy bàn phím chuẩn từ bộ **Apple iOS UI Kit** chính thức thay vì tự vẽ tay, co giãn đúng bề ngang `375px` của frame và luôn bảo toàn `34px` đáy cho thanh vuốt Home Indicator.

- **Mục 9 (`08. How to practice` — đánh số góc phải `09.`)**:
  - **Quy tắc & Nhãn chuẩn (English Spec)**:
    - Header: `` `` | `09.`
    - Section number & Title: `08.` / `How to practice`
    - Body: `The best way to learn spacing is by replicating how other apps are designed, taking note of all the values, and analyzing everything by yourself. Now, get to work and learn a new skill!`
    - Artboard labels:
      - Trái: `1.2.2a - Email 1-2` (màn hình mẫu kèm lưới đường gióng nét đứt ngang/dọc)
      - Phải: `1.2.2a - Email 1-2 - Practice` (màn hình thực hành bật hệ lưới cột xanh `4-column layout grid` + đường gióng ngang)
      - Nút góc dưới: `swipe next →`
  - **Giải thích & Bài học UX/UI**: Quy trình luyện tập 3 bước: (1) Chụp màn hình các app thực tế tốt nhất, (2) Kẻ đường gióng (guides) và hệ lưới cột (4-column grid trên mobile) để đo từng con số `8px`, `16px`, `24px`, `44px`, `56px`, `80px`, `96px`, (3) Tự dựng lại 1:1 và ghi chú lý do đằng sau từng khoảng cách.

---

---

### [Chuyên đề 02.07] Spacing Guide for mobile UI Design — Cẩm Nang Thông Số Khoảng Cách (Spacing & Padding) Chuẩn Cho Mobile UI


- **Chi tiết từng mục minh họa**:

  - **Mục 1 (Tổng quan chuyên đề)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Header: Avatar `` · `2025`
      - Tiêu đề: `Mobile UI Spacing`
      - Chữ trong 2 mockup điện thoại (`vinyl` app): `Monday, 10 February` · `Good morning, John!` · `Upcoming Meetings` (`Meeting Title`, `Wednesday Stand-Up`, `Tax Compliance Meeting`, `View All`, `Recordings`) · `Schedule` (`Upcoming`, `Pending invites`, `Payroll Discussion`, `February 2025`, `March 2025`) kèm hệ thống thước đo redline khoảng cách màu đỏ (`358`, `24`, `16`, `12`, `8`...).
    - **Giải thích**: Tổng quan hệ thống quy chuẩn khoảng cách thực chiến dành riêng cho thiết kế giao diện ứng dụng di động (Mobile App UI).

  - **Mục 2 (Tầm quan trọng của Spacing nhất quán trên Mobile)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Header: `` · `2025`
      - Tiêu đề: `Why spacing can make or break your mobile UI`
      - Nội dung: `Consistent spacing creates designs that are clear, balanced, and easy to use. Here's how the right system helps everything feel just right on small screens.`
      - So sánh trực quan: `✕ Inconsistent` vs `✓ Consistent` (`Welcome Back` / `Check your dashboard`)
    - **Giải thích & Phân tích trực quan**: Trên màn hình điện thoại nhỏ hẹp, chỉ vài pixel sai lệch về lề và khoảng hở giữa các thẻ (`✕ Inconsistent`) cũng làm giao diện xộc xệch. Một hệ thống khoảng cách đồng nhất (`✓ Consistent`) tạo nhịp điệu thị giác cân bằng và dễ quét thông tin.

  - **Mục 3 (`Side Margins 4-16px` — Lề hai bên màn hình)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Header: `` · `2025`
      - Tiêu đề: `Side Margins 4-16px`
      - Nhãn trong sơ đồ UI: `Subheader` · Hai dải lề dọc màu xanh ngọc hai bên mép màn hình gắn thước đo đỏ `16px`.
    - **Giải thích & Thông số kỹ thuật**:
      - Khoảng lề an toàn hai bên mép màn hình di động nằm trong dải **`4px – 16px`**.
      - **`16px`** (như trong sơ đồ minh họa) là tiêu chuẩn vàng phổ biến nhất cho lề nội dung chính trên iOS/Android; các giá trị nhỏ hơn (`4px – 8px`) chỉ áp dụng cho lưới ảnh tràn viền (media gallery) hoặc thẻ băng chuyền cuộn ngang.

  - **Mục 4 (`Margins between title and content` — Khoảng cách giữa tiêu đề mục và nội dung)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Header: `` · `2025`
      - Tiêu đề: `Margins between title and content`
      - Nội dung: `In this case, I usually use a space of 12 to 16 pixels to create a visible connection between the title and the content of the section. The amount of space depends on the type and size of the elements.`
      - Nhãn trong sơ đồ UI:
        - Khung trên: `Recent Activity` (`Small Title`) — dải đỏ `12px` dưới tiêu đề và `12px` giữa hai hàng.
        - Khung dưới: `Recent Activity` (`Large Title`) — dải đỏ `16px` dưới tiêu đề lớn và `16px` giữa hai hàng lưới 2 cột.
    - **Thông số kỹ thuật**: Dùng **`12px – 16px`** giữa tiêu đề phân mục và khối nội dung bên dưới: **`12px`** cho tiêu đề nhỏ (`Small Title`) và **`16px`** cho tiêu đề lớn (`Large Title`) để giữ mối liên kết thị giác chặt chẽ (Law of Proximity).

  - **Mục 5 (`Margins between cards` — Khoảng cách giữa các thẻ)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Header: `` · `2025`
      - Tiêu đề: `Margins between cards`
      - Nội dung: `For cards, tabs or chips, I use values between 4 and 16 pixels so the elements are not too far apart, and do not disturb the group effect. Personally, I prefer smaller values, but it depends on the direction of the cards and their size.`
      - Nhãn trong sơ đồ UI:
        - Khung trên: `Vertical Stack (12px)` — 3 thẻ xếp dọc cách nhau `12px` (`12px` giữa mỗi thẻ).
        - Khung dưới: `Horizontal Grid (16px)` — 3 thẻ xếp ngang cách nhau `16px` (`16px` rãnh dọc giữa mỗi thẻ).
    - **Thông số kỹ thuật**: Khoảng cách giữa các card, tab hoặc chip cùng nhóm nằm trong khoảng **`4px – 16px`** (ví dụ chuẩn: xếp chồng dọc `12px`, xếp lưới ngang `16px`) để các phần tử không bị rời rạc khỏi nhóm chung.

  - **Mục 6 (`Margins between sections` — Khoảng cách giữa các phân khu lớn)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Header: `` · `2025`
      - Tiêu đề: `Margins between sections`
      - Nội dung: `When titles and elements are not inside cards, I use larger space between sections to further separate groups of connected elements while still giving them some breathing room.`
      - Nhãn trong sơ đồ UI: Khối trên `Profile Overview` tách biệt với khối dưới `Recent Activity` bằng dải đo màu đỏ **`42px`**.
    - **Thông số kỹ thuật**: Khi tách hai phân khu nội dung độc lập (section-to-section margin), cần khoảng trắng lớn hẳn (ví dụ **`42px`**, thường dao động `32px – 48px`) để người dùng nhận biết ranh giới chuyển chủ đề ngay lập tức mà không cần kẻ đường phân cách rườm rà.

  - **Mục 7 (`Paddings between inputs` — Khoảng cách giữa các ô nhập liệu)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Header: `` · `2025`
      - Tiêu đề: `Paddings between inputs`
      - Nội dung: `On mobile screens, I use values of 12 to 16 pixels to separate inputs from each other. Especially when the label is above the input and causes the illusion that the elements are too close together.`
      - So sánh trực quan (`✕ Too cramped` vs `✓ Proper spacing`):
        - Các trường biểu mẫu: `Full Name` (`John Doe`), `Email Address` (`john@example.com`), `Phone Number` (`+1 (555) 000-0000`).
        - Khung `✓ Proper spacing`: Dải đo đỏ **`14px`** ngăn cách đáy ô input trên với nhãn (label) của ô input kế tiếp.
    - **Giải thích & Thông số kỹ thuật**: Trên màn hình mobile, đặt khoảng cách **`12px – 16px`** (minh họa **`14px`**) giữa các cụm trường nhập liệu. Nếu để quá sát (`✕ Too cramped`), nhãn của trường dưới sẽ dính vào đáy ô nhập trên, gây nhầm lẫn nhãn nào thuộc ô nào.

  - **Mục 8 (`Padding inside tabs` — Khoảng đệm bên trong thanh chuyển đổi Tab)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Header: `` · `2025`
      - Tiêu đề: `Padding inside tabs`
      - Nội dung: `For tabs, I use values similar to those of buttons. However, for tabs and toggle forms I add additional padding to separate them from the background.`
      - Nhãn trong sơ đồ UI: Thanh Segmented Control gồm 3 tab `Home` · `Profile` · `Settings` với thước đo đỏ `8-12px` (khoảng đệm trên/trong rãnh) và `16px` (chiều cao/đệm cạnh).
    - **Thông số kỹ thuật**: Các thanh chuyển tab / toggle cần thêm lớp đệm bao ngoài khay nền (`track padding`) kết hợp padding nội bộ **`8–12px`** và **`16px`** để nút tab đang chọn (`Home`) nổi tách bạch khỏi khay nền xám.

  - **Mục 9 (`Padding inside buttons` — Khoảng đệm chuẩn bên trong nút bấm)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Header: `` · `2025`
      - Tiêu đề: `Padding inside buttons`
      - Nội dung: `I use 6 to 8 pixels between the icon and label. For top and bottom padding I add 12-16 pixels to ensure a button size of 44 to 52 pixels. Side padding is proportionally larger to maintain good proportions.`
      - Nhãn trong sơ đồ UI (Nút màu xanh cổ vịt `🛒 Add to Cart`):
        - Padding trên (Top): `12-16px`
        - Padding dưới (Bottom): `12-16px`
        - Padding trái (Left): `24-32px`
        - Padding phải (Right): `24-32px`
        - Khoảng cách giữa icon và chữ (nhãn tím): `6-8px between icon & label`
    - **Thông số kỹ thuật vàng cho Mobile Button**:
      - **Icon-to-Label gap**: `6px – 8px`
      - **Vertical padding (Top / Bottom)**: `12px – 16px`
      - **Horizontal padding (Left / Right)**: `24px – 32px` (gấp đôi padding dọc để tỷ lệ nút cân đối)
      - **Tổng chiều cao vùng chạm (Total Button Height)**: **`44px – 52px`** (đạt chuẩn vùng chạm tối thiểu `44x44pt` của Apple HIG và `48x48dp` của Google Material Design).

  - **Mục 10 (`Paddings inside a tab bar navigation` — Khoảng đệm thanh điều hướng đáy màn hình)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Header: `` · `2025`
      - Tiêu đề: `Paddings inside a tab bar navigation`
      - Nội dung: `For tabs, I use smaller spaces between the icon and label for a connecting effect and larger padding for better clickability. Larger top padding helps camouflage the extra space from the iOS indicator.`
      - Nhãn trong sơ đồ UI (Bottom Tab Bar gồm `Home`, `Search`, `Alerts`, `Alerts`):
        - Nhãn tím phía trên: `Extra top padding`
        - Dải đỏ phía dưới đáy: `20-24px`
    - **Giải thích & Thông số kỹ thuật**: Thanh điều hướng dưới cùng trên iOS luôn phải chừa vùng an toàn đáy **`20px – 24px`** cho thanh Home Indicator. Nếu padding phía trên icon quá hẹp, cụm icon + chữ sẽ bị đẩy vọt lên sát mép trên thanh bar trông rất lệch; do đó cần cộng thêm `Extra top padding` để cân bằng thị giác với dải `20-24px` bên dưới, đồng thời giữ khoảng cách giữa icon và nhãn chữ thật nhỏ (`2px – 4px`) để gắn kết thành một khối chạm.

---

---

### [Chuyên đề 02.08] Spacing Guide in UI Design — Cẩm nang toàn diện về Khoảng cách (Spacing) trong Thiết kế UI


- **Nội dung Quy chuẩn Chi tiết**:

  - **Mục 1 (Tổng quan chuyên đề)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Tiêu đề chính: `Ultimate Guide to Spacing in UI`
      - Tác giả: `` / ``
      - Bảng thông số Figma `Frame`: `X 200`, `Y 400`, `W 560`, `H 204`
      - Bảng thông số Figma `Auto layout`: Hướng dọc (`↓`) đang chọn (bên cạnh hướng ngang `→`), ô căn lề `Top-Left`, khoảng cách giữa các phần tử (gap): `24`, padding trái: `24`, padding phải: `24`, padding trên: `32`, padding dưới: `56`.
    - **Giải thích & Bài học UX/UI**: Giới thiệu hệ thống kiểm soát khoảng cách trong Figma thông qua sự kết hợp giữa `Frame` kích thước xác định, lưới cột dọc (column grid trên khung điện thoại) và `Auto layout` với padding bất đối xứng có chủ đích (trên `32px`, dưới `56px`, hai bên `24px`, gap `24px`).

  - **Mục 2 (`01. Intro` — Định nghĩa Spacing & Redline thực tế)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - `01.`
      - `Intro`
      - `Spacing in UI design refers to the strategic arrangement of elements on a interface, including the use of appropriate distances, to create visual balance, enhance readability, and improve overall usability.`
      - Footer: `001` | `Save the post!`
      - Microcopy trên màn hình mẫu (`Pavilion` mobile app, `9:41`): `Pavilion`, `☆ Premium`, `Upcoming events`, `02 Jun`, `The Weeknd - Prague - After Hours...`, `2 new posts • 3 tickets purchased`, `Trending`, `Prague, Czechia`, `All`, `Music`, `Cinema & Theater`, `Festivals`, `Sport`, `05 Jun`.
    - **Thông số kỹ thuật & Redline Spacing**:
      - Chiều cao vùng Status Bar (`9:41`): `54px`
      - Hàng Header (`Pavilion` + `☆ Premium` + nút chuông): chiều cao nội dung `32px`; vùng chạm/đệm bên phải tách lớp `12px` / `24px` / `24px` / `12px` (tổng vùng thao tác `44px`); khoảng cách dưới header: `12px`
      - Tiêu đề mục `Upcoming events`: chiều cao `20px`, khoảng cách dưới đến thẻ sự kiện: `12px`
      - Thẻ sự kiện `The Weeknd`: chiều cao ảnh thumbnail `176px` (nhãn ngày/vé bên trong cao `20px`, vùng nút/badge `48px`), khoảng cách từ ảnh xuống tiêu đề bài: `12px`
      - Dòng tiêu đề `The Weeknd - Prague - After Hours...`: cao `20px`, cách dòng phụ `8px`; dòng phụ `2 new posts • 3 tickets purchased`: cao `16px`
      - Khoảng cách tách biệt giữa hai section lớn (`Upcoming events` sang `Trending`): `32px`
      - Hàng tiêu đề `Trending` + pill vị trí `Prague, Czechia`: cao `32px` (nhãn trong `20px`), cách hàng chip lọc bên dưới `12px`
      - Hàng Filter Chips (`All`, `Music`, `Cinema & Theater`, `Festivals`, `Sport`): cao `32px`, cách thẻ sự kiện tiếp theo `12px`
      - Ảnh thẻ sự kiện dưới (`05 Jun`): cao `192px`.
    - **Giải thích & Bài học UX/UI**: Khoảng cách không phải là con số ngẫu nhiên mà là hệ thống phân cấp thị giác: khoảng cách nhỏ (`8px`, `12px`) gom nhóm các phần tử cùng một thẻ (ảnh, tiêu đề, metadata), trong khi khoảng cách lớn (`32px`) tách biệt rõ ràng các phân khu chức năng khác nhau.

  - **Mục 3 (`02. General Approach` — Hệ thống lưới khoảng cách `8(4)pt`)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - `02.`
      - `General Approach`
      - `The most frequently used approach to spacing is 8(4)pt grid spacing system. The 8(4)pt spacing system creates consistent and visually pleasing UI layouts using 8(4)pt increments for spacing between elements.`
      - Footer: `002` | `Save the post!`
      - Microcopy trên Sidebar ứng dụng `Dovee` (bản mở rộng & bản thu gọn): `Dovee`, `Main` (`Dashboard`, `Performance`, `Reports`, `Audience`, `Posts`, `Promotions`, `Calendar`), `Team` (`Members` badge `4`, `Inbox` badge `9+`, `Tasks`).
    - **Thông số kỹ thuật & Công thức (`8pt / 4pt Grid`)**:
      - Bội số chuẩn: tăng giảm theo bước nhảy `8pt` (hoặc `4pt` cho vi chỉnh nhỏ như khoảng cách giữa các mục menu liên tiếp).
      - Redline chi tiết trên Sidebar `Dovee`:
        - Padding ngang hai bên trái/phải của sidebar: `24px` (`24` trái, `24` phải)
        - Khoảng cách phía trên hàng logo `Dovee`: `24px`; chiều cao hàng logo `Dovee`: `32px`
        - Khoảng đệm dưới logo đến nhóm `Main`: `16px` + `16px` (`32px` tổng)
        - Nhãn phân nhóm `Main` và `Team`: chiều cao `16px`, cách mục đầu tiên `4px`
        - Mỗi hàng điều hướng (`Dashboard`, `Performance`...): chiều cao tổng `40px` (chiều cao icon/chữ bên trong `20px`), khoảng cách dọc (gap) giữa các hàng: `4px`, khoảng cách ngang từ icon sang nhãn chữ: `12px`
        - Khoảng cách tách nhóm `Main` với nhóm `Team`: `24px`.
    - **Giải thích & Bài học UX/UI**: Quy tắc `8(4)pt` (`4, 8, 12, 16, 20, 24, 32, 40, 48, 56...`) loại bỏ sự do dự khi thiết kế, đồng bộ hoàn hảo giữa trạng thái Sidebar mở rộng (expanded) và thu gọn (collapsed) mà không làm nhảy vị trí dọc của icon.

  - **Mục 4 (`03. Padding` — Khoảng đệm bên trong phần tử)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - `03.`
      - `Padding`
      - `Padding in UI design refers to the space between the content and the edge of an element, providing visual breathing room and enhancing the overall aesthetics and usability of the interface.`
      - Footer: `003` | `Save the post!`
      - Nhãn minh họa: `Padding` chỉ vào vùng đệm bên trong các hàng nút của thẻ hồ sơ (`About me`, `Content`, `Reviews`; `I'm a senior product designer at Meta with 12+ years of experience in the design industry. I'm sharing educational content on my social media accounts, where I interact with more than 200k followers.`; `I can help with ✌️`; `Career roadmap and advice >`; `Portfolio review >`; `Book Mentoring`) và nút tím phóng to `[link icon] Click here`.
    - **Thông số kỹ thuật**:
      - Nút có icon bên trái (`[link icon] Click here`): Padding trái `20px`, khoảng cách giữa icon và chữ (gap) `8px`, Padding phải `24px`.
    - **Giải thích & Bài học UX/UI**: `Padding` là "không gian thở" nằm giữa nội dung (chữ/icon) và đường viền của chính phần tử đó. Mẹo quang học quan trọng trên nút có icon trái: đặt padding bên trái (`20px`) nhỏ hơn một chút so với padding bên phải (`24px`) để cân bằng trọng tâm thị giác vì bản thân icon thường có khoảng trống viền nhiều hơn chữ cái.

  - **Mục 5 (`04. Margin` — Khoảng lề bên ngoài giữa các phần tử)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - `04.`
      - `Margin`
      - `Margin in UI design refers to the space between elements, providing separation and visual breathing room, allowing for a balanced and organized layout.`
      - Footer: `004` | `Save the post!`
      - Nhãn minh họa: `Margins` chỉ vào khoảng trống giữa các nút `Career roadmap and advice`, `Portfolio review`, `Book Mentoring`; bên phải là thẻ sản phẩm thương mại điện tử: `Free shipping`, `24-inch iMac with Apple M1 chip`, `Apple M1 chip with 8-core CPU with 4 performance cores and 4 efficiency cores, 7-...`, `$1299.00`, `★★★★★ 4.9`, nút `More details` + nút giỏ hàng, kèm đường gióng đo lề trái và lề dưới từ mép thẻ ra khung nền ngoài.
    - **Giải thích & Bài học UX/UI**: Nếu `Padding` quyết định độ thoáng nội tại của một nút hay thẻ, thì `Margin` quyết định khoảng cách tách biệt bên ngoài giữa phần tử này với phần tử khác hoặc với mép màn hình, giúp bố cục có trật tự và không bị dính chùm.

  - **Mục 6 (`05. Dimensions` — Kích thước linh hoạt `Hug` vs Cố định `Fixed`)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - `05.`
      - `Dimensions`
      - `Dimensions basically refer to the size of a particular element. For example, for buttons you usually set the dimensions flexibly based on the content inside (using Auto layout in Figma).`
      - Footer: `005` | `Save the post!`
      - Minh họa 2 nút `[link icon] Click here` kèm bảng thuộc tính Figma:
        - Nút 1 (trên): rộng `161`, cao `52` — Figma Inspector: `W 161` (`Hug`), `H 52` (`Hug`)
        - Nút 2 (dưới): rộng `200`, cao `52` — Figma Inspector: `W 200` (`Fixed`), `H 52` (`Fixed`).
    - **Giải thích & Bài học UX/UI**: Với button hoặc chip chứa văn bản thay đổi (đa ngôn ngữ, trạng thái động), ưu tiên dùng chế độ `Hug contents` (`161x52px`) trong Figma Auto Layout để kích thước tự co giãn theo nội dung + padding, chỉ dùng `Fixed` (`200x52px`) khi cần đồng bộ bề rộng cố định theo cột bố cục.

  - **Mục 7 (`06. Grid` — Hệ thống lưới cột và lề màn hình)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - `06.`
      - `Grid`
      - `For easier maintaining of proper spacing values you can define grids. Grid is a system of horizontal and vertical lines used to create a framework for organizing and aligning UI elements.`
      - Footer: `006` | `Save the post!`
      - Nhãn trên khung iPhone (`9:41`): `33`, `47`, `156`, `24`, `812`, `Gutter: 16-Stretch`, `Columns: Count: 8` (hiển thị các cột dọc màu hồng nhạt theo cấu hình Stretch grid).
    - **Thông số kỹ thuật**:
      - Chiều cao màn hình iPhone chuẩn: `812px`
      - Vùng tai thỏ (Notch) & Status bar: rộng `156px`, sâu tai thỏ `33px`, chiều cao toàn vùng Status bar an toàn (safe area top): `47px`
      - Lề ngang màn hình (Side Margin): `24px`
      - Cấu hình Layout Grid: `Columns` (`Count: 8` / 6 dải cột hiển thị trong vùng nội dung) với `Gutter: 16-Stretch` (cột co giãn tự động `Stretch`, khoảng rãnh giữa các cột `16px`).
    - **Giải thích & Bài học UX/UI**: Thiết lập Layout Grid ngay từ đầu với lề `24px` và rãnh `16px` (`Stretch`) giúp mọi thẻ, nút và khối văn bản tự động thẳng hàng dọc xuyên suốt ứng dụng.

---

---

### [Chuyên đề 02.09] UI Design spacing tips — Bí quyết làm chủ khoảng cách (Spacing) chuẩn chỉnh cho ứng dụng iOS

  - **Post ID**: `7694165734909594901`
  - **Views**: `1,708`
  - **Likes / Comments / Saves / Date**: `83` Likes · `0` Comments · `73` Saves · Ngày đăng: `10-8`

- **Nội dung Quy chuẩn Chi tiết**:

  - **Mục 1 (Cover / Trang bìa)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Author: `` / ``
      - Title: `how to quickly master` / **`spacing in UI`**
      - Subtitle: `best practices for iOS ->`
      - Redline badges trên mockup iPhone (`9:41`): `96 px` · `80 px` · `16 px` · `8 px` · `56 px`
      - UI Copy trên màn hình mẫu (`SmartBank`):
        - `What’s your email?`
        - `Enter the email address you’d like to use to sign in to SmartBank.`
        - `[ Email address ]`
        - `Have an account? Log in here.`
        - `By registering, you accept our Terms & Conditions and Privacy Policy. Your data will be securely encrypted with TLS. 🔒`
        - `[ Continue ]`
    - **Giải thích & Bài học UX/UI**: Giới thiệu phương pháp học Spacing hiệu quả nhất: giải phẫu chi tiết từng milimet/pixel khoảng cách theo hệ lưới `8pt Grid` trên một màn hình Onboarding ngân hàng số thực tế (`SmartBank` trên khung chuẩn iOS `375×812px`).

  - **Mục 2 (`02.` — Phần `01. The intro`)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Header: `` / `` | `02.`
      - `01.`
      - **`The intro`**
      - `We’ll break down the spacing on a live example below. Personally, I find it best to learn design while replicating and analyzing designs. Let’s go! 🙌`
      - Khung nét đứt chia màn hình thành các khối container: Khối tiêu đề/mô tả · Khối input + link đăng nhập · Khối điều khoản + nút `Continue` · Thanh gợi ý bàn phím iOS (`“los”` | `iOS` | `lons`).
    - **Giải thích & Bài học UX/UI**: Trước khi đi vào từng con số lẻ, hãy tư duy mọi màn hình UI dưới dạng các **Hộp chứa (Containers / Auto Layout Frames)** xếp chồng theo chiều dọc. Khoảng cách bên trong cùng một hộp (`inner gap`) luôn nhỏ hơn khoảng cách tách biệt giữa các hộp khác nhau (`outer gap`).

  - **Mục 3 (`03.` — Phần `02. The status bar`)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Header: `` / `` | `03.`
      - `02.`
      - **`The status bar`**
      - `We’ll have to leave at least 44px for the status bar. Count down 44 points from the top border and don’t put anything in this area apart from the status bar itself. That’s the no-design zone!`
      - Redline callout: **`44 px`** (vùng tô hồng phủ qua đồng hồ `9:41` và cột sóng/pin).
    - **Thông số kỹ thuật & Quy chuẩn iOS**:
      - **Chiều cao vùng Status Bar tối thiểu**: **`44 px` (`44 pt`)** tính từ mép trên cùng màn hình (trên các đời iPhone có Dynamic Island hiện đại, safe area top có thể lên tới `54–59 pt`, nhưng `44 pt` là mốc nền tảng kinh điển của iPhone tai thỏ `375×812`).
      - Đây là **"No-design zone"** — tuyệt đối không đặt bất kỳ nút bấm hay nội dung giao diện nào đè vào vùng hệ thống này.

  - **Mục 4 (`04.` — Phần `03. The navigation bar`)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Header: `` / `` | `04.`
      - `03.`
      - **`The navigation bar`**
      - `This part usually takes around 56px depending on the content you use. In my example I used 44px to create the tap target for my back button and added 8px space between that and the text below.`
      - Redline callouts trên sơ đồ:
        - Vùng chạm nút Back (`←`): **`44x44 px`**
        - Chiều cao khung Navigation Bar: **`56 px`**
        - Khoảng đệm dưới thanh điều hướng đến khối chữ: **`8 px`**
        - Tổng khoảng cách từ đỉnh màn hình xuống đỉnh khối chữ: **`96 px`**
      - Footer: `swipe next ->`
    - **Thông số kỹ thuật & Công thức cộng dồn**:
      - Vùng bấm nút quay lại (`←`): `44×44 px` (chuẩn Apple HIG tap target).
      - Tổng chiều cao từ mép trên màn hình xuống điểm bắt đầu nội dung chính: `44px (Status bar) + 44px (Nav tap area) + 8px (Gap) = 96px` (hoặc quy chiếu với khung Nav `56px` theo cấu trúc chuẩn).

  - **Mục 5 (`05.` — Phần `04. The text container`)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Header: `` / `` | `05.`
      - `04.`
      - **`The text container`**
      - `For my text I used a 28px font size and left 8 px space between the title and the description. Entire text container takes around 80 px and is placed 96px from the top border.`
      - Redline callouts trên sơ đồ:
        - Khoảng cách phía trên tiêu đề: **`8 px`**
        - Khoảng cách giữa tiêu đề `What’s your email?` và mô tả `Enter the email address you’d like to use to sign in to SmartBank.`: **`8 px`**
        - Tổng chiều cao khối Text Container: **`80 px`**
      - Footer: `swipe next ->`
    - **Thông số kỹ thuật Typography & Spacing**:
      - **Cỡ chữ tiêu đề (`What’s your email?`)**: **`28 px`** (in đậm).
      - **Khoảng cách nội bộ giữa Tiêu đề và Mô tả phụ (`Title -> Description gap`)**: **`8 px`** — giữ hai thành phần gắn kết chặt thành một khối ngữ nghĩa.
      - **Tổng chiều cao khối Text Container**: **`~80 px`**, bắt đầu tại tọa độ **`Y = 96 px`** tính từ đỉnh màn hình.

  - **Mục 6 (`06.` — Phần `05. The input field`)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Header: `` / `` | `06.`
      - `05.`
      - **`The input field`**
      - `I left 24px space between the text container and the input field to have enough breathing room. The input field alone has dimensions of 343x56px which leaves around 16px margins on both sides.`
      - Redline callouts trên sơ đồ:
        - Khoảng cách từ đáy Text Container xuống đỉnh ô `Email address`: **`24 px`**
        - Chiều cao ô Input: **`56 px`**
        - Chiều rộng ô Input: **`343 px`**
        - Khoảng cách từ đáy ô Input xuống dòng `Have an account? Log in here.`: **`16 px`**
      - Footer: `swipe next ->`
    - **Thông số kỹ thuật & Công thức**:
      - **Khoảng cách giữa khối Tiêu đề và Ô nhập liệu**: **`24 px`** (`3 × 8px`) — đủ rộng để tách bạch phần đọc hướng dẫn và phần thao tác nhập liệu.
      - **Kích thước ô Input**: **`343 × 56 px`** (trên màn hình `375px`, chừa lề trái/phải chuẩn `16px`: `375 - 16×2 = 343px`; chiều cao `56px` rộng rãi, sang trọng và dễ chạm).
      - **Khoảng cách từ ô Input xuống link phụ (`Have an account? Log in here.`)**: **`16 px`** (`2 × 8px`).

  - **Mục 7 (`07.` — Phần `06. Acceptance text & button`)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Header: `` / `` | `07.`
      - `06.`
      - **`Acceptance text & button`**
      - `I left 24px between the acceptance text and the button to make it clear that the text is related to the button. I also added 16px of space between the button and the keyboard.`
      - Redline callouts trên sơ đồ:
        - Khoảng trắng linh hoạt từ dòng `Have an account? Log in here.` xuống dòng điều khoản `By registering, you accept...`: **`80px`**
        - Khoảng cách từ dòng điều khoản xuống nút `Continue`: **`24 px`**
        - Chiều cao nút `Continue`: **`56 px`**
        - Chiều rộng nút `Continue`: **`343 px`**
        - Khoảng đệm từ đáy nút `Continue` đến đỉnh thanh gợi ý bàn phím iOS: **`16 px`**
      - Footer: `swipe next ->`
    - **Giải thích & Thông số kỹ thuật**:
      - Khoảng trắng lớn **`80 px`** ở giữa màn hình tách rời hoàn toàn cụm nhập liệu phía trên và cụm xác nhận hành động ở đáy màn hình.
      - Đặt dòng điều khoản pháp lý (`By registering, you accept our Terms & Conditions...`) cách nút `Continue` **`24 px`** giúp người dùng liên kết trực quan rằng hành động bấm `Continue` đồng nghĩa với việc chấp thuận điều khoản.
      - Nút `Continue` đồng bộ kích thước **`343 × 56 px`** với ô Input ở trên và luôn giữ khoảng đệm an toàn **`16 px`** ngay phía trên bàn phím ảo khi bàn phím bật lên.

  - **Mục 8 (`08.` — Phần `07. iOS Keyboard`)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Header: `` / `` | `08.`
      - `07.`
      - **`iOS Keyboard`**
      - `To create my keyboard I used a pre-made component from the iOS UI Kit. Only thing you have to remember is to resize it to fit your frame ane leave around 34px of space for the home indicator.`
      - Redline callouts trên sơ đồ bàn phím QWERTY:
        - Chiều rộng toàn khung bàn phím: **`375 px`**
        - Vùng đệm đáy cho thanh Home Indicator: **`34 px`**
      - Footer: `swipe next ->`
    - **Thông số kỹ thuật chuẩn iOS**:
      - Luôn sử dụng component bàn phím chuẩn từ **Apple iOS UI Kit** chính thức, co giãn khớp chiều ngang khung thiết kế (**`375 px`**).
      - **Bottom Safe Area (Home Indicator)**: Chừa chính xác **`34 px` (`34 pt`)** ở cạnh đáy màn hình cho thanh gạch ngang điều hướng vuốt về màn hình chính của iOS.

  - **Mục 9 (`09.` — Phần `08. How to practice` — mục minh họa cuối)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Header: `` / `` | `09.`
      - `08.`
      - **`How to practice`**
      - `The best way to learn spacing is by replicating how other apps are designed, taking note of all the values, and analyzing everything by yourself. Now, get to work and learn a new skill!`
      - Nhãn dưới 2 Artboard Figma: `1.2.2a - Email 1-2` | `1.2.2a - Email 1-2 - Practice`
      - Footer: `swipe next ->`
    - **Giải thích & Bài học thực hành**: Chụp màn hình các ứng dụng hàng đầu (Fintech, Revolut, Airbnb, Wise...), đưa vào Figma, kẻ các đường thước gióng (`Rulers / Guides`) và bật hệ lưới cột (`4-column Layout Grid` màu xanh với margin `16px`) để tự tay đồ lại (`replicate`) và ghi chép quy luật bội số của `8` (`8px, 16px, 24px, 56px, 80px, 96px`).

---

---

### [Chuyên đề 02.10] Stop adding containers to your UI Designs — Ngừng Lạm Dụng Khung Hộp (Containers): Dùng Khoảng Trắng Để Phân Nhóm Giao Diện


- **Nội dung Quy chuẩn Chi tiết**:

  - **Mục 1 (`1/6` — Cover)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Header: `` · `1/6`
      - Badge đen: `UI DESIGN TIP`
      - Tiêu đề lớn: `Stop adding containers to your UI` (`containers` màu xanh dương `#0088FF`-style)
      - Phụ đề: `Use white space instead. Here’s how.`
      - Chân trang: `Swipe →`

  - **Mục 2 (`2/6` — Bước 01: Nhận diện lỗi "Hộp chồng trong hộp" / Boxes everywhere)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Header: `` · `2/6`
      - Nhãn mục: `01 · The mistake`
      - Tiêu đề: `Boxes everywhere`
      - Giải thích: `Many designers put every item inside a box. Too many boxes make the screen feel heavy and hard to scan.`
      - Nội dung thẻ Profile mẫu: Avatar `AR` · `Arjun Rao` · `Product Designer · Hyderabad` · `48 Projects` | `12K Followers` | `320 Likes` · nút đen `Follow` · nút xám `Message`.
      - Thanh kết luận đen bên dưới: `Problem: Boxes fight for attention` · badge xanh `AVOID`
      - Chân trang: `UI tip · Nov 2026` · `Swipe →`
    - **Phân tích trực quan**: Bên trong 1 chiếc thẻ Profile nhỏ, người thiết kế lại lồng thêm **6 chiếc hộp viền xám con** (`cards-inside-cards`): 1 hộp bọc avatar `AR`, 1 hộp bọc tên + chức danh, 3 hộp riêng lẻ bọc từng con số thống kê (`48`, `12K`, `320`) và 1 hộp bọc cụm 2 nút bấm. Hàng chục đường kẻ ngang dọc tranh giành sự chú ý của mắt làm giao diện cực kỳ nặng nề.

  - **Mục 3 (`3/6` — Bước 02: Gỡ bỏ hộp thừa, dùng bố cục nội dung tự nhiên)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Header: `` · `3/6`
      - Nhãn mục: `02 · The fix`
      - Tiêu đề: `Use content layouts`
      - Giải thích: `Remove the extra boxes. Let the content and the spacing create the structure.`
      - Thanh kết luận đen bên dưới: `Fix: Fewer boxes, more breathing room` · badge xanh `DO THIS`
      - Chân trang: `UI tip · Nov 2026` · `Swipe →`
    - **Phân tích trực quan**: Toàn bộ 6 khung viền con bên trong thẻ `Arjun Rao` được xóa sạch, chỉ giữ lại duy nhất khung nền trắng ngoài cùng của thẻ. Ngay lập tức, avatar xanh `AR`, tên đậm `Arjun Rao`, 3 cột chỉ số và nút đen `Follow` tự tạo nên cấu trúc thị giác thoáng đãng mà không mất đi bất kỳ thông tin nào.

  - **Mục 4 (`4/6` — Bước 03: Phân nhóm bằng khoảng cách theo Định luật Gần kề)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Header: `` · `4/6`
      - Nhãn mục: `03 · Group with space`
      - Tiêu đề: `Space makes groups`
      - Giải thích: `Keep related items close. Add more space between groups. No borders needed.`
      - Thanh kết luận đen bên dưới: `Rule: Close = related. Far = separate` · badge xanh `SPACING`
      - Chân trang: `UI tip · Nov 2026` · `Swipe →`
    - **Thông số kỹ thuật Redline trên mẫu thiết kế (100% đầy đủ)**:
      - Khoảng cách dọc giữa Avatar `AR` và cụm định danh (`Arjun Rao` / `Product Designer · Hyderabad`): **`16px`** (khoảng cách gần = nhóm thông tin có quan hệ mật thiết).
      - Khoảng cách dọc giữa cụm định danh và hàng 3 chỉ số (`48 Projects` · `12K Followers` · `320 Likes`): **`40px`** (khoảng cách xa gấp `2.5×` = tách sang nhóm thông tin mới mà không cần kẻ vạch ngăn).
      - Khoảng cách dọc giữa hàng 3 chỉ số và hàng nút hành động (`Follow` · `Message`): **`40px`** (tách biệt rõ vùng đọc dữ liệu và vùng tương tác).

  - **Mục 5 (`5/6` — Bước 04: Chỉ thêm 1 lớp nền phụ duy nhất cho điểm nhấn quan trọng nhất)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Header: `` · `5/6`
      - Nhãn mục: `04 · Add emphasis`
      - Tiêu đề: `Surfaces for focus`
      - Giải thích: `Once groups are clear, add a surface only to the one thing that matters most.`
      - Thanh kết luận đen bên dưới: `Rule: One surface, one focus` · badge xanh `HIERARCHY`
      - Chân trang: `UI tip · Nov 2026` · `Swipe →`
    - **Phân tích trực quan & Quy tắc thực chiến**: Sau khi bố cục bằng khoảng trắng đã rõ ràng, tác giả chỉ đặt **duy nhất 1 dải nền xám nhạt bo góc không viền (`soft fill surface`)** ôm gọn hàng 3 chỉ số (`48 Projects | 12K Followers | 320 Likes`). Quy tắc **"One surface, one focus"** giúp tôn bật khối thống kê xã hội mà vẫn giữ trọn sự thanh lịch cho toàn bộ thẻ.

---

---

### [Chuyên đề 02.11] Tips for Images in UI Design — 5 Mẹo Bố Cục Hình Ảnh Đỉnh Cao Trong Thiết Kế UI

  - **Post ID**: `7691555084819336469`

- **Nội dung Quy chuẩn Chi tiết**:

  - **Mục 1 (Cover — `idx=0`)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Đầu trang: `UX Design Resources` · `01` · `Swipe ←`
      - Tiêu đề chính: `5 Tips To Help You In` / `UI Design`
      - Phụ đề: `master in images ui design`
      - Badge tác giả: ``
      - Minh họa: Ba tấm thẻ biểu tượng bức ảnh 3D màu xanh dương xếp xòe trên mặt lưới trắng.

  - **Mục 2 (`idx=1`) — Mẹo 1: Làm nổi bật hình ảnh chủ đạo (Make Images Stand Out)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Tiêu đề: `Make Images Stand Out`
      - Phụ đề: `With multiple images on a screen, make some to lead the pack.`
    - **Phân tích trực quan (`✕` vs `✓`)**:
      - **Bên trái (`✕` đỏ)**: Xếp 6 bức ảnh vào lưới 2 cột × 3 hàng với kích thước bằng chằn chặn nhau — tạo cảm giác đều đều nhàm chán, mắt không biết nên nhìn vào bức ảnh nào trước.
      - **Bên phải (`✓` xanh lá)**: Phá vỡ sự đồng đều bằng phân cấp kích thước (`Focal Point Hierarchy`): Hàng 1 là 1 ảnh lớn trải rộng toàn chiều ngang (`100% width` dẫn đầu), Hàng 2 chia đôi 2 ảnh vừa (`50% - 50%`), Hàng 3 lại là 1 ảnh lớn toàn chiều ngang — tạo nhịp điệu thị giác cuốn hút và tôn vinh ảnh quan trọng nhất.

  - **Mục 3 (`idx=2`) — Mẹo 2: Tạo nhịp điệu năng động cho bố cục lưới ảnh (Add Dynamic To The Layout)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Tiêu đề: `Add Dynamic To The Layout`
      - Phụ đề: `Employ multiple columns and image sizes to make scrolling more fun and interactive.`
    - **Phân tích trực quan (`✕` vs `✓`)**:
      - **Bên trái (`✕` đỏ)**: Lưới 3 cột × 4 hàng gồm 12 ô ảnh nhỏ bằng nhau tăm tắp, gây mỏi mắt (`grid fatigue`) khi cuộn trang danh mục hoặc thư viện ảnh.
      - **Bên phải (`✓` xanh lá)**: Chuyển sang **Bố cục Bento bất đối xứng đảo chiều**: Nửa trên xếp 2 ảnh nhỏ chồng dọc bên trái (`1/3` chiều rộng) đi cặp với 1 ảnh vuông lớn bên phải (`2/3` chiều rộng); nửa dưới đảo ngược lại — 1 ảnh vuông lớn bên trái (`2/3`) đi cặp với 2 ảnh nhỏ chồng dọc bên phải (`1/3`). Trải nghiệm cuộn trang trở nên sinh động, thú vị hơn hẳn mà vẫn giữ khít khung lưới ngoài.

  - **Mục 4 (`idx=3`) — Mẹo 3: Bao chữ quanh ảnh một cách thông minh (Use Text Wrapping Smartly)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Tiêu đề: `Use Text Wrapping Smartly`
      - Phụ đề: `Avoid interrupting the reading flow. Align images inside a paragraph to the top or right.`
    - **Phân tích trực quan (`✕` vs `✓`)**:
      - **Bên trái (`✕` đỏ)**: Chèn một khung ảnh vuông nằm lơ lửng ở **bên trái giữa đoạn văn**, đẩy 7 dòng chữ bên cạnh bị thụt lề sang nửa phải rồi các dòng cuối lại giật ngược về mép trái ban đầu. Điều này phá vỡ **đường neo mắt bên trái (`left reading axis`)**, khiến người đọc liên tục bị vấp dòng.
      - **Bên phải (`✓` xanh lá)**: Đặt ảnh trải rộng gọn gàng ở phía trên đoạn văn (hoặc đẩy sang mép phải nếu cần wrap chữ) sao cho toàn bộ lề trái của tiêu đề và các dòng văn bản bên dưới luôn giữ thẳng tắp trên một trục dọc duy nhất, bảo toàn nhịp đọc mượt mà.

  - **Mục 5 (`idx=4`) — Mẹo 4: Tách hẳn hình ảnh và văn bản thành các cột riêng biệt (Split Images Into Columns)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Tiêu đề: `Split Images Into Columns`
      - Phụ đề: `Instead of wrapping text, sometimes it's a good idea to split the view into separate columns.`
    - **Phân tích trực quan (`✕` vs `✓`)**:
      - **Bên trái (`✕` đỏ)**: Để chữ bao quanh ảnh theo hình chữ L (nửa trên cột chữ hẹp sát bên phải ảnh, nửa dưới chữ tràn rộng ra cả trang dưới đáy ảnh) tạo ra độ dài dòng (`line length` / `measure`) lúc ngắn lúc dài rất thiếu chuyên nghiệp.
      - **Bên phải (`✓` xanh lá)**: Chia khung nhìn thành **2 cột độc lập rõ ràng**: cột trái dành trọn cho tiêu đề và khối văn bản có độ rộng dòng đồng nhất từ trên xuống dưới; cột phải dành trọn cho bức ảnh dọc cao kịch khung (`full-height column image`). Bố cục vừa cân đối, hiện đại, vừa cực kỳ dễ responsive khi thu về mobile.

  - **Mục 6 (`idx=5` — mục minh họa cuối) — Mẹo 5: Đưa hình ảnh tràn ra ngoài lề khung bố cục chuẩn (Put Images Outside The Layout)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Tiêu đề: `Put Images Outside The Layout`
      - Phụ đề: `Use this trick to employ a more immersive feel for your page or article.`
    - **Phân tích trực quan (Cả 2 phương án đều mang dấu `✓` xanh lá khuyến nghị)**:
      - **Phương án 1 — Trái (`✓`)**: Văn bản bài viết bên trên giữ trong lề chuẩn hẹp dễ đọc, còn bức ảnh bên dưới mở rộng sát mép khung (`wide/full-bleed container break`) tạo điểm nhấn thị giác đắm chìm.
      - **Phương án 2 — Phải (`✓`)**: Đặt dải ảnh ngang ở đầu bài trong đó bức ảnh kế tiếp **tràn lấp ló ra sát/ngoài mép phải khung nhìn (`off-canvas horizontal bleed / peek carousel`)** phía trên phần tiêu đề và nội dung chữ. Kỹ thuật này vừa phá bỏ cảm giác đóng hộp cứng nhắc, vừa tạo tín hiệu thị giác (`affordance`) mời gọi người dùng vuốt ngang xem tiếp bộ ảnh.

---

---

### [Chuyên đề 02.12] 7 Hero sections to inspire for your next UI Designs — Tuyển Tập Thiết Kế Hero Section Hiện Đại & Ấn Tượng Đáng Lưu Lại Tham Khảo

  - **Views**: 13.7K
  - **Likes / Comments / Saves / Date**: 694 Likes · 1 Comment · 810 Saves · 10-25
  - **Original Creator**: `` · ``
  - **Total mục minh họa**: 8 mục minh họa (Cover + 6 Hero Showcases chi tiết; lưới trang bìa còn hé lộ thêm mẫu Real Estate `Find your Home` & Travel `EGYPT`)

- **Nội dung Quy chuẩn Chi tiết**:

  - **Mục 1 (Tổng quan chuyên đề)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Subtitle: `7 Stylish & Modern`
      - Main title: `Header Worth Saving`
      - Grid preview text visible on thumbnails: `...ining the Future Crypto World`, `Fuel Your Growth With Bold Marketing` (`99%`, `Decided Quality`), `Smart Solutions Shipping`, `Find your Home`, `EGYPT` (`20K+`, `2K+`, `5K+`).
    - **Giải thích**: Trang bìa tổng hợp các mẫu thiết kế Web Hero / Header đa lĩnh vực từ Logistics, Kiến trúc, SaaS Marketing, AI Agency, Crypto Web3 đến EdTech.

  - **Mục 2 (`ShipX` — Logistics & Freight Hero)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Showcase title: `ShipX`
      - Hero UI copy: Logo `ShipX` · Nav: `Home · About · Solutions · Blog` · Top-right CTA: `Get Started ↗` · Eyebrow: `Smart Shipping` · Headline: `Smart Solutions for Shipping` · Dual CTAs: `Contact us →` (purple pill) & `Play video ▷` (frosted glass pill) · Bottom floating cards: `Logistics Intelligence` + route preview card.
      - Footer: `` · `` · `Swipe`
    - **Phân tích bố cục & Kỹ thuật UI**:
      - Sử dụng ảnh chụp toàn cảnh xe đầu kéo chạy giữa núi non sương mù tông xanh xám điện ảnh (cinematic full-bleed photography), tiêu đề căn giữa phía trên chủ thể xe tải, kết hợp 2 thẻ kính mờ (`Glassmorphism`) ở hai góc dưới để hiển thị dữ liệu thông minh mà không che khuất chủ thể chính.

  - **Mục 3 (`Skyline` — Modern Architecture & Real Estate Hero)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Showcase title: `Skyline`
      - Hero UI copy: Logo `Skyline` · Nav: `Home · About us · Listing ⌄ · Agents` · Top-right button: `Contact us` · Headline: `Expanding` (sans-serif) / `Horizons` (italic serif) · CTA pill: `Find a house`.
      - Footer: `` · `` · `Swipe`
    - **Phân tích bố cục & Kỹ thuật UI**:
      - Phối hợp cặp font tương phản (**Geometric Sans-serif** đứng + **Editorial Italic Serif** nghiêng) đặt lệch trái trên nền ảnh biệt thự kính hiện đại lúc chạng vạng ấm áp, điểm xuyết huy hiệu cuộn trang hình tròn xoay quanh mũi tên chỉ xuống ở góc phải dưới tạo chất sang trọng, trầm tĩnh.

  - **Mục 4 (`Triloe` — B2B Marketing Agency Bento Hero)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Showcase title: `Triloe`
      - Hero UI copy: Logo `Triloe` · Nav: `Home •` (blue pill) · `About · Service · Testimonial · Pricing · Careers` · Top-right button: `Contact us ↗` · Eyebrow: `Smart Marketing` · Headline: `Fuel Your Growth With Bold Marketing` · Primary button: `Get Started Free →` · Right Bento widgets: `1.8M Total Users` (avatar group), `99%` dark bar-chart widget, `Decided Quality` floating white card.
      - Footer: `` · `` · `Swipe`
    - **Phân tích bố cục & Kỹ thuật UI**:
      - Bố cục chia 2 cột bất đối xứng kinh điển cho SaaS/Agency trên nền sáng sạch: cột trái chứa thông điệp giá trị (Value Proposition) và nút `Get Started Free →` xanh cobalt rực rỡ; cột phải ghép tổ hợp **Bento Collage** gồm ảnh nhân sự thực tế, thẻ số liệu đen `99%` và bằng chứng xã hội `1.8M Total Users` giúp tăng độ tin cậy tức thì.

  - **Mục 5 (`Pixel Bloom` — Dark Mode AI Agency Hero)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Showcase title: `Pixel Bloom`
      - Hero UI copy: Logo `✦ Pixel Bloom` · Floating white pill navbar: `Home · Services ⌄ · Our Solution · About Us` · Eyebrow pill: `✦ Your Vision, Our AI` · Inline-image headline: `Seamlessly embed [pill image] AI models [pill image] into your processes [pill image] for unmatched efficiency. [pill icon]` · Dual white CTAs: `Schedule a Meet` & `Discover Services`.
      - Footer: `` · `` · `Swipe`
    - **Phân tích bố cục & Kỹ thuật UI**:
      - Ứng dụng xu hướng **Inline Pill Micro-Images Typography** (chèn các viên thuốc chứa hình ảnh minh họa nhỏ nằm xen kẽ ngay giữa dòng tiêu đề lớn) trên nền đen kẻ lưới kỹ thuật mờ (subtle dark dot/line grid) kèm thanh điều hướng viên thuốc trắng nổi bật, rất hợp cho sản phẩm AI, DevTools và Creative Tech.

  - **Mục 6 (`Chainex` — Web3 & Crypto Fintech Hero)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Showcase title: `Chainex`
      - Hero UI copy: Logo `H Chainex` · Centered capsule nav: `Explore` (green active pill) · `Prices · Why Chainex · Earn · Support` · Auth buttons: `Login` / `Sign up` · Metallic gradient headline: `Re-defining the Future of Crypto World` · CTAs: `Sign up →` (emerald green) & `How it works ▷` · Interactive node diagram connecting token icons (`₿`, `Ξ`, `₮`...) & live price cards into a glowing green `H` core.
      - Footer: `` · `` · `Swipe`
    - **Phân tích bố cục & Kỹ thuật UI**:
      - Phá cách khỏi màu tối quen thuộc của Web3 bằng nền trắng ánh xanh ngọc lục bảo (`Emerald Glow`) sạch sẽ, minh bạch; sơ đồ mạch kết nối (node network diagram) ở nửa dưới trực quan hóa ngay cơ chế gom thanh khoản đa chuỗi của nền tảng.

  - **Mục 7 (`Sparkly` — EdTech & Online Learning Hero)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Showcase title: `Sparkly`
      - Hero UI copy: Logo `Sparkly` · Nav: `Home · About us · Courses ⌄ · Mentors · Blogs · Contact us` · Button: `Register now` (purple) · Headline: `Enhance Your Knowledge and Achieve Your Goals` (gạch chân bút dạ vàng dưới chữ `Knowledge`) · Social proof: 3 avatars + `★★★★★ From 2.5K Reviews` · CTA: `Explore courses` (purple pill) · Bottom row: 3 thẻ ảnh nhóm học viên thực tế.
      - Footer: `Follow  for more`
    - **Phân tích bố cục & Kỹ thuật UI**:
      - Bố cục đối xứng căn giữa (centered symmetry) tối ưu tỷ lệ chuyển đổi cho EdTech: đặt ngay cụm **Social Proof (`From 2.5K Reviews` + 5 sao vàng)** nằm kẹp giữa tiêu đề và nút CTA `Explore courses` để xóa bỏ rào cản nghi ngờ trước khi người dùng nhấp chuột, củng cố thêm bằng 3 bức ảnh học tập giàu năng lượng con người bên dưới.

  - **Mục 8 (Ghi chú tổng kết chuỗi 8 chấm trượt)**:
    - Chuỗi 8 vị trí trượt của chuyên đề khép lại toàn bộ 6 màn hình chi tiết (`ShipX`, `Skyline`, `Triloe`, `Pixel Bloom`, `Chainex`, `Sparkly` — kèm dòng kết `Follow  for more` của tác giả gốc `` / ``).

---

---

### [Chuyên đề 02.13] Hero sections for UI Designers — 8 Mẫu Thiết kế Hero Section Đột phá cho Website Đa Lĩnh vực


#### Nội dung Quy chuẩn Chi tiết

- **Mục 1 (Tổng quan chuyên đề)**:
  - **Quy tắc & Nhãn chuẩn (English Spec)**:
    - Title: `Hero Section` / `UI Explorations`
    - Stacked UI previews: `Atelier Nō` (`START A PROJECT`) · `MENTIVA` (`GET STARTED`) · `SYRO` (`PUSH YOUR GAME` · `BUILT FOR THE PLAYERS WHO PUSH FURTHER` · `EXPLORE NEW ARRIVALS` · `CART (2)`)
    - Footer: `` (`CEO, `) | `SWAP TO SEE MORE →`
  - **Giải thích & Bài học UX/UI**: Bộ sưu tập 8 hướng tiếp cận thị giác (UI explorations) cho phần đầu trang (Hero Section) trải dài từ thương mại điện tử xa xỉ, y tế thẩm mỹ, nội thất, thể thao, AI SaaS đến du lịch mạo hiểm và sức khỏe tinh thần.

- **Mục 2 (`2/10 →` — `AVRÉ`: Luxury Fashion E-commerce Website)**:
  - **Quy tắc & Nhãn chuẩn (English Spec)**:
    - Header: `AVRÉ` — `Luxury Fashion E-commerce Website`
    - Mockup UI:
      - Navbar: `AVRÉ` · `NEW ARRIVALS` · `SHOP` · `COLLECTIONS` · `CART (0)`
      - Eyebrow: `FINE JEWELRY`
      - Headline: `Timeless Beauty For Every Chapter`
      - Circular CTA: `↗ EXPLORE COLLECTION`
      - Social proof góc dưới trái: `500+` / `EXQUISITE DESIGNS`
      - Product detail góc dưới phải: `DISCOVER EXQUISITE JEWELRY DESIGNED TO CELEBRATE LIFE'S MOST MEANINGFUL MOMENTS.`
    - Footer: `` (`CEO, `) | `2/10 →`
  - **Phân tích thiết kế**: Sử dụng nền tím mận trầm (deep plum) kết hợp viền vàng champagne sang trọng, font chữ Serif thanh mảnh có độ tương phản nét cao, khung vòm mảnh (arch line) ôm lấy chân dung người mẫu đeo trang sức và nút CTA hình tròn màu vàng đồng đặt ngay cạnh điểm nhìn chính.

- **Mục 3 (`3/10 →` — `Ren Med Spa`: Weight Loss Service Page)**:
  - **Quy tắc & Nhãn chuẩn (English Spec)**:
    - Header: `Ren Med Spa` — `Weight Loss Service Page`
    - Mockup UI (Desktop & Mobile responsive):
      - Navbar: `Ren.` · `Book a Visit`
      - Hero Headline: `Lose Weight. Gain Control. Feel Like Yourself Again.`
      - Hero CTA: `Book Online Consultation →`
      - Section bên dưới: `Treatment Menu` — 3 thẻ dịch vụ: `Provider Consultation`, `Compounded Semaglutide`, `Compounded Tirzepatide` (bản mobile hiển thị giá `$49.00` + nút `Book Consult →`).
    - Footer: `` (`CEO, `) | `3/10 →`
  - **Phân tích thiết kế**: Kết hợp hình ảnh truyền cảm hứng mạnh mẽ (người phụ nữ đeo găng tay boxing trắng biểu trưng cho sự chủ động kiểm soát sức khỏe) trên nền hồng đất ấm áp với nút CTA tím nổi bật, đồng thời lộ diện ngay phần `Treatment Menu` ngay dưới đường gấp (fold) để dẫn dắt chuyển đổi trực tiếp sang đặt lịch khám.

- **Mục 4 (`4/10 →` — `Atelier Nō`: Interior Design Agency Website)**:
  - **Quy tắc & Nhãn chuẩn (English Spec)**:
    - Header: `Atelier Nō` — `Interior Design Agency Website`
    - Mockup UI:
      - Navbar: `Atelier Nō` · `WORK` · `EXPERTISE` · `APPROACH` · `START A PROJECT`
      - Intro copy trái: `We create thoughtful interiors where beauty, function, and atmosphere come together—transforming everyday spaces into places that feel uniquely yours.`
      - Editorial Headline: `A Better Way to Experience Space`
      - Sub-copy trái: `We Create Spaces That Feel Effortless` · Rating badge: `★★★★★ 4.9/5`
      - Card góc dưới phải: `An Expert Behind Every Detail` · Button: `GET DESIGN ADVICE`
    - Footer: `` (`CEO, `) | `4/10 →`
  - **Phân tích thiết kế**: Bố cục tạp chí kiến trúc bất đối xứng (editorial asymmetric layout) trên nền kem ấm, cho phép chữ Serif nâu đất cỡ lớn đè nhẹ lên mép ảnh không gian nội thất ngập nắng, kết hợp bằng chứng xã hội (`4.9/5`) và thẻ tư vấn chuyên gia ở góc phải để cân bằng trọng lượng thị giác.

- **Mục 5 (`5/10 →` — `Syro`: Tennis Sports E-commerce Website)**:
  - **Quy tắc & Nhãn chuẩn (English Spec)**:
    - Header: `Syro` — `Tennis Sports E-commerce Website`
    - Mockup UI:
      - Navbar: `SYRO` · `NEW ARRIVALS` · `APPAREL` · `ACCESSORIES` · `CART (2)`
      - Left tag: `PUSH YOUR GAME`
      - Headline: `BUILT FOR THE PLAYERS WHO PUSH FURTHER`
      - CTA Button: `EXPLORE NEW ARRIVALS`
      - Bottom row: `SPONSER` *(nguyên văn)* `HEAD` · `ACCESSORIES — THE ESSENTIALS THAT COMPLETE YOUR GAME` · Product card (`SPEED TOUR TENNIS RACQUET` · `$269.00` · `ADD TO CART`) · `FRESH GEAR NEW ENERGY` (`Discover the latest equipment, apparel, and accessories built for the modern athlete.`)
    - Footer: `` (`CEO, `) | `5/10 →`
  - **Phân tích thiết kế**: Tông xanh bầu trời rực rỡ tương phản mạnh với quả bóng tennis vàng neon và typography không chân in hoa dày bản (condensed bold sans-serif), lồng ghép thẻ mua nhanh sản phẩm chủ lực (`$269.00`) ngay tại đáy Hero để rút ngắn phễu mua hàng.

- **Mục 6 (`6/10 →` — `Automind`: AI Automation Website Design for Businesses)**:
  - **Quy tắc & Nhãn chuẩn (English Spec)**:
    - Header: `Automind` — `AI Automation Website Design for Businesses`
    - Mockup UI:
      - Navbar: `Automind` · `HOME` · `SOLUTIONS` · `PLATFORM` · `PRICING` · `INSIGHTS` · `GET STARTED`
      - Headline: `Automation that scales with your business`
      - Supporting text: `Streamline operations, reduce manual workload, and accelerate growth with intelligent AI-powered workflows.`
      - Bento Grid Cards:
        - `AUTOMATED TASKS`: `18,420` (biểu đồ cột với cột điểm nhấn màu cam)
        - Mascot robot 3D nền đen ở trung tâm + thẻ vi xử lý AI phát sáng góc dưới trái
        - `PROCESS EFFICIENCY`: `+143%`
        - `EXECUTION MODE`: `AI Agents 81%` | `Human-Assisted 19%`
        - `RESOLUTION GROWTH`: `+65.5%`
        - `AUTOMATION COVERAGE`: `+312%`
    - Footer: `` (`CEO, `) | `6/10 →`
  - **Phân tích thiết kế**: Thay vì dùng ảnh minh họa trừu tượng mơ hồ cho sản phẩm B2B AI, Hero sử dụng **Bento Grid** nền kem sáng kết hợp điểm nhấn màu cam cháy và 2 ô nền đen chứa vật thể 3D, trưng bày trực diện các con số ROI định lượng (`18,420`, `+143%`, `81%`, `+65.5%`, `+312%`) tạo độ tin cậy tức thì cho doanh nghiệp.

- **Mục 7 (`7/10 →` — `Lumière`: Luxury Perfume eCommerce Website Design)**:
  - **Quy tắc & Nhãn chuẩn (English Spec)**:
    - Header: `Lumière` — `Luxury Perfume eCommerce Website Design`
    - Mockup UI:
      - Navbar: `Lumière` · `COLLECTIONS` · `NEW ARRIVALS` · `BEST SELLERS` · `CART (0)`
      - Headline: `Wear a Fragrance That Becomes Your Signature`
      - Right copy & CTA: `Discover luxury perfumes crafted with rare ingredients, timeless elegance, and unforgettable character.` · Button: `SHOP NOW`
      - Bottom fragrance notes: `Amber` — `Woody` — `Floral`
    - Footer: `` (`CEO, `) | `7/10 →`
  - **Phân tích thiết kế**: Khai thác ánh sáng ngược màu hổ phách (warm amber backlighting) xuyên qua chai nước hoa thủy tinh đặt trên phiến đá tự nhiên làm tâm điểm thị giác, đi kèm thanh phân loại tầng hương (`Amber`, `Woody`, `Floral`) kèm ảnh cảm xúc ở hai góc dưới.

- **Mục 8 (`8/10 →` — `WayWild`: Adventure Travel Website)**:
  - **Quy tắc & Nhãn chuẩn (English Spec)**:
    - Header: `WayWild` — `Adventure Travel Website`
    - Mockup UI:
      - Navbar: `WayWild` · `ADVENTURES` · `WILDLIFE` · `EXPERIENCES` · `DISCOVER TRIPS`
      - Video trigger trái: `▶ YOUR JOURNEY, THOUGHTFULLY PLANNED`
      - Rating phải: `4.8/5★` / `AVERAGE RATING`
      - Glassmorphism circular CTA: `↗ EXPLORE ADVENTURES`
      - Bottom tags & Headline: `MOUNTAIN TREKS` · `WILD CAMPING` · `EXPLORE WITHOUT LIMITS`
    - Footer: `` (`CEO, `) | `8/10 →`
  - **Phân tích thiết kế**: Đặt tiêu đề chính `EXPLORE WITHOUT LIMITS` xuống nửa dưới trên nền sườn núi tối sẫm để nhường toàn bộ không gian nửa trên cho hình ảnh người leo núi tuyết hùng vĩ, kết hợp nút tròn kính mờ (`Background Blur` / glassmorphism) hài hòa với sương tuyết.

- **Mục 9 (`9/10 →` — `Mentiva`: Modern Mental Health Experience)**:
  - **Quy tắc & Nhãn chuẩn (English Spec)**:
    - Header: `Mentiva` — `Modern Mental Health Experience`
    - Mockup UI:
      - Navbar: `MENTIVA` · `THERAPY` · `SELF-CARE` · `RESOURCES` · `GET STARTED`
      - Headline: `MAKE SPACE FOR A HEALTHIER MIND`
      - Right stat card: `People feel better with our support` · `92%` `of members report improved well-being`
      - Center circular CTA: `↗ START YOUR JOURNEY`
      - Bottom left: `OUR MISSION` — `We make mental health support accessible, personalized and effective for a healthier, happier you.`
      - Bottom right: `REAL PEOPLE. REAL JOURNEYS. MEANINGFUL PROGRESS.`
    - Footer: `` (`CEO, `) | `9/10 →`
  - **Phân tích thiết kế**: Phối dải chuyển sắc xanh dịu pha tím lavender (calming aura gradient) cùng chân dung nhắm mắt thư thái ở trung tâm để truyền tải sự bình yên, đồng thời củng cố niềm tin bằng thẻ thống kê nổi `92%` ngay ngang tầm mắt.

---

---

