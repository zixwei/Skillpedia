# Học Phần 05: Giải Phẫu Thành Phần Cốt Lõi — Buttons, Vùng Chạm, Segmented Control, Icons & Cards

> [!NOTE]
> **Trọng tâm Học phần 05**: Đi sâu vào giải phẫu kỹ thuật từng thành phần UI nền tảng nhất của Design System: cấu trúc và kích thước chuẩn của Button (S/M/L, padding ngang-dọc, bo góc, phân cấp Primary/Secondary/Tertiary/Ghost/FAB, đủ 6 trạng thái tương tác và vị trí đặt nút), quy chuẩn vùng chạm cảm ứng (`44x44px` / `48px` và Thumb Zone), cấu trúc Segmented Control 5 kích cỡ, 6 quy tắc đồng bộ hệ thống Icon, và cách thiết kế Card thoát mác nghiệp dư.

| Mã Chuyên Đề | Chủ Đề & Quy Chuẩn Thiết Kế |
|:---:|---|
| `05.01` | Stop These buttons Mistakes in UI Design — Ngừng Ngay 5 Lỗi Thiết Kế Nút Bấm (Buttons) Phổ Biến Trong UI |
| `05.02` | Buttons Tips in UI Design — 6 Nguyên Tắc Thiết Kế Nút Bấm Chuyên Nghiệp (Your Buttons Look Junior — Junior vs Senior) |
| `05.03` | Buttons Guide in UI Design — Cẩm Nang Toàn Diện Về Giải Phẫu, Kích Thước, Trạng Thái, Phân Loại & Hình Dáng Nút Bấm (Ultimate Guide to Perfect Buttons) |
| `05.04` | Buttons Tips in UI Design — Nghệ Thuật UX Writing Trên Nút Bấm (Buttons Are Not "OK") |
| `05.05` | Buttons Guide in UI Design — Cẩm Nang Toàn Diện Thiết Kế Nút Bấm Hoàn Hảo (Ultimate Guide to Perfect Buttons) |
| `05.06` | Types of Buttons in UX/UI Design — Các Loại Nút Bấm Phổ Biến Trong Thiết Kế UI/UX |
| `05.07` | Quick Guide for UI Design Buttons — Cẩm nang Toàn diện Thiết kế Nút bấm (UI Buttons) trong Figma |
| `05.08` | How to design better buttons in UI Design — Cách thiết kế nút bấm (Buttons) chuẩn chỉnh hơn trong UI Design |
| `05.09` | Buttons guide in UI Design — Cẩm Nang Toàn Diện Thiết Kế Nút Bấm (Buttons) Trong UI |
| `05.10` | Taps area Tips in UI Design — Quy Chuẩn Vùng Chạm Cảm Ứng (Touch Targets & Thumb Zone Specs) |
| `05.11` | Secmented Control Tips in UI Design — Bí Quyết Thiết Kế Segmented Control (Thanh Chuyển Đổi Phân Đoạn) Chuẩn Hệ Thống UI |
| `05.12` | Icons Tips in UI Design — 6 Quy Tắc Thiết Kế & Sử Dụng Icon Chuẩn Senior UI Designer |
| `05.13` | Cards Tips In UI Design — 6 Nguyên Tắc Thiết Kế Thẻ Giao Diện Đẳng Cấp Senior (Your Cards Look Junior — Junior vs Senior) |
| `05.14` | 10 UI Design Components explained — Giải Thích Chi Tiết 10 Thành Phần Giao Diện (UI Components) Cốt Lõi |

### [Chuyên đề 05.01] Stop These buttons Mistakes in UI Design — Ngừng Ngay 5 Lỗi Thiết Kế Nút Bấm (Buttons) Phổ Biến Trong UI


- **Nội dung Quy chuẩn Chi tiết**:

  - **Mục 1 (Tổng quan chuyên đề)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Tiêu đề chính: `Stop with These Buttons Mistakes!`
      - Badge tác giả: `` · ``
      - Văn bản trên mockup điện thoại 3D (`Boltshift`): `9:41` · `Boltshift` · `Automate the workflow of customer experiences` · Nút chính `Get Started` · Nút phụ `Log in` (có các đường chỉ dẫn màu hồng trỏ vào hệ thống phân cấp hai nút bấm).

  - **Mục 2 (`001` — Lỗi 01: Không có phân cấp thị giác / No Hierarchy)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Đánh số mục: `01.`
      - Tiêu đề: `No Hierarchy`
      - Giải thích: `A clear hierarchy is a key to leading users within flows and communicating importance of particular actions.`
      - Cột trái (Đúng `✓` — Thang bậc từ `Low importance` ↑ `High importance`):
        1. Mức cao nhất (`High importance` — Primary Button): Nút nền tím/xanh đặc (`Solid Fill`), chữ trắng `[ ○ Button ]`
        2. Mức thứ hai (Secondary Outlined Button): Nút nền trắng viền mảnh (`1px Stroke`), chữ tối màu `[ ○ Button ]`
        3. Mức thứ ba (Secondary Tinted / Ghost Fill Button): Nút nền tím nhạt pastel không viền (`Soft Tint Fill`), chữ tối màu `[ ○ Button ]`
        4. Mức thấp nhất (`Low importance` — Tertiary / Text Button): Nút chữ đơn thuần không nền không viền `○ Button`
      - Cột phải (Sai `✕` — Màn hình đăng nhập thực tế):
        - Ô nhập `Password`, bên dưới có **5 nút bấm đều tô nền xanh đậm y hệt nhau**: `Sign In →`, `Forgotten Password`, `Sign In with Apple`, `Sign In with Google`, và dưới dòng `New to OmniClock?` là `Sign Up`.
      - Chân trang: `001` · `Save the post!`
    - **Giải thích & Bài học UX/UI**:
      - Khi mọi nút trên màn hình (`Sign In`, `Forgotten Password`, `Sign Up`, đăng nhập MXH) đều mang kiểu dáng Primary rực rỡ như nhau, không có nút nào thực sự nổi bật và người dùng bị tê liệt quyết định. Mỗi màn hình chỉ nên có **duy nhất 1 Primary CTA**; các tác vụ phụ phải hạ cấp xuống Outlined, Soft Tint hoặc Text Link theo đúng mức độ quan trọng.

  - **Mục 3 (`002` — Lỗi 02: Kích thước vùng chạm không đạt chuẩn / Inadequate Size)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Đánh số mục: `02.`
      - Tiêu đề: `Inadequate Size`
      - Giải thích: `Avoid buttons that are too large and too small. For proper usability, keep the touch/click points large enough to maintain enough space for interactions.`
      - Ví dụ trực quan (Đúng `✓` trên ứng dụng VPN `Quantum`):
        - Màn hình `9:21` · `Quantum` · `Secure connection` · `00:12:40`.
        - Nút mũi tên quay lại `<` ở góc trên trái có kích thước icon hiển thị là `24` (`24x24px`), nhưng **khung vùng chạm (touch point/hit area)** bao quanh nó được mở rộng thành hình vuông hồng `44` × `44` với ghi chú rõ ràng: `Min. touch point 44x44`.
      - Chân trang: `002` · `Save the post!`
    - **Thông số kỹ thuật**:
      - Kích thước icon đồ họa bên trong nút điều hướng: `24px × 24px`.
      - Kích thước vùng chạm tối thiểu bắt buộc (`Minimum Touch Target` chuẩn Apple HIG): **`44px × 44px`** (kể cả khi nút không có viền bao quanh, vùng padding vô hình vẫn phải đủ `44x44px`).

  - **Mục 4 (`003` — Công thức chuẩn định nghĩa hệ thống kích thước nút S / M / L)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Tiêu đề: `This is how you can define the sizes!` (kèm dấu tích xanh `✓` ở đỉnh)
      - Nhóm 1: `Small Buttons (32/36 height)` *(lưu ý trên hình vẽ thông số biến thể phải ghi `40`)*
      - Nhóm 2: `Medium Buttons (40/48 height)`
      - Nhóm 3: `Large Buttons (52/56 height)`
      - Chân trang: `003` · `Save the post!`
    - **Thông số kỹ thuật & Công thức (100% đầy đủ cho cả 6 biến thể nút trên mẫu thiết kế)**:
      1. **Small Buttons — Biến thể 1 (Trái, cao `32px`)**:
         - Chiều cao nút (`Height`): `32px`
         - Font chữ: `Inter 12 Semibold` (`12px`, `Semibold 600`)
         - Kích thước Icon tên lửa: `20px × 20px` (ghi `20` ngang × `20` dọc)
         - Padding trái (`Left padding`): `16px`
         - Khoảng cách giữa Icon và chữ (`Icon-to-label gap`): `4px`
         - Padding phải (`Right padding`): `16px`
      2. **Small Buttons — Biến thể 2 (Phải, cao `40px` trên hình redline / tiêu đề ghi `32/36 height`)**:
         - Chiều cao nút hiển thị trên redline: `40px`
         - Font chữ: `Inter 12 Semibold`
         - Kích thước Icon: `20px × 20px`
         - Padding trái: `16px` · Gap giữa icon và chữ: `4px` · Padding phải: `16px`
      3. **Medium Buttons — Biến thể 1 (Trái, cao `40px`)**:
         - Chiều cao nút (`Height`): `40px`
         - Font chữ: `Inter 14 Semibold` (`14px`, `Semibold 600`)
         - Kích thước Icon: `24px` chiều cao
         - Padding trái: `16px` · Gap giữa icon và chữ: `8px` · Padding phải: `16px`
      4. **Medium Buttons — Biến thể 2 (Phải, cao `48px`)**:
         - Chiều cao nút (`Height`): `48px`
         - Font chữ: `Inter 14 Semibold` (`14px`, `Semibold 600`)
         - Kích thước Icon: `24px` chiều cao
         - Padding trái: `16px` · Gap giữa icon và chữ: `8px` · Padding phải: `16px`
      5. **Large Buttons — Biến thể 1 (Trái, cao `52px`)**:
         - Chiều cao nút (`Height`): `52px`
         - Font chữ: `Inter 16 Semibold` (`16px`, `Semibold 600`)
         - Kích thước Icon: `24px` chiều cao
         - Padding trái: `24px` · Gap giữa icon và chữ: `8px` · Padding phải: `24px`
      6. **Large Buttons — Biến thể 2 (Phải, cao `56px`)**:
         - Chiều cao nút (`Height`): `56px`
         - Font chữ: `Inter 16 Semibold` (`16px`, `Semibold 600`)
         - Kích thước Icon: `24px` chiều cao
         - Padding trái: `24px` · Gap giữa icon và chữ: `8px` · Padding phải: `24px`
    - **Giải thích & Bài học UX/UI**: Hệ thống nút bấm chuẩn mực được xây trên lưới `4pt/8pt`: cỡ chữ tăng đều `12px → 14px → 16px` (`Inter Semibold`), cỡ icon tăng từ `20px → 24px`, khoảng cách icon–chữ tăng từ `4px → 8px`, và padding ngang mở rộng từ `16px → 24px` ở cỡ Large để giữ tỷ lệ thị giác cân đối.

  - **Mục 5 (`004` — Lỗi 03: Bỏ qua các trạng thái tương tác / Ignoring States)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Đánh số mục: `03.`
      - Tiêu đề: `Ignoring States`
      - Giải thích: `Every button is a key interactive element of Us. That's why it's so important to provide proper feedback and communication interactions with well-defined states. 👇` *(nguyên văn `element of Us.` trên mẫu thiết kế)*
      - Minh họa 5 trạng thái chuẩn (`✓`):
        1. `Default`: Nền xanh tím trung bình chuyển sắc nhẹ, icon vòng tròn + `Button`
        2. `Pressed`: Nền xanh tím sẫm hơn rõ rệt (tạo cảm giác nút lún xuống khi nhấn giữ)
        3. `Hover`: Nền chuyển sắc sáng rực hơn từ xanh lam sang tím ánh hồng kèm viền sáng nhẹ
        4. `Disabled`: Nền xám trung tính nhạt màu (`#9CA3AF`-style), chữ trắng mờ, không tạo cảm giác nhấp được
        5. `Loading`: Giữ nền tối ổn định, thay icon thường bằng vòng xoay spinner đang tải `↻ Button` (ngăn người dùng bấm đúp 2 lần gây lỗi gửi form kép)
      - Chân trang: `004` · `Save the post!`

  - **Mục 6 (`005` — Lỗi 04: Đặt nút sai vị trí kỳ vọng / Placement)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Đánh số mục: `04.`
      - Tiêu đề: `Placement`
      - Giải thích: `Buttons should be placed where users expect to find them based on the context. Placing buttons in unexpected or hard-to-find locations can frustrate users.`
      - So sánh trực quan trên thẻ Mentor `Zack Wilson 🇬🇧` (`Senior Product Designer at Meta` · `Helping with:` `UX/UI design` `Product design` `Copywriting`):
        - **Thẻ trên (Đúng `✓`)**: Ảnh chân dung bên trái tách biệt sạch sẽ; cột thông tin bên phải xếp thẳng hàng từ trên xuống dưới và kết thúc tự nhiên bằng cặp nút ngang `[ Book lector ]` (Primary đen đậm) + `[ Learn more ]` (Secondary viền mảnh) ngay dưới phần kỹ năng.
        - **Thẻ dưới (Sai `✕`)**: Nút `[ Book lector ]` bị tách lẻ đem đè chồng lên cạnh dưới ảnh chân dung bên trái, trong khi nút `[ Learn more ]` lại tô nền đen giống hệt nút chính và đặt lẻ loi ở cột phải — phá vỡ luồng quét mắt chữ F/Z và gây nhầm lẫn phân cấp.
      - Chân trang: `005` · `Save the post!`

  - **Mục 7 (`006` — Lỗi 05: Đặt câu chữ mơ hồ, thiếu tính hành động / Wording)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Đánh số mục: `05.`
      - Tiêu đề: `Wording`
      - Giải thích: `Every button represents an action. That's why you should clear and concise verbs in the copy. Avoid too long and non-actionable copy. Get help also with icons!` *(nguyên văn trên mẫu thiết kế)*
      - So sánh 4 nút bấm thực tế:
        - `✕` Sai 1: `Login page` (danh từ chỉ tên trang, không phải hành động)
        - `✕` Sai 2: `Pricing of the company` (cụm danh từ dài dòng, rườm rà, thiếu động từ)
        - `✓` Đúng 1: `Log in →` (động từ hành động ngắn gọn + icon mũi tên định hướng tiến tới)
        - `✓` Đúng 2: `Continue →` (động từ điều hướng rõ nghĩa + icon mũi tên `→`)
      - Chân trang: `006` · `Save the post!`
    - **Giải thích & Bài học UX/UI**: Microcopy trên nút bấm luôn phải bắt đầu bằng **động từ hành động mạnh, súc tích (1–3 từ)** phản ánh đúng kết quả xảy ra sau khi nhấp, kết hợp thêm icon hướng tiến (`→`) để củng cố quán tính hành động.

---

---

### [Chuyên đề 05.02] Buttons Tips in UI Design — 6 Nguyên Tắc Thiết Kế Nút Bấm Chuyên Nghiệp (Your Buttons Look Junior — Junior vs Senior)

  - **Post ID**: `7708062427677478165`
  - **Âm nhạc**: `NICE VIDEO - MEGAX`

