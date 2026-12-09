# Học Phần 08: Nghệ Thuật UX Writing, Microcopy & Thực Chiến Nâng Cấp Bad → Good → Great

> [!NOTE]
> **Trọng tâm Học phần 08**: Ngôn từ chính là giao diện: rèn luyện kỹ năng viết UX Copywriting rõ ràng, nhân văn và dẫn dắt hành động thông qua chuỗi phân tích 3 cấp độ (`Bad → Good → Great`) cho Thông báo lỗi (`What happened + Why + What to do next`), Hộp thoại xác nhận xóa, Xin quyền truy cập (Permission Prompts), Empty States, Tooltips, Push Notifications, AI Prompts và Tiêu đề giới thiệu bản thân.

| Mã Chuyên Đề | Chủ Đề & Quy Chuẩn Thiết Kế |
|:---:|---|
| `08.01` | Bad, Good VS Great UI Design — Nâng Cấp UX Microcopy & Giao Diện Từ Tệ (Bad) → Tốt (Good) → Xuất Sắc (Great) (Phần 1) |
| `08.02` | Bad, Good and Great UI Design — Nâng Cấp UX Writing, Hộp Thoại & AI Prompt Từ Bad → Good → Great (Phần 2) |
| `08.03` | Bad, Good and Great UI Design — Nâng Cấp UX Writing & Giao Diện Từ Tệ Lên Xuất Sắc Qua 5 Thành Phần Thực Tế + Công Thức Vàng |
| `08.04` | Bad, Good and Great UI Design — Thực Chiến Nâng Cấp 4 Tình Huống UI & UX Writing Từ Tệ Lên Xuất Sắc (Tooltip, Delete Dialog, Push Notification, Portfolio Headline) |
| `08.05` | Bad, good and great Copywriting in UI Design — Nghệ Thuật Viết UX Copywriting Cho Thông Báo Lỗi: Từ Tệ (Bad), Tốt (Good) Đến Xuất Sắc (Great) |

### [Chuyên đề 08.01] Bad, Good VS Great UI Design — Nâng Cấp UX Microcopy & Giao Diện Từ Tệ (Bad) → Tốt (Good) → Xuất Sắc (Great) (Phần 1)


