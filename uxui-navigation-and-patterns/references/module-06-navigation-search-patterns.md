# Học Phần 06: Kiến Trúc Điều Hướng, Trải Nghiệm Tìm Kiếm (Search UX) & Quyết Định Chọn UI Patterns

> [!NOTE]
> **Trọng tâm Học phần 06**: Thiết kế hệ thống dẫn đường trực quan trên cả Web, SaaS và Mobile App: Top Navigation, Mega Menu, Footer Sitemap, Sidebar thu phóng, quy trình dựng Bottom Navigation iOS chuẩn từng bước trong Figma kèm 10 biến thể sáng tạo, 6 nguyên tắc thiết kế thanh tìm kiếm thông minh (Search UX), và bộ khung ra quyết định lựa chọn giữa các cặp UI Pattern dễ nhầm lẫn: Carousel vs Grid, Pagination vs Infinite Scroll, Modal vs Bottom Sheet, Dropdown vs Radio Buttons.

| Mã Chuyên Đề | Chủ Đề & Quy Chuẩn Thiết Kế |
|:---:|---|
| `06.01` | Navigation Tips in UI Design — 6 Quy Tắc Thiết Kế Điều Hướng (Navigation) Giúp Giao Diện Thoát Mác "Junior" |
| `06.02` | Tips for better UI Navigations — 6 Mẹo Thiết Kế Thanh Điều Hướng Website (Web Navigation) Chuẩn Chuyên Nghiệp |
| `06.03` | Sidebars tips in UI Design — Cẩm nang Thiết kế Thanh Điều hướng Dọc (Sidebar) Chuẩn SaaS & Web App |
| `06.04` | App navbars Tips in UI Design — Hướng Dẫn Từng Bước Thiết Kế Thanh Điều Hướng Ứng Dụng (App Navigation Bar) Hoàn Hảo Trong Figma |
| `06.05` | 7 Tips for better Navbars in UI Design — 7 Nguyên Tắc Thiết Kế Thanh Điều Hướng Đáy (Bottom Navigation) Trên Mobile |
| `06.06` | 10 mobile navigation Ideas for UI Designers — 10 Ý Tưởng Thanh Điều Hướng Di Động (Mobile Navigation) Cho UI Designer |
| `06.07` | Search Tips in UI Design — 6 Nguyên Tắc Thiết Kế Trải Nghiệm Tìm Kiếm (Search UX) Đẳng Cấp Senior |
| `06.08` | Carousel VS Grid in UX/UI Design — Khi Nào Dùng Carousel, Khi Nào Dùng Grid Trong Thiết Kế UX/UI? |
| `06.09` | Pagination VS Infinite scroll in UI Design — Phân Trang (Pagination) Hay Cuộn Vô Tận (Infinite Scroll)? |
| `06.10` | Modal VS Sheet in UI Design — Phân Biệt Khi Nào Dùng Modal Và Khi Nào Dùng Bottom Sheet |
| `06.11` | Dropdowns Vs Radio Buttons in UI Design — Khi Nào Dùng Dropdown, Khi Nào Dùng Radio Button? (Quy Tắc Con Số 5 & 6) |
| `06.12` | When not to use dropdowns in UX/UI Design — Khi Nào KHÔNG Nên Dùng Dropdown Trong Thiết Kế UX/UI |

### [Chuyên đề 06.01] Navigation Tips in UI Design — 6 Quy Tắc Thiết Kế Điều Hướng (Navigation) Giúp Giao Diện Thoát Mác "Junior"


- **Nội dung Quy chuẩn Chi tiết**:

  - **Mục 1 (`01 / 09` — Cover)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Tiêu đề lớn: `Your navigation looks junior` (chữ `navigation` tô màu tím pastel `#B9A6FF`)
      - Chân trang: `` · `01 / 09`
    - **Giải thích & Bài học UX/UI**: Đặt vấn đề trực diện: hệ thống điều hướng (navigation) thiếu nhất quán hoặc gây ma sát nhận thức là dấu hiệu dễ nhận biết nhất của một thiết kế thiếu kinh nghiệm.

  - **Mục 2 (`02 / 09` — Note 01: Đồng bộ tên Tab và Tiêu đề trang)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Nhãn: `NOTE 01`
      - Tiêu đề: `MATCH TAB AND TITLE`
      - Cột trái `✕ JUNIOR`:
        - Status bar: `9:41`
        - Tiêu đề trang (khoanh viền tím): `Messages`
        - Filter pills: `All` (đen, đang chọn) · `Traveling` · `Support`
        - Danh sách hội thoại:
          - `Marta` (`Tue`): `Check-in is from 3 pm.` · `Nov 21 to 24 · Lisbon`
          - `Daniel` (`Mon`): `Thanks for staying with us!` · `Oct 30 to Nov 2 · Porto`
          - `Rafael` (`Oct 12`): `Your booking is confirmed.` · `Dec 18 to 22 · Sintra`
        - Bottom Tab Bar (5 mục): `Explore` · `Saved` · `Trips` · `Inbox` (đang chọn màu hồng đỏ, khoanh viền tím) · `Profile`
      - Cột phải `✓ SENIOR`:
        - Cùng giao diện nhưng tiêu đề trang phía trên được đổi thành `Inbox` khớp 100% với nhãn tab `Inbox` đang chọn ở dưới cùng.
      - Chân trang: `` · `02 / 09`
    - **Giải thích & Bài học UX/UI (Phân tích Junior vs Senior)**:
      - **Lỗi Junior (`✕`)**: Người dùng bấm vào tab tên là `Inbox` nhưng tiêu đề H1 của màn hình lại hiện chữ `Messages`. Sự lệch pha từ vựng (terminology mismatch) này tạo ra một nhịp khựng nhận thức (cognitive micro-pause) khiến người dùng tự hỏi mình có bấm nhầm chỗ không.
      - **Chuẩn Senior (`✓`)**: Áp dụng nguyên tắc **1:1 Label Parity** — nhãn trên thanh điều hướng (`Inbox`) và tiêu đề trang đích (`Inbox`) phải dùng chính xác cùng một từ khóa.

  - **Mục 3 (`03 / 09` — Note 02: Tối đa 5 Tab ở thanh điều hướng đáy)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Nhãn: `NOTE 02`
      - Tiêu đề: `FIVE TABS AT MOST`
      - Cột trái `✕ JUNIOR`:
        - Màn hình `Shop` → ô tìm kiếm `Search shoes` → mục `Running` (`See all`) → 2 thẻ sản phẩm: `Pace Runner` (`$140`), `Trail Glide` (`$165`).
        - Bottom Tab Bar nhồi nhét **7 tabs**: `Home` · `Shop` · `Deals` · `Saved` · `Orders` · `Bag` · `Profile`.
      - Cột phải `✓ SENIOR`:
        - Cùng màn hình `Shop`, nhưng Bottom Tab Bar rút gọn chuẩn xác còn **5 tabs**: `Home` · `Shop` · `Saved` · `Bag` · `Profile` (loại bỏ `Deals` và chuyển `Orders` vào trong `Profile`).
      - Chân trang: `` · `03 / 09`
    - **Giải thích & Bài học UX/UI (Phân tích Junior vs Senior)**:
      - **Lỗi Junior (`✕`)**: Đặt 7 tab trên màn hình điện thoại hẹp khiến vùng chạm (touch target) của mỗi tab bị bóp nhỏ dưới chuẩn `44px`, chữ li ti sát rạt nhau rất dễ bấm nhầm (vi phạm Định luật Fitts và Định luật Hick).
      - **Chuẩn Senior (`✓`)**: Giới hạn thanh điều hướng đáy ở **3 đến tối đa 5 điểm đến cấp cao nhất (top-level destinations)**. Các mục thứ cấp như `Orders` thuộc về quản lý tài khoản (`Profile`), còn `Deals` thuộc về nội dung trong `Shop`/`Home`.

  - **Mục 4 (`04 / 09` — Note 03: Đánh dấu rõ trang hiện tại)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Nhãn: `NOTE 03`
      - Tiêu đề: `MARK THE CURRENT PAGE`
      - Khung trên `✕ JUNIOR` (trình duyệt web `app.acme.dev/web-app/deployments`):
        - Top header: `acme / web-app` · `Feedback` + avatar
        - Thanh điều hướng ngang: `Overview` · `Deployments` · `Analytics` · `Logs` · `Settings` (tất cả 5 chữ đều màu xám nhạt ngang nhau, không có dấu hiệu tab nào đang mở)
        - Nội dung trang: `Deployments` · `feat: search filters` · `● Ready` · `main` `2m ago`
      - Khung dưới `✓ SENIOR`:
        - Trên thanh điều hướng ngang, mục `Deployments` được in đậm màu đen (`Semibold/Bold`) kèm đường gạch chân màu đen (`2px bottom active indicator`) sát mép dưới thanh nav.
      - Chân trang: `` · `04 / 09`
    - **Giải thích & Bài học UX/UI (Phân tích Junior vs Senior)**:
      - **Lỗi Junior (`✕`)**: Bỏ quên trạng thái `Active` trên thanh điều hướng khiến người dùng mất định vị không gian ("Tôi đang đứng ở đâu trong hệ thống?").
      - **Chuẩn Senior (`✓`)**: Luôn kết hợp **ít nhất 2 tín hiệu thị giác** cho tab hiện hành (ví dụ: đổi độ đậm/màu chữ sang tương phản cao + thanh gạch chân định vị `underline bar`) để đảm bảo khả năng tiếp cận (WCAG — không chỉ dựa vào màu sắc đơn thuần).

  - **Mục 5 (`05 / 09` — Note 04: Luôn giữ lối quay lại rõ ràng)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Nhãn: `NOTE 04`
      - Tiêu đề: `KEEP A WAY BACK`
      - Cột trái `✕ JUNIOR`:
        - Màn hình thanh toán: Header chỉ có chữ `Payment` căn giữa, **không có nút Back**.
        - Đơn hàng: `Enamel Mug` · `Cream · Qty 1` · `$24.00`
        - Nút đen ` Pay` · `or pay with card` · `Card number` (`VISA`, Mastercard) · `MM / YY` · `CVC` · Nút xanh `Pay $31.00`.
      - Cột phải `✓ SENIOR`:
        - Trên thanh Header xuất hiện nút điều hướng quay lại màu xanh dương bên trái: `< Delivery` cạnh tiêu đề `Payment` ở giữa.
      - Chân trang: `` · `05 / 09`
    - **Giải thích & Bài học UX/UI (Phân tích Junior vs Senior)**:
      - **Lỗi Junior (`✕`)**: Nhốt người dùng trong bước `Payment` mà không có nút quay lại (dead-end flow). Trong quy trình thanh toán nhiều bước, người dùng rất hay cần quay lại sửa địa chỉ giao hàng hoặc số lượng sản phẩm; thiếu nút Back dễ khiến họ thoát hẳn ứng dụng hoặc bấm nút Back trình duyệt làm mất dữ liệu form.
      - **Chuẩn Senior (`✓`)**: Tuân thủ Heuristic #3 của Jakob Nielsen (**User Control and Freedom**) — đặt nút quay lại kèm tên bước trước đó (`< Delivery`) để người dùng biết rõ bấm vào sẽ lùi về đâu mà không sợ mất giỏ hàng.

  - **Mục 6 (`06 / 09` — Note 05: Hiển thị thanh tìm kiếm dạng hộp nhập liệu trực tiếp)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Nhãn: `NOTE 05`
      - Tiêu đề: `SHOW SEARCH AS A BOX`
      - Cột trái `✕ JUNIOR`:
        - Header thương hiệu `FERNWOOD` kèm 3 icon góc phải: `[Kính lúp Search]` (khoanh tròn tím) · `[Heart]` · `[Bag]`.
        - Category pills: `Women` (đen) · `Men` · `Kids`.
        - Mục `New in` (`See all`): `Teddy Coat` (`$189`), `Cable Knit` (`$79`).
      - Cột phải `✓ SENIOR`:
        - Bỏ icon kính lúp nhỏ trên góc phải header (chỉ giữ `[Heart]` và `[Bag]`), hiển thị ngay một **ô tìm kiếm rộng toàn chiều ngang (full-width search input box)** ngay dưới header với icon kính lúp và placeholder gợi ý cụ thể: `Search coats, knits, bags`.
      - Chân trang: `` · `06 / 09`
    - **Giải thích & Bài học UX/UI (Phân tích Junior vs Senior)**:
      - **Lỗi Junior (`✕`)**: Giấu tính năng tìm kiếm sau một icon kính lúp nhỏ ở góc trên phải màn hình thương mại điện tử — nơi tìm kiếm là công cụ mua hàng có tỷ lệ chuyển đổi cao nhất. Điều này tốn thêm 1 thao tác chạm và giảm khả năng nhận diện.
      - **Chuẩn Senior (`✓`)**: Với các ứng dụng nhiều danh mục sản phẩm (E-commerce, Marketplace), hãy hiển thị thanh tìm kiếm dưới dạng **hộp nhập liệu mở sẵn (open text box)** kèm microcopy gợi ý mặt hàng (`Search coats, knits, bags`) để kích thích hành vi tìm kiếm ngay lập tức.

  - **Mục 7 (`07 / 09` — Note 06: Giữ các trang/chuyên mục hiển thị trực tiếp khi còn đủ chỗ)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Nhãn: `NOTE 06`
      - Tiêu đề: `KEEP PAGES IN VIEW`
      - Khung trên `✕ JUNIOR` (trình duyệt desktop `theledger.com`):
        - Header: `[Hamburger icon ≡]` (khoanh tím) `Tue, Nov 17` · Logo `The Ledger` · nút đen `Subscribe`.
        - Bài viết: `BUSINESS` · `Harbor towns bet on fast ferries to cut commutes` · `6 min read`.
      - Khung dưới `✓ SENIOR`:
        - Bỏ nút Hamburger menu trên Desktop, hiển thị trực tiếp thanh điều hướng chuyên mục nằm ngang bên dưới logo `The Ledger`: `News` · `World` · `Business` · `Tech` · `Culture` · `Sport` · `Opinion`.
      - Chân trang: `` · `07 / 09`
    - **Giải thích & Bài học UX/UI (Phân tích Junior vs Senior)**:
      - **Lỗi Junior (`✕`)**: Bê nguyên menu Hamburger (`≡`) của Mobile lên màn hình Desktop rộng rãi ("Out of sight, out of mind"). Nghiên cứu của NN/g chỉ ra việc giấu điều hướng chính dưới nút Hamburger trên Desktop làm giảm đáng kể khả năng khám phá nội dung (discoverability) và tăng chi phí tương tác.
      - **Chuẩn Senior (`✓`)**: Khi không gian chiều ngang cho phép (đặc biệt trên Desktop/Tablet), luôn hiển thị trực tiếp các chuyên mục cốt lõi thành thanh điều hướng ngang rõ ràng.

  - **Mục 8 (`08 / 09` — Bảng tóm tắt Cheat Sheet)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Nhãn góc trên trái: `CHEAT SHEET`
      - Tiêu đề: `Six fixes`
      - Danh sách 6 quy tắc đánh số:
        - `01` `Match tab and title`
        - `02` `Five tabs at most`
        - `03` `Mark the current page`
        - `04` `Keep a way back`
        - `05` `Show search as a box`
        - `06` `Keep pages in view`
      - Chân trang: `` · `08 / 09`
    - **Giải thích & Bài học UX/UI**: Checklist kiểm tra nhanh (QA audit) gồm 6 điểm dành cho mọi Designer trước khi bàn giao hệ thống điều hướng Web & Mobile.

