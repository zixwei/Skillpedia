# Học Phần 07: Thiết Kế Biểu Mẫu (Forms), Ô Nhập Liệu, Cài Đặt & Trạng Thái Hệ Thống (Empty & Loading States)

> [!NOTE]
> **Trọng tâm Học phần 07**: Tối ưu hóa các điểm chạm nhập liệu và trạng thái biên của sản phẩm: thiết kế biểu mẫu (Forms) một cột giảm tải nhận thức, quy chuẩn Input Field (vị trí Label, Hint, Border `#79747E`, cỡ chữ tối thiểu `16px` tránh auto-zoom trên iOS, loại bàn phím), tổ chức màn hình Profile Settings khoa học, công thức 3 trụ cột cho Empty States (`Context + Direction + Action`), và kỹ thuật giảm cảm giác chờ đợi với Skeleton Screen, Progress Indicator & Optimistic UI.

| Mã Chuyên Đề | Chủ Đề & Quy Chuẩn Thiết Kế |
|:---:|---|
| `07.01` | Forms Tips in UI Design — 6 Bí Quyết Thiết Kế Biểu Mẫu (Forms) Chuẩn Senior UI/UX |
| `07.02` | Placeholder Tips in UI Design — Quy Chuẩn Thiết Kế Placeholder & Ô Nhập Liệu (Input Field Specs) |
| `07.03` | How to design better forms in UI Design — Hướng dẫn trực quan cách thiết kế Biểu mẫu (Forms) chuẩn UX kèm ví dụ thực tế |
| `07.04` | Tips to design Better forms in UI Design — Tránh ngay 9 lỗi thiết kế Biểu mẫu (Form Design Mistakes) phổ biến trong UI |
| `07.05` | Profile settings Tips in UI Design — Các mẹo Thiết kế Màn hình Cài đặt Hồ sơ (Profile Settings) Tối ưu UX |
| `07.06` | Empty states guide in UI Design — Công thức 3 Thành phần Thiết kế Trạng thái Trống (Empty States) Chuẩn UX |
| `07.07` | How to design better empty states in UI Design — Cách Thiết Kế Trạng Thái Rỗng (Empty States) Chuẩn UX Trong UI Design |
| `07.08` | Loading Tips for UI Designers — Thiết Kế Trạng Thái Chờ Tải Mượt Mà (Skeleton, Progress & Optimistic UI) |

### [Chuyên đề 07.01] Forms Tips in UI Design — 6 Bí Quyết Thiết Kế Biểu Mẫu (Forms) Chuẩn Senior UI/UX

  - **Original Creator trên mẫu thiết kế**: ``