- **Nội dung Quy chuẩn Chi tiết**:

  - **Mục 1 (`01 / 09` — Cover / Trang bìa)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Tiêu đề chính: `Your buttons look junior`
      - Footer: `` | `01 / 09`
    - **Giải thích & Phong cách thị giác**: Nền đen nhám Chuẩn hệ thống, kiểu chữ không chân hẹp cỡ cực lớn (Condensed Bold Sans-Serif), nhấn từ khóa `buttons` bằng màu tím hoa cà `#B298FF` để thu hút các Junior/Mid UI Designer kiểm tra lại lỗi thiết kế nút bấm thường gặp.

  - **Mục 2 (`02 / 09` — `NOTE 01`: Chỉ dùng một nút tô đặc duy nhất)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Header: `NOTE 01` · Tiêu đề: `ONE FILLED BUTTON` · Footer: `` | `02 / 09`
      - Nhãn so sánh: `✕ JUNIOR` vs `✓ SENIOR`
      - Nội dung hộp thoại trắng trong cả 2 thẻ:
        - Tiêu đề: `Ready to publish?`
        - Mô tả: `Your spring lookbook goes live on your store today.`
        - 3 nút hành động: `Publish Now` · `Schedule for Later` · `Save as Draft`
    - **Giải thích & Bài học UX/UI**: Trên mỗi màn hình hoặc hộp thoại (modal/card), chỉ nên có **đúng 1 nút Primary dạng tô màu đặc (Filled/Solid Button)**. Khi có 2–3 hành động đi kèm, phải phân tầng rõ thành Primary – Secondary – Tertiary để dẫn dắt mắt người dùng ngay lập tức vào hành động quan trọng nhất.
    - **Phân tích trực quan (`✕ JUNIOR` vs `✓ SENIOR`)**:
      - **`✕ JUNIOR` (Trái)**: Tô màu xanh dương đặc (`#136BF5`, chữ trắng) cho **cả 3 nút** `Publish Now`, `Schedule for Later` và `Save as Draft`. Ba khối màu xanh xếp chồng tạo cảm giác nặng nề và triệt tiêu hoàn toàn hệ thống phân cấp thị giác (Visual Hierarchy).
      - **`✓ SENIOR` (Phải)**: Thiết lập chuẩn 3 cấp độ nút bấm:
        1. **Primary (`Publish Now`)**: Nền xanh dương đặc `#136BF5`, chữ trắng đậm.
        2. **Secondary (`Schedule for Later`)**: Nền trắng `#FFFFFF`, viền xám mảnh `#E5E7EB`, chữ đen than `#1F2328`.
        3. **Tertiary / Ghost (`Save as Draft`)**: Không nền, không viền, chỉ dùng chữ màu xanh `#136BF5` gọn nhẹ.

  - **Mục 3 (`03 / 09` — `NOTE 02`: Phân biệt bằng kiểu dáng, không phải kích cỡ)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Header: `NOTE 02` · Tiêu đề: `USE STYLE NOT SIZE` · Footer: `` | `03 / 09`
      - Nhãn so sánh: `✕ JUNIOR` vs `✓ SENIOR`
      - Nội dung thẻ gia hạn gói dịch vụ:
        - Tiêu đề: `Your trial ends in 3 days`
        - Mô tả: `Keep your files, seats and history on the Pro plan.`
        - Bảng thông tin: `Plan` — `Pro` | `Price` — `$18 a month` | `Starts` — `15 Nov`
        - 2 nút: `Not Now` · `Upgrade to Pro`
    - **Giải thích & Bài học UX/UI**: Đừng bao giờ cố làm một nút "ít quan trọng hơn" bằng cách thu nhỏ chiều cao và cỡ chữ của nó xuống trong khi phóng to nút kia lên. Hai nút đặt cạnh nhau phải có **cùng chiều cao, cùng cỡ chữ, cùng bo góc**, và chỉ phân cấp bằng **kiểu dáng (Style: Outlined vs Filled)**.
    - **Phân tích trực quan (`✕ JUNIOR` vs `✓ SENIOR`)**:
      - **`✕ JUNIOR` (Trái)**: Cả hai nút `Not Now` và `Upgrade to Pro` đều tô nền xanh đặc `#136BF5`, nhưng nút `Not Now` bị bóp nhỏ tí hon và thấp lè tè, còn nút `Upgrade to Pro` phình to cao gấp rưỡi — làm gãy đường gióng ngang (alignment) và khiến bố cục trông cực kỳ nghiệp dư.
      - **`✓ SENIOR` (Phải)**: Hai nút có **cùng chiều cao chuẩn (`~40–44px`) và cùng cỡ chữ**; `Not Now` dùng kiểu Secondary viền xám nền trắng, còn `Upgrade to Pro` dùng kiểu Primary nền xanh chữ trắng — cân đối, lịch sự và rõ ràng.

  - **Mục 4 (`04 / 09` — `NOTE 03`: Đệm ngang phải rộng hơn đệm dọc)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Header: `NOTE 03` · Tiêu đề: `PAD WIDER THAN TALL` · Footer: `` | `04 / 09`
      - Nhãn so sánh: `✕ JUNIOR` vs `✓ SENIOR`
      - Nội dung thẻ hóa đơn:
        - Mã hóa đơn: `Invoice INV-1042`
        - Số tiền: `$2,400.00`
        - Chi tiết: `Billed to` — `Fern & Co` | `Due` — `12 Nov`
        - Nút bấm: `Send Invoice`
    - **Giải thích & Thông số kỹ thuật**: Một nút bấm chuẩn tỷ lệ thị giác luôn cần **khoảng đệm ngang (horizontal padding trái/phải) lớn gấp khoảng 2 lần khoảng đệm dọc (vertical padding trên/dưới)** — ví dụ: `padding: 10px 20px` hoặc `12px 24px`.
    - **Phân tích trực quan (`✕ JUNIOR` vs `✓ SENIOR`)**:
      - **`✕ JUNIOR` (Trái)**: Nút `Send Invoice` có padding trên/dưới quá dày nhưng padding trái/phải quá hẹp (chữ chạm sát mép dọc của nút), khiến nút trông vuông cục mịch và chật chội.
      - **`✓ SENIOR` (Phải)**: Giảm chiều cao thừa và nới rộng padding hai bên trái/phải của chữ `Send Invoice`, tạo dáng chữ nhật nằm ngang thanh thoát, chuyên nghiệp.

  - **Mục 5 (`05 / 09` — `NOTE 04`: Giữ nhãn nút trên một dòng duy nhất)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Header: `NOTE 04` · Tiêu đề: `KEEP LABELS ON ONE LINE` · Footer: `` | `05 / 09`
      - Nhãn so sánh: `✕ JUNIOR` vs `✓ SENIOR`
      - Nội dung thẻ sản phẩm (ảnh chiếc cốc sứ trắng viền đen):
        - Tên & Giá: `Camp Mug` — `$24.00`
        - 2 nút: `Continue to Payment` · `Keep Shopping`
    - **Giải thích & Bài học UX/UI**: Nhãn văn bản bên trong nút bấm (`button label` — `white-space: nowrap`) bắt buộc phải nằm gọn trên **1 dòng duy nhất**. Chữ bị rớt xuống 2 dòng trong nút làm đứt nhịp đọc nhanh và biến nút bấm thành một khối hộp thô kệch. Nếu 2 nút đặt ngang không đủ chỗ, hãy xếp chồng dọc full-width!
    - **Phân tích trực quan (`✕ JUNIOR` vs `✓ SENIOR`)**:
      - **`✕ JUNIOR` (Trái)**: Ép 2 nút nằm ngang trên một thẻ hẹp khiến cả hai đều bị gãy thành 2 dòng (`Continue to / Payment` và `Keep / Shopping`).
      - **`✓ SENIOR` (Phải)**: Chuyển sang xếp dọc 100% chiều rộng thẻ (`full-width stacked buttons`): nút chính `Continue to Payment` nằm trên một dòng thoáng đãng ở trên, nút phụ `Keep Shopping` nằm trên một dòng ở dưới.

  - **Mục 6 (`06 / 09` — `NOTE 05`: Đặt hành động chính ở bên phải)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Header: `NOTE 05` · Tiêu đề: `MAIN ACTION ON THE RIGHT` · Footer: `` | `06 / 09`
      - Nhãn so sánh: `✕ JUNIOR` vs `✓ SENIOR`
      - Nội dung hộp thoại xác nhận:
        - Tiêu đề: `Save your changes?`
        - Sản phẩm: `Camp Mug` · Giá cũ gạch ngang `$24.00` → Giá mới `$28.00`
        - Mô tả: `The new price goes live for every customer on your store.`
        - 2 nút: `Save` · `Cancel`
    - **Giải thích & Bài học UX/UI**: Trong các ngôn ngữ đọc từ trái sang phải (LTR) và theo mô hình **Đường quét Gutenberg (Gutenberg Diagram)**, góc dưới bên phải là "Điểm kết thúc thị giác" (Terminal Area) mang ý nghĩa tiến tới/hoàn tất, còn bên trái mang ý nghĩa quay lại/hủy bỏ.
    - **Phân tích trực quan (`✕ JUNIOR` vs `✓ SENIOR`)**:
      - **`✕ JUNIOR` (Trái)**: Đặt `Save` (xanh đặc) bên trái và `Cancel` (viền trắng) bên phải — ngược với phản xạ tự nhiên của người dùng trên hầu hết hệ điều hành hiện đại (iOS, macOS, Web SaaS modals), dễ gây bấm nhầm.
      - **`✓ SENIOR` (Phải)**: Đặt `Cancel` ở bên trái và nút hành động chính `Save` ở góc dưới bên phải.

  - **Mục 7 (`07 / 09` — `NOTE 06`: Làm cho nút trông có thể chạm/bấm được)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Header: `NOTE 06` · Tiêu đề: `MAKE IT LOOK TAPPABLE` · Footer: `` | `07 / 09`
      - Nhãn so sánh: `✕ JUNIOR` vs `✓ SENIOR`
      - Nội dung thẻ báo cáo doanh thu:
        - Avatar + Tên: `Maya Chen` / `Weekly report, 3 Nov`
        - Nhãn chỉ số: `Revenue this week`
        - Con số lớn: `$48,210`
        - Mô tả: `Up 12%, led by your two new plans.`
        - Hành động: `View Report` vs `View Report →`
    - **Giải thích & Bài học UX/UI (Affordance & Signifiers — Khả năng gợi mở tương tác)**: Người dùng không nên phải đoán xem đâu là chữ tĩnh, đâu là nút bấm. Một CTA quan trọng cần có tín hiệu thị giác rõ ràng (khung hình khối, màu sắc tương phản, khoảng đệm chạm tối thiểu `44px`, và/hoặc biểu tượng mũi tên điều hướng `→`).
    - **Phân tích trực quan (`✕ JUNIOR` vs `✓ SENIOR`)**:
      - **`✕ JUNIOR` (Trái)**: Chữ `View Report` có cùng màu xám đen và cỡ chữ gần giống hệt câu mô tả `Up 12%...` phía trên, không màu sắc, không gạch chân, không khung nút — người dùng dễ bỏ lỡ hoàn toàn.
      - **`✓ SENIOR` (Phải)**: Bọc `View Report →` trong một nút chữ nhật bo góc full-width màu xanh `#136BF5`, chữ trắng đậm kèm icon mũi tên `→` chỉ hướng tiến tới trang chi tiết báo cáo.

  - **Mục 8 (`08 / 09` — `CHEAT SHEET`: Tóm tắt 6 quy tắc vàng cho Button)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Header: `CHEAT SHEET`
      - Tiêu đề: `Six fixes`
      - Danh sách 6 mục:
        - `01` — `One filled button`
        - `02` — `Use style, not size`
        - `03` — `Pad wider than tall`
        - `04` — `Keep labels on one line`
        - `05` — `Main action on the right`
        - `06` — `Make it look tappable`
      - Footer: `` | `08 / 09`
    - **Mô tả trực quan**: Bảng tóm tắt nền kem sáng `#F5F3EE`, đánh số `01`–`06` bằng font không chân đậm kết hợp nội dung bằng font có chân (Editorial Serif) thanh lịch để người xem lưu lại tra cứu nhanh.

---

---

### [Chuyên đề 05.03] Buttons Guide in UI Design — Cẩm Nang Toàn Diện Về Giải Phẫu, Kích Thước, Trạng Thái, Phân Loại & Hình Dáng Nút Bấm (Ultimate Guide to Perfect Buttons)

  - **Post ID**: `7706448913116450068`
  - **Âm nhạc**: `Black Glass Signal - Marla Sparrow`

- **Nội dung Quy chuẩn Chi tiết**:

  - **Mục 1 (Cover — Trang bìa Chương 3)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Header: `jitu.ux` | `Jiturout`
      - Nhãn bộ tài liệu: `Beginners guide` · `Chapter 3`
      - Tiêu đề chính: `Ultimate Guide to Perfect Buttons`
      - 4 thẻ tag chủ đề: `size` · `type` · `state` · `etc.`
      - Góc dưới trái: `Swipe to know →`
      - Hình minh họa nghiêng bên phải: Sơ đồ redline nút `Add to...` (`20 px`, `12 px`, `12 px`, `F = 1...`) và nút trắng viền đen `Get Sta...` trên nền chuyển sắc pastel (xanh lam nhạt – tím – cam đào).
    - **Giải thích**: Cẩm nang thông số kỹ thuật chuẩn xác từng pixel dành cho người mới bắt đầu thiết kế hệ thống Button trong Design System.

  - **Mục 2 (`Button Anatomy` — Giải phẫu thông số Nút bấm chỉ có chữ)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Header: `jitu.ux` | `Beginners guide` | `Jiturout` · Footer: `Swipe →`
      - Tiêu đề: `Button Anatomy`
      - Nhãn nút mẫu: `Add to cart`
      - **Thông số kỹ thuật Redline 100% nguyên bản**:
        - Padding trái (`padding-left`): `20 px`
        - Padding phải (`padding-right`): `20 px`
        - Padding trên (`padding-top`): `12 px`
        - Padding dưới (`padding-bottom`): `12 px`
        - Thông số chữ (`Typography`): `F = 16 L= 24` *(Cỡ chữ `font-size: 16px`, Chiều cao dòng `line-height: 24px`)*
        - Tổng chiều cao nút (`Height`): `48px`
    - **Công thức toán học chuẩn**:
      $$\text{Button Height} = 12\text{px (top)} + 24\text{px (line-height)} + 12\text{px (bottom)} = 48\text{px}$$
      Đạt chuẩn vùng chạm tối thiểu trên di động (`48×48dp` của Google Material Design & vượt mức `44×44pt` của Apple HIG), đồng thời tỷ lệ padding ngang/dọc đạt `20px / 12px ≈ 1.67:1` giúp nút cân đối đẹp mắt.

  - **Mục 3 (`Button Anatomy with icon` — Giải phẫu thông số Nút bấm kèm Icon)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Header: `jitu.ux` | `Beginners guide` | `Jiturout` · Footer: `Swipe →`
      - Tiêu đề: `Button Anatomy with icon`
      - Nhãn nút mẫu: `[Icon xe đẩy hàng] Add to cart`
      - **Thông số kỹ thuật Redline 100% nguyên bản**:
        - Padding trái (từ mép trái nút đến mép trái icon): `20 px`
        - Padding phải (từ mép phải chữ đến mép phải nút): `20 px`
        - Padding trên (`padding-top`): `12 px`
        - Padding dưới (`padding-bottom`): `12 px`
        - Kích thước khung chứa Icon (`Icon bounding box`): `24x24` (`24×24px`)
        - Thông số chữ (`Typography`): `F = 16 L= 24` (`font-size: 16px`, `line-height: 24px`)
        - Tổng chiều cao nút (`Height`): `48px`
    - **Giải thích & Kỹ thuật Figma Auto Layout**: Khi chiều cao khung Icon (`24×24px`) bằng đúng chiều cao dòng `line-height` của chữ (`24px`), việc đặt cả Icon và Text vào một Auto Layout ngang (`align-items: center`, `gap: 8px–12px`, `padding: 12px 20px`) sẽ giữ nguyên tổng chiều cao nút cố định ở mức **`48px`** không bị nhảy lệch dù nút có icon hay không có icon!

  - **Mục 4 (`Button Sizes` — Hệ thống 3 Kích thước Nút bấm: Large, Medium, Small)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Header: `jitu.ux` | `Beginners guide` | `Jiturout` · Footer: `Swipe →`
      - Tiêu đề: `Button Sizes`
      - Nhãn nút chung: `Add to cart`
      - **Bảng thông số kỹ thuật đầy đủ của 3 cỡ nút**:

        | Cỡ nút (Size) | Padding Ngang (Trái / Phải) | Padding Dọc (Trên / Dưới) | Cỡ chữ & Dòng (`F` / `L`) | Tổng Chiều Cao (`Height`) |
        | :--- | :--- | :--- | :--- | :--- |
        | **`Large`** | `24 px` / `24 px` | `14 px` / `14 px` | `F = 18 L= 28` (`18px` / `28px`) | **`56px`** (`14 + 28 + 14`) |
        | **`Medium`** | `20 px` / `20 px` | `12 px` / `12 px` | `F = 16 L= 24` (`16px` / `24px`) | **`48px`** (`12 + 24 + 12`) |
        | **`Small`** | `16 px` / `16 px` | `10 px` / `10 px` | `F = 14 L= 20` (`14px` / `20px`) | **`40px`** (`10 + 20 + 10`) |

    - **Giải thích ứng dụng thực tế**:
      - Hệ thống chiều cao tăng giảm đều đặn theo đúng **bước nhảy `8px`** (`40px` → `48px` → `56px`).
      - **`Large (56px)`**: Dùng cho Hero CTA trên Landing Page hoặc nút thanh toán cố định ở đáy màn hình Mobile.
      - **`Medium (48px)`**: Kích thước tiêu chuẩn mặc định cho hầu hết biểu mẫu, hộp thoại và màn hình ứng dụng.
      - **`Small (40px)`**: Dùng trong thanh công cụ ngang (Toolbar), bảng dữ liệu (Data Table) hoặc bên trong thẻ UI nhỏ gọn.

  - **Mục 5 (`Button State` — 6 Trạng Thái Tương Tác Bắt Buộc Trong UI Design System)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Header: `jitu.ux` | `Beginners guide` | `Jiturout` · Footer: `Swipe →`
      - Tiêu đề: `Button State`
      - 6 trạng thái từ trên xuống dưới:
        1. **`Normal`** — `Add to cart`: Trạng thái mặc định sẵn sàng bấm; nền xanh tím đậm rực rỡ (`#3719FA`), chữ trắng, bóng đổ nhẹ.
        2. **`Hover`** — `Add to cart`: Khi con trỏ chuột lướt lên trên (Desktop); nền chuyển sang tông tím lam sáng hơn (`#5B4BFF`) báo hiệu vùng tương tác.
        3. **`Active`** — `Add to cart`: Khoảnh khắc chuột nhấn giữ xuống hoặc ngón tay chạm vào (`Pressed`); nền sẫm tối sâu (`#1F08B8`), giảm bóng đổ tạo cảm giác lún vật lý.
        4. **`Progress`** — `Loading...`: Khi hệ thống đang xử lý tác vụ bất đồng bộ (gửi đơn, thêm giỏ hàng); nền giữ tông tối `#1F08B8`, đổi nhãn thành `Loading...` và khóa click lặp lại để chống gửi trùng dữ liệu.
        5. **`Focused`** — `Add to cart`: Khi người dùng di chuyển bằng phím `Tab` trên bàn phím; giữ màu nền `#3719FA` kèm **vòng viền ngoài kép (`Focus Ring`: khe hở trắng `2px` + viền xanh tím `2px`)** — bắt buộc phải có để đạt chuẩn trợ năng WCAG Keyboard Accessibility.
        6. **`Disabled`** — `Add to cart`: Khi chưa đủ điều kiện bấm (ví dụ chưa điền xong form); nền xám nhạt phẳng lì (`#D1D5DB`), chữ xám mờ (`#8E95A2`), tắt hoàn toàn bóng đổ và con trỏ bấm.

  - **Mục 6 (`Button Type` — 3 Kiểu Phân Cấp Độ Ưu Tiên Của Nút Bấm)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Header: `jitu.ux` | `Beginners guide` | `Jiturout` · Footer: `Swipe →`
      - Tiêu đề: `Button Type`
      - 3 kiểu nút với cùng nhãn `Get Started Today`:
        1. **`Filled Button`**: Nút tô nền đen đặc (`#1A1A1A`), chữ trắng, đổ bóng nhẹ — dành riêng cho hành động chính cấp 1 (**Primary Action**).
        2. **`Ghosted Button`**: Nút nền trong suốt/trắng có đường viền mảnh màu đen xám (`1px–1.5px solid #333333`), chữ đen — dành cho hành động phụ cấp 2 (**Secondary Action**).
        3. **`Linked Button`**: Nút dạng chữ gạch chân (`text-decoration: underline`), không khung bao — dành cho hành động phụ cấp 3 (**Tertiary Action** hoặc điều hướng nhẹ).

  - **Mục 7 (`Button Shape` — 4 Hình Dáng Bo Góc Của Nút Bấm)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Header: `jitu.ux` | `Beginners guide` | `Jiturout` · Footer: `Swipe →`
      - Tiêu đề: `Button Shape`
      - 4 nút nền đen chữ trắng `Get Started Today` xếp dọc theo độ bo góc (`border-radius`) tăng dần:
        1. **Vuông sắc cạnh (`border-radius: 0px`)**: Nghiêm túc, sang trọng, cổ điển hoặc thời trang cao cấp (Luxury / Editorial / Brutalist).
        2. **Bo góc nhẹ (`border-radius: 6px–8px`)**: Hiện đại, chuyên nghiệp, đáng tin cậy — phổ biến nhất cho phần mềm SaaS, Dashboard, Fintech.
        3. **Bo góc vừa (`border-radius: 14px–16px`)**: Mềm mại, thân thiện, gần gũi — hợp với ứng dụng tiêu dùng hàng ngày.
        4. **Bo tròn viên thuốc (`Pill Shape` — `border-radius: 999px`)**: Năng động, hiện đại, nổi bật mạnh trên nền lưới chữ nhật — rất được ưa chuộng làm nút CTA trên Header/Hero và ứng dụng di động.