- **Nội dung Quy chuẩn Chi tiết**:

  - **Mục 1 (`01 / 07` — Cover: `Bad / Good / Great`)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Tiêu đề lớn: `~~Bad~~` (xám tối gạch ngang) / `Good` (trắng) / `Great` (tím lavender `#B69CFF`)
      - Wireframe minh họa thẻ Empty State có icon hóa đơn và nút CTA tím ở dưới.
      - Footer: `` · `01 / 07`

  - **Mục 2 (`02 / 07` — `EMPTY STATE · INVOICES`)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Top header: `EMPTY STATE · INVOICES`
      - Thẻ giao diện `Invoices` (kèm icon `🔍 ···` và icon hóa đơn ở giữa):
        - `~~Bad~~`:
          - Heading: `No data`
          - Body: `Nothing to show here.`
          - Button: `[Refresh]`
        - `Good`:
          - Heading: `No invoices yet`
          - Body: `Invoices you send will show up here.`
          - Button: `[Create Invoice]`
        - `Great`:
          - Heading: `Track every invoice here`
          - Body: `See who paid, who's late and what's due next, in one list.`
          - Button: `[Send Your First Invoice]`
      - Footer: `` · `02 / 07`
    - **Phân tích trực quan (`Bad` vs `Good` vs `Great`)**:
      - `Bad` dùng ngôn ngữ cơ sở dữ liệu lạnh lùng (`No data`) và đưa sai nút hành động (`Refresh` — tải lại trang trống vẫn hoàn trống!).
      - `Good` nói đúng ngữ cảnh (`No invoices yet`) và đổi nút sang hành động tạo mới (`Create Invoice`).
      - `Great` biến màn hình trống thành **công cụ onboarding bán giá trị sản phẩm**: giải thích lợi ích người dùng sẽ nhận được (`See who paid, who's late and what's due next, in one list.`) và dùng động từ khích lệ bước khởi đầu (`Send Your First Invoice`).

  - **Mục 3 (`03 / 07` — `PORTFOLIO HEADLINE · BRAND`)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Top header: `PORTFOLIO HEADLINE · BRAND`
      - Thẻ Hero Portfolio (`Mei Tanaka` | `Work · About · Contact` + ảnh chân dung + link `See Work →`):
        - `~~Bad~~`: `Creative thinker and visual storyteller.`
        - `Good`: `Brand designer for food companies.`
        - `Great`: `I build brands for food startups. 14 launched, 5 on supermarket shelves.`
      - Footer: `` · `03 / 07`
    - **Phân tích trực quan (`Bad` vs `Good` vs `Great`)**:
      - `Bad` sáo rỗng và mơ hồ — nhà tuyển dụng hay khách hàng đọc xong vẫn không biết Mei thiết kế cái gì.
      - `Good` xác định rõ chuyên môn (`Brand designer`) và nhóm khách hàng mục tiêu (`for food companies`).
      - `Great` bổ sung **bằng chứng thực chiến định lượng (Social Proof)**: `14 launched, 5 on supermarket shelves` — tạo uy tín tức thì chỉ trong 2 câu ngắn.

  - **Mục 4 (`04 / 07` — `404 PAGE · BLOG`)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Top header: `404 PAGE · BLOG`
      - Khung trình duyệt (`🔒 themargin.example/2026/why-we-moved` · Header `The Margin` | `Latest · Topics · About`):
        - `~~Bad~~`: `Page not found` (không có mô tả, không có nút thoát)
        - `Good`: `We couldn’t find that article.` · Nút đen `[All Articles]`
        - `Great`: `That link looks broken.` · `Search, or read this week's top story.` · Nút đen `[Search Articles]` + link phụ `This Week's Top Story`
      - Footer: `` · `04 / 07`
    - **Phân tích trực quan (`Bad` vs `Good` vs `Great`)**:
      - `Bad` là một ngõ cụt (dead-end) khiến người dùng đóng tab ngay lập tức. `Good` cung cấp đường lùi về danh sách chung (`All Articles`). `Great` giải thích tự nhiên nguyên nhân (`That link looks broken.`) và trao ngay 2 lối đi thông minh: tìm lại đúng bài đang cần (`[Search Articles]`) hoặc đọc ngay bài hay nhất tuần (`This Week's Top Story`) để giữ chân độc giả.

  - **Mục 5 (`05 / 07` — `DESKTOP TOOLTIP · LOCK`)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Top header: `DESKTOP TOOLTIP · LOCK`
      - Hàng quản lý layer `# Hero image` với con trỏ hover vào icon ổ khóa `[🔓]` (cạnh icon con mắt `[👁]`):
        - `~~Bad~~`: Tooltip đen `Click to lock`
        - `Good`: Tooltip đen `Lock layer`
        - `Great`: Tooltip đen `Lock layer  ⇧⌘L`
      - Footer: `` · `05 / 07`
    - **Phân tích trực quan (`Bad` vs `Good` vs `Great`)**:
      - `Bad` thừa chữ vô nghĩa `Click to` (ai dùng máy tính cũng biết nút là để click) nhưng lại thiếu đối tượng bị khóa. `Good` gọi đúng tên hành động + đối tượng (`Lock layer`). `Great` đính kèm ngay **phím tắt bàn phím (`⇧⌘L`)** bằng màu xám nhạt bên phải nhãn để âm thầm huấn luyện người dùng mới trở thành Power User.

  - **Mục 6 (`06 / 07` — `PERMISSION PROMPT · PHOTOS`)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Top header: `PERMISSION PROMPT · PHOTOS`
      - Hộp thoại xin quyền hệ thống iOS (`“Filmstrip” Would Like to Add to Your Photos` | `Don’t Allow` | `Allow`):
        - `~~Bad~~`: `Photo access is required.`
        - `Good`: `We save your edits to your library.`
        - `Great`: `When you tap Export, we save the photo so you can share it.`
      - Footer: `` · `06 / 07`
    - **Phân tích trực quan (`Bad` vs `Good` vs `Great`)**:
      - `Bad` ra lệnh áp đặt (`Photo access is required.`) gây tâm lý đề phòng quyền riêng tư nên người dùng thường bấm `Don't Allow`. `Good` nói ứng dụng làm gì nhưng chưa rõ thời điểm. `Great` làm rõ cả **Khi nào (`When you tap Export`)**, **Làm gì (`we save the photo`)** và **Lợi ích cho người dùng (`so you can share it`)**, giúp tăng tối đa tỷ lệ chấp thuận quyền.

  - **Mục 7 (`07 / 07` — `THE FORMULAS`: Bảng Công Thức Tổng Kết)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Top header: `THE FORMULAS`
      - 5 công thức viết UX Microcopy chuẩn xác cho 5 thành phần:
        1. **`Empty state`** — `What goes here, why it helps, the first step`
        2. **`Portfolio headline`** — `What you design, for whom, the proof`
        3. **`404 page`** — `What happened, where to go, one click back`
        4. **`Desktop tooltip`** — `What it does, the shortcut, then stop`
        5. **`Permission prompt`** — `What it does, when, why it helps`
      - Footer: `` · `07 / 07`

---

---

### [Chuyên đề 08.02] Bad, Good and Great UI Design — Nâng Cấp UX Writing, Hộp Thoại & AI Prompt Từ Bad → Good → Great (Phần 2)