- **Nội dung Quy chuẩn Chi tiết**:

  - **Mục 1 (Cover — `01 / 09`)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Title: `Your forms look junior` (từ `forms` tô màu tím lavender nhạt `#B9A6FF` nổi bật trên nền đen than Chuẩn hệ thống, kiểu chữ condensed sans-serif đậm cỡ cực lớn)
      - Footer: `` · `01 / 09`
    - **Giải thích & Bài học UX/UI**: Trang bìa ấn tượng chỉ ra điểm yếu phổ biến nhất tố cáo trình độ thiết kế chưa vững của Junior Designer chính là cách bố cục và xử lý tương tác trên biểu mẫu (forms).

  - **Mục 2 (`02 / 09` — NOTE 01: USE ONE COLUMN)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Header: `NOTE 01`
      - Title: `USE ONE COLUMN`
      - Nhãn so sánh: `✕ JUNIOR` (đỏ) vs `✓ SENIOR` (xanh lá)
      - Mockup `✕ JUNIOR` (Trái — bố cục 2 cột): Hàng 1: `Full name` (`Maya Chen`) | `Company` (`Fern & Co`) · Hàng 2: `Email` (`maya@fern....`) | `Phone` (`415 555 0132`) · Button tím: `Continue`.
      - Mockup `✓ SENIOR` (Phải — bố cục 1 cột dọc): `Full name` (`Maya Chen`) -> `Company` (`Fern & Co`) -> `Email` (`maya@fern.co`) -> `Phone` (`415 555 0132`) -> Button tím: `Continue`.
      - Footer: `` · `02 / 09`
    - **Giải thích & Phân tích trực quan (`✕ JUNIOR` vs `✓ SENIOR`)**:
      - **Lỗi ở `✕ JUNIOR`**: Chia form thành 2 cột ngang trên khung hẹp khiến mắt người dùng phải đảo qua lại theo hình zíc-zắc (làm gián đoạn nhịp quét dọc tự nhiên) và khiến dữ liệu dài như địa chỉ email bị cắt cụt (`maya@fern....`), không thể đọc lại toàn bộ để kiểm tra lỗi chính tả.
      - **Chuẩn `✓ SENIOR`**: Xếp các trường thông tin độc lập thành **1 cột dọc duy nhất (Single-column layout)**. Người dùng lướt mắt theo một đường thẳng từ trên xuống dưới tới thẳng nút `Continue`, tốc độ hoàn thành biểu mẫu nhanh hơn và mọi chuỗi ký tự đều hiển thị trọn vẹn.

  - **Mục 3 (`03 / 09` — NOTE 02: SIZE FIELDS TO THE ANSWER)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Header: `NOTE 02`
      - Title: `SIZE FIELDS TO THE ANSWER`
      - Mockup `✕ JUNIOR` (Trái): `Card number` (`4242 4242 4242 4242`) · `Expiry` (`08 / 29`) · `CVC` (`123`) · `ZIP code` (`94107`) — cả 4 ô đều kéo dài 100% chiều ngang · Button tím: `Pay $42.00`.
      - Mockup `✓ SENIOR` (Phải):
        - Nhóm `Card information`: Dòng trên `4242 4242 4242 4242` kèm logo `VISA`; dòng dưới ghép liền mạch chia 2 cột ngang cho `08 / 29` và `123` kèm icon thẻ CVC.
        - Trường `Name on card`: `Maya Chen` (100% width).
        - Nhóm `Country and ZIP`: Chia 2 ô tỷ lệ tương ứng độ dài dữ liệu — bên trái dropdown `United States v` (~65% width), bên phải ô ngắn `94107` (~35% width).
        - Button tím: `Pay $42.00`.
      - Footer: `` · `03 / 09`
    - **Giải thích & Phân tích trực quan (`✕ JUNIOR` vs `✓ SENIOR`)**:
      - Độ rộng của ô nhập liệu là một tín hiệu thị giác (visual affordance) báo cho người dùng biết dữ liệu cần nhập dài khoảng bao nhiêu ký tự. Việc kéo dài ô `CVC` (3 chữ số) hay `Expiry` (4 chữ số) rộng ngang bằng ô 16 số thẻ ở bản `✕ JUNIOR` vừa lãng phí không gian dọc, vừa trông thô kệch. Bản `✓ SENIOR` điều chỉnh kích thước trường khớp với độ dài câu trả lời và chỉ ghép ngang những cặp dữ liệu ngắn có liên hệ ngữ nghĩa chặt chẽ (`Expiry` + `CVC`, `Country` + `ZIP`).

  - **Mục 4 (`04 / 09` — NOTE 03: SHORT LIST? SHOW IT ALL)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Header: `NOTE 03`
      - Title: `SHORT LIST? SHOW IT ALL`
      - Mockup `✕ JUNIOR` (Trái): Địa chỉ `418 Oak St, Portland` (kèm icon ghim bản đồ) · `Delivery` · Dropdown đóng kín `[ Standard, free v ]` · Button tím: `Continue`.
      - Mockup `✓ SENIOR` (Phải): Địa chỉ `418 Oak St, Portland` · `Delivery` · Danh sách 3 Radio Options hiển thị trực tiếp:
        1. Đang chọn (viền tím, radio tròn tím): `Standard` / `3 to 5 days` — `Free`
        2. Chưa chọn: `Express` / `Tomorrow` — `$9.99`
        3. Chưa chọn: `Pickup` / `Today after 5 pm` — `Free`
        - Button tím: `Continue`.
      - Footer: `` · `04 / 09`
    - **Giải thích & Phân tích trực quan (`✕ JUNIOR` vs `✓ SENIOR`)**:
      - **Quy tắc chống lạm dụng Dropdown**: Khi danh sách chỉ có **2–5 lựa chọn**, tuyệt đối không nhét vào dropdown như bản `✕ JUNIOR` vì nó che giấu thông tin quan trọng (người dùng không biết có gói giao nhanh ngày mai hay nhận tại cửa hàng miễn phí sau 5 giờ chiều nếu không bấm mở). Hiển thị toàn bộ dưới dạng **Radio Cards** như bản `✓ SENIOR` giảm số lần chạm từ 2 xuống 1 và giúp người dùng so sánh ngay giá tiền – thời gian trong một ánh nhìn.

  - **Mục 5 (`05 / 09` — NOTE 04: MARK WHAT'S REQUIRED)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Header: `NOTE 04`
      - Title: `MARK WHAT'S REQUIRED`
      - Mockup `✕ JUNIOR` (Trái): `Full name` (`Maya Chen`) · `Email` (`maya@fern.co`) · `Phone` (`415 555 0132` mờ) · `Company` (`Fern & Co` mờ) · Button tím: `Continue` (không có bất kỳ ký hiệu bắt buộc/tùy chọn nào).
      - Mockup `✓ SENIOR` (Phải): `Full name *` (dấu sao đỏ `*`, `Maya Chen`) · `Email *` (dấu sao đỏ `*`, `maya@fern.co`) · `Phone` kèm nhãn xám căn phải `Optional` (`415 555 0132` mờ) · `Company` kèm nhãn xám căn phải `Optional` (`Fern & Co` mờ) · Button tím: `Continue`.
      - Footer: `` · `05 / 09`
    - **Giải thích & Phân tích trực quan (`✕ JUNIOR` vs `✓ SENIOR`)**:
      - Đừng bao giờ bắt người dùng phải đoán xem trường nào bắt buộc điền và chỉ phát hiện ra sau khi bấm `Continue` rồi ăn lỗi đỏ. Bản `✓ SENIOR` làm rõ kỳ vọng ngay từ đầu bằng dấu `*` màu đỏ cho các trường bắt buộc và ghi tường minh chữ `Optional` căn phải ở dòng tiêu đề của các trường không bắt buộc.

  - **Mục 6 (`06 / 09` — NOTE 05: NO CLEAR BUTTON)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Header: `NOTE 05`
      - Title: `NO CLEAR BUTTON`
      - Mockup `✕ JUNIOR` (Trái): `Create your account` · `Full name` (`Maya Chen`) · `Email` (`maya@fern.co`) · Hàng nút đôi: nút trắng viền xám `Clear` nằm cạnh nút tím `Create Account`.
      - Mockup `✓ SENIOR` (Phải): `Create your account` · `Full name` (`Maya Chen`) · `Email` (`maya@fern.co`) · Chỉ duy nhất 1 nút tím full-width `Create Account`.
      - Footer: `` · `06 / 09`
    - **Giải thích & Phân tích trực quan (`✕ JUNIOR` vs `✓ SENIOR`)**:
      - Nút `Clear` / `Reset` trên biểu mẫu mang lại gần như **0% giá trị thực tế** nhưng lại tạo ra **100% nguy cơ tai nạn hủy dữ liệu** khi đặt sát cạnh nút gửi chính (`Create Account`). Loại bỏ hẳn nút `Clear` giúp giảm nhiễu thị giác, mở rộng diện tích chạm an toàn cho nút CTA chính và bảo vệ công sức nhập liệu của người dùng.

  - **Mục 7 (`07 / 09` — NOTE 06: SHOW THE PASSWORD)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Header: `NOTE 06`
      - Title: `SHOW THE PASSWORD`
      - Mockup `✕ JUNIOR` (Trái): `Set a password` · `Password` (`••••••••••••••`) · `Confirm password` (`••••••••••••••`) · Button tím: `Continue`.
      - Mockup `✓ SENIOR` (Phải): `Set a password` · `Password` (`brisk-lemon-42` kèm icon mắt gạch chéo ẩn/hiện mật khẩu ở góc phải ô input) · Dòng xác thực tức thì màu xanh lá ngay dưới ô: `✓ 14 characters, looks strong` · Button tím: `Continue`.
      - Footer: `` · `07 / 09`
    - **Giải thích & Phân tích trực quan (`✕ JUNIOR` vs `✓ SENIOR`)**:
      - Che mù mật khẩu rồi bắt người dùng gõ lại lần 2 ở ô `Confirm password` (bản `✕ JUNIOR`) làm tăng gấp đôi ma sát mà vẫn dễ gây lỗi gõ nhầm trên bàn phím điện thoại. Bản `✓ SENIOR` dùng **1 trường mật khẩu duy nhất** kết hợp nút bật/tắt hiển thị ký tự rõ ràng (`Show/Hide password` toggle) và dòng phản hồi độ mạnh trực tiếp (`✓ 14 characters, looks strong`), vừa nhanh vừa chính xác.

  - **Mục 8 (`08 / 09` — CHEAT SHEET: Six fixes)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Header: `CHEAT SHEET`
      - Title: `Six fixes`
      - Danh sách tổng kết 6 quy tắc trên nền giấy kem sáng (`#F4F1EA`):
        - `01` — `Use one column`
        - `02` — `Size fields to the answer`
        - `03` — `Short list? Show it all`
        - `04` — `Mark what's required`
        - `05` — `No Clear button`
        - `06` — `Show the password`
      - Footer: `` · `08 / 09`
    - **Giải thích & Bài học UX/UI**: Bảng tóm tắt (Cheat Sheet) cô đọng toàn bộ 6 nguyên tắc kiểm tra chất lượng thiết kế Form dành cho UI/UX Designer lưu lại đối chiếu trước khi bàn giao thiết kế.

---

---

### [Chuyên đề 07.02] Placeholder Tips in UI Design — Quy Chuẩn Thiết Kế Placeholder & Ô Nhập Liệu (Input Field Specs)

  - **Original Creator trên mẫu thiết kế**: ``

- **Nội dung Quy chuẩn Chi tiết**:

  - **Mục 1 (Cover — `01 / 07`)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Phần nền trắng phía trên: `PLACEHOLDER IS NOT`
      - Phần nền đen phía dưới (bên trong ô input trắng bo tròn có dấu nháy con trỏ màu tím `|`): `a label.`
      - Footer: `` · `01 / 07`
    - **Giải thích & Bài học UX/UI**: Tuyên ngôn nền tảng của thiết kế biểu mẫu hiện đại: **Placeholder tuyệt đối không phải là Label (nhãn trường)** — dùng bố cục thị giác chia đôi trắng/đen trực tiếp mô phỏng ngay chính một ô input để khắc sâu thông điệp.

  - **Mục 2 (`02 / 07` — FIX 01 • LABEL: LABELS GO ABOVE)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Header: `FIX 01 • LABEL`
      - Title: `LABELS GO ABOVE`
      - Mockup trái (`✕ placeholder only`): Ô 1 `mia@brainy.ink` (không có nhãn) · Ô 2 chữ mờ `Password` · Nút đen `Log In`.
      - Mockup phải (`✓ label above`): Nhãn `Email` đặt trên ô `mia@brainy.ink` · Nhãn `Password` đặt trên ô `••••••••` · Nút đen `Log In`.
      - Footer: `` · `02 / 07`
    - **Giải thích & Phân tích trực quan (Do vs Don't)**:
      - Khi nhét tên trường làm placeholder bên trong ô (`✕ placeholder only`), ngay khoảnh khắc người dùng gõ dữ liệu hoặc trình duyệt tự động điền (autofill), nhãn biến mất hoàn toàn — người dùng không thể kiểm tra lại xem ô nào đang chứa thông tin gì. Đặt nhãn cố định phía trên ô (`✓ label above`) giữ ngữ cảnh hiển thị 100% thời gian.

  - **Mục 3 (`03 / 07` — FIX 02 • HINTS: HINTS GO UNDER)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Header: `FIX 02 • HINTS`
      - Title: `HINTS GO UNDER`
      - Mockup trái (`✕ hint inside, gone`): Nhãn `Password` · Ô đang gõ `bri|` (gợi ý từng nằm trong placeholder đã biến mất sạch).
      - Mockup phải (`✓ hint under, stays`): Nhãn `Password` · Ô đang gõ `bri|` · Dòng chữ gợi ý xám đặt cố định bên dưới ô: `At least 8 characters and 1 number.`.
      - Footer: `` · `03 / 07`
    - **Giải thích & Phân tích trực quan (Do vs Don't)**:
      - Người dùng cần đọc quy tắc định dạng nhất **trong lúc họ đang gõ phím**. Đặt yêu cầu (`At least 8 characters and 1 number.`) vào trong placeholder khiến nó biến mất đúng lúc người dùng bắt đầu gõ ký tự đầu tiên (`bri|`). Đặt dòng Hint cố định bên dưới ô input giúp họ vừa gõ vừa đối chiếu dễ dàng.

  - **Mục 4 (`04 / 07` — FIX 03 • BORDER: A BORDER YOU CAN SEE)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Header: `FIX 03 • BORDER`
      - Title: `A BORDER YOU CAN SEE`
      - Mockup trái (`✕ Hard to see`): Thông số mã màu `#E5E5E5 on #FFFFFF` · Nhãn `Name` với ô input viền cực mờ.
      - Mockup phải (`✓ Easy to see`): Thông số mã màu `#79747E on #FFFFFF` · Nhãn `Name` với ô input viền sắc nét rõ ràng.
      - Footer: `` · `04 / 07`
    - **Thông số kỹ thuật & Chuẩn tương phản WCAG**:
      - **Viền lỗi (`#E5E5E5` trên nền trắng `#FFFFFF`)**: Tỷ lệ tương phản chỉ đạt **~1.26:1**, gần như tàng hình trên màn hình lóa nắng hoặc màn hình giá rẻ độ tương phản thấp, vi phạm nghiêm trọng chuẩn **WCAG 2.1 SC 1.4.11 (Non-text Contrast ≥ 3:1)**.
      - **Viền đạt chuẩn (`#79747E` trên nền trắng `#FFFFFF`)**: Mã màu Outline tiêu chuẩn của hệ thống Material Design 3, đạt tỷ lệ tương phản **~4.6:1** (vượt xa ngưỡng tối thiểu `3:1` của WCAG AA cho thành phần giao diện), đảm bảo mọi người dùng đều nhận diện rõ vùng chạm.

  - **Mục 5 (`05 / 07` — FIX 04 • KEYBOARD: THE RIGHT KEYBOARD)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Header: `FIX 04 • KEYBOARD`
      - Title: `THE RIGHT KEYBOARD`
      - Mockup trái (`✕ type="text"`): Nhãn `Email` · Ô đang gõ `mia|` · Bàn phím ảo di động QWERTY tiêu chuẩn (`123` | `space` | `return`).
      - Mockup phải (`✓ type="email"`): Nhãn `Email` · Ô đang gõ `mia@|` · Bàn phím ảo di động chuyên dụng cho Email (`123` | `space` | `@` | `.` | `return`).
      - Footer: `` · `05 / 07`
    - **Thông số kỹ thuật & Bài học UX/UI**:
      - Thiết kế UI không dừng ở hình ảnh tĩnh trong Figma mà phải đặc tả đúng thuộc tính `type` / `inputmode` khi bàn giao cho lập trình viên: dùng `type="email"` để hệ điều hành di động tự động đưa phím `@` và `.` ra ngay mặt chính bàn phím (tương tự dùng `inputmode="numeric"` cho mã OTP/thẻ tín dụng, `type="tel"` cho số điện thoại).

  - **Mục 6 (`06 / 07` — CHEAT SHEET: STEAL THIS FIELD)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Header: `CHEAT SHEET`
      - Title: `STEAL THIS FIELD`
      - Bảng thông số kỹ thuật chuẩn 100% cho một Input Field hoàn chỉnh:
        - `LABEL` — `above it, 15 semibold`
        - `FIELD` — `48 tall, 12 radius`
        - `BORDER` — `1.5 in #79747E`
        - `TEXT` — `16, never smaller`
        - `HINT` — `under the field, 13`
        - `PLACEHOLDER` — `an example, or nothing`
      - Footer: `` · `06 / 07`
    - **Thông số kỹ thuật chi tiết (Redline Specs để áp dụng ngay vào Design System)**:
      - **Label (Nhãn trường)**: Đặt phía trên ô, cỡ chữ `15px`, độ đậm `Semibold` (`font-weight: 600`).
      - **Field Container (Khung ô nhập)**: Chiều cao `48px` (đạt chuẩn vùng chạm cảm ứng tối thiểu `48dp`/`44pt`), bo góc `border-radius: 12px`.
      - **Border (Đường viền)**: Độ dày `1.5px`, mã màu `#79747E` trên nền `#FFFFFF`.
      - **Input Text (Chữ người dùng nhập)**: Cỡ chữ tối thiểu `16px` (`never smaller` — quy tắc sống còn trên mobile web vì iOS Safari sẽ tự động phóng to giật khung hình nếu `font-size < 16px`!).
      - **Hint / Helper Text (Chữ hướng dẫn phụ)**: Đặt bên dưới ô nhập, cỡ chữ `13px`.
      - **Placeholder**: Chỉ hiển thị dữ liệu ví dụ mẫu cụ thể (ví dụ `e.g. maya@company.com`) hoặc để trống hoàn toàn (`nothing`), tuyệt đối không ghi tên nhãn hay quy tắc bắt buộc.

---

---

### [Chuyên đề 07.03] How to design better forms in UI Design — Hướng dẫn trực quan cách thiết kế Biểu mẫu (Forms) chuẩn UX kèm ví dụ thực tế

  - **Post ID**: `7694082783576100117`
  - **Views**: `2,807`
  - **Likes / Comments / Saves / Date**: `126` Likes · `1` Comment · `113` Saves · Ngày đăng: `10-8`

- **Nội dung Quy chuẩn Chi tiết**:

  - **Mục 1 (`01/10` — Cover / Trang bìa)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Header: `` · `` `` · `01/10`
      - Eyebrow: `DESIGN TIPS`
      - Title: `how to design better` / **`forms`** + badge xanh `with examples`
      - Subtitle: `a visual guide on how to create UX-friendly forms in your UI designs`
      - Preview UI cards:
        - Card trái: `First name`, `Email *`, `Services *` (`Website design`, `App design` ☑, `Branding` ☑), `Message`
        - Card giữa: `First name` (`Your name`), `Email *` (`Your email`), `Phone Number *` (`🇬🇧 +44 1632 960530`), `Message` (`Describe your problem`)
        - Card phải: `... - XXXX`, `CCV/CVC *` (`***`), nút xanh `...9.95`
    - **Giải thích & Bài học UX/UI**: Giới thiệu cẩm nang trực quan tối ưu hóa trải nghiệm điền biểu mẫu (liên hệ, đặt dịch vụ, thanh toán thẻ tín dụng) giúp giảm tỷ lệ bỏ ngang (`form abandonment`).

  - **Mục 2 (`02/10` — `INTRO`: Giải phẫu cấu trúc Form Wireframe)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Header: `` · `` `` · `02/10`
      - Eyebrow: `INTRO`
      - Heading: `First off, let’s create our form wireframe and break down the components.`
      - 8 nhãn giải phẫu thành phần (Component Callouts) chỉ vào từng điểm trên Form:
        1. `labels` -> chỉ vào `First name`
        2. `input field` -> chỉ vào khung nhập `Your name`
        3. `required field` -> chỉ vào dấu sao đỏ `*` cạnh `Email *`
        4. `placeholder text` -> chỉ vào chữ xám `Your email` bên trong ô
        5. `input type` -> chỉ vào ô `Phone Number *` có cờ Anh `🇬🇧` + `+44 1632 960530`
        6. `optional field` -> chỉ vào nhãn `Message` (không có dấu `*`, bên trong có `Describe your problem`)
        7. `secondary CTA` -> chỉ vào nút chữ đỏ `Cancel` bên trái dưới cùng
        8. `primary CTA` -> chỉ vào nút viên thuốc màu xanh dương `Send` bên phải dưới cùng
      - Footer: `Design tips` · `save this post for later` · `swipe next ->`
    - **Giải thích & Bài học UX/UI**: Nắm vững 8 mảnh ghép nguyên tử (`atomic components`) của mọi biểu mẫu hiện đại giúp designer kiểm soát chặt chẽ từng điểm chạm thay vì chỉ vẽ các ô chữ nhật rỗng.

  - **Mục 3 (`03/10` — Nguyên tắc `01. LABELS`)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Header: `` · `` `` · `03/10`
      - Eyebrow: `01. LABELS`
      - Body: `Keep your labels visible at all times. Offer an easy way to validate user’s input. When forms are complex it’s easy to get confused as to what fields you’re currently filling out.`
      - So sánh 2 Form (Trái vs Phải):
        - Form trái (Sai): Không có nhãn bên trên, chỉ có placeholder `Your name`, `Your email`, `Your message` và nút `Send`.
        - Form phải (Đúng): Luôn hiển thị nhãn đậm bên trên mỗi trường: `First name` (`Your name`), `Email` (`Your email`), `Message` (`Your message`) và nút `Send`.
    - **Phân tích trực quan**: Giữ nhãn (`Labels`) hiển thị cố định 100% thời gian phía trên ô nhập liệu giúp người dùng dễ dàng rà soát và đối chiếu lại toàn bộ thông tin trước khi bấm gửi, đặc biệt với các form phức tạp nhiều trường.

  - **Mục 4 (`04/10` — Nguyên tắc `02. OPTIONAL VS. REQUIRED FIELDS`)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Header: `` · `` `` · `04/10`
      - Eyebrow: `02. OPTIONAL VS. REQUIRED FIELDS`
      - Body: `Keep your forms clutter-free. No need to mention which fields are required or optional. Put an asterix beside required headers. This creates enough visual cue to understand that this field is different.` (lưu ý chính tả nguyên gốc `asterix`)
      - So sánh 2 Form (Trái vs Phải):
        - Form trái (Rối mắt): Ghi chữ dài dòng cạnh mọi nhãn: `First name (optional)`, `Email (required)`, `Message (required)` + nút `Send`.
        - Form phải (Gọn gàng): Chỉ gắn dấu sao đỏ `*` cạnh các trường bắt buộc: `First name`, `Email *`, `Message *` + nút `Send`.
    - **Phân tích trực quan**: Lược bỏ các hậu tố chữ đỏ `(optional)` / `(required)` lặp đi lặp lại trên từng dòng giúp giảm nhiễu thị giác (`visual clutter`). Dấu hoa thị đỏ (`*`) bên cạnh tiêu đề trường bắt buộc là ký hiệu quy ước phổ quát đủ để người dùng hiểu ngay trường nào cần điền.

  - **Mục 6 (`06/10` — Nguyên tắc `04. ERROR MESSAGES`)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Header: `` · `` `` · `06/10`
      - Eyebrow: `04. ERROR MESSAGES`
      - Body: `Use error messages with incorrect data input. Make them descriptive enough to help users understand what step of the process they are wrong about.`
      - So sánh 2 Form:
        - Form trái (Sai): Trường `Email *` chỉ đổi sang viền đỏ + nền hồng nhạt mà không giải thích vì sao sai.
        - Form phải (Đúng): Trường `Email *` tô viền đỏ + nền hồng nhạt, kèm dòng thông báo lỗi có icon chấm than ngay bên dưới: `ⓘ Please choose the right email format.` (trước trường `Message *` và cụm nút `Cancel` / `Send message`).
    - **Phân tích trực quan**: Không bao giờ chỉ tô màu đỏ cho ô lỗi mà bắt người dùng tự đoán lỗi (vi phạm chuẩn trợ năng cho người mù màu và nguyên tắc Heuristic #9 của Nielsen: *Help users recognize, diagnose, and recover from errors*). Luôn kèm icon + câu hướng dẫn sửa lỗi cụ thể ngay dưới ô đó.

  - **Mục 7 (`07/10` — Nguyên tắc `05. INPUT FIELDS` / Chọn đúng loại điều khiển chọn lựa)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Header: `` · `` `` · `07/10`
      - Eyebrow: `05. INPUT FIELDS`
      - Body: `Take note of what input fields you choose. If you want to allow users to choose more than one option - use checkboxes, if you want them to choose only one - use a radio button or a select field. Make it easy to understand.`
      - So sánh 2 Form (trường `Services *` trong form báo giá dự án):
        - Form trái (Hạn chế): Dùng Dropdown `Services *` -> `[ Website design v ]` — vừa che khuất các dịch vụ khác của agency, vừa chỉ cho khách chọn 1 dịch vụ duy nhất.
        - Form phải (Tối ưu): Hiển thị trực tiếp lưới 2 cột gồm 5 **Checkboxes** dưới nhãn `Services *` để khách hàng thấy toàn bộ dịch vụ và chọn nhiều mục cùng lúc:
          - `☐ Website design` · `☐ Website development`
          - `☑ App design` · `☐ UX consultations`
          - `☑ Branding`
    - **Giải thích & Bài học UX/UI**:
      - Cho phép chọn **nhiều phương án (`multi-select`)** -> bắt buộc dùng **Checkboxes (`☑`)**.
      - Chỉ cho phép chọn **1 phương án duy nhất (`single-select`)** -> dùng **Radio Buttons (`◉`)** (khi ít lựa chọn, nên phơi bày trên mặt trang) hoặc **Select Dropdown** (khi danh sách dài).

  - **Mục 8 (`08/10` — Nguyên tắc `06. PLACEHOLDER TEXT`)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Header: `` · `` `` · `08/10`
      - Eyebrow: `06. PLACEHOLDER TEXT`
      - Body: `Use descriptive placeholder text to help users get a sense of what the ideal input should look like.`
      - So sánh 2 Form thanh toán thẻ (`Pay $29.95`):
        - Form trái (Lặp lại vô nghĩa):
          - `Name` -> placeholder `Your name`
          - `Credit Card Number *` -> placeholder `Your Credit Card Number`
          - `Expiration Date *` -> 2 ô dropdown trống `[ v ] [ v ]` · `CCV/CVC *` -> placeholder `CCV`
          - Nút CTA: `Pay $29.95`
        - Form phải (Gợi ý định dạng trực quan):
          - `Name` -> placeholder `Name on Card` (chỉ rõ cần tên in trên thẻ chứ không phải biệt danh)
          - `Credit Card Number *` -> placeholder mặt nạ định dạng `XXXX - XXXX - XXXX - XXXX`
          - `Expiration Date *` -> `[ MM v ]` `[ YYYY v ]` · `CCV/CVC *` -> `***` (gợi ý mã bảo mật 3 chữ số)
          - Nút CTA: `Pay $29.95`
    - **Phân tích trực quan**: Đừng viết placeholder nhại lại đúng chữ của Label (`Credit Card Number` -> `Your Credit Card Number`). Hãy dùng placeholder làm **ví dụ mẫu về cấu trúc dữ liệu** (`Name on Card`, `XXXX - XXXX - XXXX - XXXX`, `MM / YYYY`, `***`) để xóa bỏ mọi sự lưỡng lự khi nhập.

  - **Mục 9 (`09/10` — Nguyên tắc `07. INPUT TYPES` — mục minh họa cuối)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Header: `` · `` `` · `09/10`
      - Eyebrow: `07. INPUT TYPES`
      - Body: `Mind the input types too. Some input fields are made specifically for email fields, phone numbers, credit card numbers, file uploads etc.`
      - So sánh 2 Form đã điền dữ liệu (`Send inquiry`):
        - Form trái (Sai kích thước & sai kiểu ô nhập):
          - `First name`: `Johnny` (ô 1 dòng)
          - `Email *`: `office@designmesocial.eu` (lại dùng ô Textarea cao gấp đôi dư thừa vô lý!)
          - `Phone Number *`: `+441632 960530` (ô text thường không có bộ chọn mã vùng quốc gia)
          - `Message`: ô 1 dòng hẹp ngang khiến không đủ chỗ viết nội dung tin nhắn dài!
        - Form phải (Chuẩn kiểu Input & tỷ lệ chiều cao theo dữ liệu thực tế):
          - `First name`: `Johnny` (text input 1 dòng)
          - `Email *`: `office@designmesocial.eu` (`type="email"` gọn 1 dòng)
          - `Phone Number *`: `[ 🇬🇧 | +44 1632 960530 ]` (`type="tel"` tích hợp cờ chọn mã quốc gia tách biệt)
          - `Message`: Khung `Textarea` nhiều dòng hiển thị trọn vẹn đoạn tin nhắn: `Hi there, I have a question regarding my last payment. Please call me back!`
          - Nút CTA: `Send inquiry`
    - **Giải thích & Bài học UX/UI**: Kích thước và kiểu kỹ thuật của ô nhập liệu (`type="email"`, `type="tel"`, `type="file"`, `<textarea>`) phải phản ánh đúng bản chất và độ dài kỳ vọng của dữ liệu (Form Affordance), đồng thời kích hoạt đúng bàn phím chuyên dụng trên thiết bị di động (bàn phím số cho SĐT/thẻ, bàn phím có phím `@` cho Email).

---

---

### [Chuyên đề 07.04] Tips to design Better forms in UI Design — Tránh ngay 9 lỗi thiết kế Biểu mẫu (Form Design Mistakes) phổ biến trong UI

  - **Post ID**: `7693787862667431188`
  - **Views**: `358`
  - **Likes / Comments / Saves / Date**: `10` Likes · `0` Comments · `9` Saves · Ngày đăng: `10-7`

- **Nội dung Quy chuẩn Chi tiết**:

  - **Mục 1 (Cover / Trang bìa)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Top banner: `This Is Just A Small Part Of My Complete UX/UI Ebook` · `[ Link in my bio ]`
      - Title: `Avoid These` / **`Form Design`** / **`Mistakes In UI`**
      - Preview `✕` vs `✓`:
        - `✕`: Label `Email` + Placeholder lặp lại `Email` + nút tím `Subscribe`
        - `✓`: Label `Email` + Placeholder ví dụ `Example@gmail.com` + nút tím `Subscribe`
      - Footer: `Written By ` | `Swipe >`
    - **Giải thích**: Giới thiệu bộ checklist 9 lỗi UX/UI kinh điển thường gặp khi thiết kế Form đăng ký, xác thực OTP và nhập liệu nhiều bước.

  - **Mục 2 (`Use Horizontal Alignment In Froms` — Tối ưu trục gióng thẳng đứng cho đường quét mắt)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Heading: **`Use Horizontal Alignment In Froms`** (chính tả nguyên bản trên mẫu thiết kế: `Froms`)
      - So sánh `✕` vs `✓`:
        - `✕` (Trái): Đặt nhãn `Full Name`, `Email`, `Phone Number` nằm ngang bên trái ô input — đường nét đứt màu đỏ minh họa mắt người dùng phải đảo qua đảo lại theo hình chữ Z ziczắc tới 6 nhịp mới xuống tới nút `Submit`.
        - `✓` (Phải): Xếp nhãn nằm ngay phía trên mỗi ô input (`Full Name` / `Jhon Doe`, `Email` / `Example@gmail.com`, `Phone Number` / `(+___) __ ___ ___`, `Submit`) — tất cả gióng thẳng tắp trên **1 trục dọc duy nhất bên trái** (đường nét đứt đỏ chạy thẳng từ trên xuống dưới).
    - **Giải thích & Bài học UX/UI**: Các nghiên cứu theo dõi chuyển động mắt (Eyetracking của NN/g & Baymard) chứng minh đặt Label ngay phía trên Input (cùng căn lề trái dọc theo một đường gióng thẳng) giúp người dùng quét một mạch từ đỉnh xuống nút `Submit` nhanh gấp nhiều lần so với đặt Label nằm ngang bên cạnh Input.

  - **Mục 3 (`Limit The Number Of Fields In Forms` — Tối giản số lượng trường nhập liệu)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Heading: **`Limit The Number Of Fields In Forms`**
      - So sánh `✕` vs `✓`:
        - `✕` (4 trường): `First Name` (`Jhon`) · `Last Name` (`Doe`) · `Email` (`Example@gmail.com`) · `Phone Number` (`(+___) __ ___ ___`) · `Submit`
        - `✓` (3 trường): `Full Name` (`Jhon Doe`) · `Email` (`Example@gmail.com`) · `Phone Number` (`(+___) __ ___ ___`) · `Submit`
    - **Giải thích & Bài học UX/UI**: Mỗi trường nhập liệu thêm vào đều làm giảm tỷ lệ hoàn tất biểu mẫu. Trừ khi hệ thống backend bắt buộc tách riêng họ và tên vì lý do pháp lý/thuế, hãy gộp `First Name` + `Last Name` thành một trường **`Full Name`** duy nhất (đồng thời phù hợp hơn với cấu trúc tên đa văn hóa trên thế giới).

  - **Mục 4 (`Align Fields With The Type Of Information You're Asking The User To Input` — Thiết kế hình dáng ô khớp với cấu trúc dữ liệu)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Heading: **`Align Fields With The Type Of Information You're Asking The User To Input`**
      - UI Xác thực mã OTP (`Please Check Your Email` / `We sent a code to your email` / `Didn't get the code? Click to resend` / `Cancel` · `Verify`):
        - `✕`: Dùng 1 ô text dài thông thường để nhập mã 4 số `[ 8774                 ]`.
        - `✓`: Tách thành **4 ô vuông lớn riêng biệt** `[ 8 ] [ 7 ] [ 7 ] [ 4 ]` cỡ chữ to rõ, tự động nhảy con trỏ sang ô kế tiếp khi gõ (và hỗ trợ tự động điền toàn dãy khi Paste).
    - **Giải thích & Bài học UX/UI**: Chiều rộng và cấu trúc ô nhập phải truyền tải ngay kỳ vọng về độ dài dữ liệu (ví dụ mã OTP 4 chữ số dùng 4 ô ký tự lớn giúp người dùng nhận biết ngay cần nhập bao nhiêu số và giảm lỗi gõ thiếu/thừa).

  - **Mục 5 (`Don’t Use Placeholder As Label In Text Fields` — Không dùng Placeholder lặp lại hoặc thay thế chức năng của Label)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Heading: **`Don’t Use Placeholder As Label In Text Fields`**
      - So sánh `✕` vs `✓`:
        - `✕`: Label `Email` + Placeholder bên trong cũng ghi `Email` + nút `Subscribe`.
        - `✓`: Label `Email` + Placeholder bên trong ghi ví dụ cụ thể `Example@gmail.com` + nút `Subscribe`.
    - **Giải thích & Bài học UX/UI**: Label và Placeholder có hai vai trò hoàn toàn khác nhau: **Label** định danh tên trường cố định bên ngoài, còn **Placeholder** cung cấp gợi ý định dạng mẫu (`Example@gmail.com`) bên trong ô. Không bao giờ bỏ trống Label để nhét tên trường vào Placeholder, cũng không lặp lại vô ích tên Label trong Placeholder.

  - **Mục 6 (`Use Input Masks In Fields To Guide Users` — Sử dụng mặt nạ định dạng Input Mask)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Heading: **`Use Input Masks In Fields To Guide Users`**
      - So sánh `✕` vs `✓` (`Date` & `Phone Number` + `Submit`):
        - `✕`: Hai ô trống trơn hoàn toàn — người dùng bối rối không biết nên nhập ngày trước hay tháng trước (`DD/MM` hay `MM/DD`), có cần nhập mã vùng quốc gia hay dấu gạch ngang cho số điện thoại không.
        - `✓`: Hiển thị sẵn **Input Mask**: `MM/DD/YYYY` cho ô `Date` và `(+___) __ ___ ___` cho ô `Phone Number`, tự động định dạng dấu gạch chéo/ngoặc đơn/khoảng trắng khi người dùng gõ số.
    - **Giải thích & Bài học UX/UI**: Input Mask vừa hướng dẫn định dạng chuẩn ngay trước khi gõ, vừa tự động chèn ký tự phân tách để giảm lỗi nhập sai định dạng và giúp người dùng đọc kiểm tra lại dãy số dễ dàng theo từng cụm nhỏ.

  - **Mục 7 (`Split Long Forms Into Steps & Showcase The Progress` — Chia nhỏ Form dài thành từng bước kèm thanh tiến trình)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Heading: **`Split Long Forms Into Steps & Showcase The Progress`**
      - So sánh `✕` vs `✓`:
        - `✕`: Form dài ngoằng cuộn bất tận (`Date Of Birth`, `Years of experience`, `Phone Number`, `Email`, `Job Role` bị cắt cụt ở đáy thẻ) gây tâm lý ngại điền ngay từ cái nhìn đầu tiên.
        - `✓`: Chia thành các bước ngắn gọn kèm **Progress Stepper** ở đầu thẻ `(✓) — (✓) — (3) — (4)` (2 bước đầu có dấu tích hoàn thành, đang ở bước `3`, còn bước `4`), bên dưới chỉ hiển thị 3 trường vừa vặn (`Date Of Birth`: `MM/DD/YYYY`, `Years of experience`: `X Years`, `Phone Number`: `(+___) __ ___ ___`) cùng cặp nút điều hướng `Skip` và `Next`.
    - **Giải thích & Bài học UX/UI**: Áp dụng nguyên lý **Progressive Disclosure** và **Goal-Gradient Effect** — khi người dùng thấy mình đã đi qua bước 1, 2 (có dấu `✓`) và chỉ còn bước 3, 4 ngắn gọn trước mắt, động lực hoàn tất biểu mẫu tăng lên vượt trội.

  - **Mục 8 (`Show Where And Why The Error Occured` — Chỉ rõ lỗi nằm ở đâu và vì sao bị lỗi)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Heading: **`Show Where And Why The Error Occured`** (chính tả nguyên bản: `Occured`)
      - So sánh `✕` vs `✓`:
        - `✕`: Chỉ báo chung chung `ⓘ Error Found` màu đỏ trên đỉnh form, bên dưới là `Email` (`Example@gmail.com`), `Password` (`**************`) viền xám bình thường và nút `Creat Account` — người dùng hoàn toàn mù mờ không biết sai email hay mật khẩu.
        - `✓`: Giữ nguyên ô `Email` hợp lệ, tô viền đỏ trực tiếp vào ô `Password` (`**************`) và hiển thị checklist kiểm tra điều kiện mật khẩu theo thời gian thực ngay bên dưới:
          - `✅ 8 Characters` (xanh lá — đã đạt)
          - `❌ At least 1 special caracter` (đỏ — chưa đạt; chính tả nguyên bản: `caracter`)
          - `✅ At least 1 Upper case` (xanh lá — đã đạt)
          - `✅ At least 1 number` (xanh lá — đã đạt)
          - Nút `Creat Account` (chính tả nguyên bản: `Creat`).
    - **Giải thích & Bài học UX/UI**: Với các trường có nhiều quy tắc phức tạp như tạo mật khẩu, danh sách điều kiện trực tiếp (`Live Password Requirements Checklist`) chuyển xanh/đỏ tức thì giúp người dùng sửa đúng ngay lập tức chỉ trong 1 giây thay vì đoán mò thử đi thử lại.

  - **Mục 9 (`Use Boxes In Forms Instead Of Underlines` — Dùng ô viền kín thay cho đường gạch chân trần)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Heading: **`Use Boxes In Forms Instead Of Underlines`**
      - So sánh `✕` vs `✓`:
        - `✕`: Các trường `Full Name`, `Email`, `Phone Number` chỉ có một đường kẻ ngang mỏng bên dưới chữ (kiểu Material Design v1 cũ), dễ bị nhầm với đường phân cách mục (`divider`) hoặc tiêu đề gạch chân.
        - `✓`: Các trường `Full Name` (`Jhon Doe`) và `Email` (`Example@gmail.com`) được đóng khung chữ nhật bo góc rõ ràng (`bordered input boxes`) có màu nền tách biệt nhẹ so với nền thẻ.
    - **Giải thích & Bài học UX/UI**: Chính nghiên cứu thực nghiệm quy mô lớn của Google Material Team cũng đã xác nhận **Outlined/Filled Text Boxes** tăng khả năng nhận diện vùng bấm và tốc độ hoàn thành form cao hơn hẳn so với kiểu chỉ kẻ gạch chân (`underlined text fields`).

  - **Mục 10 (`Adjust Spacing To Make Related Groups Feel Connected` — Phân tầng khoảng cách để liên kết nhóm nhãn–ô nhập — mục minh họa cuối)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Heading: **`Adjust Spacing To Make Related Groups Feel Connected`**
      - Redline thông số so sánh `✕` vs `✓` (`Full Name`, `Email`, `Phone Number`, `Submit`):
        - `✕` (Trái — Khoảng cách cào bằng):
          - Khoảng cách từ nhãn `Full Name` xuống ô `Jhon Doe`: **`12 PX`**
          - Khoảng cách từ đáy ô `Jhon Doe` xuống nhãn `Email` kế tiếp: **`12 PX`**
          - Khoảng cách từ đáy ô `Phone Number` xuống nút `Submit`: **`12 PX`**
        - `✓` (Phải — Khoảng cách phân cấp chuẩn Law of Proximity):
          - Khoảng cách nội bộ từ nhãn `Full Name` xuống ô `Jhon Doe` của chính nó: **`12 PX`**
          - Khoảng cách tách biệt giữa ô trên và nhãn `Email` của trường tiếp theo: **`24 PX`**
          - Khoảng cách từ đáy ô cuối cùng (`Phone Number`) xuống nút hành động chính `Submit`: **`32 PX`**
    - **Thông số kỹ thuật & Công thức vàng cho Form Spacing**:
      - Luôn tuân thủ bất đẳng thức khoảng cách: **`Label-to-Input Gap (12px)` < `Field-to-Field Gap (24px = 2×)` < `Form-to-Submit-CTA Gap (32px)`**.
      - Nhờ tỷ lệ `12px : 24px : 32px`, mắt người dùng lập tức biết nhãn nào thuộc về ô input nào (tránh lỗi đọc nhầm nhãn của ô dưới thành nhãn của ô trên) và tạo khoảng nghỉ thoáng đãng cho nút `Submit`.

---

---

### [Chuyên đề 07.05] Profile settings Tips in UI Design — Các mẹo Thiết kế Màn hình Cài đặt Hồ sơ (Profile Settings) Tối ưu UX


#### Nội dung Quy chuẩn Chi tiết

- **Mục 1 (Tổng quan chuyên đề)**:
  - **Quy tắc & Nhãn chuẩn (English Spec)**:
    - Top header: `©2025` | ``
    - Pill badge: `CAROUSELS`
    - Title: `how to design better` / `PROFILE SETTINGS`
    - 3D iPhone UI Mockup: `9:41` · `←` · `Adrian UIUX` (`Personal account`) · Avatar `AK` · Promo card: `Create new Safebox` — `Set your financial goals and start saving - we'll do the rest!` — Button: `Open now` · Section `Profile`: `Card confirmation`, `Account details`.
  - **Giải thích & Bài học UX/UI**: Giới thiệu bộ nguyên tắc thiết kế trang Cài đặt tài khoản (Profile Settings) giúp người dùng tìm kiếm cài đặt nhanh chóng, dễ hiểu và mang tính cá nhân hóa cao.

- **Mục 2 (`01. GROUP CATEGORIES`)**:
  - **Quy tắc & Nhãn chuẩn (English Spec)**:
    - Header: `` `` | ``
    - Section & Title: `01.` / `GROUP CATEGORIES`
    - Body: `When an app has a ton of settings, it can be difficult for users to find what they need. The best solution for that is to group settings into categories and label them appropriately. This will improve the visual hierarchy making it much easier to scan content.`
    - Mockup labels (`Adrian UIUX`):
      - Trái (Ungrouped): `Transaction history`, `Documents`, `Card confirmation`, `Privacy`, `Face id`, `Hide balances`, `Languages`, `Help and Support`, `Privacy policy`, `Terms & conditions`, `Close account`, `Log out`.
      - Phải (Grouped): Cụm bảo mật (`Privacy`, `Face id`, `Hide balances`) · Nhóm `General` (`Languages`, `Help and Support`) · Nhóm `Legal` (`Privacy policy`, `Terms & conditions`) · Cụm tài khoản (`Close account`, `Log out`).
  - **Phân tích trực quan (Before vs After)**:
    - **Giao diện chưa tối ưu (Trái)**: Nhồi nhét 12 mục cài đặt liên tiếp trong một danh sách phẳng duy nhất khiến mắt người dùng bị quá tải (cognitive overload), khó định vị mục cần tìm.
    - **Giao diện tối ưu (Phải)**: Tách các mục liên quan vào từng thẻ trắng bo góc (grouped cards) trên nền xám nhạt, kèm nhãn phân mục rõ ràng (`General`, `Legal`) và gom riêng nhóm hành động thoát/đóng tài khoản (`Close account`, `Log out`) xuống cuối cùng.

- **Mục 3 (`02. ADD ICONS`)**:
  - **Quy tắc & Nhãn chuẩn (English Spec)**:
    - Header: `` `` | ``
    - Section & Title: `02.` / `ADD ICONS`
    - Body: `Setting panels need a clear visual hierarchy. Consider adding additional icons to your settings labels. Adding another visual cue might be super helpful to scan the content that much quicker. Use icons universally associated with certain actions to reduce cognitive load.`
  - **Phân tích trực quan (`😳` vs `😎`)**:
    - **Màn hình trái (`😳`)**: Chỉ có chữ đơn thuần (`Privacy`, `Face id`, `Hide balances`, `Languages`...), thiếu điểm neo thị giác khi lướt nhanh.
    - **Màn hình phải (`😎`)**: Đặt thêm biểu tượng (leading icon) phổ quát ở đầu mỗi dòng — ổ khóa cho `Privacy`, khung nhận diện khuôn mặt cho `Face id`, quả địa cầu cho `Languages`, dấu hỏi tròn cho `Help and Support`, quyển sách mở cho `Privacy policy`, khiên cảnh báo cho `Terms & conditions`, dấu `⊗` cho `Close account`, và mũi tên rời cửa cho `Log out` — giúp giảm tải nhận thức và tăng tốc độ quét mắt.

- **Mục 4 (`03. LABELS NAMING`)**:
  - **Quy tắc & Nhãn chuẩn (English Spec)**:
    - Header: `` `` | ``
    - Section & Title: `03.` / `LABELS NAMING`
    - Body: `Avoid using unclear label names. Settings are best described in plain language that indicates functionality. Avoid using technical names that product and marketing teams might find understandable but could confuse regular users.`
  - **Phân tích trực quan (`😡` vs `😎`)**:
    - **Màn hình sai (`😡` — Nhãn mơ hồ / thuật ngữ nội bộ)**: Dùng các từ cụt lủn hoặc dễ gây hiểu lầm như `Conditions` (xuất hiện lặp 2 lần ở cả đầu và mục Legal!), `Face Verification`, `Balances`, `Questions`, `Policy`, `Delete` (xóa gì?), `Leave app` (thoát tạm thời hay xóa tài khoản?).
    - **Màn hình đúng (`😎` — Ngôn ngữ tự nhiên, chỉ rõ chức năng)**: Đổi thành `Privacy`, `Face id`, `Hide balances` (nói rõ hành động ẩn số dư), `Help and Support`, `Privacy policy`, `Terms & conditions`, `Close account` (đóng tài khoản vĩnh viễn), và `Log out` (đăng xuất phiên hiện tại).

- **Mục 5 (`04. DEFAULT SETTINGS`)**:
  - **Quy tắc & Nhãn chuẩn (English Spec)**:
    - Header: `` `` | ``
    - Section & Title: `04.` / `DEFAULT SETTINGS`
    - Body: `Default settings help establish optimal experiences from users' first interactions. Try to define settings in the onboarding process that support the users' goals and make your app effortless to use. It might take a few extra steps in the beginning but will make your app more intuitive.`
    - Luồng 3 màn hình minh họa:
      - Màn 1: `What is your country of primary residence?` · `Country`: `United Kingdom` · Button: `Continue`
      - Màn 2: `Tell us about yourself` (`We need this information to verify your identity.`) · `Legal first name`: `Adrian` · `Legal last name`: `UIUX` · `Date of birth`: `01/01/1994` · Button: `Continue`
      - Màn 3: `My Profile` (`Personal details`, avatar `AK`) · Tự động điền sẵn toàn bộ dữ liệu mặc định (`Adrian`, `UIUX`, `01/01/1994`, `United Kingdom`, `W1W 7LT London`, `Great Portland Street, 10`) và chỉ tô hồng nhắc nhở trường còn thiếu xác thực: `Email`: `office@designmesocial.eu` (`ⓘ Verify this email`).
  - **Giải thích & Bài học UX/UI**: Thu thập các thông số cốt lõi ngay trong luồng Onboarding để thiết lập sẵn cấu hình mặc định thông minh (Smart Defaults) trong trang Profile. Dù thêm vài bước nhỏ lúc đầu nhưng giúp sản phẩm vận hành trơn tru ngay từ lần sử dụng đầu tiên và chỉ cần báo hiệu nổi bật cho trường thông tin cần người dùng hành động thêm (như xác thực email).

- **Mục 6 (`05. PERSONALIZATION`)**:
  - **Quy tắc & Nhãn chuẩn (English Spec)**:
    - Header: `` `` | ``
    - Section & Title: `05.` / `PERSONALIZATION`
    - Body: `This one's optional, but adds a nice personal touch. Address users by their names, give them the ability to upload their own image avatars, and show them personalized offers that they might find interesting. Little improvements like this might increase your brand loyalty.`
  - **Phân tích trực quan (`😳` vs `😎`)**:
    - **Màn hình trái (`😳`)**: Tiêu đề chung chung vô cảm `Settings` rồi liệt kê thẳng danh sách `Profile` (`Card confirmation`, `Account details`, `Transaction history`, `Documents`) và `Security` (`Devices`, `Card confirmation`, `Privacy`, `Face id`, `Hide balances`).
    - **Màn hình phải (`😎`)**: Thay tiêu đề bằng tên thật của người dùng `Adrian UIUX` (`Personal account`), cho phép tải ảnh đại diện / avatar chữ cái `AK` (có nút `+` góc dưới), và hiển thị banner gợi ý tính năng cá nhân hóa (`Create new Safebox` — `Set your financial goals and start saving - we'll do the rest!` — `Open now` kèm nút đóng `✕`), giúp gia tăng thiện cảm và lòng trung thành thương hiệu.

- **Mục 7 (`idx=6` — Mục `06.`)**:

- **Mục 8 (`07. SETTINGS PLACEMENT`)**:
  - **Quy tắc & Nhãn chuẩn (English Spec)**:
    - Header: `` `` | ``
    - Section & Title: `07.` / `SETTINGS PLACEMENT`
    - Body: `Put your profile settings screens in places your users expect to find them. That's either on the tab bar or hidden behind avatar images. If there's a more complex structure to your app, it's probably best to put them in the tab bar as one of the main navigation elements.`
    - Callout annotations:
      - Mũi tên chỉ vào avatar góc trên bên trái màn hình ngân hàng (`Adrian`, `Adrian's Account`, `Available balance £ 500,00`, `+ Top up`, `Transfer`, `Exchange`, `Transactions See All`, `To Martin Franci -£250`, `Widgets`): `behind avatar images`
      - Mũi tên chỉ vào biểu tượng `•••` góc phải thanh điều hướng dưới cùng của app du lịch (`London >`, `Apr 30 - May 5`, `Trips`): `on the tab bar`
  - **Giải thích & Bài học UX/UI**: Áp dụng Định luật Jakob (Jakob's Law) — đặt lối vào Profile Settings ở đúng 1 trong 2 vị trí người dùng luôn kỳ vọng sẵn: **(1) Ẩn sau ảnh đại diện (avatar) ở góc trên bên trái/phải** đối với các ứng dụng tập trung vào trang chủ tác vụ nhanh (như Revolut/Fintech), hoặc **(2) Đặt trực tiếp trên thanh Tab Bar dưới đáy** nếu ứng dụng có cấu trúc thông tin phức tạp nhiều tầng.

- **Mục 9 (`08. CONSIDER SEARCH`)**:
  - **Quy tắc & Nhãn chuẩn (English Spec)**:
    - Header: `` `` | ``
    - Section & Title: `08.` / `CONSIDER SEARCH`
    - Body: `Consider including search input for settings lists longer than 6-8 items. Some apps' settings are a mess to navigate through. Having an option to type in the keyword in the search bar is always a better experience than clicking back and forth trying to find the right settings to edit.`
    - Mockup: Bổ sung ô tìm kiếm nền xám nhạt `🔍 Search` ngay dưới tiêu đề `Adrian UIUX` / `Personal account`.
  - **Thông số kỹ thuật & Quy tắc UX**:
    - **Ngưỡng kích hoạt thanh tìm kiếm trong Settings**: Khi danh sách cài đặt dài hơn **`6–8 items`** (`longer than 6-8 items`), hãy luôn cung cấp ô `Search` ở đầu trang để người dùng gõ từ khóa truy cập thẳng thay vì phải bấm ra bấm vào từng danh mục con.

---

---

### [Chuyên đề 07.06] Empty states guide in UI Design — Công thức 3 Thành phần Thiết kế Trạng thái Trống (Empty States) Chuẩn UX


#### Nội dung Quy chuẩn Chi tiết

- **Mục 1 (Tổng quan chuyên đề)**:
  - **Quy tắc & Nhãn chuẩn (English Spec)**:
    - Headline: `Your empty state is` *`empty.`*
    - Phone Mockup: `9:41` · `Trips` · Dòng chữ xám mờ giữa màn hình trắng: `No data` · Bottom tab bar: `Home`, `Trips`, `Saved`, `Profile`.
  - **Giải thích & Bài học UX/UI**: Phê bình lỗi kinh điển khi thiết kế Empty State: để màn hình trắng trơn với dòng thông báo kỹ thuật lạnh lùng `No data` khiến người dùng mới bối rối không biết làm gì tiếp theo.

- **Mục 2 (`02 / 06` — `FIX 01 · WHAT GOES HERE`)**:
  - **Quy tắc & Nhãn chuẩn (English Spec)**:
    - Top bar: `FIX 01 · WHAT GOES HERE` | `EMPTY STATES`
    - Headline: `Say what goes here.`
    - Checklist bên phải (nhấn mạnh mục `1`):
      - `1` **`What goes here`** — *`“No trips yet”, not “No data”.`*
      - `2` `Why it’s worth it` — *`One line of benefit, in their words.`*
      - `3` `One button` — *`The first step, named as a verb.`*
    - Phone Mockup (`Trips`): Icon máy bay trong vòng tròn vàng nhạt · Tiêu đề đậm đánh dấu `(1)`: **`No trips yet`** · Mô tả: `Plan your first one in two minutes. Tickets and times stay in one place.` · Nút đen: `Plan a trip`.
    - Footer: `` | `02 / 06`
  - **Giải thích & Bài học UX/UI**: Thay vì thông báo lỗi kiểu cơ sở dữ liệu (`No data`), hãy nói rõ **thứ gì sẽ xuất hiện tại màn hình này** bằng ngôn ngữ đời thường kèm từ *"yet"* (chưa có) như `“No trips yet”` để gợi mở tiềm năng sử dụng.

- **Mục 3 (`03 / 06` — `FIX 02 · WHY IT'S WORTH IT`)**:
  - **Quy tắc & Nhãn chuẩn (English Spec)**:
    - Top bar: `FIX 02 · WHY IT'S WORTH IT` | `EMPTY STATES`
    - Headline: `Say why it’s worth it.`
    - Checklist bên phải (nhấn mạnh mục `2`):
      - `2` **`Why it’s worth it`** — *`One line of benefit, in their words.`*
    - Phone Mockup (đánh dấu `(2)` vào đoạn mô tả phụ): `Plan your first one in two minutes. Tickets and times stay in one place.`
    - Footer: `` | `03 / 06`
  - **Giải thích & Bài học UX/UI**: Viết đúng **một câu ngắn nêu bật lợi ích thực tế** theo góc nhìn người dùng (mất bao lâu, giải quyết nỗi đau gì: *lên kế hoạch chuyến đầu tiên trong 2 phút, vé và lịch trình gom gọn một chỗ*) để tạo động lực hành động.

- **Mục 4 (`04 / 06` — `FIX 03 · ONE BUTTON`)**:
  - **Quy tắc & Nhãn chuẩn (English Spec)**:
    - Top bar: `FIX 03 · ONE BUTTON` | `EMPTY STATES`
    - Headline: `Give them one button.`
    - Checklist bên phải (nhấn mạnh mục `3`):
      - `3` **`One button`** — *`The first step, named as a verb.`*
    - Phone Mockup (đánh dấu `(3)` vào nút CTA chính màu đen): `Plan a trip`
    - Footer: `` | `04 / 06`
  - **Giải thích & Bài học UX/UI**: Đừng để màn hình trống trở thành ngõ cụt (dead-end). Cung cấp **duy nhất một nút hành động chính (Primary CTA)** đặt tên bắt đầu bằng **động từ (verb)** chỉ bước khởi đầu cụ thể (`Plan a trip`).

- **Mục 5 (`05 / 06` — `BEFORE / AFTER`)**:
  - **Quy tắc & Nhãn chuẩn (English Spec)**:
    - Top bar: `BEFORE / AFTER` | `EMPTY STATES`
    - Headline: `Same screen, one tap away.`
    - Comparison labels: `✕ BEFORE` vs `✓ AFTER`
    - Footer: `` | `05 / 06`
  - **Phân tích trực quan (`✕ BEFORE` vs `✓ AFTER`)**:
    - **`✕ BEFORE`**: Màn hình `Trips` trống rỗng với dòng chữ xám nhạt `No data` — không cảm xúc, không giải thích giá trị, không lối thoát hành động.
    - **`✓ AFTER`**: Cũng chính màn hình đó nhưng biến thành bàn đạp kích hoạt người dùng (activation moment) chỉ cách 1 cú chạm nhờ bộ 3 hoàn chỉnh: biểu tượng minh họa nhẹ nhàng + tiêu đề `No trips yet` + lợi ích `Plan your first one in two minutes. Tickets and times stay in one place.` + nút CTA động từ `Plan a trip`.

---

---

### [Chuyên đề 07.07] How to design better empty states in UI Design — Cách Thiết Kế Trạng Thái Rỗng (Empty States) Chuẩn UX Trong UI Design

  - **Post ID**: `7691058050634927380` *(chuyên đề đầu tiên / cuối danh sách lưới trên kênh ``)*

- **Nội dung Quy chuẩn Chi tiết**:

  - **Mục 1 (Cover — `idx=0`) — Đối chiếu tổng quan `Before` vs `After`**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Tiêu đề phụ trên đỉnh: `Designing Better Empty States`
      - Nhãn đối chiếu có mũi tên cong nối qua: `Before` ↷ `After`
      - **Màn hình trái (`Before`)**:
        - Thanh tiêu đề: `← My Projects`
        - Giữa màn hình trống: `No Data Available`
        - Thanh điều hướng dưới đáy: `[ 🏠 ]` · `[ 📄 Projects ]` (pill đen đang chọn) · `[ 🔍 ]` · `[ 👤 ]`
      - **Màn hình phải (`After`)**:
        - Thanh tiêu đề: `← My Projects`
        - Minh họa trung tâm: Thư mục màu xanh dương chứa các tệp màu vàng, xanh ngọc, hồng kèm huy hiệu tròn đen `+`
        - Tiêu đề trạng thái rỗng: `No Projects Yet`
        - Mô tả hướng dẫn: `You haven't created any projects yet. Start by creating your first project to see it here.`
        - Nút hành động chính (nền xanh dương nhạt, chữ xanh đậm): `[ + Create Project ]`
        - Thanh điều hướng dưới đáy: `[ 🏠 ]` · `[ 📄 Projects ]` · `[ 🔍 ]` · `[ 👤 ]`
      - Chân trang: ``

  - **Mục 2 (`idx=1`) — Phân tích lỗi sai của thiết kế cũ (`What’s Wrong?`)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Tiêu đề lớn: `What’s Wrong?`
      - Nhãn mục: `Before ❌`
      - Dòng dẫn: `This screen fails to tell the user:`
        - `• Why there is no data` (`Why` in đậm)
        - `• What they are supposed to do next` (`What` in đậm)
        - `• How they can get started` (`How` in đậm)
        - `• Whether something is missing or not working` (`missing or not working` in đậm)
      - Khối tâm lý người dùng ở dưới:
        - `The user is left thinking:`
        - `“Okay... what am I supposed to do now?”`
      - Chân trang: ``
    - **Giải thích & Bài học UX/UI**:
      - Dòng thông báo kiểu kỹ thuật khô khan `No Data Available` đẩy người dùng vào ngõ cụt (`Dead-end UX`): họ hoang mang không biết do mình chưa tạo dự án, hay do mạng lỗi/server sập làm mất dữ liệu (`missing or not working`), và cũng không hề có nút bấm nào trên màn hình để bắt đầu tạo dự án mới.

  - **Mục 3 (`idx=2`) — Phân tích cấu trúc 3 trụ cột của thiết kế đúng (`What’s Correct?`)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Tiêu đề lớn: `What’s Correct?`
      - Nhãn mục: `After ✅`
      - Dòng dẫn: `The empty state gives the user:`
      - **1. `Context` (Ngữ cảnh)**:
        - `• Okay, I understand why it's empty.`
      - **2. `Direction` (Định hướng)**:
        - `• I know what I need to do.`
      - **3. `Action` (Hành động trực tiếp)**:
        - `• I can start creating my first project right away.`
      - Chân trang: ``
    - ** Công thức 3 Thành Phần Của Một Empty State Hoàn Hảo (`Context + Direction + Action`)**:
      1. **`Context` (Ngữ cảnh rõ ràng)**: Minh họa thư mục thân thiện + tiêu đề ngôn ngữ tự nhiên `No Projects Yet` và vế đầu `You haven't created any projects yet.` giúp người dùng yên tâm hệ thống hoạt động bình thường, chỉ là chưa có dự án nào được tạo.
      2. **`Direction` (Lời chỉ dẫn bước tiếp theo)**: Vế thứ hai `Start by creating your first project to see it here.` chỉ dẫn rõ giá trị nhận được sau khi thao tác.
      3. **`Action` (Nút CTA ngay tại chỗ)**: Nút `[ + Create Project ]` đặt ngay dưới dòng chữ giúp người dùng khởi tạo dự án đầu tiên chỉ bằng 1 cú chạm mà không phải đi mò mẫm khắp giao diện.

  - **Mục 4 (`idx=3` — mục minh họa cuối) — Đúc kết nguyên lý UX cốt lõi (`Key UX point`)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Tiêu đề trên: `Key UX point`
      - Tuyên ngôn thiết kế cỡ lớn:
        `A` **`Good Empty State`** *(in nghiêng trắng trên dải băng xanh dương `#3B6EF6`)* `doesn't just tell users that there's nothing there,` *(chữ xám)* `it tells them why and helps them take the next step.` *(chữ đen đậm)*
      - Chân trang: ``
    - **Giải thích & Bài học UX/UI**:
      - Một trạng thái rỗng (`Empty State`) tốt không chỉ thông báo rằng "ở đây chẳng có gì cả", mà phải giải thích rõ **tại sao** màn hình đang trống và **trao ngay công cụ giúp người dùng thực hiện bước tiếp theo**, biến điểm chết giao diện thành bàn đạp kích hoạt người dùng mới (`User Onboarding & Activation`).

---

### [Chuyên đề 07.08] Loading Tips for UI Designers — Thiết Kế Trạng Thái Chờ Tải Mượt Mà (Skeleton, Progress & Optimistic UI)

  - **Original Creator trên mẫu thiết kế**: ``

- **Nội dung Quy chuẩn Chi tiết**:

  - **Mục 1 (Cover — `01 / 06`)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Nửa trên nền trắng: `LOADING IS NOT`
      - Nửa dưới nền đen: Biểu tượng vòng quay chờ 12 vạch tròn (**Loading Spinner**)
      - Footer: `` · `01 / 06`
    - **Giải thích & Bài học UX/UI**: Phá bỏ tư duy máy móc "cứ đang tải dữ liệu là quăng một vòng xoay Spinner vào giữa màn hình" — đây là chuyên đề đạt tương tác cực khủng (hơn 125.3K lượt xem và 6,260 lượt lưu) nhờ giải quyết triệt để cảm giác tốc độ (Perceived Performance).

  - **Mục 2 (`02 / 06` — FIX 01 • PAGES: USE A SKELETON)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Header: `FIX 01 • PAGES`
      - Title: `USE A SKELETON`
      - Điện thoại trái (`✕ spinner`): Màn hình `9:41` · `Feed` trắng trơn có vòng xoay spinner nhỏ nằm trơ trọi ở giữa.
      - Điện thoại phải (`✓ skeleton`): Màn hình `9:41` · `Feed` hiển thị khung xương gồm 5 mục danh sách (hình tròn xám nhạt cho avatar + 2 thanh ngang xám bo góc cho các dòng văn bản).
      - Footer: `` · `02 / 06`
    - **Giải thích & Tâm lý học tốc độ**: Vòng xoay Spinner hướng sự chú ý của người dùng vào **việc chờ đợi**, làm thời gian trôi chậm hơn. Ngược lại, **Skeleton Screen** hướng sự chú ý vào **tiến trình nội dung sắp xuất hiện**, cho biết trước bố cục màn hình và giảm hiện tượng giật nhảy giao diện (Cumulative Layout Shift — CLS).

  - **Mục 3 (`03 / 06` — FIX 02 • LONG WAITS: SHOW HOW LONG)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Header: `FIX 02 • LONG WAITS`
      - Title: `SHOW HOW LONG`
      - Thẻ trên (`✕ spinner only`): Icon spinner xoay vô định + `Uploading...`.
      - Thẻ dưới (`✓ progress + time left`): `Uploading 3 of 8` · Thanh tiến trình ngang rõ tỷ lệ hoàn thành · `About 20 s left`.
      - Footer: `` · `03 / 06`
    - **Giải thích & Phân tích trực quan**: Với các tác vụ nặng kéo dài (upload tệp, xuất video, cài đặt dữ liệu), một spinner vô định (`indeterminate spinner`) không cho biết tiến trình đang chạy thật hay đã treo cứng. Phải thay bằng **thanh tiến trình xác định (`determinate progress bar`)** đi kèm bộ đếm cụ thể (`3 of 8`) và ước tính thời gian còn lại (`About 20 s left`).

  - **Mục 4 (`04 / 06` — FIX 03 • TAPS: UPDATE FIRST, SYNC LATER)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Header: `FIX 03 • TAPS`
      - Title: `UPDATE FIRST, SYNC LATER`
      - Thẻ chuyên đề trái (`✕ waits for the server`): `♡` + icon spinner xoay nhỏ + `128`.
      - Thẻ chuyên đề phải (`✓ updates on tap`): Trái tim đỏ đầy `❤️` + `129` hiển thị tức thì.
      - Footer: `` · `04 / 06`
    - **Giải thích & Kỹ thuật Optimistic UI**: Với các thao tác vi mô có xác suất thành công >99% (thả tim, lưu bookmark, đánh dấu hoàn thành task), đừng bắt giao diện phải đợi vòng khứ hồi mạng (network round-trip 200–800ms). Hãy áp dụng **Optimistic UI**: đổi trạng thái sang `❤️ 129` ngay ở mili-giây thứ 0 khi chạm, gửi API ngầm ở hậu cảnh và chỉ hoàn tác kèm thông báo nhẹ nếu kết nối thất bại.

  - **Mục 5 (`05 / 06` — CHEAT SHEET: STEAL THESE 4)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Header: `CHEAT SHEET`
      - Title: `STEAL THESE 4`
      - Bảng phân loại chiến lược Loading theo ngưỡng thời gian chuẩn mực:
        1. `UNDER 1 S` — `show nothing`
        2. `1 TO 10 S` — `a skeleton of the page`
        3. `OVER 10 S` — `progress and time left`
        4. `A TAP` — `update first, sync after`
      - Footer: `` · `05 / 06`
    - **Thông số kỹ thuật ngưỡng thời gian phản hồi (Response-Time Thresholds)**:
      - **< 1 giây (`UNDER 1 S`)**: Tuyệt đối không chèn hiệu ứng loading — chớp một spinner trong 200ms rồi tắt ngay tạo cảm giác giật cục tệ hơn để chuyển trang tự nhiên.
      - **1 – 10 giây (`1 TO 10 S`)**: Hiển thị **Skeleton Screen** mô phỏng khung bố cục trang.
      - **> 10 giây (`OVER 10 S`)**: Hiển thị **Progress Bar + Thời gian ước tính còn lại** để người dùng chủ động kiểm soát thời gian chờ.

---

---