---

---

### [Chuyên đề 05.04] Buttons Tips in UI Design — Nghệ Thuật UX Writing Trên Nút Bấm (Buttons Are Not "OK")

  - **Original Creator trên mẫu thiết kế**: ``

- **Nội dung Quy chuẩn Chi tiết**:

  - **Mục 1 (Cover — `01 / 07`)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Nửa trên nền trắng: `BUTTONS ARE NOT`
      - Nửa dưới nền đen (nút trắng bo góc lớn): `OK`
      - Footer: `` · `01 / 07`
    - **Giải thích & Bài học UX/UI**: Cảnh báo thói quen lười biếng phổ biến nhất khi viết nhãn nút bấm (button microcopy): dùng chữ `OK` chung chung cho mọi hộp thoại.

  - **Mục 2 (`02 / 07` — FIX 01 • VERBS: SAY WHAT IT DOES)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Header: `FIX 01 • VERBS`
      - Title: `SAY WHAT IT DOES`
      - Hộp thoại trái (`✕ Cancel · OK`): `Delete this photo?` · `It will be removed from all your devices.` · Buttons: `Cancel` (xám) | `OK` (đen).
      - Hộp thoại phải (`✓ Cancel · Delete`): `Delete this photo?` · `It will be removed from all your devices.` · Buttons: `Cancel` (xám) | `Delete` (đỏ `#EF4444`).
      - Footer: `` · `02 / 07`
    - **Giải thích & Phân tích trực quan (Do vs Don't)**:
      - Phần lớn người dùng không đọc kỹ phần mô tả nhỏ trong hộp thoại mà nhìn thẳng vào nút bấm. Nhãn `OK` không nói lên hành động gì sắp xảy ra; thay bằng động từ chính xác **`Delete`** đi kèm màu đỏ cảnh báo giúp người dùng nhận thức rõ hành động xóa vĩnh viễn ngay cả khi chỉ lướt mắt.

  - **Mục 3 (`03 / 07` — FIX 02 • YES/NO: DROP YES AND NO)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Header: `FIX 02 • YES/NO`
      - Title: `DROP YES AND NO`
      - Hộp thoại trái (`✕ No · Yes`): `Leave without saving?` · `Your changes to this note will be lost.` · Buttons: `No` (xám) | `Yes` (đen).
      - Hộp thoại phải (`✓ Cancel · Leave`): `Leave without saving?` · `Your changes to this note will be lost.` · Buttons: `Cancel` (xám) | `Leave` (đỏ `#EF4444`).
      - Footer: `` · `03 / 07`
    - **Giải thích & Phân tích trực quan (Do vs Don't)**:
      - Với các câu hỏi chứa từ phủ định như *"Leave without saving?"* (Rời đi mà không lưu?), cặp nút `No` / `Yes` là cái bẫy tâm lý kinh điển làm người dùng khựng lại hoang mang. Bỏ hẳn `Yes/No` và gọi thẳng tên hành động thực tế là **`Cancel`** (hủy lệnh, ở lại) và **`Leave`** (rời đi, chấp nhận mất bản nháp).

  - **Mục 4 (`04 / 07` — FIX 03 • RESULT: NAME THE RESULT)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Header: `FIX 03 • RESULT`
      - Title: `NAME THE RESULT`
      - Thẻ thanh toán trái (`✕ Submit`): `Your order` · `Lemon pasta $12.00` · `Green curry $9.00` · `Delivery $3.00` · `Total $24.00` · Nút đen: `Submit`.
      - Thẻ thanh toán phải (`✓ Pay $24.00`): Cùng chi tiết đơn hàng · Nút đen: `Pay $24.00`.
      - Footer: `` · `04 / 07`
    - **Giải thích & Phân tích trực quan (Do vs Don't)**:
      - `Submit` là ngôn ngữ của máy chủ nhận biểu mẫu, không phải ngôn ngữ của con người. Viết rõ kết quả đạt được kèm con số cụ thể (**`Pay $24.00`**) giúp minh bạch hóa giao dịch ngay tại điểm chạm cuối cùng.

  - **Mục 5 (`05 / 07` — FIX 04 • LENGTH: ONE OR TWO WORDS)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Header: `FIX 04 • LENGTH`
      - Title: `ONE OR TWO WORDS`
      - Nút trên (`✕ five words`): Nút đỏ rộng `Yes, Delete My Account Forever`
      - Nút dưới (`✓ two words`): Nút đỏ gọn `Delete Account`
      - Footer: `` · `05 / 07`
    - **Thông số UX Writing**: Nhãn nút bấm lý tưởng chỉ nên dài **1 đến 2 từ** (tối đa 3 từ theo cấu trúc `Verb + Noun` như `Delete Account`, `Create Account`, `View Invoice`), giúp quét mắt trong 0.1 giây và không bao giờ bị tràn khung khi dịch đa ngôn ngữ.

  - **Mục 6 (`06 / 07` — CHEAT SHEET: STEAL THESE 6)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Header: `CHEAT SHEET`
      - Title: `STEAL THESE 6`
      - Bảng đối chiếu 6 nhãn nút bấm cấm kỵ (`✕ INSTEAD OF`) và nhãn chuẩn thay thế (`✓ SAY`):
        1. ~~`OK`~~ → **`Delete`**
        2. ~~`Yes`~~ → **`Leave`**
        3. ~~`Submit`~~ → **`Pay $24.00`**
        4. ~~`Click Here`~~ → **`View Invoice`**
        5. ~~`Continue`~~ → **`Create Account`**
        6. ~~`Confirm`~~ → **`Send $50`**
      - Footer: `` · `06 / 07`
    - **Giải thích & Bài học UX/UI**: Bảng tra cứu thực chiến giúp thay thế toàn bộ 6 nhãn nút mơ hồ nhất trong thiết kế sản phẩm bằng các động từ hành động cụ thể, minh bạch.

---

---

### [Chuyên đề 05.05] Buttons Guide in UI Design — Cẩm Nang Toàn Diện Thiết Kế Nút Bấm Hoàn Hảo (Ultimate Guide to Perfect Buttons)

  - **Views**: 3,542
  - **Likes / Comments / Saves / Date**: 123 Likes · 0 Comments · 143 Saves · 10-27
  - **Original Creator**: `` (`Jituraut`)
  - **Total mục minh họa**: 8 mục minh họa

- **Nội dung Quy chuẩn Chi tiết**:

  - **Mục 1 (Tổng quan chuyên đề)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Header: `jitu.ux` · `Jituraut`
      - Top badges: `Beginners guide` · `Chapter 3`
      - Main title: `Ultimate Guide to Perfect Buttons`
      - Topic pills: `size` · `type` · `state` · `etc.`
      - Decorative redline preview: `20 px`, `12 px`, `12 px`, `Add to...`, `Get Sta...`
      - Footer: `Swipe to know →`
    - **Giải thích**: Trang bìa Chương 3 thuộc cẩm nang nhập môn UI Design chuyên sâu về giải phẫu học và hệ thống hóa component Button.

  - **Mục 2 (`Button Anatomy` — Giải phẫu nút bấm chữ thuần)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Header: `jitu.ux` · `Beginners guide` · `Jituraut`
      - Heading: `Button Anatomy`
      - Redline specs on `Add to cart`:
        - Horizontal padding: `20 px` (trái) · `20 px` (phải)
        - Vertical padding: `12 px` (trên) · `12 px` (dưới)
        - Total height: `48px`
        - Typography: `F =16 L= 24`
      - Rendered button preview: `Add to cart` (nền đen bo góc nhẹ, chữ trắng)
      - Footer: `Swipe →`
    - **Thông số kỹ thuật chuẩn (100% đầy đủ)**:
      - Nhãn nút mẫu: `Add to cart`.
      - Cỡ chữ (`Font size - F`): `16px`.
      - Chiều cao dòng (`Line height - L`): `24px`.
      - Padding trên / dưới (`Padding Top / Bottom`): `12px` / `12px`.
      - Padding trái / phải (`Padding Left / Right`): `20px` / `20px`.
      - Tổng chiều cao nút (`Total Button Height`): `12px + 24px + 12px = 48px` (đạt chuẩn vàng chạm cảm ứng 48px).

  - **Mục 3 (`Button Anatomy with icon` — Giải phẫu nút bấm kèm Icon)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Header: `jitu.ux` · `Beginners guide` · `Jituraut`
      - Heading: `Button Anatomy with icon`
      - Redline specs on `[🛒 Add to cart]`:
        - Horizontal padding: `20 px` (trái) · `20 px` (phải)
        - Vertical padding: `12 px` (trên) · `12 px` (dưới)
        - Total height: `48px`
        - Icon bounding box: `24x24`
        - Typography: `F =16 L= 24`
      - Rendered button preview: `[🛒 Add to cart]`
      - Footer: `Swipe →`
    - **Thông số kỹ thuật chuẩn**:
      - Kích thước khung chứa Icon (`Leading Icon Size`): **`24 × 24px`** (bằng đúng chiều cao dòng `Line height = 24px` của chữ, giúp icon và chữ căn giữa trục ngang hoàn hảo mà không làm thay đổi tổng chiều cao `48px` của nút!).
      - Khoảng đệm ngoài giữ nguyên: `Padding Top/Bottom = 12px`, `Padding Left/Right = 20px`, `Font size = 16px`, `Line height = 24px`.

  - **Mục 4 (`Button Sizes` — Hệ thống 3 kích thước nút bấm L / M / S)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Header: `jitu.ux` · `Beginners guide` · `Jituraut`
      - Heading: `Button Sizes`
      - 3 cấp kích thước (nhãn `Add to cart`):
        1. **`Large`**: Padding trái/phải `24 px` / `24 px` · Padding trên/dưới `14 px` / `14 px` · Chiều cao `56px` · Chữ `F =18 L= 28`.
        2. **`Medium`**: Padding trái/phải `20 px` / `20 px` · Padding trên/dưới `12 px` / `12 px` · Chiều cao `48px` · Chữ `F =16 L= 24`.
        3. **`Small`**: Padding trái/phải `16 px` / `16 px` · Padding trên/dưới `10 px` / `10 px` · Chiều cao `40px` · Chữ `F =14 L= 20`.
      - Footer: `Swipe →`
    - **Bảng thông số kỹ thuật tổng hợp (Design System Spec Table)**:
      - **Large (`56px` height)**: `Padding X = 24px`, `Padding Y = 14px`, `Font Size = 18px`, `Line Height = 28px` (`14 + 28 + 14 = 56px`) — dùng cho Hero CTA trên Landing Page.
      - **Medium (`48px` height)**: `Padding X = 20px`, `Padding Y = 12px`, `Font Size = 16px`, `Line Height = 24px` (`12 + 24 + 12 = 48px`) — kích thước mặc định tiêu chuẩn cho Mobile & Web App.
      - **Small (`40px` height)**: `Padding X = 16px`, `Padding Y = 10px`, `Font Size = 14px`, `Line Height = 20px` (`10 + 20 + 10 = 40px`) — dùng trong bảng dữ liệu hẹp (table rows), thanh công cụ hoặc thẻ nhỏ.

  - **Mục 5 (`Button Type` — Phân loại cấp bậc nút bấm)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Header: `jitu.ux` · `Beginners guide` · `Jituraut`
      - Heading: `Button Type`
      - 3 kiểu nút (nhãn `Get Started Today`):
        - `Filled Button`
        - `Ghosted Button`
        - `Linked Button`
      - Footer: `Swipe →`
    - **Giải thích & Phân tích trực quan**:
      - **`Filled Button` (Primary)**: Nền đặc màu đen đậm, chữ trắng kèm bóng đổ nhẹ — trọng lượng thị giác cao nhất cho hành động chính.
      - **`Ghosted Button` (Secondary / Outlined)**: Nền trong suốt, viền mảnh `1px` màu tối, chữ tối — dùng cho hành động phụ đi kèm nút chính.
      - **`Linked Button` (Tertiary / Text Link)**: Chỉ gồm chữ có gạch chân bên dưới, không khung bao — dùng cho các liên kết điều hướng ít ưu tiên nhất.

  - **Mục 6 (`Button State` — 6 trạng thái tương tác của nút bấm)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Header: `jitu.ux` · `Beginners guide` · `Jituraut`
      - Heading: `Button State`
      - 6 trạng thái hiển thị dọc:
        1. `Normal` → `Add to cart`
        2. `Hover` → `Add to cart`
        3. `Active` → `Add to cart`
        4. `Progress` → `Loading...`
        5. `Focused` → `Add to cart`
        6. `Disabled` → `Add to cart`
      - Footer: `Swipe →`
    - **Giải thích & Đặc tả thị giác từng trạng thái**:
      - **`Normal`**: Trạng thái nghỉ mặc định — nền xanh tím indigo tươi (`~#3B1DF2`), chữ trắng.
      - **`Hover`**: Khi trỏ chuột lên — nền sáng/dịu hơn (`~#5B4EF5`) kèm bóng đổ nhẹ tạo cảm giác nâng lên.
      - **`Active`**: Khoảnh khắc nhấn chuột/chạm tay xuống — nền sẫm tối hơn (`~#1E0B9E`) tạo cảm giác nút lún xuống.
      - **`Progress`**: Đang xử lý bất đồng bộ — giữ nền sẫm và đổi nhãn thành `Loading...` để ngăn người dùng bấm đúp (double-submit).
      - **`Focused`**: Khi điều hướng bằng bàn phím (`Tab`) — có thêm vòng viền ngoài (`focus ring` 2px cách nút một khe sáng nhỏ) bắt buộc cho chuẩn Accessibility.
      - **`Disabled`**: Chưa đủ điều kiện kích hoạt — nền xám nhạt (`~#CFD2D6`), chữ xám mờ, tắt hiệu ứng trỏ chuột.

  - **Mục 7 (`Button Shape` — 4 kiểu dáng bo góc của nút bấm)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Header: `jitu.ux` · `Beginners guide` · `Jituraut`
      - Heading: `Button Shape`
      - 4 nút đen xếp dọc cùng mang nhãn `Get Started Today` với độ bo góc tăng dần.
      - Footer: `Swipe →`
    - **Giải thích & Thông số kỹ thuật**:
      - Minh họa 4 cá tính thương hiệu qua `border-radius`:
        1. **Vuông sắc cạnh (`0px`)**: Nghiêm túc, sang trọng, thời trang cao cấp / biên tập (editorial/luxury).
        2. **Bo nhẹ (`4px–8px`)**: Chuẩn mực, hiện đại, chuyên nghiệp (SaaS, B2B, Enterprise).
        3. **Bo vừa (`12px–16px`)**: Thân thiện, mềm mại, gần gũi (Consumer apps).
        4. **Viên thuốc tròn trịa — Pill (`999px` / `50% height`)**: Năng động, hiện đại, nổi bật mạnh cho nút CTA.

---

---

### [Chuyên đề 05.06] Types of Buttons in UX/UI Design — Các Loại Nút Bấm Phổ Biến Trong Thiết Kế UI/UX

  - **Views**: 4,853
  - **Likes / Comments / Saves / Date**: 179 Likes · 1 Comment · 186 Saves · 10-26
  - **Original Creator**: `` (`` · `
  - **Total mục minh họa**: 7 mục minh họa

- **Nội dung Quy chuẩn Chi tiết**:

  - **Mục 1 (Tổng quan chuyên đề)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Main title: `Types of Buttons in UI/UX Design`
      - Author badge: `` / ``
      - Visual: Bàn tay 3D trắng cầm điện thoại đặt trước lưới các biến thể nút bấm (`Button` filled, loading spinner, outlined, text).
    - **Giải thích**: Trang bìa giới thiệu phân loại các nhóm nút bấm theo vai trò tương tác và mức độ ưu tiên thị giác của  (``).

  - **Mục 3 (`002` — 2. Ghost Button)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Step circle: `2`
      - Heading: `Ghost Button`
      - Body: `Ghost buttons usually go hand in hand with the CTA button and stand as an alternative action. This button should be less prominent that CTA.`
      - Mobile UI Mockup:
        - Onboarding copy: `Automate the workflow of Lorem ipsum experiences`
        - Primary CTA button (trên): `Get Started` (nền xanh dương gradient đặc, chữ trắng)
        - Ghost button (dưới, khoanh khung đỏ): `Log In` (nền trong suốt/trắng, viền mảnh màu xanh dương, chữ xanh dương)
      - Footer: `002` · `Save the post!`
    - **Phân tích trực quan & Bài học UX/UI**:
      - **Ghost Button (Outlined/Secondary Button)** luôn sóng đôi cùng nút CTA chính như một lối rẽ thay thế (ví dụ người dùng mới bấm `Get Started`, người dùng cũ đã có tài khoản bấm `Log In`). Nhờ dùng nền rỗng viền mảnh, Ghost Button giữ được khả năng nhận diện là nút bấm mà không tranh chấp sự chú ý với nút CTA chính.

  - **Mục 4 (`003` — 3. Floating Action Button)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Step circle: `3`
      - Heading: `Floating Action Button`
      - Body: `A floating action button (FAB) is a type of button described in the Material by Google. It represents the primary action on the screen, and usually, it's placed in the bottom right corner.`
      - Mobile UI Mockup:
        - Danh sách tin nhắn: `Esther Howard` (`Hello Cathy! 👋`, `Mon, 08:00`), `Jerome Bell` (`You: Works for me! 🔥`, `Sun, 16:12`), `Jacob Jones` (`Sent a photo`, `Sun, 15:01`), `Courtney Henry` (`The study was repeated with three b...`, `Sat, 07:00`), `Cameron Williamson` (`Sat, 06:12`).
        - Bottom Nav: `Home`, `Channels`, `People`, `Search`, `More`.
        - Khung đỏ nhấn mạnh nút tròn màu xanh dương mang icon cây bút (soạn tin nhắn mới) nổi ở góc dưới bên phải, ngay phía trên thanh điều hướng đáy.
      - Footer: `003` · `Save the post!`
    - **Giải thích & Bài học UX/UI**:
      - Định nghĩa chuẩn từ **Google Material Design**: **FAB** đại diện cho tác vụ chính yếu nhất trên màn hình (như "Soạn tin nhắn mới" trong ứng dụng chat), luôn trôi nổi cố định ở **góc dưới bên phải** (thuận ngón cái tay phải) với bóng đổ cao độ rõ rệt tách khỏi danh sách cuộn bên dưới.

  - **Mục 5 (`004` — 4. Toggle Button)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Step circle: `4`
      - Heading: `Toggle Button`
      - Body: `A toggle button is a type of button representing two opposite options for users. You can imagine for example "Like" button on Instagram.`
      - Mobile UI Mockup:
        - Màn hình `9:21` · `Mentor profile` · `Michael Johnson` · `Product design - Branding` · `1,512 Students` · `149$/h Hourly rate` · Các nút mạng xã hội · Tab `About me` / `Content` / `Reviews`.
        - Khung đỏ khoanh vùng nút biểu tượng trái tim rỗng `♡` ở góc trên bên phải.
      - Footer: `004` · `Save the post!`
    - **Giải thích & Bài học UX/UI**:
      - **Icon Toggle Button** cho phép chuyển đổi qua lại giữa hai trạng thái đối lập ngay trên cùng một biểu tượng (ví dụ: thả tim `♡` → `♥` đỏ trên Instagram, bật/tắt Bookmark, Mute/Unmute âm thanh). Cần thay đổi rõ cả kiểu nét (outline sang solid fill) lẫn màu sắc để người dùng nhận biết trạng thái hiện hành ngay lập tức.

  - **Mục 6 (`005` — 5. Text Button)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Step circle: `5`
      - Heading: `Text Button`
      - Body: `A text button is a simple button with low emphasis. It looks like normal text but can be highlighted by underlining or/and primary color.`
      - Mobile UI Mockup:
        - Màn hình đăng nhập gồm: nút `Log in →`, chữ `Forgotten password`, đường chia `OR`, nút `Continue with Google`, `Continue with Apple`.
        - Khung đỏ khoanh vùng cụm dưới đáy: `Don't have account?` kèm nút chữ màu xanh dương đậm `Get Started` (không có viền hay khung nền).
      - Footer: `005` · `Save the post!`
    - **Giải thích & Bài học UX/UI**:
      - **Text Button** có mức độ nhấn mạnh thấp nhất (`low emphasis`), loại bỏ hoàn toàn hộp viền để giữ giao diện thoáng sạch khi màn hình đã có quá nhiều nút lớn (như màn hình Login đã có cả nút `Log in` lẫn các nút OAuth Google/Apple). Phân biệt với văn bản thường bằng màu Primary hoặc gạch chân.

---

---

### [Chuyên đề 05.07] Quick Guide for UI Design Buttons — Cẩm nang Toàn diện Thiết kế Nút bấm (UI Buttons) trong Figma


#### Nội dung Quy chuẩn Chi tiết

- **Mục 1 (Tổng quan chuyên đề)**:
  - **Quy tắc & Nhãn chuẩn (English Spec)**:
    - Creator: ``
    - Title: `quick guide to improve` / **`UI Buttons`** / `and grow as a designer`
    - Figma Component workflow:
      - `Create Component ⌥+⌘+K` `→` `OR` `→` Figma Component icon `→` `❖ Component` (`Default` · `hug x hug`)
      - Variant panel (`Button` — `Current variant`): `Color`: `Primary` · `Destructive`: `Off` · `State`: `Default` · `Show badge`: `Off`
  - **Giải thích & Bài học UX/UI**: Tổng quan quy trình chuẩn hóa hệ thống Button từ kích thước, padding quang học, cỡ chữ đa thiết bị, ma trận trạng thái đến đóng gói Component Variants trong Figma.

- **Mục 2 (`01. PERFECT SIZE & SPACING` — đánh số góc phải `02.`)**:
  - **Quy tắc & Nhãn chuẩn (English Spec)**:
    - Header: `uiux_hamad` | `02.`
    - Section & Title: `01.` / `PERFECT SIZE & SPACING`
    - Body: `Adjust button size and spacing to create balance. Test them on Home, Profile, and Settings screens for the best fit.`
    - Redline & Typography specs trên hình:
      - Nút chỉ có chữ (`Buttons`): Padding trái `20` · Padding phải `20` · Cao `40` · Rộng `Flexible width` · Bảng thông số chữ: Font **`Sora`**, Weight **`SemiBold`**, Size **`16`**, Line-height **`20`**, Letter-spacing **`1%`**.
      - Nút vuông chỉ có icon (`🗑`): Rộng `40` × Cao `40`, vùng icon trung tâm `20`.
      - Nút có icon đầu + chữ (`🗑 Buttons`): Padding trái `12` · Khoảng cách icon–chữ `4` · Padding phải `20` · Cao `40` · Rộng `Flexible width`.
      - 3 cấp kích thước nút tròn & khoảng cách giữa 2 nút đặt cạnh nhau:
        - `Small` (`44px button`) — khoảng cách giữa 2 nút: **`32`** (`32px`)
        - `Medium` (`56px button`) — khoảng cách giữa 2 nút: **`24`** (`24px`)
        - `Large` (`72px button`) — khoảng cách giữa 2 nút: **`12`** (`12px`)
  - **Thông số kỹ thuật & Công thức**:
    - **Chiều cao chuẩn Button cơ sở**: `40px` (`Auto-layout`: `Flexible width` / `Hug contents`).
    - **Typography chuẩn trên Button**: Font `Sora`, `SemiBold`, cỡ `16px`, dòng `20px`, giãn chữ `1%`.
    - **Quy luật tỷ lệ nghịch giữa Kích thước nút và Khoảng cách chống bấm nhầm**: Nút càng nhỏ (`44px`) càng cần khoảng cách tách biệt rộng hơn (`32px`) để ngón tay không chạm nhầm; nút lớn (`56px`, `72px`) đã có diện tích tiếp xúc rộng nên khoảng cách giảm dần xuống `24px` và `12px`.

- **Mục 3 (`02. FONT SIZE & SPACING` — đánh số góc phải `03.`)**:
  - **Quy tắc & Nhãn chuẩn (English Spec)**:
    - Header: `uiux_hamad` | `03.`
    - Section & Title: `02.` / `FONT SIZE & SPACING`
    - Body: `Use clear font size and space try buttons on Home, Profile, and Settings screens to make text easy to read.` *(giữ nguyên câu gốc `space try buttons`)*
    - Thang cỡ chữ theo thiết bị (`Buttons`):
      - `Mobile`: `Font size 14 - 16pt`
      - `Tablet`: `Font size 14 - 17pt`
      - `Desktop`: `Font size 15 - 20pt`
    - So sánh Cân bằng Quang học (Optical Padding — `✕` vs `✓` vs `✓`):
      - Trái (`✕`): Nút `🗑 Buttons` để padding trái `20` = padding phải `20`
      - Giữa (`✓`): Nút `🗑 Buttons` giảm padding phía có icon xuống **`12`** và giữ padding phía chữ **`20`** — Chú thích viết tay: *`Using smaller side padding with an icon creates better visual balance.`*
      - Phải (`✓`): Nút `Buttons` không có icon giữ padding đối xứng `20` trái và `20` phải.
  - **Thông số kỹ thuật & Bài học Cân bằng Quang học**:
    - Khi nút có **icon ở một bên**, nếu để padding hai đầu bằng nhau (`20px` – `20px`), khung viền thoáng quanh icon sẽ cộng hưởng làm bên có icon trông bị rộng lệch hẳn ra. **Công thức chuẩn**: Giảm padding phía có icon xuống **`12px`** và giữ bên chữ **`20px`** để đạt cân bằng thị giác hoàn hảo.

- **Mục 4 (`03. STATES & BUTTON TYPES` — đánh số góc phải `04.`)**:
  - **Quy tắc & Nhãn chuẩn (English Spec)**:
    - Header: `uiux_hamad` | `04.`
    - Section & Title: `03.` / `STATES & BUTTON TYPES`
    - Body: `Use button states like normal, hover, and disabled. Try main and secondary buttons on key screens for clear user actions.`
    - Ma trận 4×4 (16 biến thể):
      - 4 cột cấu trúc: Chỉ chữ (`Default`) · Icon trái (`+ Default`) · Icon phải (`Default +`) · Chỉ icon (`+`)
      - 4 hàng trạng thái: `Default` · `Focused` · `Hover` · `Disabled`
      - Chú thích viết tay: *`Always create button types and states as components in Figma, so one change updates every button instantly.`*
  - **Giải thích & Bài học UX/UI**: Xây dựng đầy đủ ma trận 16 biến thể kết hợp giữa **cấu trúc icon** (none, leading, trailing, icon-only) và **trạng thái tương tác** (`Default`, `Focused` có vòng viền focus ngoài, `Hover` đậm màu hơn, `Disabled` giảm opacity) ngay từ đầu trong thư viện Figma.

- **Mục 5 (`04. BUTTON AS A COMPONENT` — đánh số góc phải `05.`)**:
  - **Quy tắc & Nhãn chuẩn (English Spec)**:
    - Header: `uiux_hamad` | `05.`
    - Section & Title: `04.` / `BUTTON AS A COMPONENT`
    - Body: `After making all states, combine them into one button component. This makes your design clean and easy to manage.`
    - Figma shortcut & Properties:
      - Phím tắt tạo Component trong Figma (macOS): **`⌥ + ⌘ + K`** (`Create Component ⌥+⌘+K`)
      - Chế độ co giãn Auto Layout: **`hug x hug`**
      - Các thuộc tính Component Properties (`Current variant`): `Color` (`Primary`), `Destructive` (`Off`), `State` (`Default`), `Show badge` (`Off`).

- **Mục 6 (`05. BUTTON PLACEMENT` — đánh số góc phải `06.`)**:
  - **Quy tắc & Nhãn chuẩn (English Spec)**:
    - Header: `uiux_hamad` | `06.`
    - Section & Title: `05.` / `BUTTON PLACEMENT`
    - 3 sơ đồ đặt vị trí nút theo hướng quét mắt (mũi tên xanh lá):
      - `Mobile`: Xếp chồng dọc full-width ở đáy màn hình — nút phụ `Schedule latter` *(nguyên văn)* ở trên, nút chính `Send now` nằm dưới cùng sát vùng ngón cái.
      - `Forms`: Căn lề trái thẳng trục dọc với các ô nhập liệu — nút chính `Send now` đặt bên trái trước, nút phụ `Schedule latter` đặt bên phải.
      - `Modals`: Đường quét mắt chữ **Z (Z-pattern)** từ tiêu đề trái -> nút `✕` phải -> góc dưới trái -> kết thúc tại góc dưới phải: đặt nút phụ `Maybe Later` bên trái và nút chính `Add to Timeline` ở ngoài cùng góc dưới bên phải.
  - **Giải thích & Bài học UX/UI**: Vị trí đặt Primary Button không cố định cứng nhắc mà phụ thuộc vào **mô hình quét mắt của từng ngữ cảnh**: trên **Form dài** mắt quét thẳng dọc mép trái (F-pattern / vertical scan) nên nút chính nằm bên trái; trong **Modal hộp thoại nhỏ** mắt quét theo hình chữ **Z** kết thúc ở góc dưới phải nên nút chính nằm ngoài cùng bên phải; còn trên **Mobile** nút chính nằm dưới cùng để ngón cái dễ với tới nhất.

- **Mục 7 (`06. BUTTON HIERARCHY` — đánh số góc phải `07.`)**:
  - **Quy tắc & Nhãn chuẩn (English Spec)**:
    - Header: `uiux_hamad` | `07.`
    - Section & Title: `06.` / `BUTTON HIERARCHY`
    - Body: `Use style to show importance. Primary is for main actions, secondary for normal actions, and tertiary for small actions.`
    - 3 cấp độ nút (`Get started now`):
      - `Primary`: Nút đổ nền đặc (solid fill) màu tím đậm, chữ trắng — dành cho hành động chính duy nhất.
      - `Secondary`: Nút nền trong suốt/trắng có viền mảnh (outline/stroke) màu tím, chữ tím — dành cho hành động thông thường.
      - `Tertiary`: Nút chữ thuần túy không nền không viền (ghost/text button) màu tím — dành cho các tác vụ nhỏ ít quan trọng.

- **Mục 8 (`07. BORDER RADIUS` — đánh số góc phải `08.`)**:
  - **Quy tắc & Nhãn chuẩn (English Spec)**:
    - Header: `uiux_hamad` | `08.`
    - Section & Title: `07.` / `BORDER RADIUS`
    - Body: `Rounded buttons are easier to notice and feel friendly, while sharp corners look more serious. Use them wisely.`
    - 3 mức bo góc (`Get started now`):
      - `Sharp (0-2 pt)`: Vuông sắc cạnh (`0–2pt`) — nghiêm túc, sang trọng, tài chính/editorial.
      - `Slightly rounder (4-16 pt)`: Bo góc vừa phải (`4–16pt`) — cân bằng, hiện đại, chuẩn SaaS phổ biến nhất.
      - `Fully rounded (40+ px)`: Bo tròn hoàn toàn dạng viên thuốc (`40+ px` / pill shape) — thân thiện, trẻ trung, thu hút mắt nhìn mạnh trên ứng dụng tiêu dùng.

- **Mục 9 (`08. KEEP TO ONE LINE` — đánh số góc phải `09.`)**:
  - **Quy tắc & Nhãn chuẩn (English Spec)**:
    - Header: `uiux_hamad` | `09.`
    - Section & Title: `08.` / `KEEP TO ONE LINE`
    - Body: `Make your button text short, clear, and easy to read, so it fits small screens and always stays on one visible line.`
    - So sánh trực quan (`😡` vs `😎`):
      - Trái (`😡`): Nhãn nút `Get started` / `now` bị rớt xuống 2 dòng trông tù túng, nghiệp dư.
      - Phải (`😎`): Nhãn nút `Get started now` nằm gọn gàng trên duy nhất 1 dòng ngang.
      - Quy tắc viết tay bên dưới: *`If text breaks into two lines, make it shorter.`*

---

---

### [Chuyên đề 05.08] How to design better buttons in UI Design — Cách thiết kế nút bấm (Buttons) chuẩn chỉnh hơn trong UI Design

  - **Post ID**: `7694754406650088756`
  - **Views**: `1,441`
  - **Likes / Comments / Saves / Date**: `46` Likes · `0` Comments · `38` Saves · Ngày đăng: `10-10`

- **Nội dung Quy chuẩn Chi tiết**:

  - **Mục 1 (`01.` — Cover / Trang bìa)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Header: ` | `01.`
      - Eyebrow: `DESIGN LIKE A PRO`
      - Title: `how to design better` / **`buttons`**
      - Author badge: `` / ``
      - Collage UI labels: `Get started now`, `Sign up`, `44 pt`, `font s...`, `9:41`, `What is your country of primary residence?`, `Country`, `United Kingdom`, `Continue`, `Get started`, `shar...`, `Sligh...`, `Fully...`
    - **Giải thích & Bài học UX/UI**: mục minh họa mở đầu tổng hợp trực quan các yếu tố cốt lõi cấu thành một hệ thống Button chuyên nghiệp trên Mobile/Web: kích thước vùng chạm tiêu chuẩn (`44pt`), vị trí đặt nút trong vùng ngón cái (`thumb zone`), độ bo góc (`border-radius`), và phân cấp thị giác giữa Primary/Secondary/Tertiary CTA.

  - **Mục 2 (`02.` — Nguyên tắc `01. Standard size`)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Header: `` / `` | `02.`
      - `01.`
      - **`Standard size`**
      - `The standard size of a mobile button should be minimum 44 pt tall. As far as the width goes, I usually try to make it full-width with at least 16 pt margins on side which gives me a 343 pt width. Font size is between 16-19 pt but I usually use 17 pt.`
      - Redline labels trên sơ đồ: `minimum tap target = 44x44 pt` · `22 pt` · `Get started now` · `48+ pt` · `343 pt` · `font size = 16-19 pt`
      - Footer: `Design like a pro` | `swipe next ->`
    - **Giải thích & Bài học UX/UI**: Nút bấm trên thiết bị di động phải đủ lớn để ngón tay cái chạm chính xác mà không bấm nhầm. Thiết kế nút kéo giãn hết chiều ngang khả dụng (`full-width`) trừ đi lề an toàn hai bên giúp tối ưu diện tích chạm ở cả tay trái lẫn tay phải.
    - **Thông số kỹ thuật & Công thức**:
      - **Minimum tap target (vùng chạm tối thiểu)**: `44x44 pt` (chiều cao tối thiểu `44 pt` theo chuẩn Apple HIG; thực tế thường dùng `48+ pt` để thoáng và dễ bấm hơn).
      - **Inner vertical redline / nửa chiều cao tham chiếu trên sơ đồ**: `22 pt` bên trái, tổng chiều cao khối nút `48+ pt` bên phải.
      - **Chiều rộng nút full-width trên khung iPhone chuẩn `375 pt`**: `375 pt - (16 pt × 2 side margins) = 343 pt` (`side margins >= 16 pt`).
      - **Font size nhãn nút**: `16–19 pt` (tác giả khuyến nghị mức chuẩn `17 pt` — khớp với kích thước Body/Headline mặc định của iOS SF Pro).

  - **Mục 3 (`03.` — Nguyên tắc `02. Placement`)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Header: `` / `` | `03.`
      - `02.`
      - **`Placement`**
      - `Whenever possible, I try to put my CTAs at a thumb’s reach, especially when they’re important navigational buttons. I put my destructive or supportive buttons out of reach, though.`
      - Mockup UI text (`9:41`): `What is your country of primary residence?` · `Country` · `United Kingdom` · `Continue`
      - Callout banner: `if possible, place CTAs in the thumb zone`
      - Footer: `Design like a pro` | `swipe next ->`
    - **Giải thích & Bài học UX/UI**: Đặt các nút điều hướng chính (Primary Navigational CTAs) nằm gọn trong **Thumb Zone** (vùng ngón tay cái vươn tới tự nhiên ở cạnh dưới màn hình). Ngược lại, các hành động mang tính phá hủy (Destructive actions như *Delete account*, *Cancel order*) hoặc nút phụ trợ ít dùng nên đặt xa tầm ngón cái để tránh thao tác nhầm (error prevention).
    - **Phân tích trực quan (Don't 😡 vs Do 😎)**:
      - **Giao diện sai (😡 Trái)**: Nút xanh `Continue` đặt ngay sát dưới ô chọn `Country` (`United Kingdom`) ở nửa trên màn hình — rơi vào vùng vàng/đỏ phải rướn ngón tay khi cầm điện thoại một tay.
      - **Giao diện đúng (😎 Phải)**: Nút xanh `Continue` được neo cố định xuống đáy màn hình (trên thanh Home Indicator), nằm trọn vẹn trong cung tròn màu xanh lá (`natural thumb zone`), giúp người dùng bấm chuyển bước tức thì.

  - **Mục 4 (`04.` — Nguyên tắc `03. Border radius`)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Header: `` / `` | `04.`
      - `03.`
      - **`Border radius`**
      - `Rounded rectangles are slightly more recognizeable by reducing congitive load needed to distinguish the edges. They also appear more “friendly” and approachable, while sharp corners might seem more “professional” and “serious”. Use them appropriately.`
      - Nhãn minh họa 3 cấp độ bo góc trên nút `Get started now`:
        - `sharp (0-2pt)`
        - `Slightly rounder (4-16pt)`
        - `Fully rounded (40+px)`
      - Footer: `Design like a pro` | `swipe next ->`
    - **Giải thích & Bài học UX/UI**: Hình chữ nhật bo góc giúp mắt người nhận diện ranh giới khối nút nhanh hơn với ít tải nhận thức (`cognitive load`) hơn do đường dẫn thị giác (mũi tên vàng bao quanh viền nút) lướt mượt qua góc thay vì bị khựng lại ở 4 góc nhọn 90 độ. Đồng thời, độ bo góc định hình cá tính thương hiệu (Brand Personality).
    - **Thông số kỹ thuật & Phân loại**:
      - **`sharp (0-2pt)`**: Góc vuông hoặc bo cực nhẹ `0–2pt` — mang sắc thái chuyên nghiệp, nghiêm túc, sang trọng (`"professional"` & `"serious"`, hợp ngành tài chính cao cấp, thời trang xa xỉ, báo chí).
      - **`Slightly rounder (4-16pt)`**: Bo góc vừa phải `4–16pt` — cân bằng giữa hiện đại và thân thiện, phổ biến nhất trong SaaS và ứng dụng tiêu dùng.
      - **`Fully rounded (40+px)`**: Dạng viên thuốc (`pill-shaped`, `border-radius >= 40px` hoặc `9999px`) — thân thiện, gần gũi, dễ tiếp cận (`"friendly"` & `approachable`) và thu hút sự chú ý mạnh cho CTA độc lập.

  - **Mục 5 (`05.` — Nguyên tắc `04. States`)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Header: `` / `` | `05.`
      - `04.`
      - **`States`**
      - `Each button state should be easily distinguishable from others. For mobile, it doesn’t matter if you have hover or focused states but default, active, and disabled should be easily recognizeable.`
      - 6 trạng thái minh họa:
        - `Continue` — `default`
        - `Continue` — `hover`
        - `Continue` — `active`
        - `Continue` — `disabled`
        - `Continue` — `focused`
        - `Loading...` — `progress`
      - Footer: `Design like a pro` | `swipe next ->`
    - **Giải thích & Bài học UX/UI**: Mọi button trong Design System phải định nghĩa rõ các trạng thái phản hồi tương tác (interactive feedback states). Trên màn hình cảm ứng Mobile không có chuột nên `hover` ít xuất hiện (tuy nhiên `focused` vẫn quan trọng cho bàn phím rời/trợ năng), còn 3 trạng thái bắt buộc phải phân biệt rõ bằng mắt thường là `default`, `active` (pressed), và `disabled`, kèm theo `progress` (`Loading...`) để ngăn người dùng bấm đúp khi đang gửi dữ liệu.
    - **Phân tích trực quan 6 trạng thái**:
      - **`default`**: Nền xanh dương tươi chủ đạo, chữ trắng `Continue` rõ nét.
      - **`hover`**: Nền xanh dương đậm hơn một bậc (tăng độ sâu khi rê chuột).
      - **`active`**: Nền xanh nhạt (light tint), chữ xanh đậm — tạo phản hồi thị giác rõ ràng ngay khoảnh khắc nhấn giữ.
      - **`disabled`**: Nền xám xanh nhạt (muted grey-blue), chữ xám mờ — báo hiệu hành động chưa khả dụng.
      - **`focused`**: Nền xanh chuẩn kèm vòng hào quang xanh sáng bên ngoài (`outer focus ring`) và khung viền mảnh quanh chữ bên trong hỗ trợ điều hướng bàn phím (`Tab` focus).
      - **`progress`**: Nền xanh chuẩn, nhãn đổi thành `Loading...` báo hiệu hệ thống đang xử lý tác vụ bất đồng bộ.

  - **Mục 6 (`06.` — Nguyên tắc `05. Hierarchy`)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Header: `` / `` | `06.`
      - `05.`
      - **`Hierarchy`**
      - `Style hierarchy is super important to communicate the importance of each action. Primary should be your most prominent CTA, secondary with medium emphasis, and tertiary should be used for an action with the least importance.`
      - 3 cấp độ nút `Get started now`: `primary` · `secondary` · `tertiary`
      - Footer: `Design like a pro` | `swipe next ->`
    - **Giải thích & Bài học UX/UI**: Phân cấp kiểu dáng (Style Hierarchy) giúp người dùng nhận biết ngay hành động nào quan trọng nhất trên màn hình mà không cần đọc kỹ từng nút:
      - **`primary` (High emphasis)**: Nút đặc (`Solid fill` màu thương hiệu xanh dương + chữ trắng) — dành riêng cho 1 hành động chính duy nhất trên màn hình.
      - **`secondary` (Medium emphasis)**: Nút viền (`Outline / Ghost button` nền trắng/trong suốt + viền mảnh `1pt` màu xanh + chữ xanh đậm) — dành cho hành động quan trọng thứ hai.
      - **`tertiary` (Low emphasis)**: Nút chữ thuần (`Text-only button` không nền, không viền, chỉ có chữ xanh đậm) — dành cho hành động ít quan trọng nhất (như *Skip*, *Cancel*, *Learn more*).

  - **Mục 7 (`07.` — Nguyên tắc `06. “Invisible” padding`)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Header: `` / `` | `07.`
      - `06.`
      - **`“Invisible” padding`**
      - `Whenever you’re designing your button groups, you should always remember about the tap targets. Don’t let devs correct the designs for you, remember about the minimum accessibility requirements to create a good user experience.`
      - UI Buttons: `Get started now` · `Sign up`
      - Callout: `Make the clickable area minimum 44pt tall`
      - Footer: `Design like a pro` | `swipe next ->`
    - **Giải thích & Bài học UX/UI**: Với các nút Tertiary (chỉ có chữ, không có nền bao ngoài như `Sign up`), nhiều designer chỉ bọc frame sát vào dòng chữ khiến vùng bấm thực tế chỉ cao ~16–20pt, cực kỳ khó chạm và dễ bấm nhầm vào nút Primary nằm ngay sát trên. Phải chủ động thiết kế vùng đệm vô hình (`"Invisible" padding`) trực tiếp trong Figma component thay vì phó mặc cho lập trình viên tự sửa.
    - **Thông số kỹ thuật & Phân tích trực quan (😡 vs 😎)**:
      - **Giao diện sai (😡 Trái)**: Khung bounding-box nét đứt của nút phụ `Sign up` bó chặt quanh chữ, chiều cao quá thấp và nằm sát rạt nút `Get started now`.
      - **Giao diện đúng (😎 Phải)**: Khung bounding-box nét đứt của nút `Sign up` được mở rộng padding trên/dưới để đạt **chiều cao vùng bấm tối thiểu `44pt`** (`Make the clickable area minimum 44pt tall`), đảm bảo chuẩn trợ năng cảm ứng.

  - **Mục 8 (`08.` — Nguyên tắc `07. Keep it to one line`)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Header: `` / `` | `08.`
      - `07.`
      - **`Keep it to one line`**
      - `When designing your buttons you have to remember about responsiveness and how your buttons might look on the smallest devices. Don’t make your text too long if you can’t fit it into a frame. Try to keep it to one line at all times.`
      - UI Buttons: `Get started` / `now` (2 dòng) vs `Get started` (1 dòng)
      - Callout: `If your text breaks in two lines, reduce it`
      - Footer: `Design like a pro` | `swipe next ->`
    - **Giải thích & Bài học UX/UI**: Nhãn nút bấm bị rớt xuống 2 dòng làm nút phình cao bất thường, phá vỡ nhịp điệu thị giác và giảm tốc độ quét mắt trên các màn hình nhỏ (như iPhone SE / màn hình chia đôi). Luôn kiểm thử tính đáp ứng (`responsiveness`) trên khung thiết bị nhỏ nhất và viết microcopy cô đọng để nhãn luôn nằm gọn trên **1 dòng duy nhất**.
    - **Phân tích trực quan (😡 vs 😎)**:
      - **Giao diện sai (😡 Trái)**: Nút `Get started now` bị ngắt thành 2 dòng (`Get started` / `now`), trông chật chội và thiếu chuyên nghiệp.
      - **Giao diện đúng (😎 Phải)**: Rút gọn copy từ `"Get started now"` thành `"Get started"`, vừa vặn hoàn hảo trên 1 dòng mà vẫn giữ nguyên ý nghĩa hành động.

  - **Mục 9 (`09.` — Nguyên tắc `08. Accessibility first` — mục minh họa cuối)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Header: `` / `` | `09.`
      - `08.`
      - **`Accessibility first`**
      - `You need at least 3.5-4.0 contrast ratio for large text, and 4:5 for small text to make your digital elements readable by people with disabilities. You’re designign for a whole spectrum of users. If you can read it well, it doesn’t mean everyone can read it too.`
      - Callout đầu thẻ: `Make sure your elements are AA compliant 👍`
      - Bảng đo độ tương phản (Contrast Checker UI):
        - Trái (😡): Nút `Get started` · `A` · `Reset` · `Text lightness` · `Background lightness` · `Contrast Ratio 2.11` · `❌ AA` · `❌ AAA`
        - Phải (😎): Nút `Get started` · `A` · `Reset` · `Text lightness` · `Background lightness` · `Contrast Ratio 4.37` · `✅ AA` · `❌ AAA`
      - Footer: `Design like a pro` | `swipe next ->`
    - **Giải thích & Bài học UX/UI**: Thiết kế cho toàn bộ phổ người dùng (bao gồm người khiếm thị nhẹ, mù màu, người lớn tuổi hoặc người đang nhìn màn hình dưới nắng gắt) chứ không chỉ cho đôi mắt khỏe mạnh của designer trên màn hình chuẩn màu. Các nút Secondary/Tinted dùng nền màu nhạt + chữ màu cùng tông rất dễ rớt độ tương phản nếu không kiểm tra bằng công cụ đo WCAG.
    - **Thông số kỹ thuật & Chuẩn tương phản**:
      - trên mẫu thiết kế tác giả ghi ngưỡng thực hành `3.5–4.0` cho chữ lớn (`large text`) và `4:5` (tức chuẩn **WCAG 2.1 Level AA**: `4.5:1` cho chữ nhỏ thông thường và `3.0:1` cho chữ lớn `>= 18pt` thường hoặc `>= 14pt bold` ~ `18.66px bold`).
      - **Ví dụ đo trực quan**:
        - **Sai (😡)**: Chữ xanh nhạt trên nền xanh pastel chỉ đạt `Contrast Ratio 2.11` -> trượt cả `AA` lẫn `AAA`.
        - **Đúng (😎)**: Kéo thanh `Text lightness` tối xuống thành xanh navy đậm trên nền xanh pastel, đẩy tỷ lệ lên `Contrast Ratio 4.37` -> đạt chuẩn `AA` cho chữ tiêu đề/nút in đậm (để đạt AA nghiêm ngặt cho chữ nhỏ mọi kích cỡ, nên tăng nhẹ lên `>= 4.5:1`).

---

---

### [Chuyên đề 05.09] Buttons guide in UI Design — Cẩm Nang Toàn Diện Thiết Kế Nút Bấm (Buttons) Trong UI

  - **Post ID**: `7692511572052282645`

- **Nội dung Quy chuẩn Chi tiết**:

  - **Mục 1 (Cover — `idx=0`)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Thương hiệu trên đầu: `⚡ Supercharge Design`
      - Tiêu đề chính: `Superior UI buttons design guide` (`design guide` tô màu đỏ cam san hô)
      - Minh họa trực quan kèm thông số Redline:
        - Nút trái (`✕` đỏ): `+ Button` với padding trái `20` và padding phải `20` (bàn tay 3D đang chỉ vào).
        - Nút phải (`✓` xanh lá): `+ Button` với padding trái (phía có dấu `+`) giảm xuống `12` và padding phải giữ nguyên `20`.
    - **Thông số kỹ thuật**:
      - Padding bất đối xứng quang học cho nút có icon bên trái: `padding-left: 12px`, `padding-right: 20px` (`✓`) thay vì đối xứng cơ học `20px` – `20px` (`✕`).

  - **Mục 2 (`idx=1`) — Kích thước nút và khoảng cách giữa các vùng chạm (Sizes & spacing)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Tiêu đề: `Sizes & spacing`
      - **Hàng 1 — Cấu tạo kích thước nút cơ bản**:
        1. Nút chỉ có chữ (`Button`): chiều cao `40`, padding trái `20`, padding phải `20`, chiều rộng `Flexible width`.
        2. Nút chỉ có icon thùng rác (`Icon-only button`): chiều cao `40`, chiều rộng `40`, icon ở giữa cao `20`.
        3. Nút có cả icon thùng rác + chữ (`Button`): chiều cao `40` (biểu tượng thùng rác đặt bên trái), padding trái `12`, khoảng cách (`gap`) giữa icon và chữ `4`, padding phải `20`, chiều rộng `Flexible width`.
      - **Bảng thông số Typography Figma**:
        - Font family: `Biennale`
        - Font weight: `SemiBold`
        - Font size: `15` (`15px`)
        - Line-height: `20` (`20px`)
        - Letter-spacing: `0%`
      - **Hàng 2 — Khoảng cách giữa các nút tròn theo kích thước vùng chạm**:
        - `Small`: `44px button` → khoảng cách giữa 2 nút = `32` (`32px`)
        - `Medium`: `56px button` → khoảng cách giữa 2 nút = `24` (`24px`)
        - `Large`: `72px button` → khoảng cách giữa 2 nút = `12` (`12px`)
      - Ghi chú chân trang: `"The bigger the touch targets are, the less spacing between them is needed"`
    - **Thông số kỹ thuật & Công thức (100% đầy đủ)**:
      - Chiều cao nút tiêu chuẩn minh họa: `40px`.
      - Text-only button: `padding: 0 20px`, `height: 40px`, `width: auto (Flexible width)`.
      - Icon-only button: `width: 40px`, `height: 40px`, kích thước icon bên trong `20px` (tỷ lệ icon = `50%` kích thước nút vuông).
      - Icon + Text button: `padding-left: 12px`, `icon-to-label gap: 4px`, `padding-right: 20px`, `height: 40px`.
      - Typography nhãn nút: Font `Biennale`, `SemiBold`, size `15`, line-height `20`, tracking `0%`.
      - Quy luật tỷ lệ nghịch giữa kích thước vùng chạm (`Touch Target`) và khoảng cách an toàn chống bấm nhầm (`Gap`):
        - Nút nhỏ `44px` → cần khoảng cách `32px`
        - Nút vừa `56px` → cần khoảng cách `24px`
        - Nút lớn `72px` → chỉ cần khoảng cách `12px`

  - **Mục 3 (`idx=2`) — Cỡ chữ theo thiết bị & Cân bằng quang học Padding (Font size & padding)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Tiêu đề: `Font size & padding`
      - **Cỡ chữ theo thiết bị**:
        - `Mobile`: `font size 14-16pt`
        - `Tablet`: `font size 14-17pt`
        - `Desktop`: `font size 15-20pt`
      - **So sánh Padding quang học bên dưới**:
        1. Nút `+ Button` có padding trái `20` – phải `20` → đánh dấu `✕` (Sai)
        2. Nút `+ Button` có padding trái `12` – phải `20` → đánh dấu `✓` (Đúng)
        3. Nút `Button` (không có icon) có padding trái `20` – phải `20` → đánh dấu `✓` (Đúng)
      - Ghi chú mũi tên chỉ vào nút số 2: `"Using a smaller padding on the side with an icon achieves optical balance"`
    - **Thông số kỹ thuật & Giải thích UX/UI**:
      - Quy chuẩn cỡ chữ nhãn nút đa nền tảng: **Mobile `14–16pt`**, **Tablet `14–17pt`**, **Desktop `15–20pt`**.
      - **Nguyên lý Cân bằng quang học (Optical Balance)**: Bản thân biểu tượng (`+` hoặc icon vector) có khoảng rỗng bao quanh nét vẽ nhiều hơn khối chữ đặc. Nếu để padding hai đầu bằng nhau (`20px` – `20px`), phía bên có icon sẽ trông bị hở rộng hơn, làm cụm nội dung như bị lệch sang phải. Giảm padding phía có icon xuống `12px` (giữ bên chữ `20px`) giúp tâm thị giác cân bằng hoàn hảo.

  - **Mục 4 (`idx=3`) — Các trạng thái tương tác & Biến thể loại nút (States & button types)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Đầu trang: `` · `there's more ↷`
      - Tiêu đề: `States & button types`
      - **Ma trận 4 hàng trạng thái × 4 cột loại nút**:
        - Hàng 1 (`Default` — màu tím chuẩn): `Default` · `+ Default` · `Default +` · `[ + ]`
        - Hàng 2 (`Focused` — có vòng `focus ring` tím nhạt bao ngoài): `Focused` · `+ Focused` · `Focused +` · `[ + ]`
        - Hàng 3 (`Hover` — màu tím đậm hơn kèm bóng đổ nhẹ): `Hover` · `+ Hover` · `Hover +` · `[ + ]`
        - Hàng 4 (`Disabled` — giảm độ đậm / mờ tím nhạt): `Disabled` · `+ Disabled` · `Disabled +` · `[ + ]`
      - **Banner khóa học phía dưới**:
        - `Join our 5-star rated practical Advanced Figma Video Course`
    - **Giải thích & Bài học UX/UI**:
      - Khi xây dựng Design System, mỗi kiểu nút (Text-only, Leading-icon, Trailing-icon, Icon-only) bắt buộc phải thiết kế đầy đủ tối thiểu 4 trạng thái tương tác: `Default` (mặc định), `Focused` (hỗ trợ điều hướng bàn phím `Tab` cho Accessibility với focus ring rõ ràng), `Hover` (phản hồi khi rê chuột) và `Disabled` (vô hiệu hóa khi chưa đủ điều kiện thực thi).

  - **Mục 5 (`idx=4`) — Đóng gói nút thành Component linh hoạt trong Figma (Button as a component)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Tiêu đề: `Button as a component`
      - Phụ đề: `Once all states are designed, create a flexible button component from them`
      - Phím tắt Figma hiển thị: `Create component ⌘⌥K` (`or` bấm biểu tượng kim cương 4 cạnh trên thanh công cụ trên cùng → tạo ra `❖ Component`)
      - Minh họa Component `Default` với chế độ Auto Layout: `hug × hug`
      - Bảng `Component Properties` của `◇ Button` bên trái:
        - `Color`: `Destructive v` (Variant property)
        - `Icon`: `ON` (Boolean toggle đang bật màu xanh)
        - `Label`: `ON` (Boolean toggle đang bật màu xanh)
        - `Disabled`: `OFF` (Boolean toggle đang tắt)
        - `Small Button`: `OFF` (Boolean toggle đang tắt)
    - **Thông số kỹ thuật Figma**:
      - Phím tắt tạo Component trên macOS: `⌘⌥K` (`Cmd + Option + K`; tương đương `Ctrl + Alt + K` trên Windows).
      - Chế độ co giãn kích thước Auto Layout: `hug × hug` (`Hug contents` theo cả chiều ngang và chiều dọc để nút tự co giãn theo độ dài chữ).
      - Cấu trúc thuộc tính Component hiện đại: Kết hợp Variant (`Color: Destructive/...`) với các thuộc tính Boolean (`Icon`, `Label`, `Disabled`, `Small Button`) giúp giảm số lượng biến thể thừa trong thư viện.

  - **Mục 6 (`idx=5`) — Vị trí đặt nút theo luồng quét mắt (Button placement)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Tiêu đề: `Button placement`
      - Chú giải đường dẫn màu xanh ngọc: `● Reading pattern`
      - **3 bố cục đặt nút theo ngữ cảnh**:
        1. **`Mobile`**: Đường quét mắt dọc từ trên xuống dưới dọc cạnh trái màn hình → ở đáy màn hình xếp chồng 2 nút full-width: nút phụ `Schedule Later` ở trên, nút chính `Send Now` (màu tím đậm) nằm **dưới cùng** sát ngón cái.
        2. **`Forms` (Desktop/Web)**: Đường quét mắt thẳng đứng dọc mép trái qua các nhãn và ô input → ở cuối form đặt nút chính `Send Now` **căn trái đầu tiên**, tiếp theo bên phải là nút phụ `Schedule Later`.
        3. **`Modals` (Hộp thoại nổi)**: Đường quét mắt theo hình **chữ Z (`Z-pattern`)** từ tiêu đề trái trên → sang nút đóng `×` góc phải trên → chéo xuống góc trái dưới (trình phát video `00:00 / 01:50`) → sang phải dưới kết thúc tại cụm nút căn phải: nút phụ `Maybe Later` bên trái và nút chính `Add to Timeline` (tím đậm) ở **ngoài cùng bên phải**.
    - **Giải thích & Bài học UX/UI**:
      - Không có một vị trí đặt nút cứng nhắc cho mọi màn hình; vị trí đúng phụ thuộc vào **quỹ đạo mắt đọc (`Reading pattern`)**:
        - **Form một cột**: mắt đang neo dọc mép trái → đặt Primary CTA căn trái ngay dưới ô cuối cùng giúp mắt không phải nhảy sang góc xa.
        - **Modal / Dialog**: mắt quét kết thúc ở góc dưới bên phải theo chữ Z → đặt Primary CTA ở ngoài cùng góc dưới phải.
        - **Mobile**: ưu tiên vùng ngón cái dễ với tới nhất và trình tự đọc từ trên xuống → đặt Primary CTA full-width ở đáy dưới cùng.

  - **Mục 7 (`idx=6` — mục minh họa cuối) — Mẹo nâng cao: Microcopy & Phân biệt kiểu dáng nút với liên kết (Microcopy & styling)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Nhãn phụ: `SUPERCHARGED BONUS TIPS`
      - Tiêu đề chính: `Microcopy & styling`
      - **Phần 1 — `Clarify the primary button CTA`**:
        - Mô tả: `For example, clarify if the primary button finalizes the order`
        - Thang đo 3 nút từ trái sang phải (`Unclear copy` ◄──────► `Clear copy`):
          1. `Done` (Mơ hồ — người dùng sợ bấm vào có bị trừ tiền ngay không hay chỉ đóng bước hiện tại)
          2. `Buy` (Tương đối rõ nhưng chung chung)
          3. `Buy BTC` (Rõ ràng tuyệt đối — dùng động từ hành động cụ thể + đối tượng chính xác)
      - **Phần 2 — `Use proper button styling`**:
        - Mô tả: `Differentiate links and buttons`
        - Hàng trên (`✕` đỏ): `[ Primary ]` (nút đặc tím) · `[ Secondary ]` (nút viền tím nền nhạt) · `This is link` (có gạch chân giống hyperlink đặt làm nút cấp 3).
        - Hàng dưới (`✓` xanh lá): `[ Primary ]` (nút đặc tím) · `[ Secondary ]` (nút viền tím nền nhạt) · `Button text` (nút chữ `Ghost/Tertiary button` in đậm màu tím, **không gạch chân**).
    - **Giải thích & Bài học UX/UI**:
      - **Về Microcopy**: Đặc biệt trong luồng thanh toán/tài chính, tuyệt đối tránh các nhãn mơ hồ như `Done`, `Continue`, `Submit`; hãy ghi rõ hành động + đối tượng (`Buy BTC`) để xóa bỏ tâm lý lo lắng khi bấm nút chốt đơn.
      - **Về Styling**: Ghi nhớ quy tắc ngữ nghĩa trong UI — **Links (`<a>` có gạch chân) dùng để điều hướng sang trang khác**, còn **Buttons dùng để kích hoạt hành động trên trang hiện tại**. Nút cấp 3 (`Tertiary / Text Button`) phải được thiết kế như nhãn chữ nút (`Button text` không gạch chân), không làm giả gạch chân của hyperlink gây nhầm lẫn mô hình tư duy người dùng.

---

---

### [Chuyên đề 05.10] Taps area Tips in UI Design — Quy Chuẩn Vùng Chạm Cảm Ứng (Touch Targets & Thumb Zone Specs)

  - **Original Creator trên mẫu thiết kế**: ``

- **Nội dung Quy chuẩn Chi tiết**:

  - **Mục 1 (Cover — `01 / 07`)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Nửa trên nền trắng: `TAP TARGETS ARE NOT`
      - Nửa dưới nền đen: `24PX`
      - Footer: `` · `01 / 07`
    - **Giải thích & Bài học UX/UI**: Nhấn mạnh sai lầm kỹ thuật cực kỳ phổ biến khi thiết kế giao diện di động: để vùng nhận diện chạm (hit area / tap target) bằng đúng kích thước hiển thị của icon (`24px`), khiến người dùng bấm trượt liên tục.

  - **Mục 2 (`02 / 07` — FIX 01 • ICONS: PAD IT TO 44)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Header: `FIX 01 • ICONS`
      - Title: `PAD IT TO 44`
      - Thanh điều hướng trên (`✕ 24 × 24 hit area`): Tiêu đề `Workout` kèm 3 icon `<`, `Share`, `•••` có đường viền vùng chạm nét đứt đỏ bó sát kích thước `24 × 24`.
      - Thanh điều hướng dưới (`✓ 44 × 44 hit area`): Tiêu đề `Workout` kèm 3 icon `<`, `Share`, `•••` giữ nguyên nét vẽ nhỏ gọn nhưng đường viền vùng chạm nét đứt xanh lá mở rộng đạt chuẩn `44 × 44`.
      - Footer: `` · `02 / 07`
    - **Thông số kỹ thuật & Công thức Figma Auto Layout**:
      - Giữ nguyên kích thước vector icon ở mức `24×24px`, bọc icon trong một Frame Auto Layout có `padding: 10px` cả 4 phía (`24 + 10×2 = 44px`) để tạo vùng chạm vô hình **`44×44px`** mà không làm icon bị phình to thô kệch.

  - **Mục 3 (`03 / 07` — FIX 02 • ROWS: THE WHOLE ROW TAPS)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Header: `FIX 02 • ROWS`
      - Title: `THE WHOLE ROW TAPS`
      - Thẻ cài đặt trái (`✕ switch only`): 3 hàng `Wi-Fi` (On), `Bluetooth` (On), `Airplane mode` (Off) — vùng chạm nét đứt đỏ chỉ giới hạn quanh nút gạt Switch bên phải hàng `Bluetooth`.
      - Thẻ cài đặt phải (`✓ whole row`): Vùng chạm nét đứt xanh lá bao phủ trọn vẹn cả chiều rộng và chiều cao của toàn bộ hàng `Bluetooth`.
      - Footer: `` · `03 / 07`
    - **Giải thích & Bài học UX/UI**: Trong các danh sách cài đặt, checkbox hoặc radio list, hãy gắn sự kiện click/tap lên **toàn bộ khung hàng (`<label>` / full-row container)** thay vì chỉ gắn vào nút công tắc nhỏ ở góc phải, giúp thao tác bằng một tay (cả tay trái lẫn tay phải) nhanh và chuẩn xác hơn nhiều lần theo Định luật Fitts.

  - **Mục 4 (`04 / 07` — FIX 03 • CLOSE: A BIGGER X)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Header: `FIX 03 • CLOSE`
      - Title: `A BIGGER X`
      - Bottom sheet trái (`✕ 16 × 16`): `Filters` (`Price ▸`, `Rating ▸`) với dấu `✕` góc trên phải có vùng chạm chỉ `16 × 16`.
      - Bottom sheet phải (`✓ 44 × 44`): `Filters` (`Price ▸`, `Rating ▸`) với dấu `✕` đặt trong nút tròn xám nhạt có khung vùng chạm `44 × 44`.
      - Footer: `` · `04 / 07`
    - **Giải thích & Phân tích trực quan**: Nút đóng `✕` trên Modal/Sheet là một trong những nút được chạm nhiều nhất nhưng lại hay bị thiết kế bé li ti (`16×16px`), làm người dùng bấm nhầm vào các hàng bên dưới hoặc không đóng nổi hộp thoại. Luôn bọc nút đóng trong khung `44×44px` (tốt nhất có nền tròn nhẹ để định vị rõ mắt).

  - **Mục 5 (`05 / 07` — FIX 04 • REACH: BOTTOM, NOT TOP)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Header: `FIX 04 • REACH`
      - Title: `BOTTOM, NOT TOP`
      - Điện thoại trái (`✕ top corner`): `9:41` · Top bar `Cancel` | `New workout` | `Save` (khung nét đứt đỏ ở góc trên cùng bên phải) · Các trường `Name: Morning run`, `Duration: 45 min`, `Notes: Add a note`.
      - Điện thoại phải (`✓ bottom, full width`): `9:41` · Top bar `Cancel` | `New workout` · Cùng các trường nhập liệu · Nút CTA chính nền đen kéo rộng toàn chiều ngang đặt sát đáy màn hình: `Save Workout` (khung nét đứt xanh lá).
      - Footer: `` · `05 / 07`
    - **Giải thích & Công thái học di động (Thumb Zone Ergonomics)**: Trên điện thoại màn hình 6.1"–6.9" hiện đại, góc trên cùng bên phải đòi hỏi người dùng phải rướn ngón cái hết cỡ hoặc đổi tư thế cầm máy dễ làm rơi điện thoại. Hãy đưa Primary CTA xuống cạnh dưới màn hình (`bottom, full width`) nơi ngón cái nghỉ tự nhiên.

  - **Mục 6 (`06 / 07` — CHEAT SHEET: STEAL THESE 6)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Header: `CHEAT SHEET`
      - Title: `STEAL THESE 6`
      - Bảng tổng hợp 100% thông số chuẩn quốc tế về kích thước vùng chạm:
        1. `44 × 44 pt` — `iOS default · Apple`
        2. `28 × 28 pt` — `iOS minimum · Apple`
        3. `48 × 48 dp` — `Android minimum · Google`
        4. `24 × 24 px` — `web minimum · WCAG AA`
        5. `44 × 44 px` — `web, enhanced · WCAG AAA`
        6. `24 in 44` — `the icon inside the target`
      - Footer: `` · `06 / 07`
    - **Thông số kỹ thuật cốt lõi cần thuộc lòng**:
      - **Apple iOS (HIG)**: Mặc định khuyến nghị `44 × 44 pt`, tối thiểu tuyệt đối trong vùng chật không dưới `28 × 28 pt`.
      - **Google Android (Material 3)**: Tối thiểu `48 × 48 dp` (~9mm kích thước vật lý đầu ngón tay).
      - **Web Accessibility (W3C WCAG 2.2)**: Tối thiểu cấp độ AA là `24 × 24 CSS px` (SC 2.5.8), cấp độ nâng cao AAA là `44 × 44 CSS px` (SC 2.5.5).
      - **Quy tắc đóng gói Icon**: Icon hiển thị `24 × 24` nằm chính tâm vùng chạm `44 × 44` (`24 in 44`).

---

---

### [Chuyên đề 05.11] Secmented Control Tips in UI Design — Bí Quyết Thiết Kế Segmented Control (Thanh Chuyển Đổi Phân Đoạn) Chuẩn Hệ Thống UI


- **Nội dung Quy chuẩn Chi tiết**:

  - **Mục 1 (Tổng quan chuyên đề)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Tiêu đề chính: `How to design a segmented control`
      - Tác giả góc dưới trái: ``
    - **Giải thích & Bài học UX/UI**: mục minh họa mở đầu giới thiệu chủ đề thiết kế **Segmented Control** — thành phần điều khiển phân đoạn giúp người dùng chuyển đổi tức thì giữa các chế độ xem (views), bộ lọc trạng thái hoặc khoảng thời gian trên cùng một ngữ cảnh màn hình.

  - **Mục 2 (`01` — Các mẫu Segmented Control thực tế)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Tiêu đề: `1. Segmented control examples`
      - Phụ đề: `See it in action. Real-world UI patterns.`
      - Đánh số góc dưới phải: `01`
      - Văn bản bên trong 5 mẫu UI thực tế:
        1. Bộ chuyển giao diện Sáng/Tối/Hệ thống (chỉ dùng icon): `[System/Monitor icon]` (đang chọn) | `[Sun icon]` | `[Moon icon]`
        2. Bộ chọn khung thời gian biểu đồ: `1D` | `1W` | `1M` | `1Y` (đang chọn) | `All`
        3. Bộ chọn chu kỳ thanh toán kèm nhãn giảm giá: `Monthly` | `Quaterly` *(nguyên văn trên mẫu thiết kế)* | `Yearly` kèm badge `-40%` (đang chọn)
        4. Bộ lọc trạng thái công việc kèm số đếm: `All` `7` (đang chọn) | `Active` `15` | `Done` `8`
        5. Bộ chuyển đổi chế độ xem Dashboard kèm icon & chấm thông báo: `[Gauge icon] Overview` (đang chọn) | `[Chart icon] Analytics •` | `[Document icon] Reports`
    - **Giải thích & Bài học UX/UI**:
      - Segmented Control cực kỳ linh hoạt cho **2–5 lựa chọn loại trừ lẫn nhau (mutually exclusive options)**: chuyển theme (System/Light/Dark), lọc thời gian tài chính (`1D`–`All`), chọn gói giá SaaS (`Monthly`/`Quarterly`/`Yearly` có gắn tag ưu đãi `-40%` thúc đẩy chuyển đổi), lọc danh sách tác vụ kèm badge số lượng theo màu trạng thái, và chuyển tab con trong trang quản trị.
    - **Phân tích trực quan**:
      - Hai kiểu nhấn mạnh trạng thái đang chọn (`Active`) phổ biến nhất đều được minh họa rõ: (1) **Elevated White Pill** (nền trắng nổi bật có bóng đổ nhẹ trên rãnh xám nhạt cho giao diện trung tính như Theme, Status, Overview) và (2) **Solid Brand Pill** (nền tím/indigo đậm chữ trắng cho các lựa chọn mang tính hành động hoặc nhấn mạnh giá trị như `1Y` và `Yearly -40%`).

  - **Mục 3 (`02` — Giải phẫu cấu trúc thành phần)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Tiêu đề: `2. Structure`
      - Phụ đề: `Breaking down the foundational structural parts and how they fit together.`
      - Đánh số góc dưới phải: `02`
      - Các nhãn giải phẫu (5 callout pills nền đen chữ trắng trỏ vào thành phần mẫu `[ (vòng tròn nét đứt) | Button • 7 | > ]`):
        - `Leading icon` (trỏ vào vòng tròn nét đứt bên trái)
        - `Content` (trỏ vào khung bao nội dung trung tâm chứa chữ `Button`)
        - `Status badge` (trỏ vào chấm tròn màu xanh dương `•` nằm ngay sau chữ `Button`)
        - `Badge tag` (trỏ vào ô vuông bo góc nền xám chứa con số `7`)
        - `Trailing icon` (trỏ vào icon mũi tên chevron `>` ở ngoài cùng bên phải)
    - **Giải thích & Bài học UX/UI**:
      - Khi xây dựng Master Component cho Segmented Control Item trong Design System (Figma), cần thiết kế kiến trúc mở gồm 5 slot theo thứ tự từ trái sang phải: `Leading icon` (icon đại diện) → `Content` (nhãn chữ chính) → `Status badge` (chấm tròn báo có cập nhật mới) → `Badge tag` (bộ đếm số lượng item) → `Trailing icon` (icon phụ phía sau). Các slot phụ có thể bật/tắt bằng Boolean properties trong Figma mà không làm vỡ bố cục Auto Layout.

  - **Mục 4 (`03` — Hệ thống kích thước, bố cục & quy tắc Padding)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Tiêu đề: `3. Sizes & layout`
      - Phụ đề: `Compact, regular, and padding rules.`
      - Đánh số góc dưới phải: `03`
      - Văn bản mẫu trong cả 5 kích thước: `Button` · chấm xanh `•` · tag `7` · `>`
    - **Thông số kỹ thuật & Công thức (100% đầy đủ từng con số redline trên 5 biến thể kích thước)**:
      - **Công thức toán học cốt lõi của hệ thống**:
        $$\text{Tổng chiều cao nút (Total Height)} = \text{Kích thước Leading Icon} + 2 \times \text{Vertical Padding}$$
      - **Biến thể 1 — Extra Compact (`24px` height — góc trên trái)**:
        - Tổng chiều cao (`Height`): `24px`
        - Padding trên / dưới (`Top / Bottom padding`): `6px` trên, `6px` dưới
        - Padding trái (`Left padding`): `6px`
        - Kích thước `Leading icon`: `12px`
        - Kích thước `Status badge` (chấm tròn): `4px`
        - Khoảng cách giữa các phần tử bên trong (`Internal gap`): `6px`
      - **Biến thể 2 — Compact (`28px` height — góc trên phải)**:
        - Tổng chiều cao (`Height`): `28px`
        - Padding trên / dưới (`Top / Bottom padding`): `6px` trên, `6px` dưới
        - Padding trái (`Left padding`): `6px`
        - Kích thước `Leading icon`: `16px`
        - Kích thước `Status badge` (chấm tròn): `6px`
        - Chiều rộng `Badge tag` (`7`): `16px`
        - Khoảng cách giữa các phần tử (`Internal gap`): `6px`
      - **Biến thể 3 — Regular (`32px` height — giữa bên trái)**:
        - Tổng chiều cao (`Height`): `32px`
        - Padding trên / dưới (`Top / Bottom padding`): `6px` trên, `6px` dưới
        - Padding trái (`Left padding`): `6px`
        - Kích thước `Leading icon`: `20px`
        - Kích thước `Status badge` (chấm tròn): `6px`
        - Chiều rộng `Badge tag` (`7`): `16px`
        - Khoảng cách giữa các phần tử (`Internal gap`): `6px`
      - **Biến thể 4 — Large (`40px` height — giữa bên phải)**:
        - Tổng chiều cao (`Height`): `40px`
        - Padding trên / dưới (`Top / Bottom padding`): `10px` trên, `10px` dưới
        - Padding trái (`Left padding`): `10px`
        - Kích thước `Leading icon`: `20px`
        - Kích thước `Status badge` (chấm tròn): `8px`
        - Chiều rộng `Badge tag` (`7`): `20px`
        - Khoảng cách giữa các phần tử (`Internal gap`): `6px`
      - **Biến thể 5 — Extra Large (`48px` height — góc dưới trái)**:
        - Tổng chiều cao (`Height`): `48px`
        - Padding trên / dưới (`Top / Bottom padding`): `12px` trên, `12px` dưới
        - Padding trái (`Left padding`): `12px`
        - Kích thước `Leading icon`: `24px`
        - Kích thước `Status badge` (chấm tròn): `8px`
        - Chiều rộng `Badge tag` (`7`): `24px`
        - Khoảng cách giữa các phần tử (`Internal gap`): `6px`
    - **Giải thích & Bài học UX/UI**:
      - Khoảng cách nội bộ (`gap: 6px`) được giữ nhất quán tuyệt đối xuyên suốt cả 5 kích cỡ (`24px` → `48px`), trong khi padding ngoài (`6px` → `10px` → `12px`), cỡ icon (`12px` → `16px` → `20px` → `24px`) và chấm trạng thái (`4px` → `6px` → `8px`) tăng tỷ lệ thuận theo bậc thang `4px` chuẩn Design System. Các cỡ `24px–32px` phù hợp cho Dense Web UI / Desktop Toolbar, còn `40px–48px` đạt chuẩn vùng chạm ngón tay trên Mobile UI.

  - **Mục 5 (`04` — Định nghĩa đầy đủ các trạng thái tương tác)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Tiêu đề: `4. Defining states`
      - Phụ đề: `Illustrating the visual feedback loop for user interactions.`
      - Đánh số góc dưới phải: `04`
      - Nhãn 5 hàng trạng thái bên trái (mỗi hàng hiển thị 2 biến thể: cột trái kiểu Solid Brand Active, cột phải kiểu White Surface Active):
        1. `Default`
        2. `Hover`
        3. `Active`
        4. `Focused`
        5. `Disabled`
      - Nội dung nút mẫu ở mọi ô: `[ (vòng tròn nét đứt) Button • 7 > ]`
    - **Giải thích & Bài học UX/UI**:
      - Một component hoàn chỉnh không bao giờ chỉ có trạng thái bình thường và đang chọn, mà phải cung cấp vòng lặp phản hồi thị giác (visual feedback loop) đầy đủ cho cả chuột, cảm ứng lẫn bàn phím (Accessibility):
        - `Default`: Nền xám nhạt trung tính, chữ và icon tối màu rõ ràng.
        - `Hover`: Nền xám đậm hơn một bậc khi di chuột qua để báo hiệu phần tử có thể nhấp.
        - `Active`: Cột trái đổi sang nền tím/indigo đặc với chữ/icon trắng và viền trắng mảnh quanh số `7`; cột phải đổi sang nền pill trắng tinh nổi khối nhẹ trên nền rãnh xám.
        - `Focused`: Xuất hiện viền outline tối màu sắc nét (`1px–1.5px`) bao quanh nút để người dùng điều hướng bằng phím `Tab` biết chính xác vị trí tiêu điểm.
        - `Disabled`: Giảm độ mờ (`opacity` khoảng `40%`) toàn bộ chữ, icon và badge trên nền xám nhạt để biểu thị trạng thái vô hiệu hóa.

---

---

### [Chuyên đề 05.12] Icons Tips in UI Design — 6 Quy Tắc Thiết Kế & Sử Dụng Icon Chuẩn Senior UI Designer


- **Nội dung Quy chuẩn Chi tiết**:

  - **Mục 1 (`01 / 09` — Cover: `Your icons look junior`)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Tiêu đề lớn (nền đen Chuẩn hệ thống): `Your icons look junior` (chữ `icons` màu tím lavender `#B69CFF`)
      - Footer: `` · `01 / 09`

  - **Mục 2 (`02 / 09` — `NOTE 01: ONE SIZE FOR EVERY ICON`)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Top header: `NOTE 01` · Tiêu đề: `ONE SIZE FOR EVERY ICON`
      - So sánh `✕ JUNIOR` vs `✓ SENIOR` trên thẻ danh mục `Mailboxes` (`Inbox — 12`, `Starred`, `Sent`, `Drafts — 2`, `Archive`, `Trash`):
      - Footer: `` · `02 / 09`
    - **Thông số kỹ thuật & Phân tích trực quan**:
      - `✕ JUNIOR` kéo giãn hoặc lấy icon không qua khung bao chuẩn (icon `Inbox` to bè, `Starred` và `Trash` lại bé tí hon), làm trục dọc bên trái bị lồi lõm thiếu chuyên nghiệp.
      - `✓ SENIOR` đặt mọi icon nằm gọn trong **cùng một khung bao chuẩn (Icon Bounding Box — ví dụ `20x20px` hoặc `24x24px` kèm keyline grid)** để diện tích thị giác của cả 6 icon cân bằng tuyệt đối.

  - **Mục 3 (`03 / 09` — `NOTE 02: ONE STROKE WEIGHT`)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Top header: `NOTE 02` · Tiêu đề: `ONE STROKE WEIGHT`
      - So sánh `✕ JUNIOR` vs `✓ SENIOR` trên lưới 3x3 `Quick Actions` (`Send`, `Request`, `Scan`, `Cards`, `Bills`, `More`, `Top Up`, `History`, `Split`):
      - Footer: `` · `03 / 09`
    - **Thông số kỹ thuật & Phân tích trực quan**:
      - `✕ JUNIOR` góp nhặt icon từ nhiều bộ thư viện khác nhau nên độ dày nét (`stroke-width`) hỗn loạn: `Send`, `Scan`, `Top Up`, `Split` nét mảnh `1px` yếu ớt trong khi `Request`, `Cards`, `Bills`, `History` nét đậm `2.5px` thô kệch.
      - `✓ SENIOR` khóa chặt **1 độ dày nét duy nhất** (ví dụ `1.5px` hoặc `2px`), đồng bộ cả kiểu đầu nét (`stroke-linecap: round`) và bo góc (`stroke-linejoin: round`) từ một bộ icon thống nhất.

  - **Mục 4 (`04 / 09` — `NOTE 03: SIMPLIFY SMALL ICONS`)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Top header: `NOTE 03` · Tiêu đề: `SIMPLIFY SMALL ICONS`
      - So sánh `✕ JUNIOR` vs `✓ SENIOR` trên thẻ công thức nấu ăn `Tonight` (`Pancakes and Berries` · `20 min · Easy`) và thanh điều hướng đáy (`Home`, `Search`, `Alerts`, `Profile`):
      - Footer: `` · `04 / 09`
    - **Phân tích trực quan**:
      - `✕ JUNIOR` nhét icon quá nhiều chi tiết vụn vặt vào thanh tab kích thước nhỏ (`20–24px`): ngôi nhà có cả cửa sổ 4 ô và tay nắm cửa, kính lúp có vạch bóng sáng bên trong, chuông có sóng rung, hình người có cổ áo và sọc ngang — khi thu nhỏ trên màn hình điện thoại bị nhòe thành đống mực rối.
      - `✓ SENIOR` tối giản hóa hình học cho icon nhỏ (`16px–24px`), giữ lại đúng đường viền hình khối đặc trưng nhất để mắt nhận diện trong 0.1 giây.

  - **Mục 5 (`05 / 09` — `NOTE 04: GIVE ICONS A LABEL`)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Top header: `NOTE 04` · Tiêu đề: `GIVE ICONS A LABEL`
      - So sánh `✕ JUNIOR` vs `✓ SENIOR` trên màn hình chỉnh sửa ảnh tách cà phê Latte Art:
        - `✕ JUNIOR`: 4 icon công cụ đứng trơ trọi không chữ (`thanh trượt`, `xếp lớp`, `đũa thần`, `khung cắt`).
        - `✓ SENIOR`: 4 icon đi kèm nhãn chữ 1 từ rõ nghĩa ngay bên dưới: `Adjust` · `Layers` · `Enhance` · `Crop`.
      - Footer: `` · `05 / 09`
    - **Giải thích & Bài học UX/UI (Tiếng Việt)**:
      - Ngoại trừ một vài icon phổ quát tuyệt đối (như nút Đóng `✕`, Tìm kiếm `🔍`, Quay lại `<`), các icon công cụ chuyên biệt (như đũa thần hay các lớp xếp chồng) luôn mang tính đa nghĩa. Thêm nhãn chữ ngắn `10–12px` bên dưới xóa sạch sự mơ hồ ("Mystery Meat Navigation") và tăng tốc độ làm quen tính năng.

  - **Mục 6 (`06 / 09` — `NOTE 05: FILL IT WHEN IT'S ON`)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Top header: `NOTE 05` · Tiêu đề: `FILL IT WHEN IT’S ON`
      - So sánh `✕ JUNIOR` vs `✓ SENIOR` trên danh sách `Recipes` (`Spaghetti Pomodoro — 25 min`, `Salmon Poke Bowl — 15 min`, `Pancakes and Berries — 20 min`, `Shrimp Linguine — 30 min`) có nút lưu Bookmark ở bên phải mỗi dòng:
      - Footer: `` · `06 / 09`
    - **Phân tích trực quan**:
      - `✕ JUNIOR` chỉ đổi màu đường viền của icon Bookmark từ xám sang xanh dương khi đã lưu (`Spaghetti Pomodoro`, `Pancakes and Berries`) — tín hiệu quá yếu khi lướt nhanh và khó phân biệt với người khiếm thị màu.
      - `✓ SENIOR` chuyển trạng thái đã bật/đã lưu từ **nét viền rỗng (`Outline`)** sang **tô đặc khối (`Solid Fill` màu xanh dương)**, giúp người dùng quét mắt một lần biết ngay món nào đã lưu.

  - **Mục 7 (`07 / 09` — `NOTE 06: CENTER ICONS BY EYE`)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Top header: `NOTE 06` · Tiêu đề: `CENTER ICONS BY EYE`
      - So sánh `✕ JUNIOR` vs `✓ SENIOR` trên thẻ video `How to Bake Croissants` · `Video · 12 min` với nút tròn trắng chứa tam giác phát video `[▶]` đặt giữa ảnh:
      - Footer: `` · `07 / 09`
    - **Thông số kỹ thuật & Nguyên lý Căn giữa Quang học (Optical Alignment)**:
      - `✕ JUNIOR` dùng lệnh `Align Horizontal Center` thuần toán học của Figma cho hình tam giác `▶` bên trong hình tròn: vì cạnh đáy thẳng đứng bên trái của tam giác chiếm phần lớn diện tích đen trong khi mũi nhọn bên phải thu hẹp về 1 điểm, tam giác trông bị **lệch hẳn sang bên trái**.
      - `✓ SENIOR` căn giữa theo **trọng tâm thị giác (Optical Center / Centroid)**: dịch nhẹ hình tam giác `▶` sang phải khoảng **`2px–4px`** (tương đương ~`1/12` chiều rộng tam giác) để nút Play trông cân tâm hoàn hảo trước mắt người.

  - **Mục 8 (`08 / 09` — `CHEAT SHEET: Six fixes`)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Top header: `CHEAT SHEET` · Tiêu đề: `Six fixes`
      - `01  One size for every icon`
      - `02  One stroke weight`
      - `03  Simplify small icons`
      - `04  Give icons a label`
      - `05  Fill it when it’s on`
      - `06  Center icons by eye`
      - Footer: `` · `08 / 09`

---

---

### [Chuyên đề 05.13] Cards Tips In UI Design — 6 Nguyên Tắc Thiết Kế Thẻ Giao Diện Đẳng Cấp Senior (Your Cards Look Junior — Junior vs Senior)

  - **Post ID**: `7707318174106094868`
  - **Âm nhạc**: `Heavy Hours - Dance Trance Kid`

- **Nội dung Quy chuẩn Chi tiết**:

  - **Mục 1 (`01 / 09` — Cover / Trang bìa)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Tiêu đề chính: `Your cards look junior`
      - Footer: `` | `01 / 09`
    - **Mô tả trực quan**: Nền đen Chuẩn hệ thống, tiêu đề lớn nhấn chữ `cards` màu tím `#B298FF`, mở đầu chuỗi 6 lỗi thiết kế UI Card thường gặp nhất ở Junior Designer và cách khắc phục chuẩn Senior.

  - **Mục 2 (`02 / 09` — `NOTE 01`: Dùng Viền HOẶC Bóng đổ, đừng dùng cả hai cùng lúc)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Header: `NOTE 01` · Tiêu đề: `BORDER OR SHADOW` · Footer: `` | `02 / 09`
      - Nhãn so sánh: `✕ JUNIOR` vs `✓ SENIOR`
      - Nội dung thẻ căn hộ:
        - `Alfama, Lisbon` | `★ 4.92`
        - `Bright flat with a river view`
        - `$142 night`
    - **Giải thích & Bài học UX/UI**: Để tách biệt thẻ trắng trên nền sáng, chỉ cần chọn **1 trong 2 phương pháp**: hoặc một đường viền siêu mảnh (`1px solid #EBEBEB`), hoặc một lớp bóng đổ dịu nhẹ (`subtle shadow`). Chồng chéo cả viền đen đậm lẫn bóng đổ đậm khiến chiếc thẻ trông nặng nề, tù túng và lỗi thời.
    - **Phân tích trực quan (`✕ JUNIOR` vs `✓ SENIOR`)**:
      - **`✕ JUNIOR` (Trái)**: Vừa kẻ viền đen đậm bao quanh thẻ ngoài, vừa đổ bóng xám đậm bên dưới, lại còn kẻ thêm viền đen quanh bức ảnh phòng khách bên trong — tạo cảm giác "hộp lồng trong hộp" thô cứng.
      - **`✓ SENIOR` (Phải)**: Gỡ bỏ hoàn toàn viền đen đậm và bóng gắt; chỉ giữ lại một đường viền xám cực mảnh (`1px` độ tương phản thấp) cho thẻ ngoài và để bức ảnh bo góc sạch sẽ không viền.

  - **Mục 3 (`03 / 09` — `NOTE 02`: Chỉ giữ một hành động chính nổi bật trên thẻ)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Header: `NOTE 02` · Tiêu đề: `ONE MAIN ACTION` · Footer: `` | `03 / 09`
      - Nhãn so sánh: `✕ JUNIOR` vs `✓ SENIOR`
      - Nội dung thẻ đặt phòng:
        - Giá & Đánh giá: `$142 night` · `★ 4.92 · 128 reviews`
        - Khung chọn ngày/khách: `Check-In` `12 May` | `Checkout` `15 May` / `Guests` `2 guests`
        - Bảng tính tiền: `$142 × 3 nights` — `$426` / `Total before taxes` — `$426`
        - Hành động ở `✕ JUNIOR`: `Reserve` · `Save` · `Share` (3 nút đặc màu hồng đỏ)
        - Hành động ở `✓ SENIOR`: `Reserve` (nút lớn màu hồng đỏ) · `[♡]` · `[↑]` (2 nút vuông icon viền mảnh)
    - **Giải thích & Phân tích trực quan**:
      - **`✕ JUNIOR` (Trái)**: Đặt 3 nút tô đặc màu hồng san hô (`#F43F5E`) ngang hàng nhau cho `Reserve`, `Save` và `Share`. Hai thao tác phụ trợ (Lưu yêu thích & Chia sẻ) lại chiếm diện tích và độ chói ngang ngửa nút chuyển đổi doanh thu (`Reserve`).
      - **`✓ SENIOR` (Phải)**: Giữ duy nhất `Reserve` là nút Primary màu hồng san hô chiếm phần lớn chiều ngang, đồng thời thu gọn `Save` và `Share` thành **2 nút vuông icon-only viền xám mảnh (`♡` và `↑`)** ở góc phải — sang trọng, tiết kiệm diện tích và đúng trọng tâm chuyển đổi.

  - **Mục 4 (`04 / 09` — `NOTE 03`: Đồng bộ tỷ lệ khung hình ảnh trên toàn bộ lưới thẻ)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Header: `NOTE 03` · Tiêu đề: `SAME IMAGE RATIO` · Footer: `` | `04 / 09`
      - Nhãn so sánh: `✕ JUNIOR` vs `✓ SENIOR`
      - 4 thẻ địa điểm trong lưới 2x2:
        - `Alfama` / `$142 night`
        - `Chiado` / `$168 night`
        - `Belém` / `$121 night`
        - `Graça` / `$96 night`
    - **Giải thích & Phân tích trực quan**:
      - **`✕ JUNIOR` (Trái)**: Để mặc ảnh gốc mỗi thẻ một tỷ lệ khung hình khác nhau (`Alfama` ngang 4:3, `Chiado` dọc cao 3:4, `Belém` vuông 1:1, `Graça` dẹt 16:9). Hệ quả là dòng tiêu đề và giá tiền giữa hai cột bị xô lệch cao thấp nhấp nhô rất rối mắt.
      - **`✓ SENIOR` (Phải)**: Khóa cứng **cùng một tỷ lệ khung hình (Aspect Ratio, ví dụ `4:3` hoặc `5:4` kèm `object-fit: cover`)** cho tất cả ảnh đại diện thẻ, giúp mọi hàng ảnh, tên địa điểm và mức giá thẳng hàng tăm tắp.

  - **Mục 5 (`05 / 09` — `NOTE 04`: Đệm lề bên trong thẻ đồng đều 4 phía)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Header: `NOTE 04` · Tiêu đề: `PAD IT EVENLY` · Footer: `` | `05 / 09`
      - Nhãn so sánh: `✕ JUNIOR` vs `✓ SENIOR`
      - Nội dung thẻ: `Graça, Lisbon` · `★ 4.92` / `Rooftop flat over the old town` / `$142 night`
      - Thông số Redline Padding hiển thị trực tiếp trên thẻ:
        - **`✕ JUNIOR` (Trái)**: Top = `22` (`22px`) · Left = `6` (`6px`) · Right = `6` (`6px`) · Bottom = `10` (`10px`)
        - **`✓ SENIOR` (Phải)**: Top = `16` (`16px`) · Left = `16` (`16px`) · Right = `16` (`16px`) · Bottom = `16` (`16px`)
    - **Giải thích & Thông số kỹ thuật**:
      - **`✕ JUNIOR` (Trái)**: Đặt padding 4 cạnh lệch lạc ngẫu nhiên (`22px` trên, `6px` trái/phải, `10px` dưới) khiến bức ảnh mái ngói đỏ và chữ dính sát rạt hai mép dọc trong khi đỉnh thẻ lại hở toác.
      - **`✓ SENIOR` (Phải)**: Thiết lập Auto Layout đồng nhất `padding: 16px` cho cả 4 cạnh Trên – Dưới – Trái – Phải (thuộc hệ lưới 8pt), tạo khung viền trắng cân xứng hoàn hảo quanh ảnh và khối chữ.

  - **Mục 6 (`06 / 09` — `NOTE 05`: Gom nhóm các chi tiết có liên quan bằng khoảng cách)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Header: `NOTE 05` · Tiêu đề: `GROUP THE DETAILS` · Footer: `` | `06 / 09`
      - Nhãn so sánh: `✕ JUNIOR` vs `✓ SENIOR`
      - Danh sách 3 thẻ ngang trong cả 2 cột:
        1. `Casa Lumen` / `Alfama, Lisbon` / `★ 4.92` / `$142 night`
        2. `Casa Mar` / `Belém, Lisbon` / `★ 4.87` / `$121 night`
        3. `Vila Sol` / `Chiado, Lisbon` / `★ 4.95` / `$168 night`
    - **Giải thích & Phân tích trực quan (Quy luật Gần kề — Law of Proximity)**:
      - **`✕ JUNIOR` (Trái)**: Chia đều khoảng cách dọc (`equal gap`) giữa cả 4 dòng văn bản từ đỉnh xuống đáy ảnh, khiến mắt người đọc phải xử lý 4 mẩu thông tin rời rạc như nhau.
      - **`✓ SENIOR` (Phải)**: Tách 4 dòng thành **2 cụm thông tin rõ rệt**: cụm định danh ở trên (`Casa Lumen` + `Alfama, Lisbon` sát nhau) và cụm đánh giá/chi phí ở dưới (`★ 4.92` + `$142 night` sát nhau), ngăn cách bởi một khoảng thở ở giữa — giúp não bộ quét lướt nhanh gấp đôi.

  - **Mục 7 (`07 / 09` — `NOTE 06`: Cắt bỏ các chi tiết thừa khỏi thẻ danh sách)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Header: `NOTE 06` · Tiêu đề: `CUT THE EXTRAS` · Footer: `` | `07 / 09`
      - Nhãn so sánh: `✕ JUNIOR` vs `✓ SENIOR`
      - Toàn bộ chữ nhồi nhét trên thẻ **`✕ JUNIOR` (Trái)**:
        - Nhãn đè lên ảnh: `New` (nền hồng đỏ) · `-20%` (nền đen) · `[♡]`
        - `Casa Lumen` | `★ 4.92`
        - `Bright flat with a river view, close to the tram and the old town.`
        - 3 chip tiện ích có viền: `Wifi` · `Kitchen` · `Pool`
        - `$142 night` | `2.1K views`
        - Nút bấm: `View Details`
      - Toàn bộ chữ tinh gọn trên thẻ **`✓ SENIOR` (Phải)**:
        - Ảnh lớn thoáng đãng + icon `[♡]` góc trên phải
        - `Casa Lumen` | `★ 4.92`
        - `$142 night`
    - **Giải thích & Bài học UX/UI**: Thẻ danh sách (Browse Card) chỉ có nhiệm vụ giúp người dùng **duyệt nhanh và chọn bấm vào xem**, không phải là trang chi tiết thu nhỏ!
      - **`✕ JUNIOR` (Trái)**: Nhồi tới 10 phần tử lên thẻ làm bức ảnh bị ép dẹt dí, gây quá tải thị giác (Visual Clutter). Nút `View Details` cũng thừa thãi vì bản thân toàn bộ tấm thẻ đã là vùng chạm mở trang chi tiết.
      - **`✓ SENIOR` (Phải)**: Cắt bỏ hoàn toàn nhãn rác, đoạn văn mô tả dài, tag `Wifi/Kitchen/Pool`, số lượt xem `2.1K views` và nút `View Details` (đẩy tất cả vào màn hình Chi tiết phòng); dành không gian tôn vinh bức ảnh lớn đẹp mắt cùng 3 dữ liệu ra quyết định cốt lõi: **Tên chỗ ở, Số sao, và Giá mỗi đêm**.

  - **Mục 8 (`08 / 09` — `CHEAT SHEET`: Tóm tắt 6 quy tắc vàng cho UI Card)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Header: `CHEAT SHEET` · Tiêu đề: `Six fixes` · Footer: `` | `08 / 09`
      - Danh sách 6 mục:
        - `01` — `Border or shadow`
        - `02` — `One main action`
        - `03` — `Same image ratio`
        - `04` — `Pad it evenly`
        - `05` — `Group the details`
        - `06` — `Cut the extras`

---

---

### [Chuyên đề 05.14] 10 UI Design Components explained — Giải Thích Chi Tiết 10 Thành Phần Giao Diện (UI Components) Cốt Lõi

  - **Views**: 6,390
  - **Likes / Comments / Saves / Date**: 296 Likes · 0 Comments · 302 Saves · 10-29
  - **Original Creator**: ``
  - **Total mục minh họa**: 12 mục minh họa (`01 / 12` đến `12 / 12`)

- **Nội dung Quy chuẩn Chi tiết**:

  - **Mục 1 (`01 / 12` — Cover)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Header: `` · `01 / 12`
      - Hook: `90% of beginner designers don't know these.`
      - Main title: `10 UI components, explained.`
      - Annotated mobile wireframe labels:
        - Left callouts: `chips` (pointing to top pill row `All`), `card` (pointing to hero content rectangle), `snackbar` (pointing to dark bottom bar `Archived | Undo`)
        - Inside screen: `All`, `Wi-Fi`, `+`, `Archived`, `Undo`
        - Right callouts: `toggle` (pointing to blue switch next to `Wi-Fi`), `FAB` (pointing to circular blue `+` button), `bottom nav` (pointing to bottom 3-icon bar)
      - Footer: `3 MIN READ` · `swipe →`
    - **Giải thích & Phân tích trực quan**:
      - mục minh họa mở đầu minh họa trực quan một khung màn hình mobile duy nhất quy tụ 6/10 thành phần phổ biến nhất để người mới hình dung ngay vị trí không gian của từng component trong bố cục ứng dụng thực tế.

  - **Mục 2 (`02 / 12` — 1. Snackbar)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Header: `` · `02 / 12`
      - Heading: `1. Snackbar`
      - Definition: `A small message that pops up at the bottom to confirm what you just did, then fades away.`
      - Wireframe illustration: Danh sách item kèm thanh đen ở đáy có chữ `Archived` bên trái và nút hành động gạch chân `Undo` bên phải, chú thích `← snackbar`.
      - Etymology: `Why the name? A quick bite of info: small, light, gone in seconds. Its older cousin, the toast, pops up like toast.`
      - Real-world example: `Seen in Gmail. Archive an email and a bar appears with Undo, gone after a few seconds.`
      - Footer: `swipe →`
    - **Giải thích & Bài học UX/UI**:
      - **Snackbar** dùng cho phản hồi trạng thái tức thời, không làm gián đoạn luồng thao tác của người dùng (non-blocking feedback), thường đi kèm 1 hành động hoàn tác nhanh như `Undo` và tự động biến mất sau vài giây (ví dụ kinh điển khi lưu trữ email trên Gmail). Khác nhẹ với `Toast` thuần thông báo, Snackbar trong Material Design hỗ trợ 1 action ngắn gọn.

  - **Mục 3 (`03 / 12` — 2. Bottom sheet)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Header: `` · `03 / 12`
      - Heading: `2. Bottom sheet`
      - Definition: `A panel that mục minh họa up from the bottom to show more options without leaving the screen.`
      - Wireframe illustration: Bản đồ có ghim tròn ở trên, tấm panel bo góc trên kèm thanh kéo ngang (drag handle) trượt từ đáy lên hiển thị `Cafe Rosa` và nút xanh `Directions`, chú thích `← bottom sheet`.
      - Etymology: `Why the name? Like pulling a bedsheet up: it mục minh họa up from the bottom edge and covers part of the screen.`
      - Real-world example: `Seen in Google Maps. Tap a place and its details mục minh họa up. Drag the sheet up to see more.`
      - Footer: `swipe →`
    - **Giải thích & Bài học UX/UI**:
      - **Bottom sheet** giữ nguyên ngữ cảnh màn hình nền (ví dụ bản đồ Google Maps phía sau) trong khi cung cấp thông tin chi tiết hoặc các tùy chọn phụ ngay trong tầm với ngón cái, cho phép vuốt lên để mở rộng (expand) hoặc vuốt xuống để thu gọn.

  - **Mục 4 (`04 / 12` — 3. Dialog)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Header: `` · `04 / 12`
      - Heading: `3. Dialog`
      - Definition: `A box that interrupts you to confirm something important or risky.`
      - Wireframe illustration: Màn hình xám mờ phía sau (scrim/backdrop), hộp thoại nổi chính giữa ghi `Delete message?` với 2 lựa chọn `Cancel` và `Delete` (màu xanh), chú thích `← dialog`.
      - Etymology: `Why the name? From the Greek for conversation: the app pauses everything to have a quick word with you.`
      - Real-world example: `Seen in WhatsApp. Delete message? asks you to confirm before anything disappears.`
      - Footer: `swipe →`
    - **Giải thích & Bài học UX/UI**:
      - **Dialog (Modal Dialog)** cố tình chặn toàn bộ luồng tương tác hiện tại (blocking UI). Vì gây gián đoạn cao, chỉ được dùng Dialog cho những quyết định quan trọng hoặc hành động mang tính phá hủy/rủi ro không thể khôi phục dễ dàng (như xóa tin nhắn vĩnh viễn trên WhatsApp).

  - **Mục 5 (`05 / 12` — 4. Bottom nav)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Header: `` · `05 / 12`
      - Heading: `4. Bottom nav`
      - Definition: `A bar at the bottom for jumping between the 3 to 5 main areas of an app.`
      - Wireframe illustration: Thanh điều hướng đáy màn hình gồm 3 mục `Home` (chấm tròn xanh đang active), `Search`, `Library`, chú thích `← bottom nav`.
      - Etymology: `Why the name? Navigation placed at the bottom, right where your thumb already rests.`
      - Real-world example: `Seen in Spotify. Home, Search and Your Library are always one tap away.`
      - Footer: `swipe →`
    - **Giải thích & Thông số kỹ thuật**:
      - **Bottom navigation bar** dành riêng cho **từ `3` đến `5` phân khu cấp cao nhất (top-level destinations)** của ứng dụng di động (như `Home`, `Search`, `Library` trên Spotify). Đặt ở cạnh đáy nơi ngón cái nghỉ tự nhiên (thumb zone), giúp chuyển tab chỉ bằng 1 chạm. Ít hơn 3 mục thì nên dùng Tabs; nhiều hơn 5 mục sẽ làm vùng chạm quá chật.

  - **Mục 6 (`06 / 12` — 5. Toggle switch)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Header: `` · `06 / 12`
      - Heading: `5. Toggle switch`
      - Definition: `An on or off control for a setting that applies instantly.`
      - Wireframe illustration: Hai dòng cài đặt: `Airplane Mode` (công tắc gạt sang phải màu xanh `← on`) và `Wi-Fi` (công tắc gạt sang trái màu xám `← off`).
      - Etymology: `Why the name? To toggle is to flip between two states, just like a light switch.`
      - Real-world example: `Seen in iPhone Settings. Flip Airplane Mode and everything switches right away.`
      - Footer: `swipe →`
    - **Giải thích & Bài học UX/UI**:
      - Quy tắc vàng phân biệt **Toggle switch** với Checkbox: Toggle switch chỉ dùng cho cài đặt có **hiệu lực ngay lập tức (instantaneous state change)** mà **không cần bấm nút Save/Submit** (giống công tắc đèn điện hoặc nút bật Airplane Mode trong iOS Settings).

  - **Mục 7 (`07 / 12` — 6. Chips)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Header: `` · `07 / 12`
      - Heading: `6. Chips`
      - Definition: `Small tappable tags used to filter or pick from a few options.`
      - Wireframe illustration: Hàng 3 viên thuốc bo tròn ngang đầu trang: `All` (nền đen chữ trắng — đang chọn), `Music` (viền mảnh nền sáng), `Gaming` (viền mảnh nền sáng), chú thích `← chips`.
      - Etymology: `Why the name? Small, rounded and easy to pick up, a bit like poker chips on a table.`
      - Real-world example: `Seen in YouTube. Tap Music or Gaming at the top to filter your home feed.`
      - Footer: `swipe →`
    - **Giải thích & Bài học UX/UI**:
      - **Chips** là các thẻ bo tròn nhỏ gọn giúp người dùng lọc nhanh nội dung (Filter Chips như thanh `All / Music / Gaming` đầu trang chủ YouTube) hoặc chọn nhanh thuộc tính mà không tốn diện tích như dropdown hay form phức tạp.

  - **Mục 8 (`08 / 12` — 7. FAB)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Header: `` · `08 / 12`
      - Heading: `7. FAB`
      - Definition: `Floating action button: a round button for the one main action on a screen.`
      - Wireframe illustration: Nút tròn màu xanh mang dấu cộng trắng `+` nổi ở góc dưới bên phải màn hình danh sách, chú thích `← FAB`.
      - Etymology: `Why the name? It floats above everything else like a lifebuoy, always within reach of your thumb.`
      - Real-world example: `Seen in Google Calendar. The plus button starts a new event.`
      - Footer: `swipe →`
    - **Giải thích & Bài học UX/UI**:
      - **FAB (Floating Action Button)** chỉ đại diện cho **duy nhất 1 hành động chính yếu, mang tính xây dựng/khởi tạo (primary constructive action)** phổ biến nhất trên màn hình đó (như tạo sự kiện mới `+` trong Google Calendar, soạn thư mới trong Gmail). Không lạm dụng nhiều FAB gây rối phân cấp.

  - **Mục 9 (`09 / 12` — 8. Card)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Header: `` · `09 / 12`
      - Heading: `8. Card`
      - Definition: `A box that groups related info, like a photo, title and price, into one tappable unit.`
      - Wireframe illustration: Khung chữ nhật bo góc chứa ảnh thumbnail (có nút tim/save tròn góc phải trên), tiêu đề `Cosy cabin`, giá `$80 / night` góc trái dưới và điểm đánh giá `4.9` góc phải dưới, chú thích `← card`.
      - Etymology: `Why the name? It looks like a playing card or a postcard: one small rectangle holding one idea.`
      - Real-world example: `Seen in Airbnb. Every stay is a card: photo, title, price and rating in one tappable box.`
      - Footer: `swipe →`
    - **Giải thích & Bài học UX/UI**:
      - **Card** đóng gói các mẩu dữ liệu không đồng nhất nhưng thuộc về cùng một đối tượng duy nhất (ảnh, tên chỗ ở, giá tiền, số sao đánh giá như trên Airbnb) thành một khối độc lập có thể chạm vào toàn bộ vùng thẻ (single tappable unit) theo Định luật Gestalt về Vùng chung (Law of Common Region).

  - **Mục 10 (`10 / 12` — 9. Dropdown)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Header: `` · `10 / 12`
      - Heading: `9. Dropdown`
      - Definition: `A button that opens a list of choices so you can pick one without cluttering the screen.`
      - Wireframe illustration: Ô chọn đang hiển thị `Arial` kèm mũi tên `v`, xổ xuống danh sách gồm `Arial`, `Lora` (đang được tô sáng highlight xanh nhạt), `Roboto`, `Georgia`, chú thích `← dropdown`.
      - Etymology: `Why the name? Tap it and the list drops down like a pull-down roller blind, then tucks away again.`
      - Real-world example: `Seen in Google Docs. Pick a font from a list that drops down from the toolbar.`
      - Footer: `swipe →`
    - **Giải thích & Bài học UX/UI**:
      - **Dropdown (Select menu)** giúp tiết kiệm diện tích màn hình bằng cách giấu danh sách nhiều tùy chọn (thường từ 5+ lựa chọn trở lên, ví dụ bộ chọn font chữ trên thanh công cụ Google Docs) vào một nút thu gọn và chỉ xổ xuống theo yêu cầu (progressive disclosure).

  - **Mục 11 (`11 / 12` — 10. Tooltip)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Header: `` · `11 / 12`
      - Heading: `10. Tooltip`
      - Definition: `A tiny label that appears when you hover or press and hold, explaining what something does.`
      - Wireframe illustration: Thanh công cụ gồm 4 ô icon nhỏ, ô thứ 2 đang hover xuất hiện nhãn đen nhỏ có mũi nhọn chỉ lên ghi `Move (V)`, chú thích `← tooltip`.
      - Etymology: `Why the name? A tip about a tool. Hover a tool and a tiny label tells you what it does.`
      - Real-world example: `Seen in Figma. Hover a tool and a tiny label shows its name and shortcut.`
      - Footer: `swipe →`
    - **Giải thích & Bài học UX/UI**:
      - **Tooltip** giải quyết bài toán thanh công cụ chỉ dùng icon (icon-only buttons): hiển thị tên chức năng kèm phím tắt (như `Move (V)` trong Figma) khi người dùng di chuột (hover trên desktop) hoặc nhấn giữ (long-press trên mobile). Lưu ý không bao giờ giấu thông tin sống còn bắt buộc phải đọc bên trong Tooltip.

---

---