- **Nội dung Quy chuẩn Chi tiết**:

  - **Mục 1 (`01 / 07` — Cover: `Bad / Good / Great`)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Tiêu đề lớn: `~~Bad~~` / `Good` / `Great`
      - Wireframe khung nhập AI Prompt tối màu có nút `[+]`, `[sliders]` và nút gửi màu cam đất `[↑]`.
      - Footer: `` · `01 / 07`

  - **Mục 2 (`02 / 07` — `AI PROMPT · DESIGN CRITIQUE`)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Top header: `AI PROMPT · DESIGN CRITIQUE`
      - Giao diện ô chat AI (chọn model `Sonnet ⌄`, nút gửi cam `[↑]`):
        - `~~Bad~~`: `Review my design.`
        - `Good`: `Review this checkout screen for usability problems.`
        - `Great`: `This checkout is for first-time buyers on phones. List its 5 worst usability problems, each with a fix.`
      - Footer: `` · `02 / 07`
    - **Phân tích trực quan (`Bad` vs `Good` vs `Great`)**:
      - `Bad` quá chung chung khiến AI trả về những lời khen sáo rỗng vô thưởng vô phạt. `Good` nêu được loại màn hình (`checkout screen`) và khía cạnh đánh giá (`usability problems`). `Great` cung cấp đủ 3 mảnh ghép vàng cho AI Design Critique: **Ngữ cảnh người dùng & thiết bị (`first-time buyers on phones`)**, **Nhiệm vụ giới hạn rõ số lượng (`List its 5 worst usability problems`)** và **Định dạng đầu ra hành động được (`each with a fix`)**.

  - **Mục 3 (`03 / 07` — `CONFIRMATION DIALOG · UNSAVED`)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Top header: `CONFIRMATION DIALOG · UNSAVED`
      - Hộp thoại cảnh báo nền tối khi thoát trang chưa lưu:
        - `~~Bad~~`:
          - Heading: `Are you sure you want to leave?`
          - Buttons: `[No]` (nền xám tối) · `[Yes]` (nền đỏ `#E05252`)
        - `Good`:
          - Heading: `Leave without saving?`
          - Buttons: `[Stay]` · `[Leave]` (đỏ)
        - `Great`:
          - Heading: `Leave without saving?`
          - Body: `Your last 3 edits will be lost.`
          - Buttons: `[Keep Editing]` · `[Discard Edits]` (đỏ)
      - Footer: `` · `03 / 07`
    - **Phân tích trực quan (`Bad` vs `Good` vs `Great`)**:
      - `Bad` bắt người dùng phải đọc kỹ câu hỏi mới hiểu `Yes` và `No` làm gì (rất dễ bấm nhầm khi đang vội) và không nhắc gì tới dữ liệu chưa lưu. `Good` thay `No/Yes` bằng động từ `Stay/Leave`. `Great` lượng hóa chính xác **thiệt hại sẽ mất (`Your last 3 edits will be lost.`)** và dùng cặp động từ đối lập tường minh tuyệt đối (`Keep Editing` vs `Discard Edits`) khiến người dùng hiểu ngay hậu quả kể cả khi chỉ liếc nhìn 2 nút bấm.

  - **Mục 4 (`04 / 07` — `EMPTY STATE · VIDEOS`)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Top header: `EMPTY STATE · VIDEOS`
      - Thẻ quản lý `Videos` (kèm icon `🔍 ···` và icon máy quay phim):
        - `~~Bad~~`: `No content` / `Upload content to get started.` / `[Upload]`
        - `Good`: `No videos yet` / `Videos you upload will appear here.` / `[Upload Video]`
        - `Great`: `Your videos will live here` / `Upload one and we'll add captions to it in a few minutes.` / `[Upload Your First Video]`
      - Footer: `` · `04 / 07`
    - **Phân tích trực quan (`Bad` vs `Good` vs `Great`)**:
      - Tương tự nguyên lý Empty State ở Bài #26: từ câu báo rỗng vô hồn (`No content`), nâng lên mô tả đúng tính năng (`No videos yet`), và chạm đỉnh `Great` bằng cách hé lộ trước "phép màu" tự động của sản phẩm (`we'll add captions to it in a few minutes`) kèm lời mời hành động đầu tiên (`[Upload Your First Video]`).

  - **Mục 5 (`05 / 07` — `PERMISSION PROMPT · FACE ID`)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Top header: `PERMISSION PROMPT · FACE ID`
      - Hộp thoại xin quyền sinh trắc học iOS (`Do you want to allow “Northbank” to use Face ID?` | `Don’t Allow` | `Allow`):
        - `~~Bad~~`: `Enable Face ID.`
        - `Good`: `Use Face ID to sign in faster.`
        - `Great`: `Face ID unlocks the app on open, so only you see your money.`
      - Footer: `` · `05 / 07`
    - **Phân tích trực quan (`Bad` vs `Good` vs `Great`)**:
      - Với ứng dụng ngân hàng (`Northbank`), người dùng nhạy cảm cao độ về bảo mật. `Bad` lặp lại vô nghĩa tiêu đề hệ thống (`Enable Face ID.`). `Good` nói về tốc độ (`sign in faster`). `Great` nói rõ thời điểm kích hoạt (`unlocks the app on open`) và đánh trúng động lực bảo vệ tài sản cá nhân (`so only you see your money`).

  - **Mục 6 (`06 / 07` — `PORTFOLIO HEADLINE · SENIOR`)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Top header: `PORTFOLIO HEADLINE · SENIOR`
      - Thẻ Hero Portfolio (`Arjun Nair` | `Work · About · Contact` + ảnh chân dung + link `See Work →`):
        - `~~Bad~~`: `UI/UX Designer, Figma, Problem Solver`
        - `Good`: `Senior designer for health apps.`
        - `Great`: `I make health apps people keep using. Led design on two, 1M+ users.`
      - Footer: `` · `06 / 07`
    - **Phân tích trực quan (`Bad` vs `Good` vs `Great`)**:
      - `Bad` liệt kê tên phần mềm (`Figma` — công cụ ai cũng biết dùng) và từ sáo rỗng (`Problem Solver`) làm giảm giá trị ứng viên xuống mức Junior. `Good` định vị cấp bậc + thị trường ngách (`Senior designer for health apps`). `Great` khẳng định kết quả kinh doanh cốt lõi là tỷ lệ giữ chân (`people keep using`) kèm quy mô tác động đã kiểm chứng (`Led design on two, 1M+ users`).

  - **Mục 7 (`07 / 07` — `THE FORMULAS`: Bảng Công Thức Tổng Kết)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Top header: `THE FORMULAS`
      - 5 công thức vàng để viết nội dung giao diện & prompt đạt chuẩn `Great`:
        1. **`AI prompt`** — `The context, the task, the format`
        2. **`Confirmation dialog`** — `What happens, what’s lost, the verb`
        3. **`Empty state`** — `What goes here, why it helps, the first step`
        4. **`Permission prompt`** — `What it does, when, why it helps`
        5. **`Portfolio headline`** — `What you design, for whom, the proof`
      - Minh họa nhân vật hoạt hình đang gõ laptop.
      - Footer: `` · `07 / 07`