---

---

### [Chuyên đề 06.02] Tips for better UI Navigations — 6 Mẹo Thiết Kế Thanh Điều Hướng Website (Web Navigation) Chuẩn Chuyên Nghiệp


- **Nội dung Quy chuẩn Chi tiết**:

  - **Mục 1 (Cover — `6 Tips for Better Web Navigation`)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Tiêu đề chính: `6 Tips for Better Web Navigation` (chữ `Web Navigation` phủ gradient xanh dương sang tím `#3B82F6` → `#8B5CF6`)
      - Tác giả: `` (``)
      - Mockup MacBook hiển thị landing page Atheros Learning với thanh điều hướng trên cùng gồm: Logo `A`, `Classes`, `Platform`, `Teaching`, `Support`, `Atheros Plus Coming soon`, `Log in`, nút tím `Start Learning ↗`.

  - **Mục 2 (`001` — `01. Type of Navigation`)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Tiêu đề: `01. Type of Navigation`
      - Bullet 1: `• Horizontal: For desktop view use the horizontal top navigation with limited items only to the most important.`
        - Mockup thanh ngang bo tròn: Logo `∞` | `Courses` · `Platform` · `Lectors` · `Community` | `Sign in` · Nút xanh `[Start Learning]`
      - Bullet 2: `• Hamburger: Use a hamburger menu for mobiles to save space. The items correspond to horizontal menu.`
        - Mockup 8 biến thể icon Hamburger đặt trong 8 ô vuông trắng bo góc (3 gạch bằng nhau, 2 gạch bằng nhau, 3 gạch căn trái ngắn dần, 3 gạch so le, 3 gạch căn giữa thu nhỏ dần...).
      - Bullet 3: `• Footer: At the end of every page include footer containing the whole sitemap.`
        - Mockup Footer `Atheros Learning`: cột giới thiệu thương hiệu bên trái + 3 cột điều hướng:
          - `Atheros Learning`: `Classes`, `Platform`, `Teaching`, `Support`, `Success Stories Soon`
          - `Company`: `Blog`, `About Atheros Soon`, `Lectors Soon`, `Newsletter Soon`
          - `Legal`: `Return and Refund Policy`, `Disclaimer`, `Terms & Conditions`, `Privacy Policy`, `Cookie Policy`
      - Footer mục minh họa: `001` · `Share the post!`
    - **Giải thích & Bài học UX/UI (Tiếng Việt)**:
      - Hệ thống điều hướng web hoàn chỉnh phối hợp đồng bộ 3 tầng: **Horizontal Top Bar** trên desktop (chỉ giữ các mục quan trọng nhất), **Hamburger Menu** trên mobile (tiết kiệm diện tích màn hình dọc nhưng giữ nguyên cấu trúc mục tương ứng với thanh ngang), và **Sitemap Footer** ở cuối mỗi trang (lưới an toàn chứa toàn bộ liên kết của website).

  - **Mục 3 (`002` — `02. Keep horizontal simple`)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Tiêu đề: `02. Keep horizontal simple`
      - Nội dung: `Organize related options into clear categories or dropdowns to maintain clarity. Limit the number of primary items into maximum 6-8 items.`
      - 7 thanh điều hướng thực tế từ các sản phẩm SaaS/Tech hàng đầu thế giới:
        1. `folk.`: `Products` · `Solutions` · `Resources` · `Pricing` | `Get a demo` · `Log in` · `[Try for free]` (nút đen pill)
        2. `coinbase`: `Explore` · `Learn` · `Individuals` · `Businesses` · `Developers` · `Company` | `🌐` · `Sign in` · `[Sign up]` (nút xanh dương pill)
        3. `Circle` (nền tối tím than): `Product ⌄` · `Resources ⌄` · `Pricing` | `Log in` · `[Get started]` (nút tím sáng)
        4. `Typeform`: `Products ⌄` · `Solutions ⌄` · `Resources ⌄` · `Enterprise` · `Pricing` | `Log in` · `[Sign up]` (nút đen bo góc)
        5. `▲ Vercel`: `Products ⌄` · `Solutions ⌄` · `Resources ⌄` · `Enterprise` · `Docs` · `Pricing` | `Log in` · `Contact` · `[Sign Up]` (nút đen)
        6. `VEED`: `Products ⌄` · `Use Cases ⌄` · `Resources ⌄` · `For Business ⌄` · `Pricing` | `Talk to Sales` · `[Login]` (pill trắng) · `[Sign Up]` (pill đen)
        7. `[Sketch logo]`: `Product ⌄` · `Learn ⌄` · `Pricing` · `Help ⌄` | `Sign In` · `[Get started ↓]` (nút đen)
      - Footer mục minh họa: `002` · `Share the post!`
    - **Thông số kỹ thuật & Danh sách thương hiệu tham chiếu**:
      - **Giới hạn vàng cho số lượng mục cấp 1 (Primary Nav Items)**: Tối đa **`6–8 items`** (trong thực tế các hãng lớn như `folk.`, `Circle`, `Typeform`, `Vercel`, `VEED`, `Sketch` thường gom còn `3–6` mục chính có menu thả xuống `⌄`, cộng với cụm `Log in` + `Primary CTA` ở góc phải).

  - **Mục 4 (`003` — `03. Consider Mega Menu`)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Tiêu đề: `03. Consider Mega Menu`
      - Nội dung: `Mega menus are large dropdowns that organize extensive navigation options into categories, usually including additional visual elements like illustrations or images.`
      - Minh họa trực quan (`✓` — sản phẩm `Qatalog`):
        - Trạng thái đóng: `Qatalog` | `Product` · `Resources` · `Pricing` · `Login` · `[Get started for free >]`
        - Trạng thái mở khi chọn `Product` (mũi tên chỉ xuống): Panel Mega Menu rộng chia thành 3 thẻ trực quan có hình minh họa:
          1. `Product overview` — `Effective, meaningful answers` (kèm bong bóng chat `Do we have insights on customers' impulse buying?`)
          2. `Security` — `Secure & compliant` (kèm icon ổ khóa 3D mờ)
          3. `Integrations` — `Supported integrations` (kèm cụm icon ứng dụng kết nối: Gmail, Google Calendar, Slack, Drive...)
      - Footer mục minh họa: `003` · `Share the post!`
    - **Giải thích & Bài học UX/UI (Tiếng Việt)**:
      - Khi sản phẩm có nhiều tính năng hoặc phân hệ con, thay vì dùng danh sách chữ thả xuống dài lê thê khó quét, **Mega Menu** chia nhóm theo danh mục kèm mô tả ngắn 1 dòng (sub-label) và icon/minh họa trực quan giúp người dùng nhận diện đúng trang đích chỉ trong tích tắc.

  - **Mục 5 (`004` — `04. Prioritize Responsiveness`)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Tiêu đề: `04. Prioritize Responsiveness`
      - Nội dung: `Ensure menus are responsive by using a hamburger menu for mobile devices and testing navigation across various screen sizes for a seamless user experience.`
      - Minh họa chuyển đổi Responsive (`✓`):
        - `Top Bar Naviation / Horizontal 🖥️` *(nguyên văn chữ `Naviation` trên mẫu thiết kế)*: Logo `∞` | `Product ⌄` · `Solutions ⌄` · `Company` · `Customers` · `App` | `🔍` · `[Contact Sales]` · `[Book a demo]`
        - `Hamburger Menu 📱`:
          - Màn hình mobile thu gọn (`9:21`): Logo `∞` bên trái, nút icon `☰` đặt trong ô vuông bo góc bên phải.
          - Màn hình mobile khi mở menu (mũi tên cong chỉ sang): Header giữ nguyên vị trí logo `∞`, bên phải có nút tìm kiếm `🔍` và nút đóng `✕`; danh sách xếp dọc thoáng đãng `Product ⌄`, `Solutions ⌄`, `Company`, `Customers`, `App`; dưới cùng là 2 nút hành động full-width xếp chồng `Contact Sales` (nền tím nhạt) và `Book a demo` (nền gradient tím-xanh).
      - Footer mục minh họa: `004` · `Share the post!`
    - **Giải thích & Bài học UX/UI (Tiếng Việt)**:
      - Khi thu phóng từ Desktop xuống Mobile, phải bảo toàn 100% các tác vụ chuyển đổi quan trọng (như `Search`, `Contact Sales`, `Book a demo`) bên trong ngăn kéo Hamburger Drawer, đồng thời chuyển các nút CTA sang dạng full-width dễ chạm bằng ngón cái.

  - **Mục 6 (`005` — `05. Use Descriptive Labels`)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Tiêu đề: `05. Use Descriptive Labels`
      - Nội dung: `Label menu items clearly and concisely to reflect their purpose, avoiding jargon or overly creative names that could confuse users. Here are some examples:`
      - So sánh trực quan (`✕` vs `✓` trên thương hiệu mẫu `Storeify`):
        - `✕` (Sai): `Storeify` | `What we offer` · `Who we are` · `Stories` · `Need help?` | `[Reach Out]`
        - `✓` (Đúng): `Storeify` | `Products` · `About` · `Blog` · `Support` | `[Contact Us]`
      - Footer mục minh họa: `005` · `Share the post!`
    - **Phân tích trực quan (`Don't` vs `Do`)**:
      - Thanh điều hướng `✕` dùng các cụm từ dài dòng, mơ hồ (`What we offer`, `Who we are`, `Stories`, `Need help?`, `Reach Out`) khiến mắt người dùng phải đọc nhiều từ hơn và dịch nghĩa trong đầu. Thanh điều hướng `✓` thay bằng các danh từ chuẩn mực 1 từ (`Products`, `About`, `Blog`, `Support`) và nhãn CTA rõ nghĩa (`Contact Us`), giúp tốc độ quét mắt (scannability) nhanh gấp đôi và tiết kiệm chiều ngang thanh menu.

  - **Mục 7 (`006` — `06. Expand Footer`)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Tiêu đề: `06. Expand Footer`
      - Nội dung: `Include a logo, business name, contact details, interactive features like social media links and a newsletter signup, and a full sitemap with key page links for easy navigation and enhanced SEO.`
      - Minh họa trực quan (`✓` — phân tích cấu trúc Footer thực tế của `Sketch` với 5 mũi tên chú thích viết tay):
        1. `Newsletter` → Khu vực trên cùng: `Never miss an update` (`Get all the latest news, blog posts and product updates from Sketch, delivered directly to your inbox. We'll rarely send more than one email a month.`) + ô nhập `samlee.mobbin@gmail.com` + nút đen `[Sign up]` + checkbox `I agree to receive marketing emails from Sketch.`
        2. `Full sitemap` → Lưới 5 cột liên kết chi tiết:
           - `Product`: `What's New`, `Design`, `Collaboration`, `Prototyping`, `Developer Handoff`, `Color Variables`, `Commenting`, `Libraries`, `Smart Layout`, `Symbols`, `Apps`, `Extensions`, `Pricing`, `Beta`, `All Features`, `Roadmap`
           - `Why Sketch`: `Sketch Myths`, `Figma to Sketch`, `Adobe XD to Sketch`, `Switch from InVision`, `Meet Our Customers NEW`, `Free for Education`
           - `Learn`: `Blog`, `Guides & Courses`, `Course: Sketch 101`, `Course: Sketch 102`, `Documentation`, `Newsletter`, `Developer Platform ↗`
           - `Help`: `Documentation`, `Support`, `Contact Us`, `Manage License`, `Community Forum ↗`, `Service Status ↗`
           - `Company`: `About Us`, `Careers`, `Partners`, `Security`, `Terms & Policies`
        3. `Logo` → Icon kim cương Sketch góc trái dưới.
        4. `Company details` → Bản quyền pháp nhân ở giữa đáy (`© 2024 Sketch B.V.`).
        5. `Social media links` → Hàng icon mạng xã hội góc phải dưới (`X`, `Instagram`, `YouTube`, `Mastodon`).
      - Footer mục minh họa: `006` · `Share the post!`
    - **Giải thích & Bài học UX/UI (Tiếng Việt)**:
      - Một Expanded Footer chuẩn SaaS đóng vai trò kép: vừa thu thập lead qua form `Newsletter`, vừa cung cấp `Full Sitemap` giúp người dùng cuộn xuống đáy trang không bị cụt đường và tăng mạnh sức mạnh liên kết nội bộ cho **SEO**.

  - **Mục 8 (`007` — `07. Inspiration`)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Tiêu đề: `07. Inspiration`
      - 5 mẫu bố cục thanh điều hướng chuẩn mực (trên thương hiệu mẫu `∞ Modulus`):
        1. `1. Classical`: `∞ Modulus` (trái) | `Solutions ⌄` · `About us` · `Pricing` · `Resources` | `[Log in]` (viền xám) · `[Sign up]` (nút xanh)
        2. `2. Minimalist`: `Solutions` · `About us` · `Pricing` (trái) | `∞` (logo căn giữa) | `Sign in` · `[Try for free]` (viền xanh mảnh)
        3. `3. Comprehensive`: `∞` · `Product ⌄` · `Solutions ⌄` · `Company` · `Customers` · `App` (trái) | `🔍` · `[Contact Sales]` (nền xanh nhạt) · `[Book a demo]` (nền xanh đậm)
        4. `4. E-commerce` (Header 2 tầng):
           - Tầng trên: `∞ Modulus` (trái) | `🔍` · `🇺🇸 USD ⌄` · `👤` · `🛒` có chấm đỏ thông báo (phải)
           - Tầng dưới: `Products` (đang active có gạch chân tím) · `Solutions` · `Categories` · `App` · `Resources` · `Affiliates` · `About`
        5. `5. Floating` (Thanh nổi bo tròn dạng viên thuốc tách khỏi mép trên): `∞` · `Courses` · `Platform` · `Lectors` · `Community` (trái) | `Sign in` · `[Start Learning]` (nút xanh bo tròn)
      - Footer mục minh họa: `007` · `Share the post!`
    - **Giải thích & Ứng dụng thực tế**:
      - Tổng hợp 5 archetype điều hướng phổ biến nhất để chọn đúng theo loại hình sản phẩm: **Classical** (SaaS phổ thông), **Minimalist** (Agency/Luxury/Editorial đặt logo giữa), **Comprehensive** (B2B Enterprise cần cả `Book a demo` lẫn `Contact Sales`), **E-commerce** (2 tầng tách biệt công cụ tài khoản/tiền tệ/giỏ hàng với danh mục hàng hóa), và **Floating Pill** (Landing page hiện đại).