---

### [Chuyên đề 08.03] Bad, Good and Great UI Design — Nâng Cấp UX Writing & Giao Diện Từ Tệ Lên Xuất Sắc Qua 5 Thành Phần Thực Tế + Công Thức Vàng

  - **Post ID**: `7707522818757561620`
  - **Âm nhạc**: `Iron Jaw - Rosa Lee June`

- **Nội dung Quy chuẩn Chi tiết**:

  - **Mục 1 (`01 / 07` — Cover / Trang bìa)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Tiêu đề 3 cấp: `Bad` *(xám tối gạch ngang `#5A5A58`)* / `Good` *(trắng ngà `#EAEAEA`)* / `Great` *(tím lavender `#B298FF`)*
      - Footer: `` | `01 / 07`
    - **Mô tả trực quan**: Nền đen Chuẩn hệ thống đi kèm khung minh họa cửa sổ trình duyệt tối giản có nút CTA màu tím `#B298FF`, báo hiệu 5 tình huống giao diện thực tế sẽ được mổ xẻ theo 3 cấp độ: Tệ (`Bad`), Tốt (`Good`) và Xuất sắc (`Great`).

  - **Mục 2 (`02 / 07` — `404 PAGE · SHOP`: Trang báo lỗi 404 cho Website Thương mại điện tử)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Header: `404 PAGE · SHOP` · Footer: `` | `02 / 07`
      - Khung trình duyệt chung: Thanh địa chỉ `ardent.example/jackets/harbor-parka` · Navbar: `Ardent` | `New` · `Jackets` · `Sale`
      - **`Bad`**:
        - `404 Not Found`
      - **`Good`**:
        - `We can't find that page.`
        - Nút bấm: `Go Home`
      - **`Great`**:
        - `That jacket sold out.`
        - `See similar ones, or search the shop.`
        - Nút chính: `See Jackets` · Hành động phụ: `Q Search the Shop`
    - **Phân tích nâng cấp (`Bad` → `Good` → `Great`)**:
      - **`Bad`**: Quăng thẳng mã lỗi máy chủ khô khốc `404 Not Found` vào mặt khách mua hàng và bỏ mặc họ ở ngõ cụt không có nút thoát.
      - **`Good`**: Đổi sang ngôn ngữ tự nhiên (`We can't find that page.`) và thêm nút đen `Go Home`. Tuy nhiên đẩy một khách hàng đang tìm mua áo khoác (`harbor-parka`) về lại trang chủ chung chung sẽ làm đứt gãy ý định mua sắm.
      - **`Great`**: Nhận diện ngữ cảnh từ đường dẫn `/jackets/harbor-parka` để giải thích đúng nguyên nhân đời thường (`That jacket sold out.`), gợi ý hướng đi tiếp theo và trao ngay nút `See Jackets` (xem các mẫu áo khoác tương tự) kèm nút phụ `Q Search the Shop` — giữ chân khách hàng ở lại phễu mua hàng!

  - **Mục 3 (`03 / 07` — `PERMISSION PROMPT · MICROPHONE`: Hộp thoại xin quyền truy cập Micro)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Header: `PERMISSION PROMPT · MICROPHONE` · Footer: `` | `03 / 07`
      - Tiêu đề hệ thống iOS chung: `“Nightly” Would Like to Access the Microphone` · Nút hệ thống: `Don't Allow` | `Allow`
      - **`Bad`**: `Microphone access is needed for a better experience.`
      - **`Good`**: `We listen to detect snoring.`
      - **`Great`**: `The app records during the night to detect snoring sounds.`
    - **Phân tích nâng cấp (`Bad` → `Good` → `Great`)**:
      - **`Bad`**: Câu văn mẫu sáo rỗng và đáng ngờ nhất thế giới app (`needed for a better experience`). Với quyền nhạy cảm như Microphone, giải thích mơ hồ khiến người dùng bấm `Don't Allow` ngay vì sợ bị nghe lén.
      - **`Good`**: Nêu được mục đích (`detect snoring` — phát hiện tiếng ngáy), nhưng cụm chủ ngữ `"We listen"` (Chúng tôi lắng nghe) gây cảm giác rợn người như có người thật đang nghe trộm, đồng thời không nói rõ thu âm lúc nào.
      - **`Great`**: Giải tỏa 100% nỗi lo quyền riêng tư bằng 3 thông tin minh bạch: **cơ chế khách quan** (`The app records` thay vì `We listen`), **giới hạn thời gian rõ ràng** (`during the night` — chỉ ghi vào ban đêm khi ngủ chứ không chạy ngầm 24/7), và **lợi ích cụ thể** (`to detect snoring sounds`).

  - **Mục 4 (`04 / 07` — `CONFIRMATION DIALOG · CANCEL PLAN`: Hộp thoại xác nhận hủy gói thuê bao)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Header: `CONFIRMATION DIALOG · CANCEL PLAN` · Footer: `` | `04 / 07`
      - **`Bad`**:
        - Tiêu đề: `Cancel?`
        - Nút bấm: `OK` (xám tối) | `Cancel` (đỏ `#E05252`)
      - **`Good`**:
        - Tiêu đề: `Cancel your plan?`
        - Nút bấm: `Keep` (xám tối) | `Cancel Plan` (đỏ `#E05252`)
      - **`Great`**:
        - Tiêu đề: `Cancel your Pro plan?`
        - Mô tả: `You keep Pro until March 3, then move to Free.`
        - Nút bấm: `Keep Pro` (xám tối) | `Cancel Plan` (đỏ `#E05252`)
    - **Phân tích nâng cấp (`Bad` → `Good` → `Great`)**:
      - **`Bad`**: Thảm họa kinh điển trong UX Writing! Hỏi cộc lốc `Cancel?` rồi đặt hai nút `OK` và `Cancel` (lại còn tô màu đỏ nguy hiểm cho chữ `Cancel`) khiến người dùng bối rối cực độ: bấm `Cancel` là **hủy gói cước** hay **hủy bỏ hộp thoại này**?
      - **`Good`**: Loại bỏ sự nhập nhằng bằng cặp động từ rõ nghĩa `Keep` và `Cancel Plan`, nhưng người dùng vẫn lo lắng không biết bấm hủy xong có bị mất quyền lợi đã trả tiền ngay lập tức hay mất dữ liệu không.
      - **`Great`**: Chỉ rõ tên gói (`Pro plan`), giải thích minh bạch điều gì xảy ra tiếp theo và mốc thời gian cụ thể (`You keep Pro until March 3, then move to Free.` — vẫn được dùng hết chu kỳ đến ngày 3/3 rồi mới chuyển về bản miễn phí), đồng thời dùng nhãn nút cực kỳ cụ thể `Keep Pro` vs `Cancel Plan`.

  - **Mục 5 (`05 / 07` — `PUSH NOTIFICATION · STREAK`: Thông báo đẩy giữ chuỗi tập luyện)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Header: `PUSH NOTIFICATION · STREAK` · Footer: `` | `05 / 07`
      - Mốc giờ chung trên thông báo: `8:30 PM` (kèm icon nhịp tim nền hồng đỏ `#FA2D55`)
      - **`Bad`**:
        - `We Miss You!`
        - `Come back and see what's new.`
      - **`Good`**:
        - `Your Streak Ends Tonight`
        - `Work out before midnight to keep it.`
      - **`Great`**:
        - `30-Day Streak Ends Tonight`
        - `Miss it and you’re back to day 1.`
        - `Tap to start a 10-minute walk.`
    - **Phân tích nâng cấp (`Bad` → `Good` → `Great`)**:
      - **`Bad`**: Thông báo ích kỷ xoay quanh bản thân ứng dụng (`We Miss You!`), sáo rỗng, không mang lại giá trị hay lý do cấp bách nào khiến người dùng muốn mở app lúc 8h30 tối.
      - **`Good`**: Đưa được yếu tố khẩn cấp đúng thời điểm (`Ends Tonight`, `before midnight`), nhưng chưa cá nhân hóa con số thành tựu và yêu cầu `"Work out"` nghe quá nặng nề vào buổi tối muộn.
      - **`Great`**: Vận dụng bậc thầy **Hiệu ứng Sợ mất mát (Loss Aversion)** bằng con số cụ thể (`30-Day Streak`, mất chuỗi là quay về vạch xuất phát `back to day 1`), kết hợp hạ thấp rào cản hành động tối đa bằng gợi ý siêu nhẹ nhàng chỉ tốn 1 chạm: `Tap to start a 10-minute walk.` (chỉ cần đi bộ 10 phút là cứu được chuỗi 30 ngày!).

  - **Mục 6 (`06 / 07` — `DESKTOP TOOLTIP · SEARCH`: Chú thích công cụ khi rê chuột trên Desktop)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Header: `DESKTOP TOOLTIP · SEARCH` · Footer: `` | `06 / 07`
      - Thanh tab giao diện (kiểu Figma): `Layers` · `Assets` · Nút kính lúp `[Q]`
      - **`Bad`**: Tooltip `Magnifying glass`
      - **`Good`**: Tooltip `Search layers`
      - **`Great`**: Tooltip `Search layers  ⌘F`
    - **Phân tích nâng cấp (`Bad` → `Good` → `Great`)**:
      - **`Bad`**: Mô tả hình dáng vật lý của icon (`Magnifying glass` — Cái kính lúp) thay vì chức năng của nút! Vừa vô dụng cho người nhìn thấy icon, vừa gây hại cho người khiếm thị dùng trình đọc màn hình (`Screen Reader`).
      - **`Good`**: Nêu đúng hành động và phạm vi tác động (`Search layers` — Tìm kiếm lớp layer).
      - **`Great`**: Bổ sung phím tắt bàn phím `⌘F` (màu xám dịu `#9CA3AF` tách nhịp bên phải `Search layers`) rồi dừng lại đúng lúc — giúp người dùng Desktop học dần phím tắt để thao tác nhanh gấp bội ở những lần sau.

  - **Mục 7 (`07 / 07` — `THE FORMULAS`: 5 Công Thức Viết UX Microcopy Kinh Điển)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Header: `THE FORMULAS` · Footer: `` | `07 / 07`
      - 5 công thức cô đọng (tiêu đề tím `#5A45EE` + công thức chữ đen trên nền trắng):
        1. **`404 page`**: `What happened, where to go, one click back` *(Chuyện gì đã xảy ra, nên đi đâu tiếp, và nút quay lại chỉ với 1 cú nhấp)*
        2. **`Permission prompt`**: `What it does, when, why it helps` *(Quyền đó làm gì, hoạt động khi nào, tại sao nó có ích cho người dùng)*
        3. **`Confirmation dialog`**: `What happens, what’s lost, the verb` *(Chuyện gì sẽ xảy ra, thứ gì bị mất/giữ lại, và nhãn nút bằng động từ chính xác)*
        4. **`Push notification`**: `What happened, why it matters, one tap` *(Sự kiện gì đang diễn ra, tại sao nó quan trọng ngay lúc này, hành động 1 chạm)*
        5. **`Desktop tooltip`**: `What it does, the shortcut, then stop` *(Nút đó làm gì, phím tắt là gì, rồi dừng ngay không viết dài dòng)*

---

---

### [Chuyên đề 08.04] Bad, Good and Great UI Design — Thực Chiến Nâng Cấp 4 Tình Huống UI & UX Writing Từ Tệ Lên Xuất Sắc (Tooltip, Delete Dialog, Push Notification, Portfolio Headline)

  - **Post ID**: `7706330257816603925`
  - **Âm nhạc**: `Rust on the Hammer - Trash Compactor Love`

- **Nội dung Quy chuẩn Chi tiết**:

  - **Mục 1 (Đánh số gốc `01 / 07` — Cover / Trang bìa)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Tiêu đề 3 cấp: `Bad` *(gạch ngang xám `#5A5A58`)* / `Good` *(trắng ngà `#EAEAEA`)* / `Great` *(tím lavender `#B298FF`)*
      - Footer: `` | `01 / 07`
    - **Mô tả trực quan**: Nền đen Chuẩn hệ thống kèm hình minh họa hộp thoại xác nhận tối màu có nút cảnh báo màu đỏ `#E05252`.

  - **Mục 2 (Đánh số gốc `03 / 07` — `DESKTOP TOOLTIP · UNDO`: Chú thích nút Hoàn tác trên thanh công cụ)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Header: `DESKTOP TOOLTIP · UNDO` · Footer: `` | `03 / 07`
      - Thanh công cụ đồ họa (Con trỏ, Frame `#`, Bút Pen, Chữ `T`, Hoàn tác `↶`, Làm lại `↷`, Play `▷`):
      - **`Bad`**: `Curved arrow`
      - **`Good`**: `Undo`
      - **`Great`**: `Undo  ⌘Z`
    - **Phân tích nâng cấp (`Bad` → `Good` → `Great`)**:
      - **`Bad`**: Gọi tên hình vẽ (`Curved arrow` — Mũi tên cong) thay vì tác dụng của nút — lỗi rất hay gặp khi lập trình viên đặt `alt` / `aria-label` máy móc theo tên file icon.
      - **`Good`**: Gọi đúng động từ chức năng `Undo` (Hoàn tác).
      - **`Great`**: Ghép động từ ngắn gọn `Undo` với phím tắt `⌘Z` (màu xám dịu tách bên phải) để huấn luyện phản xạ phím tắt cho người dùng chuyên nghiệp.

  - **Mục 3 (Đánh số gốc `02 / 07` — `CONFIRMATION DIALOG · DELETE`: Hộp thoại xác nhận Xóa dự án vĩnh viễn)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Header: `CONFIRMATION DIALOG · DELETE` · Footer: `` | `02 / 07`
      - **`Bad`**:
        - Tiêu đề: `Are you sure?`
        - Nút bấm: `No` (xám tối) | `Yes` (đỏ `#E05252`)
      - **`Good`**:
        - Tiêu đề: `Delete this project?`
        - Nút bấm: `Cancel` (xám tối) | `Delete` (đỏ `#E05252`)
      - **`Great`**:
        - Tiêu đề: `Delete Brand Refresh?`
        - Cảnh báo: `24 files go with it. You can’t undo this.`
        - Nút bấm: `Keep Project` (xám tối) | `Delete 24 Files` (đỏ `#E05252`)
    - **Phân tích nâng cấp (`Bad` → `Good` → `Great`)**:
      - **`Bad`**: Câu hỏi vô hồn `Are you sure?` đi với `No / Yes` kích hoạt thói quen "bấm đại cho qua" (Confirmation Bias / Habituation) khiến người dùng lỡ tay xóa mất dữ liệu quý giá trong tích tắc.
      - **`Good`**: Thay bằng câu hỏi rõ hành động `Delete this project?` và nút `Cancel / Delete`, nhưng chưa cảnh báo phạm vi thiệt hại hay khả năng khôi phục.
      - **`Great`**: Phanh gấp phản xạ bấm nhầm bằng 4 lớp bảo vệ nhận thức: (1) Nêu đích danh tên dự án (`Brand Refresh`); (2) Lượng hóa thiệt hại đi kèm (`24 files go with it.`); (3) Khẳng định không thể hoàn tác (`You can't undo this.`); và (4) Đưa thẳng con số mất mát vào nhãn nút đỏ (`Delete 24 Files`) đối lập rõ với nút an toàn `Keep Project`.

  - **Mục 4 (Đánh số gốc `06 / 07` — `PUSH NOTIFICATION · REVIEW`: Thông báo đẩy nhắc duyệt thiết kế)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Header: `PUSH NOTIFICATION · REVIEW` · Footer: `` | `06 / 07`
      - Mốc thời gian chung: `now` (kèm icon ngòi bút xanh lá `#22C55E`)
      - **`Bad`**:
        - `New Activity`
        - `Someone shared something with you.`
      - **`Good`**:
        - `Sam Shared Homepage v3`
        - `It’s in your Shared folder.`
      - **`Great`**:
        - `Sam Needs Your OK on Homepage`
        - `The client sees it at 4 PM today.`
        - `Tap to review the 3 changes.`
    - **Phân tích nâng cấp (`Bad` → `Good` → `Great`)**:
      - **`Bad`**: Mù mờ tuyệt đối (`Someone` chia sẻ `something`) — buộc người nhận phải mở app trong mù quáng chỉ để kiểm tra xem có việc gấp hay không.
      - **`Good`**: Rõ người gửi (`Sam`) và tên file (`Homepage v3`), nhưng nghe như thông báo lưu trữ thụ động nên người nhận dễ tặc lưỡi để mai mới xem.
      - **`Great`**: Nêu bật ngay **trách nhiệm cần phê duyệt** (`Sam Needs Your OK on Homepage`), **hạn chót thực tế có tính cấp bách cao** (`The client sees it at 4 PM today.` — khách hàng sẽ xem lúc 4 giờ chiều nay), và **khối lượng việc rất gọn nhẹ** (`Tap to review the 3 changes.` — chỉ có 3 thay đổi cần duyệt).

  - **Mục 5 (Đánh số gốc `04 / 07` — `PORTFOLIO HEADLINE · JUNIOR`: Tiêu đề giới thiệu bản thân cho Junior Designer)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Header: `PORTFOLIO HEADLINE · JUNIOR` · Footer: `` | `04 / 07`
      - Giao diện chung: Navbar `Sam Okafor` | `Work` `About` `Contact` · Ảnh chân dung mũ len cam đất bên phải · Link `See Work →` góc dưới trái.
      - **`Bad`**: `Aspiring UX designer seeking opportunities.`
      - **`Good`**: `Junior product designer, open to work.`
      - **`Great`**:
        - `I redesign the forms people quit.`
        - `3 case studies, each tested with 5 users.`
    - **Phân tích nâng cấp (`Bad` → `Good` → `Great`)**:
      - **`Bad`**: Từ `"Aspiring"` (Đang khao khát trở thành...) tự hạ thấp vị thế xuống mức "tôi chưa phải là Designer thực thụ", còn `"seeking opportunities"` chỉ nói về nhu cầu xin việc của bản thân thay vì giá trị mang lại cho công ty.
      - **`Good`**: Xác lập chức danh rõ ràng (`Junior product designer`), lịch sự nhưng vẫn chìm nghỉm giữa hàng trăm hồ sơ Junior khác.
      - **`Great`**: Định vị thẳng vào **bài toán kinh doanh tạo ra tiền** (`I redesign the forms people quit.` — Tôi thiết kế lại những biểu mẫu khiến người dùng bỏ cuộc) và bồi ngay **bằng chứng năng lực thực nghiệm đáng tin cậy** (`3 case studies, each tested with 5 users.` — 3 dự án nghiên cứu, mỗi dự án đều đã kiểm thử trực tiếp với 5 người dùng thật).