---

---

### [Chuyên đề 06.03] Sidebars tips in UI Design — Cẩm nang Thiết kế Thanh Điều hướng Dọc (Sidebar) Chuẩn SaaS & Web App


#### Nội dung Quy chuẩn Chi tiết

- **Mục 1 (Tổng quan chuyên đề)**:
  - **Quy tắc & Nhãn chuẩn (English Spec)**:
    - Pill badge: `📱 UI Design`
    - Headline: `How to Design Better` / `Sidebar`
    - Redline & Figma Inspector specs (`Storeify` app):
      - Tổng chiều cao Sidebar: `1024px`
      - Thuộc tính phần tử menu (`item`): `W 192px` · `H 40px` · `100%`
      - Trạng thái mở rộng (`Storeify`): `Search for anything...` · `Main`: `Home`, `Orders`, `Documentation`, `Map Overview`, `Statistics` · `Communication`: `Inbox` (`9+`), `Couriers` · Card dung lượng: `60%` `Used capacity` (`You are already using 60% of your capacity.`)
      - Trạng thái thu gọn (Collapsed icon rail): Nút mở rộng `>`, các icon căn trục dọc kèm tooltip đen `Documentation` khi di chuột (`Elen`).
    - Footer: `` `` `x` `Courses & Mentoring` (`
  - **Thông số kỹ thuật cốt lõi ngay trên bìa**:
    - **Chiều cao khung Desktop tiêu chuẩn**: `1024px`.
    - **Kích thước mỗi mục điều hướng (`item`)**: Rộng `192px` × Cao `40px` (`100%` chiều ngang vùng nội dung bên trong sidebar).
    - **Khi thu gọn (Collapsed state)**: Bắt buộc hiển thị **Tooltip** tên mục (`Documentation`) khi hover chuột vào icon để người dùng không phải đoán nghĩa biểu tượng.

- **Mục 2 (`01. What's sidebar?` — đánh số `001`)**:
  - **Quy tắc & Nhãn chuẩn (English Spec)**:
    - Top bar: ` · `Courses` · `Mentoring` · `Components`
    - Section & Title: `01.` / `What's sidebar?`
    - Body: `A sidebar is a vertical section of an app that displays` **`main navigation content, suplementary content, or tools`** `alongside the main content area.` *(giữ nguyên chữ gốc `suplementary`)*
    - 4 mẫu Sidebar thực tế:
      1. `Spect`: `Dashboard`, `Analytics`, `Creatives`, `Advanced` (`Audience Launcher`, `Automation Overview`, `Budget Optimizer`, `Audience Studio`, `Auto-Comment Tool`), `Settings`, `Help`, `Limit version` (`10 days left`, `+ Upgrade the plan`), `Andrew Smith` (`Free plan`).
      2. `Andrew Smith` (`PRODUCT MANAGER`): `MAIN` (`Dashboard`, `Audience`, `Posts`, `Schedules`, `Income` -> `Earnings`, `Refunds`, `Declines`, `Payouts`), `SETTINGS` (`Settings`), `Help`, `Logout Account`.
      3. `Storeify`: `Search for anything...`, `Main` (`Home`, `Orders`, `Documentation`, `Map Overview`, `Statistics`), `Communication` (`Inbox 9+`, `Couriers`), `60%` `Used capacity` (`Upgrade plan`), `Settings`, `Help`, `Andrew Smith` (`johndoe@gmail.com`).
      4. `Dovee`: `Main` (`Dashboard`, `Performance`, `Reports`, `Audience`, `Posts`, `Promotions`, `Calendar`), `Team` (`Members 4`, `Inbox 9+`, `Tasks 0`), `Dovee AI era is here!` (`Skyrocket company growth` · `Try for Free`), `Atheros Ltd.` (`PRO company plan`).
    - Footer: `001` | `Share the post`
  - **Giải thích & Bài học UX/UI**: Sidebar đóng vai trò khung xương sống dọc cho các ứng dụng SaaS/Dashboard nhiều tính năng, kết hợp linh hoạt 3 nhóm: điều hướng chính, nội dung bổ trợ (thông báo, dung lượng, gói cước) và công cụ chuyển đổi workspace/tài khoản.

- **Mục 3 (`02. Structure` — đánh số `002`)**:
  - **Quy tắc & Nhãn chuẩn (English Spec)**:
    - Top bar: ` · `Courses` · `Mentoring` · `Components`
    - Section & Title: `02.` / `Structure`
    - 11 nhãn giải phẫu cấu trúc Sidebar (`Dovee`):
      - **Cột trái (Các phân vùng chức năng từ trên xuống)**:
        1. `Brand logo` (`Dovee`)
        2. `Main navigation items` (`Main`: `Dashboard`, `Performance`, `Reports`, `Audience`, `Posts`, `Promotions`, `Calendar`)
        3. `Secondary items group` (`Team`: `Members`, `Inbox`, `Tasks`)
        4. `Call to action section` (`Dovee AI era is here!` · `Skyrocket company growth` · `Try for Free`)
        5. `Workspace settings` (`Atheros Ltd.` · `PRO company plan`)
      - **Cột phải (Các trạng thái tương tác & tín hiệu thị giác)**:
        6. `Minimize/maximize` (nút `<` thu gọn/mở rộng neo trên cạnh phải)
        7. `Active item highlight` (đổi màu tím cho icon + chữ `Dashboard` kèm vạch dọc nhấn ở mép phải)
        8. `Hover state` (nền xám nhạt bo góc phủ lên dòng `Reports` khi rê chuột)
        9. `Status indicator` (badge đếm số lượng `4`, `9+`, `0` căn phải cho `Members`, `Inbox`, `Tasks`)
        10. `Visuals to catch attention` (khối cầu 3D chuyển sắc thu hút mắt nhìn vào thẻ CTA)
        11. `Divider` (đường kẻ ngang 1px mảnh tách biệt khu vực điều hướng với bộ chuyển đổi Workspace ở đáy)
    - Footer: `002` | `Share the post`
  - **Giải thích & Bài học UX/UI**: Một Sidebar chuẩn mực phải phân biệt rạch ròi giữa **Active state** (trang hiện tại — độ nổi cao nhất bằng màu nhấn + thanh chỉ báo) và **Hover state** (trang đang trỏ chuột — nền trung tính nhẹ), đồng thời ghim cố định cụm Workspace/Profile xuống đáy qua một đường `Divider`.

- **Mục 4 (`03. Spacing` — đánh số `003`)**:
  - **Quy tắc & Nhãn chuẩn (English Spec)**:
    - Top bar: ` · `Courses` · `Mentoring` · `Components`
    - Section & Title: `03.` / `Spacing`
    - Toàn bộ thông số Redline trên sơ đồ (`Storeify` Expanded & Collapsed):
      - Chiều rộng tổng: Bản mở rộng **`240`** (`240px`) · Bản thu gọn **`80`** (`80px`)
      - Chiều cao các khối (cột trái): Logo header `32` · Ô Search `32` · Nhãn phân mục (`Main`, `Communication`) `16` · Mỗi dòng mục menu `40` · Thẻ `Used capacity` tổng cao `208` (vòng tròn tiến trình `56`) · Dòng `Settings` `40` · Dòng `Help` `40` · Dòng hồ sơ `Full name` `40`.
      - Khoảng cách dọc (cột phải): Đệm đỉnh & đáy `44` · Logo xuống Search `16` · Search xuống `Main` `32` · Khoảng cách giữa các dòng menu liên tiếp `4` · Khoảng cách giữa nhóm `Main` và `Communication` `24` · Khoảng cách trước và sau thẻ CTA `Used capacity` `48` · Bên trong thẻ CTA: đệm `24`, khoảng cách các phần tử `12`, `16`, `8`, `40`, `16`, `32` · Khoảng cách quanh đường kẻ phân cách đáy trước Profile: `16` trên + `16` dưới.
    - Footer: `003` | `Share the post`
  - **Thông số kỹ thuật & Công thức Hệ lưới 4pt/8pt**:
    - **Chiều rộng Sidebar mở rộng**: `240px` (Padding ngang `24px` mỗi bên -> vùng item rộng `192px`).
    - **Chiều rộng Sidebar thu gọn (Icon-only)**: `80px`.
    - **Padding trên cùng & dưới cùng**: `44px`.
    - **Chiều cao tiêu chuẩn mỗi dòng menu (`item`)**: `40px`; khoảng cách giữa 2 mục cùng nhóm: **`4px`**.
    - **Chiều cao nhãn nhóm (`Main`, `Communication`)**: `16px`; khoảng cách tách 2 nhóm menu: **`24px`**.
    - **Khoảng đệm tách biệt khối thẻ CTA (`208px` cao)**: **`48px`** phía trên và **`48px`** phía dưới.
    - **Khoảng đệm quanh đường `Divider` cuối trang**: `16px` phía trên + `16px` phía dưới.

- **Mục 5 (`04. Secondary level` — đánh số `004`)**:
  - **Quy tắc & Nhãn chuẩn (English Spec)**:
    - Top bar: ` · `Courses` · `Mentoring` · `Components`
    - Section & Title: `04.` / `Secondary level`
    - Body: `Sometimes, you can show inner pages on the` **`secondary navigation level.`** `These are usually expandable under a primary navigation item. Don't go into deeper nav levels.`
    - 3 chú thích giải phẫu trên nhánh `Income`:
      - `Expandable primary level item` (`Income` kèm mũi tên thu/mở `^`)
      - `Secondary navigaton level items` *(giữ nguyên chữ gốc `navigaton`)* (`Earnings`, `Refunds`, `Declines`, `Payouts`)
      - `Leading lines to show the hieararchy` *(giữ nguyên chữ gốc `hieararchy`)* (đường dẫn dạng nhánh cây bo góc nối từ icon mục cha xuống từng mục con)
    - Footer: `004` | `Share the post`
  - **Giải thích & Bài học UX/UI**: Giới hạn cấu trúc cây trong Sidebar ở **tối đa 2 cấp** (Primary -> Secondary accordion). Tuyệt đối không lồng sang cấp thứ 3, thứ 4 trên thanh dọc hẹp; đồng thời sử dụng đường dẫn nối (`Leading lines`) và thụt lề bỏ icon ở cấp con để mắt nhận diện quan hệ cha-con ngay lập tức.

- **Mục 6 (`05. Call to actions` — đánh số `005`)**:
  - **Quy tắc & Nhãn chuẩn (English Spec)**:
    - Top bar: ` · `Courses` · `Mentoring` · `Components`
    - Section & Title: `05.` / `Call to actions`
    - Body: `The bottom part of the navigation bar is an awesome place for placing` **`call to action components.`** `E.g. including card to go PRO and upgrade to higher pricing tier.`
    - 3 biến thể thẻ CTA đặt ở nửa dưới Sidebar:
      1. `Fresh content` — `HTML, CSS, JS, and Design Portfolio courses will be released soon!` — Button: `Join Waitlist`
      2. `Dovee AI era is here!` — `Skyrocket company growth` — Button: `Try for Free`
      3. `60%` `Used capacity` — `You are already using 60% of your capacity.` — Button: `Upgrade plan` (kèm nút đóng `✕`)
    - Footer: `005` | `Share the post`
  - **Giải thích & Bài học UX/UI**: Vùng trống phía dưới danh sách menu chính (ngay trên cụm Settings/Profile) là "vị trí vàng" không gây phiền nhiễu luồng làm việc nhưng luôn hiện diện để thúc đẩy nâng cấp gói `PRO`, báo hạn mức lưu trữ (`60% Used capacity` kèm nút `✕` cho phép ẩn đi), hoặc giới thiệu tính năng mới.

---

---

### [Chuyên đề 06.04] App navbars Tips in UI Design — Hướng Dẫn Từng Bước Thiết Kế Thanh Điều Hướng Ứng Dụng (App Navigation Bar) Hoàn Hảo Trong Figma


- **Nội dung Quy chuẩn Chi tiết**:

  - **Mục 1 (Cover — Bản thiết kế hoàn chỉnh & Thông số giải phẫu tổng quan)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Nhãn trên: `Figma Tutorial`
      - Tiêu đề: `How to Design a Perfect App Navigation`
      - Thanh Tab Bar mẫu gồm 5 mục: `Home` (đang chọn) · `Activity` (có chấm đỏ thông báo) · `Create` (`+`) · `Explore` · `More`
      - Chân trang: ` ` `x` `Courses & Mentoring 
    - **Thông số kỹ thuật trong 3 bảng Figma Properties trên trang bìa (100% nguyên văn)**:
      1. **Thanh chỉ báo tab đang chọn phía trên chữ `Home` (`Rectangle 4600`)**:
         - `W`: `64px` (trên hình thanh bar thực tế có nhãn redline đo bề ngang `32px`)
         - `H`: `4px`
         - Bo góc (`Corner radius`): `0 0 4.02 4.02` (hai góc trên vuông `0px` áp sát mép trên tab bar, hai góc dưới bo tròn `4.02px`)
         - `Opacity`: `100%`
         - Mã màu (`Fill`): `#5da8ff` (Token: `Secondary/Secondary_500_#5DA8FF`)
      2. **Biểu tượng điều hướng (`Icon` — trỏ vào mục `Explore`)**:
         - `W`: `20px` · `H`: `20px` (redline đo ngang `20px`)
         - `Fill` khung chứa: `#ffffff` · `100%`
      3. **Nhãn chữ (`Label` — trỏ vào chữ `More`)**:
         - `W`: `75px` · `H`: `20px` · `Opacity`: `100%`
         - Font chữ: `Inter` · `Medium` (`500`) · `Sizes: 10px`
         - Mã màu chữ (`Fill`): `#1c2035` (Token: `Neutral/Neutral_800_#1C2035`)

  - **Mục 2 (`001` — Bước 01: Khởi tạo khung nền chính / Create a base frame)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Header: ` · `Courses` · `Mentoring` · `Design Assets`
      - Đánh số: `01.` · Tiêu đề: `Create a base frame`
      - Hướng dẫn: `Press F to create a frame sized 375×83, which will serve as the main body of the tab bar navigation. The width will adjust the device width.`
      - Chân trang: `001` · `Share the post`
    - **Thông số kỹ thuật Figma (`tab_bar` Base Frame — 100% đầy đủ)**:
      - Phím tắt Figma: Nhấn `F` (Frame Tool)
      - Chiều rộng (`W`): `375px` (chuẩn chiều ngang iPhone cơ sở; co giãn theo chiều rộng thiết bị thực tế)
      - Chiều cao (`H`): `83px` (chiều cao chuẩn iOS Tab Bar = `49px` vùng tab + `34px` vùng an toàn đáy / hoặc `40px` items + `21px` home indicator + gaps)
      - Màu nền (`Fill`): `#ffffff` với độ trong suốt **`95%`** (tạo lớp kính mờ translucent chuẩn iOS)
      - Bo góc 4 cạnh (`Corner radius` — `Mixed`):
        - Top-left: `0` · Top-right: `0`
        - Bottom-left: `28` (`28px`) · Bottom-right: `28` (`28px`) — khớp đường cong góc màn hình iPhone
      - Độ mượt đường cong góc (`Corner smoothing`): **`60%`** (chuẩn `iOS` Squircle / Continuous Corner)
      - Độ hiển thị lớp (`Appearance Opacity`): `100%`
      - Hiệu ứng kính mờ (`Effects` → `background blur`): **`Radius: 60px`**

  - **Mục 3 (`002` — Bước 02: Thêm các mục điều hướng, đường kẻ phân cách & Auto Layout)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Đánh số: `02.` · Tiêu đề: `Add items and divider`
      - Hướng dẫn: `Then, add a frame that contains the items. Use Auto layout with the following values. Try to keep the number of of items from 3-5. Create a smooth divider line to the top in a light neutral color.` *(nguyên văn chữ `of of` trên mẫu thiết kế)*
      - Nguồn bộ icon khuyên dùng trên mẫu thiết kế: **`iconsax.io`**
      - Chân trang: `002` · `Share the post`
    - **Thông số kỹ thuật Figma & Auto Layout (100% đầy đủ cả 5 bảng thông số trên mẫu thiết kế)**:
      1. **Đường kẻ viền trên (`Rectangle 4601` — Top Divider)**:
         - `W`: `375px` · `H`: `1px` · `Opacity`: `100%`
         - Mã màu (`Fill`): **`#e6e8f0`** (Token: `Neutral/Neutral_200_#E6E8F0`)
      2. **Nhãn chữ từng tab (`Label`)**:
         - `W`: `75px` · `H`: `20px` · `Opacity`: `100%`
         - Font: `Inter` · `Medium` · `Sizes: 10px`
         - Mã màu (`Fill`): **`#1c2035`** (Token: `Neutral/Neutral_800_#1C2035`)
      3. **Kích thước Icon**: `20px × 20px` · Tổng chiều cao hàng mục (`Items Row Height`): `40px` · Số lượng mục khuyến nghị: `3–5` mục (`Home`, `Activity`, `Create`, `Explore`, `More`).
      4. **Bảng Auto Layout #1 (Khung ngang chứa 5 mục — Trái)**:
         - Hướng xếp: Ngang (`Horizontal →`)
         - `W`: `375` (`Fill container`) · `H`: `40` (`Fixed`)
         - Khoảng cách ngang giữa các mục (`Horizontal gap`): `0`
         - Căn chỉnh: `Center` · Padding ngang: `0` · Padding dọc: `0` · `Clip content`: Tắt
      5. **Bảng Auto Layout #2 (Khung từng mục Tab đơn lẻ — Giữa)**:
         - Hướng xếp: Dọc (`Vertical ↓`)
         - `W`: `75` (`Fill container` — tự động chia đều `375px ÷ 5 = 75px`/mục!) · `H`: `40` (`Fill container`)
         - Khoảng cách dọc giữa Icon (`20px`) và Label (`20px`): `0` (`20 + 20 = 40px`)
         - Căn chỉnh: `Top Center` · Padding ngang: `0` · Padding dọc: `0` · `Clip content`: Tắt
      6. **Bảng Auto Layout #3 (Khung tổng `tab_bar` ngoài cùng — Phải)**:
         - Hướng xếp: Dọc (`Vertical ↓`)
         - `W`: `375` · `H`: `83`
         - Khoảng cách dọc giữa các khối con (`Vertical gap`): **`7`** (`7px`)
         - Padding ngang: `0` · Padding dọc: `0` · `Clip content`: **Bật (`✓`)**

  - **Mục 4 (`003` — Bước 03: Bổ sung thanh Home Indicator chuẩn hệ điều hành)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Đánh số: `03.` · Tiêu đề: `Add home indicator`
      - Hướng dẫn: `Ensure you respect the native iOS and Android design elements. In this case, don't forget to include the home indicator at the bottom of the component. You can simply copy and paste it from Apple's official design system.`
      - Redline chiều cao khung Home Indicator: **`21px`**
      - Tài nguyên đính kèm trên mẫu thiết kế: **`iOS and iPadOS 26 UI Kit`** — ` Apple Design Resources` (`by Apple · ♡ 13.5k · 94.2k` trên Figma Community)
      - Chân trang: `003` · `Share the post`
    - **Bài học UX/UI**: Nhiều Designer tự vẽ thanh tab bar sát đáy màn hình mà quên chừa vùng Safe Area / Home Indicator (`21px–34px`), khiến khi lên máy thật các nút bấm bị đè trùng lên thanh vuốt thoát ứng dụng của iOS/Android.

  - **Mục 5 (`004` — Bước 04: Làm nổi bật mục đang chọn / Highlight active item)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Đánh số: `04.` · Tiêu đề: `Highlight active item`
      - Hướng dẫn: `Always provide feedback about the current location in the navigation. You can imply with colors, icon style, or adding highlighting elements.`
      - Minh họa 3 phương án thiết kế trạng thái `Active` cho mục `Home`:
        1. **Phương án 1**: Thanh gạch ngang màu xanh ở mép trên + đổi icon `Home` sang dạng đặc (`Filled` màu xanh tím) + đổi màu chữ `Home` sang xanh tím (các mục còn lại dùng icon nét mảnh `Outline` màu tối).
        2. **Phương án 2**: Chấm tròn nhỏ (`dot indicator`) phía trên đầu icon + icon `Home` tô nền dịu + chữ `Home` đổi màu nhấn.
        3. **Phương án 3**: Khung nền chữ nhật bo góc màu tím nhạt (`soft tinted pill/container`) bao bọc trọn cả icon `Home` lẫn chữ `Home`.
      - Chân trang: `004` · `Share the post`

  - **Mục 6 (`005` — Bước 05: 4 mẹo nâng cao cho App Navbar)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Đánh số: `05.` · Tiêu đề: `Additional tips`
      - Phụ đề: `Here's quick overview what to keep in mind:`
      - `1` (trỏ vào chấm đỏ trên icon `Activity`): `Show indicators for "news" if relevant.`
      - `2` (trỏ vào mục `More` cuối cùng bên phải): `Use "More" item for extensive navigation hierarchy.`
      - `3` (trỏ vào toàn bộ vùng hồng `75×40px` của ô `Explore`): `Ensure touch points are largest as possible to` *(câu gốc trên mẫu thiết kế dừng ở chữ `to`, ý chỉ tối đa hóa vùng chạm toàn ô `75×40px` để tránh bấm nhầm)*
      - `4` (trỏ vào nút `+` `Create` ở chính giữa): `Consider adding action button when relevant for all screens.`
      - Chân trang: `005` · `Share the post`

---

---

### [Chuyên đề 06.05] 7 Tips for better Navbars in UI Design — 7 Nguyên Tắc Thiết Kế Thanh Điều Hướng Đáy (Bottom Navigation) Trên Mobile


- **Nội dung Quy chuẩn Chi tiết**:

  - **Mục 1 (Cover — `7 Tips for Better Bottom Navigation`)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Tiêu đề chính: `7 Tips for Better Bottom Navigation` (chữ `Bottom Navigation` phủ gradient tím `#7C3AED` → cam vàng `#F59E0B`)
      - Tác giả: `` (``)
      - Mockup iPhone nghiêng 3D hiển thị feed bài viết (`Exploring the Future of Space Tourism`, `Sustainable Fashion: Innovations and...`, `The Rise of Plant-Based Diets: Health and...`) với thanh Bottom Navigation 4 mục: `Home` (đang active xanh dương), `Supporting`, `Collections`, `My Profile`.

  - **Mục 2 (`001` — `1. Maximum 5 items`)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Số thứ tự: `1` · Tiêu đề: `Maximum 5 items`
      - Nội dung: `Don't include more than five items within the bottom navigation to keep the destinations accessible and fit all the devices.`
      - So sánh trực quan (`✓` vs `✕`):
        - `✓` (Đúng — trên): 5 mục thoáng đãng dễ chạm — `Home` (active tím `#7C3AED`, icon đặc), `Payments`, `Products`, `Balances`, `More`
        - `✕` (Sai — dưới): Nhồi 6 mục chật chội sát nhau — `Home`, `Payments`, `Products`, `Balances`, `My profile`, `More`
      - Footer mục minh họa: `001` · `Save the post!`
    - **Thông số kỹ thuật & Quy tắc chuẩn**:
      - Số lượng điểm đến tối ưu trên Mobile Bottom Navigation là **`3` đến `5` items** (tuyệt đối không vượt quá `5` mục). Trên màn hình rộng `375px`, 5 mục tương ứng mỗi vùng chạm rộng `75px` (đạt chuẩn `>44pt`), trong khi nhồi 6+ mục khiến nhãn chữ bị dính sát nhau và tăng mạnh tỷ lệ bấm nhầm (Fat-finger error).

  - **Mục 3 (`002` — `2. Clear active state`)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Số thứ tự: `2` · Tiêu đề: `Clear active state`
      - Nội dung: `Ensure that users can identify where they're located within the navigation system fast. You can do it with a clear and bold active state.`
      - So sánh trực quan (`✕` vs `✓` trên thanh đáy 4 mục `Home`, `Supporting`, `Collections`, `My Profile`):
        - `✕` (Trái): Cả 4 icon đều tô đặc màu xám đậm gần giống nhau (`Home` chỉ đậm hơn một chút xíu so với `Supporting`, `Collections`, `My Profile`), khiến người dùng không phân biệt nổi mình đang đứng ở tab nào.
        - `✓` (Phải): Tab đang mở `Home` chuyển sang **icon tô đặc (filled) + màu xanh dương thương hiệu `#2563EB` + chữ đậm màu xanh**, trong khi 3 tab không hoạt động (`Supporting`, `Collections`, `My Profile`) dùng **icon nét viền mảnh (outline) + màu xám nhạt**.
      - Footer mục minh họa: `002` · `Save the post!`

  - **Mục 4 (`003` — `3. Including labels`)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Số thứ tự: `3` · Tiêu đề: `Including labels`
      - Nội dung: `Of course, there are situations where the icons are really self-explanatory and you don't have to add text below, but most of the time you have to provide more context.`
      - So sánh trực quan (`✓` vs `✕`):
        - `✓` (Đúng — trên): 4 icon đi kèm nhãn chữ rõ ràng bên dưới: `Home` · `Jobs` (active đậm) · `Messages` (có chấm đỏ thông báo) · `Profile`
        - `✕` (Sai — dưới): Chỉ để trơ trọi 4 icon không có chữ chú thích bên dưới.
      - Footer mục minh họa: `003` · `Save the post!`

  - **Mục 5 (`004` — `4. "More" or "Hub" item`)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Số thứ tự: `4` · Tiêu đề: `“More” or “Hub” item`
      - Nội dung: `Usually, the navigations are more complex and it's hard to fit all the destinations into 5 items. By including the “More” or “Hub” menu at the really last position of the nav you make it scalable.`
      - Minh họa trực quan:
        - Thanh điều hướng đáy 4 mục: `Home` (active xanh) · `Search` · `Trends` · `Hub` (đóng khung đỏ nhấn mạnh vị trí ngoài cùng bên phải, dùng icon 4 vòng tròn `⊞`).
        - Màn hình phụ bên phải minh họa trang `Hub` gom gọn toàn bộ các mục phụ có khả năng mở rộng lâu dài: `Settings & Preferences` (`Notifications`, `Language`, `Security`, `Dark mode`) và `Support` (`Help center`).
      - Footer mục minh họa: `004` · `Save the post!`

  - **Mục 6 (`005` — `5. Call to action`)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Số thứ tự: `5` · Tiêu đề: `Call to action`
      - Nội dung: `When there is a really strong call to action relevant for all pages within the app, consider placing it directly in the center of the bottom navigation.`
      - Minh họa trực quan:
        - Thanh điều hướng ứng dụng Fintech/Crypto: `Wallet` (trái) · `Analytics` · **Nút tròn lớn nổi bật ở chính giữa màu tím `#6366F1` chứa icon giao dịch/hoán đổi `⇄` nhô cao lên khỏi cạnh trên thanh nav** · `Investing` · `More` (phải).
      - Footer mục minh họa: `005` · `Save the post!`
    - **Giải thích & Bài học UX/UI (Tiếng Việt)**:
      - Khi ứng dụng xoay quanh một hành động cốt lõi lặp đi lặp lại xuyên suốt mọi màn hình (ví dụ: Đăng bài `+` trên Reels/Shorts/Instagram, Chuyển tiền/Swap `⇄` trên ví điện tử, Quét mã QR), đặt nút đó thành **Floating Center CTA** ngay chính giữa Bottom Bar giúp hành động quan trọng nhất luôn nằm đúng tâm vùng ngón cái.

  - **Mục 7 (`006` — `6. No scrolling`)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Số thứ tự: `6` · Tiêu đề: `No scrolling`
      - Nội dung: `Absolutely no-go is horizontal scrolling of multiple items within the navigation. The different situation is for tabs, but that's a component with a different purpose.`
      - Minh họa trực quan (`✕`):
        - Thanh điều hướng đáy chứa quá nhiều mục (`Home`, `Jobs`, `Messages`, `Profile`, và mục thứ 5 `Profi...` bị cắt ngang ở mép phải kèm biểu tượng bàn tay vuốt ngang `👆↔`).
      - Footer mục minh họa: `006` · `Save the post!`
    - **Giải thích & Bài học UX/UI (Tiếng Việt)**:
      - **Cấm kỵ tuyệt đối**: Không bao giờ làm thanh Bottom Navigation cuộn ngang! Người dùng cần nhìn thấy toàn bộ cấu trúc định vị cấp cao nhất của ứng dụng cùng một lúc ở vị trí cố định để hình thành trí nhớ cơ bắp (Muscle Memory). Chỉ có *Top Filter Tabs / Category Tabs* mới được phép cuộn ngang.

  - **Mục 8 (`007` — `7. Styles`)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Số thứ tự: `7` · Tiêu đề: `Styles`
      - Nội dung: `Bottom navigation is a component with a strict structure, but still you can be creative!`
      - 6 biến thể phong cách thị giác (3 sáng bên trái, 3 tối bên phải):
        1. **Light Classic**: Nền trắng phẳng, 5 mục (`Home` tím đặc, `Payments`, `Products`, `Balances`, `More`).
        2. **Dark Floating Pill**: Nền đen `#0B0F17`, thanh viên thuốc xám đen nổi lên chứa 4 icon (`Home` bọc vòng tròn xanh nhạt, `Compass`, `Chart`, `User`).
        3. **Light Elevated Center FAB**: Nền trắng có hõm cong nhẹ ôm lấy nút tròn tím `⇄` ở giữa (`Wallet`, `Analytics`, `[⇄]`, `Investing`, `More`).
        4. **Dark Warm Center FAB**: Nền xanh đen đậm `#161B2E` với nút tròn cam `#F97316` dấu `+` nổi ở giữa (`Overview` cam active, `Browse`, `[+]`, `Favourites`, `More`).
        5. **Light Horizontal Pill Active Tab**: Nền trắng với trạng thái active dạng viên thuốc ngang nền tím nhạt `[🏠 Home]` kèm 3 icon tối giản `✉️`, `♡`, `👤`.
        6. **Dark Glassmorphic Translucent**: Thanh bán trong suốt phủ mờ (`Background Blur`) đè lên nội dung tối phía sau (`Home` xanh sáng, `Search`, `Trends`, `Hub`).
      - Footer mục minh họa: `007` · `Save the post!`

---

---

### [Chuyên đề 06.06] 10 mobile navigation Ideas for UI Designers — 10 Ý Tưởng Thanh Điều Hướng Di Động (Mobile Navigation) Cho UI Designer

  - **Post ID**: `7691848238072122644`

- **Nội dung Quy chuẩn Chi tiết**:

  - **Mục 1 (Cover — `idx=0`)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Đầu trang: `Iconly` · `Icon Set`
      - Badge nổi: `🔖 Save This` · `Part 5`
      - Tiêu đề chính: `10 Navigation Ideas`
      - Phụ đề: `for Your Next Project`
      - Minh họa: Các thanh điều hướng nổi xếp lớp 3D chồng lên nhau (`Home`, `Rooms`, nút nguồn tròn xanh dương `⏻`, `Shop`, `Power`).
      - Chân trang: `iconly.pro` · `Swipe for More →`

  - **Mục 2 (`idx=1`) — Ý tưởng 1: Ứng dụng Robot hút bụi thông minh (Robot Vacuum app)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Số thứ tự: `1`
      - Tiêu đề: `Robot Vacuum app`
      - Phụ đề: `Calm and focused navigation for mindful experiences.`
      - Nhãn trên thanh điều hướng: `Home` · `Rooms` · `[ ⏻ ]` · `Shop` · `Power`
      - Chân trang: `iconly.pro` · `Swipe for More →`
    - **Phân tích UI & Bài học thiết kế**:
      - Thanh pill bo tròn hoàn toàn (`full-pill floating dock`) nền trắng tinh khiết với bóng đổ mềm nhẹ.
      - Hành động cốt lõi nhất của thiết bị IoT gia dụng — **Khởi động/Bật tắt nguồn (`⏻`)** — được phóng to thành nút tròn màu xanh dương (`#1DA1F2`) có quầng sáng (`soft blue glow`) đặt ngay chính giữa ngón cái, trong khi 4 tab điều hướng xung quanh (`Home` đang active tô đặc đen, `Rooms`, `Shop`, `Power` xám nhạt) kèm nhãn chữ rõ ràng bên dưới icon.

  - **Mục 3 (`idx=2`) — Ý tưởng 2: Ứng dụng Quản lý Tài chính (Financial Management)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Số thứ tự: `2`
      - Tiêu đề: `Financial Management`
      - Phụ đề: `Track your spending, manage your money, and stay in control.`
      - Nhãn trên thanh điều hướng: `[ 🏠 Home ]` · `[Hoá đơn $]` · `[Thẻ ngân hàng]` · `[Cài đặt ⚙]`
      - Chân trang: `iconly.pro` · `Swipe for More →`
    - **Phân tích UI & Bài học thiết kế**:
      - Sử dụng phong cách **Dark Emerald Glassmorphism** (kính mờ bán trong suốt có viền mảnh `1px` bắt sáng đặt trên nền chuyển sắc xanh ngọc lục bảo trầm tạo cảm giác bảo mật, cao cấp cho ứng dụng Fintech).
      - Áp dụng mẫu **Expanding Active Pill Tab**: chỉ mục đang chọn (`Home`) mới mở rộng thành viên thuốc sáng màu hơn chứa cả icon trắng đặc + nhãn chữ `Home`, còn 3 tab chưa chọn rút gọn thành icon nét mảnh (`stroke icons`) giúp tiết kiệm không gian ngang tối đa.

  - **Mục 4 (`idx=3`) — Ý tưởng 3: Ứng dụng Theo dõi Chu kỳ (Period Tracker)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Số thứ tự: `3`
      - Tiêu đề: `Period Tracker`
      - Phụ đề: `Track your cycle, understand your patterns, and plan ahead.`
      - Nhãn trên thanh điều hướng: `[ 🏠 Home ]` · `[Lịch tim]` · `[Biểu đồ xu hướng]` · `[Giọt nước]` + nút tách rời `[ + ]`
      - Chân trang: `iconly.pro` · `Swipe for More →`
    - **Phân tích UI & Bài học thiết kế**:
      - Sử dụng kiến trúc **Split Bottom Bar + Detached FAB** (tương đồng triết lý thanh công cụ tách cụm hiện đại): cụm điều hướng 4 mục nằm trong một thanh kính mờ bên trái (với tab `Home` bọc trong viên thuốc trắng nổi), tách biệt hoàn toàn với nút tròn hành động nhanh `+` màu hồng san hô chuyển sắc ở bên phải (dùng để ghi nhận triệu chứng/chu kỳ hàng ngày chỉ với 1 chạm).

  - **Mục 5 (`idx=4`) — Ý tưởng 4: Ứng dụng Mạng xã hội (Social Media App)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Số thứ tự: `4`
      - Tiêu đề: `Social Media App`
      - Phụ đề: `Connect, share, and interact with your community.`
      - Các mục icon từ trái sang phải: `[ 🏠 ]` (active) · `[ 🔍 ]` · `[ + ]` (tròn đen đặc ở tâm) · `[ ♡ ]` · `[ 👤 ]`
      - Chân trang: `iconly.pro` · `Swipe for More →`
    - **Phân tích UI & Bài học thiết kế**:
      - Bố cục 5-icon kinh điển không nhãn chữ dành cho người dùng sử dụng hàng ngày có tần suất cao: trắng – đen tối giản (`Monochrome`), trong đó nút đăng bài mới (`+`) được đặt ở tâm trong hình tròn đen đặc tương phản mạnh, còn tab `Home` đang mở dùng icon đặc (`filled`) nằm trên đệm trắng nổi nhẹ.

  - **Mục 6 (`idx=5`) — Ý tưởng 5: Ứng dụng Mua sắm (Shopping App)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Số thứ tự: `5`
      - Tiêu đề: `Shopping App`
      - Phụ đề: `Browse products and discover everything you need in one place.`
      - Nhãn trên thanh điều hướng: `[ 🏪 Home ]` · `[Đơn hàng]` · `[Khuyến mãi/Tag]` · `[Kiện hàng]`
      - Chân trang: `iconly.pro` · `Swipe for More →`
    - **Phân tích UI & Bài học thiết kế**:
      - Thanh pill 4 mục dịu nhẹ trên nền sáng: tab đang chọn (`Home` với icon cửa hàng đen đặc) được bọc trong viên thuốc xám nhạt (`soft neutral pill`), còn 3 tab phụ dùng icon dạng khối đặc (`solid glyph`) màu xám bạc dịu mắt để không lấn át hình ảnh sản phẩm phía trên màn hình.

  - **Mục 7 (`idx=6`) — Ý tưởng 6: Ứng dụng Thương mại điện tử (E-commerce App)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Số thứ tự: `6`
      - Tiêu đề: `E-commerce App`
      - Phụ đề: `Explore products, manage your cart, and shop with ease.`
      - Các mục icon từ trái sang phải: `[ 🏠 ]` (hình tròn trắng nổi, icon đen đặc) · `[ 🔍 ]` · `[ 🛍 ]` (nút tròn đen đặc trung tâm chứa giỏ hàng trắng) · `[ ⊞ Danh mục ]` · `[ ♡ Yêu thích ]`
      - Chân trang: `iconly.pro` · `Swipe for More →`
    - **Phân tích UI & Bài học thiết kế**:
      - Đưa **Giỏ hàng (`Shopping Bag`)** vào vị trí nút tròn đen đặc ở chính giữa thanh điều hướng để thúc đẩy hành vi thanh toán (`Checkout conversion`), phân biệt rõ với trạng thái đang xem `Home` được bao bởi hình tròn trắng đổ bóng nhẹ ở đầu bên trái.

  - **Mục 8 (`idx=7`) — Ý tưởng 7: Ứng dụng Xe điện thông minh (Electric Car App)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Số thứ tự: `7`
      - Tiêu đề: `Electric Car App`
      - Phụ đề: `Monitor your EV, manage charging, and stay connected on the go.`
      - Các mục icon từ trái sang phải: `[ 🏠 ]` (viên thuốc đen than với icon ngôi nhà màu xanh lục bảo neon) · `[ 🚗 Xe ]` · `[ ⛽⚡ Trạm sạc ]` · `[ 🔧 Bảo dưỡng ]` · `[ 🎖 Bảo hành/Trạng thái ]`
      - Chân trang: `iconly.pro` · `Swipe for More →`
    - **Phân tích UI & Bài học thiết kế**:
      - Sử dụng viên thuốc nền đen than (`dark charcoal pill`) kết hợp icon phát sáng màu **xanh lá năng lượng sạch (`EV Mint Green`)** để báo hiệu tab đang chọn, truyền tải trực tiếp ngôn ngữ thương hiệu xe điện công nghệ cao mà không cần thêm chữ rườm rà.

  - **Mục 9 (`idx=8`) — Ý tưởng 8: Ứng dụng Quản lý Năng lượng Gia đình (Home Energy App)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Số thứ tự: `8`
      - Tiêu đề: `Home Energy App`
      - Phụ đề: `Monitor energy usage and manage your home more efficiently.`
      - Các mục từ trái sang phải: `[ 🏢 Home ]` (pill xám nhạt) · `[ 🔌 Phích cắm ]` · `[ ⑂ Thiết bị/Mạch ]` · `[ ⚡ ]` (nút tròn vàng hổ phách nổi bật bên phải)
      - Chân trang: `iconly.pro` · `Swipe for More →`
    - **Phân tích UI & Bài học thiết kế**:
      - Kết hợp viên thuốc mở rộng nhãn chữ ở bên trái (`Home`) với nút hành động nhanh hình tròn màu **vàng điện năng (`Amber Yellow`)** chứa tia sét trắng ở ngoài cùng bên phải (vị trí ngón cái tay phải dễ bấm nhất) để bật chế độ tiết kiệm điện hoặc xem công suất tức thời.

  - **Mục 10 (`idx=9`) — Ý tưởng 9: Ứng dụng Giải trí Video ngắn (Short-Video Feed App)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Số thứ tự: `9`
      - Tiêu đề: `Short-Video Feed App`
      - Phụ đề: `Discover videos, follow creators, and explore trending content.`
      - Các mục icon trên thanh kính tối màu (nền tím–xanh đậm): `[ 🏠 ]` (pill đen đặc, icon trắng đặc) · `[ 🧭 Khám phá ]` · `[ + ]` (hình tròn trắng trung tâm có viền tán sắc xanh cyan – hồng đỏ đặc trưng Reels/Shorts) · `[ 💬 Hộp thư ]` · `[ 👤 Hồ sơ ]`
      - Chân trang: `iconly.pro` · `Swipe for More →`
    - **Phân tích UI & Bài học thiết kế**:
      - Hiện đại hóa thanh điều hướng Reels/Shorts truyền thống thành một **Floating Glass Dock** tối màu: giữ nguyên hiệu ứng lệch màu quang sai (`cyan/magenta chromatic edge`) tinh tế quanh nút quay video `+` trắng ở giữa giúp giữ trọn DNA thương hiệu trên giao diện đắm chìm toàn màn hình.

  - **Mục 11 (`idx=10` — mục minh họa cuối) — Ý tưởng 10: Ứng dụng Quản lý Dự án (Project Management App)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Số thứ tự: `10`
      - Tiêu đề: `Project Management App`
      - Phụ đề: `Organize tasks, track progress, and keep your team aligned.`
      - Các mục từ trái sang phải: `[ 🏠 ]` (icon viền mảnh xám) · `[ 📄 Projects ]` (viên thuốc đen than bo góc mềm chứa icon tài liệu trắng + chữ `Projects`) · `[ 🔍 ]` · `[ 👤 ]`
      - Chân trang: `iconly.pro` · `Swipe for More →`
    - **Phân tích UI & Bài học thiết kế**:
      - Minh họa rõ cơ chế chuyển động của **Dynamic Expanding Pill** khi người dùng chuyển sang tab thứ 2 (`Projects`): viên thuốc màu đen trượt sang vị trí số 2 và bung nhãn chữ `Projects` ra, trong khi tab `Home` thu gọn lại thành icon nét mảnh — vừa gọn gàng vừa khẳng định rõ ngữ cảnh làm việc hiện tại.

---

---

### [Chuyên đề 06.07] Search Tips in UI Design — 6 Nguyên Tắc Thiết Kế Trải Nghiệm Tìm Kiếm (Search UX) Đẳng Cấp Senior


- **Nội dung Quy chuẩn Chi tiết**:

  - **Mục 1 (`01 / 09` — Cover)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Tiêu đề lớn: `Your search looks junior` (chữ `search` màu tím pastel `#B9A6FF`)
      - Chân trang: `` · `01 / 09`
    - **Giải thích & Bài học UX/UI**: Tìm kiếm là luồng thể hiện rõ nhất ý định chủ động (high-intent) của người dùng; một thanh tìm kiếm "câm lặng" hoặc cứng nhắc sẽ đánh rơi chuyển đổi ngay lập tức.

  - **Mục 2 (`02 / 09` — Note 01: Hiển thị lịch sử tìm kiếm gần đây)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Nhãn: `NOTE 01`
      - Tiêu đề: `SHOW RECENT SEARCHES`
      - Cột trái `✕ JUNIOR`:
        - Thanh `[ Q | Search ]` `Cancel`, bên dưới là khoảng trắng trống rỗng hoàn toàn.
      - Cột phải `✓ SENIOR`:
        - Thanh `[ Q | Search ]` `Cancel`
        - Dòng tiêu đề mục: `Recent` (trái) · nút `Clear` (phải)
        - 5 dòng lịch sử kèm icon đồng hồ quay ngược:
          - `running shoes`
          - `air max 90`
          - `white sneakers`
          - `trail socks`
          - `rain jacket`
      - Chân trang: `` · `02 / 09`
    - **Giải thích & Bài học UX/UI (Phân tích Junior vs Senior)**:
      - **Lỗi Junior (`✕`)**: Khi người dùng vừa chạm vào ô Search (zero-query state), để màn hình trắng trơn bắt họ phải nhớ lại và gõ lại từng ký tự.
      - **Chuẩn Senior (`✓`)**: Áp dụng nguyên lý **Recognition Rather Than Recall** (Nhận diện thay vì Nhớ lại — Heuristic #6 của Nielsen): hiển thị ngay các từ khóa vừa tìm gần đây để chạm 1 lần là tìm lại được, đồng thời bắt buộc có nút `Clear` để bảo vệ quyền riêng tư của người dùng.

  - **Mục 3 (`03 / 09` — Note 02: Tự động gợi ý ngay khi đang gõ)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Nhãn: `NOTE 02`
      - Tiêu đề: `SUGGEST AS THEY TYPE`
      - Cột trái `✕ JUNIOR`:
        - Ô tìm kiếm đang gõ `[ Q run ]` `Cancel`
        - Dòng chữ tĩnh bên dưới: `Press Search to see results`
      - Cột phải `✓ SENIOR`:
        - Ô tìm kiếm đang gõ `[ Q run ]` `Cancel`
        - Danh sách 5 gợi ý tự động hoàn thành (autocomplete) kèm icon kính lúp, trong đó phần hậu tố gợi ý thêm được **in đậm (bold)** để dễ quét mắt:
          - `run`**`ning shoes`**
          - `run`**`ning shorts`**
          - `run`**`ning socks`**
          - `trail run`**`ning shoes`**
          - `run`**`ning jacket`**
      - Chân trang: `` · `03 / 09`
    - **Giải thích & Bài học UX/UI (Phân tích Junior vs Senior)**:
      - **Lỗi Junior (`✕`)**: Bắt người dùng gõ hết cả cụm từ dài trên bàn phím điện thoại rồi bấm Enter mới chịu truy vấn.
      - **Chuẩn Senior (`✓`)**: Cung cấp **Predictive Autocomplete** theo thời gian thực (cả tiền tố `running...` lẫn khớp giữa từ `trail running shoes`), đồng thời **in đậm phần văn bản được hệ thống gợi ý thêm** (typographic contrast in suggestions) giúp mắt người dùng phân biệt tức thì phần đã gõ và phần mở rộng.

  - **Mục 4 (`04 / 09` — Note 03: Tha thứ cho lỗi chính tả / Tự động sửa lỗi gõ nhầm)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Nhãn: `NOTE 03` (tương ứng mục `03 Forgive typos` ở Cheat Sheet)
      - Tiêu đề: `FORGIVE TYPOS`
      - Cột trái `✕ JUNIOR`:
        - Người dùng gõ sai chính tả từ khóa (`sneakres`) và hệ thống khớp chuỗi cứng nhắc dẫn đến không trả về sản phẩm nào.
      - Cột phải `✓ SENIOR`:
        - Ô tìm kiếm giữ nguyên chữ người dùng gõ `[ Q sneakres ]` `Cancel`
        - Thông báo thông minh tự động sửa lỗi: `Showing results for` **`sneakers`**
        - Đường dẫn dự phòng (escape hatch) gạch chân bên dưới: `Search instead for` <u>`sneakres`</u>
        - Hiển thị ngay lưới sản phẩm khớp đúng ý định: thẻ giày bên trái (`...ow`) và thẻ `Pace Runner` (`$120`).
      - Chân trang: `` · `04 / 09`
    - **Giải thích & Bài học UX/UI (Phân tích Junior vs Senior)**:
      - Trên bàn phím cảm ứng nhỏ, lỗi gõ nhầm trật tự chữ cái (`sneakres` thay vì `sneakers`) xảy ra liên tục. Hệ thống tìm kiếm tốt phải dùng **Fuzzy Matching / Typo Tolerance** để tự động hiển thị kết quả đúng ngay lập tức thay vì bắt người dùng sửa tay, nhưng vẫn kèm link `"Search instead for [từ gốc]"` phòng trường hợp người dùng thực sự muốn tìm một tên riêng đặc biệt.

  - **Mục 5 (`05 / 09` — Note 04: Không có kết quả? Hãy mở lối đi tiếp)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Nhãn: `NOTE 04`
      - Tiêu đề: `NO RESULTS? SHOW A WAY`
      - Cột trái `✕ JUNIOR`:
        - Ô tìm kiếm `[ Q late refund ]` `Cancel`
        - Thông báo cụt lủn: `No results found.`
      - Cột phải `✓ SENIOR`:
        - Ô tìm kiếm `[ Q late refund ]` `Cancel`
        - Thông báo rõ ngữ cảnh: `No articles match "late refund"`
        - Hướng dẫn hành động: `Try fewer words, or start from one of these:`
        - 3 lối tắt chủ đề liên quan (kèm icon tài liệu và dấu `>`):
          - `Refunds and returns` `>`
          - `Cancel an order` `>`
          - `Exchange a size` `>`
        - Nút hỗ trợ viền bo tròn ở cuối: `Contact Support`
      - Chân trang: `` · `05 / 09`
    - **Giải thích & Bài học UX/UI (Phân tích Junior vs Senior)**:
      - **Quy tắc Không Ngõ Cụt (Never Leave Dead-End Empty States)**: Màn hình `No results found.` trắng trơn là bức tường chặn đứng hành trình khách hàng. Chuẩn Senior luôn lặp lại rõ từ khóa không khớp (`"late refund"`), gợi ý cách sửa câu truy vấn (`Try fewer words`), đề xuất các danh mục gần nghĩa nhất (`Refunds and returns`) và cung cấp lối thoát gặp nhân viên hỗ trợ (`Contact Support`).

  - **Mục 6 (`06 / 09` — Note 05: Đặt bộ lọc sau khi tìm kiếm, không chặn trước)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Nhãn: `NOTE 05`
      - Tiêu đề: `FILTER AFTER THE SEARCH`
      - Cột trái `✕ JUNIOR`:
        - Bắt người dùng điền hàng loạt menu thả xuống (`dropdown v`) và bấm nút đen lọc phức tạp trước khi được nhìn thấy sản phẩm.
      - Cột phải `✓ SENIOR`:
        - Ô tìm kiếm `[ Q running shoes ]` `Cancel`
        - Hàng chip bộ lọc ngang gọn nhẹ nằm ngay dưới thanh search: `[ Filter ]` · `[ Size ]` · `[ Price ]`
        - Bộ đếm số lượng kết quả: `248 results`
        - Lưới sản phẩm hiển thị ngay bên dưới: `Pace Runner 2` (`$130`) · `Trail Grip` (`$145`).
      - Chân trang: `` · `06 / 09`
    - **Giải thích & Bài học UX/UI (Phân tích Junior vs Senior)**:
      - Người dùng chỉ biết mình cần thu hẹp bộ lọc (`Size`, `Price`) **sau khi** họ thấy quy mô tập kết quả (`248 results`). Đặt chip lọc tinh gọn ngay phía trên danh sách kết quả giúp thu hẹp dần (progressive refinement) mà không tạo rào cản nhập liệu ban đầu.

  - **Mục 7 (`07 / 09` — Note 06: Hiển thị rõ phạm vi đang tìm kiếm)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Nhãn: `NOTE 06`
      - Tiêu đề: `SHOW WHERE IT SEARCHES`
      - Cột trái `✕ JUNIOR`:
        - Ô tìm kiếm `[ Q logo files ]`
        - Số lượng: `3 results`
        - Danh sách tin nhắn:
          - `MC` `Maya Chen`: `Final logo files are in the brand folder`
          - `LP` `Leo Park`: `Can you export the logo files as SVG?`
          - `SA` `Sara Ali`: `Old logo files moved to Archive`
      - Cột phải `✓ SENIOR`:
        - Ô tìm kiếm gắn thẻ phạm vi rõ ràng: `[ Q [#design] logo files ]`
        - Dòng đếm nêu rõ phạm vi: `3 results in #design`
        - Cùng 3 kết quả tin nhắn (`Maya Chen`, `Leo Park`, `Sara Ali`)
        - Dòng hành động mở rộng phạm vi ở dưới cùng kèm icon quả địa cầu: `🌐 Search all of Acme instead`
      - Chân trang: `` · `07 / 09`
    - **Giải thích & Bài học UX/UI (Phân tích Junior vs Senior)**:
      - Trong các ứng dụng Workspace (như Slack, Notion, Jira, Linear), người dùng rất dễ tưởng tài liệu bị mất chỉ vì thanh tìm kiếm đang âm thầm lọc trong một kênh con (`#design`). Luôn hiển thị **Scoped Search Chip (`#design`)** ngay trong ô input, ghi rõ phạm vi ở tiêu đề kết quả (`3 results in #design`) và cung cấp nút 1 chạm để mở rộng ra toàn bộ không gian làm việc (`Search all of Acme instead`).

  - **Mục 8 (`08 / 09` — Bảng tóm tắt Cheat Sheet)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Nhãn: `CHEAT SHEET`
      - Tiêu đề: `Six fixes`
      - Danh sách 6 quy tắc:
        - `01` `Show recent searches`
        - `02` `Suggest as they type`
        - `03` `Forgive typos`
        - `04` `No results? Show a way`
        - `05` `Filter after the search`
        - `06` `Show where it searches`
      - Chân trang: `` · `08 / 09`

---

---

### [Chuyên đề 06.08] Carousel VS Grid in UX/UI Design — Khi Nào Dùng Carousel, Khi Nào Dùng Grid Trong Thiết Kế UX/UI?


- **Nội dung Quy chuẩn Chi tiết**:

  - **Mục 1 (`01 / 05` — Cover: `Carousel OR Grid?`)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Nửa trên (nền tím lavender `#9378FF`): Khối thẻ trắng lớn chữ đen in đậm `Carousel` đặt giữa 2 ảnh phòng bị cắt mép trái/phải + chỉ báo 5 chấm tròn `• ● • • •` + chữ `OR`
      - Nửa dưới (nền trắng `#FFFFFF`): Chữ `Grid?` + lưới 2 hàng x 4 cột gồm 8 ảnh căn hộ bo góc hiển thị trọn vẹn cùng lúc.
      - Footer: `` · `01 / 05`

  - **Mục 2 (`02 / 05` — `WHEN TO USE WHICH`)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Top header: `WHEN TO USE WHICH`
      - Khối 1 — `Carousel`:
        - Giao diện vuốt ngang hiển thị 2 thẻ đầy đủ và 1 thẻ lộ một phần (`peek` ở mép phải để báo hiệu cuộn ngang): `Casa Rio $118`, `Mira Loft $96`, `Jardim` (bị cắt mép phải).
      - Khối 2 — `Grid`:
        - Giao diện lưới 3 cột x 2 hàng hiển thị trọn vẹn 6 thẻ cùng lúc để đối chiếu giá trực tiếp:
          - Hàng 1: `Casa Rio $118` · `Mira Loft $96` · `Jardim $142`
          - Hàng 2: `Torre Flat $87` · `Casa Azul $105` · `Sol Studio $131`
      - Footer: `` · `02 / 05`
    - **Phân tích trực quan**:
      - Ở `Carousel`, ảnh lớn hơn và thu hút sự chú ý vào từng mục, nhưng người dùng không nhìn thấy giá `$142` của `Jardim` hay căn rẻ nhất `Torre Flat $87` nếu không vuốt. Ở `Grid`, kích thước ảnh thu gọn vừa phải nhưng toàn bộ 6 lựa chọn và mức giá (`$87`–`$142`) hiện ra trên cùng một mặt phẳng để quét và so sánh tức thì.

  - **Mục 3 (`03 / 05` — `CAROUSEL · WHEN: A carousel is right when...`)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Top header: `CAROUSEL · WHEN`
      - Tiêu đề: `A carousel is right when...`
      - 3 điều kiện sử dụng (mũi tên tím `→`):
        - `→ People look at one item at a time`
        - `→ There are only a few, five at most`
        - `→ Space is tight, like one row on a page`
      - UI Mockup minh họa: Khối `Best sellers` kèm link `See all` góc phải trên; hàng thẻ sản phẩm giày kích thước lớn `Cloud Runner $135` và thẻ thứ hai lộ mép phải `Daily Knit $98`.
      - Footer: `` · `03 / 05`
    - **Thông số kỹ thuật & Quy tắc UX**:
      - Chỉ dùng **Carousel** khi người dùng xem từng mục một, danh sách rất ngắn (**tối đa `5` mục — `five at most`**), hoặc diện tích dọc bị giới hạn chỉ cho phép 1 hàng ngang (ví dụ kệ `Best sellers` trên trang chủ, kèm nút thoát `See all` dẫn sang trang Grid đầy đủ, và bắt buộc để lộ một phần thẻ kế tiếp — *card peek* — để tạo affordance vuốt ngang).

  - **Mục 4 (`04 / 05` — `GRID · WHEN: A grid is right when...`)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Top header: `GRID · WHEN`
      - Tiêu đề: `A grid is right when...`
      - 3 điều kiện sử dụng (mũi tên tím `→`):
        - `→ People scan many items to pick one`
        - `→ Every item should show without a swipe`
        - `→ The items are the page, like search results`
      - UI Mockup minh họa: Trang danh mục `All plants` · `24 items` với lưới 3 cột x 2 hàng hiển thị rõ từng chậu cây và giá:
        - Hàng 1: `Pilea $24` · `Dracaena $32` · `Haworthia $18`
        - Hàng 2: `Maranta $28` · `Boxwood $26` · `Palm $22`
      - Footer: `` · `04 / 05`
    - **Giải thích & Bài học UX/UI (Tiếng Việt)**:
      - Dùng **Grid** khi người dùng cần quét mắt qua nhiều mục để so sánh và chọn ra 1 mục tốt nhất, khi mọi sản phẩm cần hiển thị công bằng mà không bắt người dùng phải vuốt ẩn (tránh hiện tượng *Carousel Blindness* — người dùng hiếm khi vuốt quá mục minh họa thứ 2–3), và khi chính danh sách đó là nội dung chính của trang (trang danh mục sản phẩm, trang kết quả tìm kiếm).

  - **Mục 5 (`05 / 05` — `THE RULE`)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Top header: `THE RULE`
      - Quy tắc ghi nhớ nhanh (nền tím nhạt `#EAE6FF`):
        - `One at a time?` → *`Carousel`*
        - `Many at once?` → *`Grid`*
      - Minh họa nhân vật hoạt hình cầm 2 chiếc móc áo so sánh hai bên.
      - Footer: `` · `05 / 05`

---

---

### [Chuyên đề 06.09] Pagination VS Infinite scroll in UI Design — Phân Trang (Pagination) Hay Cuộn Vô Tận (Infinite Scroll)?


- **Nội dung Quy chuẩn Chi tiết**:

  - **Mục 1 (`01 / 05` — Cover: `PAGINATION OR ∞ SCROLL?`)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Nửa trên (nền tím `#9378FF`): Khối thẻ trắng in chữ đậm `PAGINATION` kèm dãy nút phân trang `[<]` `[1]` (nền đen chữ trắng) `[2]` `[3]` `...` `[12]` `[>]` + chữ `OR`
      - Nửa dưới (nền trắng `#FFFFFF`): `∞ SCROLL?` kèm biểu tượng xoay tải thêm `Loading more`
      - Footer: `` · `01 / 05`

  - **Mục 2 (`02 / 05` — `WHEN TO USE WHICH`)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Top header: `WHEN TO USE WHICH`
      - Khối trên — `Pagination`: Hàng 3 ảnh sản phẩm giày thể thao + thanh số trang `< [1] 2 3 ... 12 >` (số `1` đóng khung viền đen bo góc).
      - Khối dưới — `Infinite scroll`: Hàng 3 ảnh sản phẩm giày thể thao + vòng xoay `↻ Loading more` bên dưới.
      - Footer: `` · `02 / 05`

  - **Mục 3 (`03 / 05` — `PAGINATION · WHEN: Pagination is right when...`)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Top header: `PAGINATION · WHEN`
      - Tiêu đề: `Pagination is right when...`
      - 3 điều kiện sử dụng (mũi tên tím `→`):
        - `→ They are looking for something specific`
        - `→ They compare items far apart`
        - `→ They need to find their place again`
      - UI Mockup minh họa: Danh sách sản phẩm thương mại điện tử có thông số chi tiết:
        - `Mesh Runner` · `★ 4.6 (312)` · `$89`
        - `Cloud Trainer` · `★ 4.4 (312)` · `$112`
        - Thanh phân trang ở đáy: `< [1] 2 3 ... 12 >`
      - Footer: `` · `03 / 05`
    - **Giải thích & Bài học UX/UI (Tiếng Việt)**:
      - Dùng **Pagination** cho các tác vụ hướng mục tiêu (Goal-oriented tasks) như tìm kiếm sản phẩm E-commerce, bảng dữ liệu SaaS/Admin, tài liệu tra cứu: nơi người dùng cần biết tổng quy mô kết quả (ví dụ `12` trang), cần đối chiếu các mục cách xa nhau, cần chạm được tới Footer của trang web, và cần **nhớ vị trí ("Mental Landmark" — ví dụ: "Đôi giày trắng lúc nãy nằm ở trang 3")** hoặc quay lại đúng chỗ cũ khi bấm nút Back trình duyệt.

  - **Mục 4 (`04 / 05` — `INFINITE SCROLL · WHEN: Infinite scroll is right when...`)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Top header: `INFINITE SCROLL · WHEN`
      - Tiêu đề: `Infinite scroll is right when...`
      - 3 điều kiện sử dụng (mũi tên tím `→`):
        - `→ They browse with no goal in mind`
        - `→ The items are all the same kind`
        - `→ A Next button would break the flow`
      - UI Mockup minh họa: Lưới ảnh khám phá cảm hứng 3 cột x 2 hàng (cây cảnh, bánh sừng bò, tô salad, đường chân trời thành phố, góc ghế đọc sách, ly cà phê đá) + dòng trạng thái `↻ Loading more` bên dưới.
      - Footer: `` · `04 / 05`
    - **Giải thích & Bài học UX/UI (Tiếng Việt)**:
      - Dùng **Infinite Scroll** cho trải nghiệm khám phá giải trí không có đích cụ thể (Discovery / Serendipitous browsing — như Pinterest, Reels/Shorts, Instagram, Unsplash), nơi mọi phần tử có cùng cấp độ đồng nhất và việc bắt người dùng dừng lại bấm nút `Next` sẽ làm đứt mạch lướt (flow state).

---

---

### [Chuyên đề 06.10] Modal VS Sheet in UI Design — Phân Biệt Khi Nào Dùng Modal Và Khi Nào Dùng Bottom Sheet

  - **Original Creator trên mẫu thiết kế**: ``

- **Nội dung Quy chuẩn Chi tiết**:

  - **Mục 1 (Cover — `01 / 05`)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Hộp thoại nổi phía trên: `Modal` kèm 2 nút `Cancel` (xám nhạt) và `Delete` (đỏ `#EF4444`)
      - Chữ nối ở giữa trên nền tím `#8B7CFF`: `OR`
      - Khung trượt từ đáy lên có thanh kéo ngang (grabber): `Sheet?`
      - Footer: `` · `01 / 05`
    - **Giải thích & Bài học UX/UI**: mục minh họa bìa trực quan hóa ngay hình thái vật lý của hai UI pattern thường bị dùng lẫn lộn nhất trên di động: hộp thoại chặn giữa màn hình (**Modal Dialog**) và ngăn kéo trượt từ cạnh dưới (**Bottom Sheet**).

  - **Mục 2 (`02 / 05` — WHEN TO USE WHICH: So sánh trực tiếp trên cùng ngữ cảnh màn hình)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Header: `WHEN TO USE WHICH`
      - Cột trái `Modal`: Màn hình điện thoại `9:41` · `Projects` (`Brand refresh / Updated 2h ago`, `Q3 campaign / 12 files`, `Pitch deck`) bị phủ lớp nền tối mờ, chính giữa hiện hộp thoại trắng: `Delete project?` / `This removes 24 files for everyone. You can't undo it.` / Nút `Cancel` và nút đỏ `Delete` · Bottom tab bar: `Home`, `Trips`, `Saved`, `Profile`.
      - Cột phải `Sheet`: Cùng màn hình `Projects` (`Brand refresh`, `Q3 campaign`, `Pitch deck / Shared with 4`, `Moodboard / Updated yesterday`, `Launch plan / 8 tasks left`), từ cạnh dưới trượt lên tấm Bottom Sheet trắng có thanh grabber xám ở đỉnh chứa 4 hành động: `Share`, `Duplicate`, `Move to...`, `Archive`.
      - Footer: `` · `02 / 05`
    - **Giải thích & Phân tích trực quan**: Đặt hai thành phần cạnh nhau trên cùng một ứng dụng quản lý dự án giúp thấy rõ sự khác biệt về mức độ gián đoạn (interruption level) và công thái học ngón tay cái (thumb ergonomics).

  - **Mục 3 (`03 / 05` — MODAL • WHEN: Khi nào dùng Modal là đúng chuẩn)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Header: `MODAL • WHEN`
      - Title: `A modal is right when...`
      - Mockup minh họa: `Delete project?` · `This removes 24 files for everyone. You can't undo it.` · Buttons: `Cancel` | `Delete`.
      - 3 tiêu chí quyết định:
        - `→ They must decide before going on.`
        - `→ The action can't be undone.`
        - `→ There are two choices at most.`
      - Footer: `` · `03 / 05`
    - **Giải thích & Bài học UX/UI**: Chỉ sử dụng **Modal** khi bạn chủ đích muốn **cắt ngang luồng thao tác** để buộc người dùng tập trung xác nhận một quyết định hệ trọng: hành động mang tính phá hủy không thể hoàn tác (destructive/irreversible action như xóa vĩnh viễn 24 tệp của cả nhóm), bắt buộc phải chọn dứt khoát trước khi đi tiếp, và chỉ có tối đa **2 lựa chọn nhị phân** (ví dụ `Cancel` vs `Delete`).

  - **Mục 4 (`04 / 05` — SHEET • WHEN: Khi nào dùng Sheet là đúng chuẩn)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Header: `SHEET • WHEN`
      - Title: `A sheet is right when...`
      - Mockup minh họa: Tấm Bottom Sheet trượt lên có thanh grabber ở đỉnh với danh sách chọn: `Share` · `Duplicate` · `Move to...` · `Archive`.
      - 3 tiêu chí quyết định:
        - `→ The options belong to this screen.`
        - `→ People can swipe it away to back out.`
        - `→ There are more than two choices.`
      - Footer: `` · `04 / 05`
    - **Giải thích & Bài học UX/UI**: Sử dụng **Bottom Sheet** cho các menu hành động phụ trợ hoặc bộ lọc thuộc về màn hình hiện tại, nơi có **nhiều hơn 2 lựa chọn** xếp dọc ngay tầm ngón tay cái, và người dùng có thể dễ dàng **vuốt trượt xuống (swipe down) hoặc chạm ra vùng nền ngoài** để đóng lại mà không bị ép buộc.

  - **Mục 5 (`05 / 05` — THE RULE: Quy tắc ghi nhớ cốt lõi)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Header: `THE RULE`
      - Công thức ghi nhớ 6 từ:
        - `Block it? Modal.`
        - `Browse it? Sheet.`
      - Footer: `` · `05 / 05`
    - **Giải thích & Bài học UX/UI**: Câu thần chú phân loại tức thì cho mọi Product Designer: **Cần chặn luồng để xác nhận rủi ro? Dùng Modal. Cần mở danh sách tùy chọn/nội dung để duyệt và chọn? Dùng Sheet.**

---

---

### [Chuyên đề 06.11] Dropdowns Vs Radio Buttons in UI Design — Khi Nào Dùng Dropdown, Khi Nào Dùng Radio Button? (Quy Tắc Con Số 5 & 6)

  - **Post ID**: `7707185353815346453`
  - **Âm nhạc**: `Black Chrome - Dustfoot Dan`

- **Nội dung Quy chuẩn Chi tiết**:

  - **Mục 1 (`01 / 05` — Cover / Trang bìa)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Khối trên (nền tím `#8E75FF`): `DROPDOWN ⌄` · Danh sách xổ xuống: `[🇫🇷] France`, `[🇺🇸] United States ✓` · `OR`
      - Khối dưới (nền trắng): `(•) RADIO?` · ` Or this one`
      - Footer: `` | `01 / 05`
    - **Giải thích**: Đặt câu hỏi kinh điển trong thiết kế Form & UI Patterns: Cùng là bài toán chọn **1 phương án duy nhất (Single-select)**, khi nào nên gom vào menu xổ xuống (`Dropdown`) và khi nào nên bày thẳng ra bằng nút chọn tròn (`Radio Buttons`)?

  - **Mục 2 (`02 / 05` — `WHEN TO USE WHICH`: So sánh trực diện trên cùng một bài toán)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Header: `WHEN TO USE WHICH` · Footer: `` | `02 / 05`
      - Khối **`Dropdown`**:
        - Nhãn: `Shipping method`
        - Ô chọn đóng: `Standard` — `Free ⌄`
      - Khối **`Radio`**:
        - Nhãn: `Shipping method`
        - 3 dòng hiển thị trực tiếp:
          - `(•) Standard` — `Free` *(đang chọn, tô nền xanh nhạt `#EEF6FF`)*
          - ` Express` — `$9.00`
          - ` Next day` — `$19.00`
    - **Phân tích trực quan**: Với chỉ 3 phương thức giao hàng, nếu nhét vào `Dropdown`, người mua chỉ thấy mỗi `Standard — Free` và hoàn toàn không biết cửa hàng có giao hỏa tốc ngày mai (`Next day — $19.00`) trừ khi chủ động bấm mở menu (tốn 2 cú nhấp thay vì 1 cú nhấp, đồng thời làm giảm doanh thu bán thêm gói giao nhanh!).

  - **Mục 3 (`03 / 05` — `DROPDOWN · WHEN`: 3 điều kiện chuẩn để dùng Dropdown)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Header: `DROPDOWN · WHEN` · Footer: `` | `03 / 05`
      - Tiêu đề: `A dropdown is right when...`
      - 3 gạch đầu dòng nguyên văn:
        - `→ There are six options or more`
        - `→ Most people keep the default`
        - `→ Space on the screen is tight`
      - Ví dụ minh họa UI (`Country or region`):
        - Ô đang mở (viền focus xanh `#1D70B8`): `[🇺🇸] United States ^`
        - Danh sách quốc gia kèm quốc kỳ:
          - `[🇨🇦] Canada`
          - `[🇫🇷] France`
          - `[🇩🇪] Germany`
          - `[🇯🇵] Japan`
          - `[🇬🇧] United Kingdom`
          - `[🇺🇸] United States ✓`
    - **Giải thích & Bài học UX/UI**: Chỉ nên dùng `Dropdown` khi: (1) Có **từ 6 lựa chọn trở lên** (ví dụ: chọn Quốc gia, Tỉnh/Thành, Năm sinh — nếu trải phẳng bằng Radio sẽ kéo dài cả trang màn hình); (2) Đa số người dùng giữ nguyên giá trị mặc định được hệ thống đoán sẵn (như tự nhận diện quốc gia qua IP); hoặc (3) Diện tích màn hình cực kỳ chật hẹp.

  - **Mục 4 (`04 / 05` — `RADIO · WHEN`: 3 điều kiện chuẩn để dùng Radio Buttons)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Header: `RADIO · WHEN` · Footer: `` | `04 / 05`
      - Tiêu đề: `Radio buttons are right when...`
      - 3 gạch đầu dòng nguyên văn:
        - `→ There are five options or fewer`
        - `→ Seeing them all helps them choose`
        - `→ They must pick exactly one`
      - Ví dụ minh họa UI (`Shipping method` nâng cấp kèm thời gian dự kiến):
        - `(•) Standard` / `5 to 7 days` — `Free` *(viền xanh `#1D70B8`, nền xanh nhạt `#F0F7FF`)*
        - ` Express` / `2 to 3 days` — `$9.00`
        - ` Next day` / `Arrives tomorrow` — `$19.00`
    - **Giải thích & Bài học UX/UI**: Hãy dùng `Radio Buttons` (hoặc thẻ Radio Card có viền như hình minh họa) khi có **từ 5 lựa chọn trở xuống**, người dùng bắt buộc chọn đúng 1 mục, và việc **nhìn thấy toàn bộ các phương án cùng lúc** (so sánh ngay tốc độ giao hàng `5 to 7 days` vs `2 to 3 days` vs `Arrives tomorrow` và mức chênh lệch giá `Free` / `$9.00` / `$19.00`) giúp họ ra quyết định tức thì chỉ với 1 lần chạm.

  - **Mục 5 (`05 / 05` — `THE RULE`: Quy tắc bỏ túi siêu tốc)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Header: `THE RULE` · Footer: `` | `05 / 05`
      - Công thức chốt hạ:
        - `Six or more?` → `Dropdown` *(Từ 6 lựa chọn trở lên? Dùng Dropdown)*
        - `Five or fewer?` → `Radio` *(Từ 5 lựa chọn trở xuống? Dùng Radio)*

---

---

### [Chuyên đề 06.12] When not to use dropdowns in UX/UI Design — Khi Nào KHÔNG Nên Dùng Dropdown Trong Thiết Kế UX/UI

  - **Post ID**: `7692858671746780437`

- **Nội dung Quy chuẩn Chi tiết**:

  - **Mục 1 (Cover — `idx=0`)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Banner trên đầu: `This Is Just A Small Part Of My Complete UX/UI Ebook` → nút `Link in my bio`
      - Tiêu đề chính: `When NOT To Use Dropdowns In UX` (`NOT To Use` tô màu xanh neon `#B8FF01`)
      - Minh họa UI: Menu dropdown đang mở với nhãn `Pick an option ^` và 3 lựa chọn font chữ: `Inter`, `Montserrat` (đang được trỏ chuột chọn, tô chữ tím nhạt), `Fira Sans`.
      - Chân trang: `Written By ` · `Swipe >`
    - **Giải thích & Bài học UX/UI**: Đặt vấn đề trực diện với chính component quen thuộc nhất trong biểu mẫu web/app: menu thả xuống (`Dropdown` / `Select`).

  - **Mục 2 (Intro — `idx=1`)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Banner trên đầu: `This Is Just A Small Part Of My Complete UX/UI Ebook` → `Link in my bio`
      - Nội dung chính:
        `Dropdowns are everywhere.`
        `And most of them... are unnecessary.`
        `Here’s when you should avoid them:`
      - Chân trang: `Written By ` · `Swipe >`
    - **Giải thích & Bài học UX/UI**: Dropdown che giấu các tùy chọn sau một cú nhấp chuột, đòi hỏi nhiều thao tác (nhấp mở → đọc quét → cuộn → nhấp chọn). Do đó, phần lớn dropdown hiện nay đều làm chậm người dùng một cách không cần thiết.

  - **Mục 3 (`idx=2`) — Trường hợp 1: Khi chỉ có lựa chọn nhị phân (Binary Choice)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Tiêu đề: `1. When You Have A Binary Choice` (`Binary Choice` tô màu xanh neon)
      - Phụ đề:
        `Dropdowns add friction for simple decisions.`
        `Use a toggle or checkbox instead.`
      - So sánh UI (`✕` vs `✓`):
        - Bên trái (`✕` đỏ): Thẻ `You want to receive notifications?` kèm ô dropdown hiển thị `Yes v`.
        - Bên phải (`✓` xanh lá): Thẻ `You want to receive notifications?` kèm nút gạt `Toggle Switch` đang bật màu xanh dương.
    - **Phân tích trực quan (`Don't` vs `Do`)**:
      - **Giao diện sai (`✕`)**: Bắt người dùng bấm mở dropdown chỉ để chọn `Yes` hoặc `No` (tốn 2 lần chạm và che khuất trạng thái đối lập).
      - **Giao diện đúng (`✓`)**: Dùng `Toggle Switch` (công tắc bật/tắt) hoặc `Checkbox` giúp quyết định có/không diễn ra ngay lập tức chỉ với **1 cú chạm duy nhất** và phản hồi trạng thái thị giác tức thời.

  - **Mục 4 (`idx=3` — Mục 2 trong chuỗi đánh số)**:

  - **Mục 5 (`idx=4`) — Trường hợp 3: Khi tự gõ phím nhanh hơn ngồi cuộn chọn**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Tiêu đề: `3. When It’s Easier To Type Than To Select` (`Easier To Type` tô màu xanh neon)
      - Phụ đề:
        `If users already know the answer, typing is faster. Don’t force them to scroll & search.`
      - So sánh UI (`✕` vs `✓`):
        - Bên trái (`✕` đỏ): Nhãn `Year of birth`, ô dropdown đang chọn `2000 v` mở ra danh sách dài có thanh cuộn dọc: `2002`, `2003`, `2004`, `2005`, `2006`.
        - Bên phải (`✓` xanh lá): Nhãn `Year of birth`, ô nhập văn bản (`Text/Number Input`) nơi người dùng gõ thẳng `1999|`.
    - **Phân tích trực quan (`Don't` vs `Do`)**:
      - **Giao diện sai (`✕`)**: Bắt người dùng sinh năm 1960–1999 phải cuộn qua hàng chục dòng năm sinh trong một khung dropdown chật hẹp dễ trượt tay.
      - **Giao diện đúng (`✓`)**: Khi người dùng đã thuộc lòng câu trả lời chính xác (như năm sinh `1999`), một ô input số cho phép gõ 4 phím trong chưa đầy 1 giây, loại bỏ hoàn toàn thao tác cuộn tìm kiếm.

  - **Mục 6 (`idx=5` — Mục 4 trong chuỗi đánh số)**:

  - **Mục 7 (`idx=6`) — Trường hợp 5: Khi các tùy chọn là khoảng giá trị (Ranges)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Tiêu đề: `5. When Options Are Ranges` (`Ranges` tô màu xanh neon)
      - Phụ đề:
        `Ranges are hard to explore in dropdowns.`
        `Use sliders or input fields.`
      - So sánh UI (`✕` vs `✓`):
        - Bên trái (`✕` đỏ): Khung `Adjust Price Range` chia làm 2 dropdown rời: `From` (`40£ v`) và `To` (`150£ v`).
        - Bên phải (`✓` xanh lá): Khung `Adjust Price Range` sử dụng thanh kéo hai đầu (`Dual-thumb Range Slider`) màu tím trực quan từ `40£` đến `80£`.
    - **Phân tích trực quan (`Don't` vs `Do`)**:
      - **Giao diện sai (`✕`)**: Tách khoảng giá thành 2 dropdown `From` và `To` khiến người dùng khó hình dung độ rộng khoảng giá, dễ chọn nhầm mức `From > To` và mất 4 lần nhấp chuột để tinh chỉnh.
      - **Giao diện đúng (`✓`)**: Dùng `Range Slider` (hoặc kết hợp ô nhập số) giúp người dùng kéo thả linh hoạt để thăm dò khoảng ngân sách (`40£` – `80£`) và cảm nhận trực quan vị trí tương đối trên toàn dải giá.

  - **Mục 8 (`idx=7` — mục minh họa cuối) — Trường hợp 6: Khi danh sách quá dài (Very Long List)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Tiêu đề: `6. When You Have A Very Long List` (`Long List` tô màu xanh neon)
      - Phụ đề:
        `Keep the dropdown, but improve it.`
        `Add search, autocomplete, or suggestions.`
      - So sánh UI (`✕` vs `✓`):
        - Bên trái (`✕` đỏ): Nhãn `Your Country`, ô dropdown `Choose a country v` liệt kê cứng theo bảng chữ cái từ đầu: `Afghanistan`, `Albania`, `Algeria`, `Andorra`, `Angola` kèm thanh cuộn rất dài.
        - Bên phải (`✓` xanh lá): Nhãn `Your Country`, ô combobox cho phép gõ `Tu` và lọc tức thì còn 2 gợi ý khớp: `Turkey`, `Tunisia` — kèm mũi tên đỏ vẽ tay ghi chú `Search + Auto complete`.
    - **Phân tích trực quan (`Don't` vs `Do`)**:
      - **Giao diện sai (`✕`)**: Danh sách hơn 195 quốc gia không có thanh tìm kiếm buộc người dùng ở `Vietnam` hoặc `United States` phải cuộn mỏi tay xuống tận cuối danh sách.
      - **Giao diện đúng (`✓`)**: Giữ cấu trúc dropdown nhưng nâng cấp thành **Searchable Combobox (`Search + Auto complete`)**: chỉ cần gõ 2 ký tự `Tu`, hệ thống lập tức lọc ra `Turkey` và `Tunisia`, rút ngắn thời gian thao tác từ 10 giây xuống còn 1–2 giây.

---

---