---

---

### [Chuyên đề 08.05] Bad, good and great Copywriting in UI Design — Nghệ Thuật Viết UX Copywriting Cho Thông Báo Lỗi: Từ Tệ (Bad), Tốt (Good) Đến Xuất Sắc (Great)

  - **Views**: 9,418
  - **Likes / Comments / Saves / Date**: 437 Likes · 0 Comments · 339 Saves · 10-25
  - **Original Creator**: ``
  - **Total mục minh họa**: 7 mục minh họa (`01 / 07` đến `07 / 07`)

- **Nội dung Quy chuẩn Chi tiết**:

  - **Mục 1 (`01 / 07` — Cover)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Headline:
        - `Bad.` (chữ xám gạch ngang thân chữ)
        - `Good.` (chữ trắng ngà)
        - `Great.` (chữ tím lavender `#A78BFA`)
      - Visual: Thẻ thông báo skeleton tối màu có icon thẻ tín dụng tím và nút hành động màu tím.
      - Footer: `` · `01 / 07`
    - **Giải thích**: Trang bìa mở đầu chuyên đề **UX Writing cho Error Messages**, nâng cấp trải nghiệm báo lỗi qua 3 cấp độ: `Bad` → `Good` → `Great`.

  - **Mục 2 (`02 / 07` — EXAMPLE 01 · NO ACCESS)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Top label: `EXAMPLE 01 · NO ACCESS`
      - **`Bad.`** (gạch ngang): `Error 403.`
      - **`Good.`**: `[🔒]` `You don't have access to this file.` `×`
      - **`Great.`**:
        - `[🔒]` **`This file is private`** `×`
        - Body: `Ask Sam for access and we'll let you know when it's yours.`
        - CTA Button (tím): `Request Access`
      - Footer: `` · `02 / 07`
    - **Phân tích trực quan 3 cấp độ (`Bad` vs `Good` vs `Great`)**:
      - **`Bad` (`Error 403.`)**: Dùng mã lỗi máy chủ HTTP khô khan mà người dùng phổ thông không hiểu nổi.
      - **`Good` (`You don't have access to this file.`)**: Đã dịch sang ngôn ngữ con người nhưng mang tính "đóng sập cửa", bỏ mặc người dùng ở ngõ cụt.
      - **`Great`**: Nêu rõ bản chất nhẹ nhàng (`This file is private`), chỉ đích danh chủ sở hữu (`Sam`), giải thích quy trình tiếp theo và đặt ngay nút hành động cứu cánh **`Request Access`** để giải quyết vấn đề chỉ bằng 1 cú nhấp.

  - **Mục 3 (`03 / 07` — EXAMPLE 02 · PAYMENT)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Top label: `EXAMPLE 02 · PAYMENT`
      - **`Bad.`** (gạch ngang): `Transaction failed.`
      - **`Good.`**: `[💳]` `Your card was declined.` `×`
      - **`Great.`**:
        - `[💳]` **`Your card was declined`** `×`
        - Body: `Your bank said no. Try another card, or ask your bank to approve it.`
        - CTA Button (tím): `Use Another Card`
      - Footer: `` · `03 / 07`
    - **Phân tích trực quan 3 cấp độ**:
      - **`Bad` (`Transaction failed.`)**: Quá chung chung — người dùng không biết lỗi do hệ thống web bị sập hay do thẻ của họ, dễ dẫn tới bấm thanh toán lại nhiều lần hoặc bỏ giỏ hàng.
      - **`Good` (`Your card was declined.`)**: Cho biết thẻ bị từ chối nhưng không giải thích nguyên nhân hay hướng xử lý.
      - **`Great`**: Giải thích rõ nguyên nhân từ phía ngân hàng phát hành (`Your bank said no`), gợi ý 2 hướng tháo gỡ cụ thể (thử thẻ khác hoặc liên hệ ngân hàng duyệt giao dịch) kèm nút **`Use Another Card`** giữ chân doanh thu thanh toán.

  - **Mục 4 (`04 / 07` — EXAMPLE 03 · UPLOAD)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Top label: `EXAMPLE 03 · UPLOAD`
      - **`Bad.`** (gạch ngang): `Upload error.`
      - **`Good.`**: `[📹]` `This file is too large.` `×`
      - **`Great.`**:
        - `[📹]` **`This video is 2.4 GB`** `×`
        - Body: `The limit is 2 GB. Trim it a little and try again.`
        - CTA Button (tím): `Trim Video`
      - Footer: `` · `04 / 07`
    - **Thông số & Phân tích trực quan 3 cấp độ**:
      - **`Bad` (`Upload error.`)**: Vô nghĩa, không biết lỗi mạng, sai định dạng hay quá dung lượng.
      - **`Good` (`This file is too large.`)**: Vẫn bắt người dùng phải tự đoán xem giới hạn tối đa là bao nhiêu MB/GB và tệp của mình đang vượt lố bao nhiêu.
      - **`Great`**: Cung cấp **con số định lượng chính xác 100%** — dung lượng tệp hiện tại (**`2.4 GB`**) so với ngưỡng tối đa (**`2 GB`**), nhờ đó người dùng thấy chỉ dư nhẹ `0.4 GB`, đồng thời tích hợp luôn công cụ cắt ngắn ngay trong luồng qua nút **`Trim Video`**.

  - **Mục 5 (`05 / 07` — EXAMPLE 04 · OFFLINE)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Top label: `EXAMPLE 04 · OFFLINE`
      - **`Bad.`** (gạch ngang): `Network error.`
      - **`Good.`**: `[🛜✕]` `You're offline.` `×`
      - **`Great.`**:
        - `[🛜✕]` **`You're offline`** `×`
        - Body: `Your changes are saved on this phone and will sync when you're back.`
        - CTA Button (tím): `Try Again`
      - Footer: `` · `05 / 07`
    - **Phân tích trực quan 3 cấp độ**:
      - Khi mất mạng đột ngột, nỗi sợ lớn nhất của người dùng là *"Toàn bộ công sức mình vừa gõ/chỉnh sửa nãy giờ có bị mất sạch không?"*. Bản `Great` trấn an tâm lý tuyệt đối bằng cam kết **`Your changes are saved on this phone and will sync when you're back`** kèm nút **`Try Again`**, biến khoảnh khắc hoảng hốt thành sự an tâm tin cậy.

  - **Mục 6 (`06 / 07` — EXAMPLE 05)**:

  - **Mục 7 (`07 / 07` — THE FORMULA: Công thức vàng viết thông báo lỗi)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Top label: `THE FORMULA`
      - Main formula:
        - `What happened.`
        - `Why.`
        - `What to do next.`
      - Footer: `` · `07 / 07`
    - **Giải thích & Công thức UX Copywriting cốt lõi**:
      - Mọi thông báo lỗi xuất sắc (`Great`) đều được cấu thành từ đúng **3 mảnh ghép bất di bất dịch**:
        1. **`What happened.` (Chuyện gì vừa xảy ra?)** — Tiêu đề ngắn gọn, nói ngôn ngữ đời thường, không dùng mã lỗi kỹ thuật.
        2. **`Why.` (Tại sao nó xảy ra?)** — Dòng phụ đề giải thích ngữ cảnh, giới hạn cụ thể hoặc trấn an về trạng thái dữ liệu.
        3. **`What to do next.` (Bước tiếp theo cần làm gì?)** — Một nút CTA giải pháp trực tiếp ngay tại chỗ (`Request Access`, `Use Another Card`, `Trim Video`, `Try Again`) để người dùng thoát khỏi trạng thái lỗi lập tức.

---

---

