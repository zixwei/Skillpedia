# Học Phần 11: Kỹ Thuật Figma Thực Chiến, Xây Dựng Design System & Xu Hướng Thiết Kế 2026

> [!NOTE]
> **Trọng tâm Học phần 11**: Kết hợp kiến trúc hệ thống với kỹ năng chế tác thị giác nâng cao: quy trình 5 bước xây dựng Design System bền vững bằng Design Tokens, tự động hóa Design System cùng Claude AI, nhận diện 5 phong cách UI kinh điển & các xu hướng UX/UI 2026 (Bento UI, Glassmorphism 2.0, Claymorphism, 3D Soft Realism, Neo-Brutalism, Editorial, Retrofuturism), kèm 5 bài hướng dẫn thực hành từng bước trong Figma (AI Glow Button, Seamless Linear Blur, Progressive Blur UI Card, Progressive Layer Blur Glow, 3D Glass Icon).

| Mã Chuyên Đề | Chủ Đề & Quy Chuẩn Thiết Kế |
|:---:|---|
| `11.01` | How to build a design system — Hướng dẫn 5 bước xây dựng Design System bền vững (Không bị vỡ sau 3 tháng) |
| `11.02` | How to build a UI design system with Claude — Quy trình 7 bước Xây dựng Design System tự động với Claude Design |
| `11.03` | 5 UI Design Styles you should know — 5 Phong Cách Thiết Kế UI Bạn Cần Biết |
| `11.04` | 2026 UX/UI Design trends — 6 Xu Hướng Thiết Kế UI/UX Năm 2026 Thực Sự Mang Lại Cảm Giác Mới Mẻ |
| `11.05` | Top UX/UI Trends in 2026 — 8 Xu Hướng Thiết Kế AI & UX/UI Đáng Chú Ý Nhất Năm 2026 |
| `11.06` | How to create this linear blur effect in Figma — Hướng Dẫn Tạo Hiệu Ứng Làm Mờ Chuyển Tiếp Mượt Mà (Seamless Linear Blur) Trong Figma |
| `11.07` | How to create this UI AI button style in Figma — Hướng dẫn từng bước tạo Nút bấm "Generate AI" phát sáng trong Figma |
| `11.08` | How to create blur effect in Figma: UI Cards — Cách tạo hiệu ứng làm mờ chuyển tiếp (Progressive Blur) cho thẻ UI trong Figma |
| `11.09` | How to design this blur effect in Figma — Cách thiết kế hiệu ứng Progressive Layer Blur phát sáng cực nghệ trong Figma chỉ với 3 bước |
| `11.10` | How to design this icon effect in Figma — Hướng Dẫn Thiết Kế Hiệu Ứng Icon Kính Phát Sáng 3D Trong Figma |

### [Chuyên đề 11.01] How to build a design system — Hướng dẫn 5 bước xây dựng Design System bền vững (Không bị vỡ sau 3 tháng)

  - **Post ID**: `7693425857020349717`
  - **Views**: `16K`
  - **Likes / Comments / Saves / Date**: `997–998` Likes · `2` Comments · `1,235–1,236` Saves · Ngày đăng: `10-6`

- **Nội dung Quy chuẩn Chi tiết**:

  - **Mục 1 (`01/08` — Cover / Trang bìa)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Header: `` | `01/08`
      - Figma comment bubble: `Vaani · just now`: `Is this a token or a hardcoded hex?`
      - Font card: `Aa` `Bricolage`
      - Figma frame tag: `Frame - Hero   717 × 242` + cursor `you`
      - Title: **`How to build a design system`** / *`that won't break in 3 months.`*
      - Subtitle: `A beginner-friendly guide in 5 steps`
      - Floating UI elements: Cursor `dev`, spacing redline `16` giữa 2 ô tím, swatch `Fill #FF5B23 100%`, component chip `◆ Button / Primary`, thanh công cụ Figma dưới đáy (`SWIPE TO START ->`).
    - **Giải thích**: Đặt vấn đề thực tế: rất nhiều Design System chết yểu chỉ sau 3 tháng vì designer vẽ hàng chục component rời rạc với mã màu gán cứng (`hardcoded hex`) thay vì xây móng Tokens và phối hợp cùng Developer ngay từ đầu.

  - **Mục 2 (`02/08` — `STEP 01 OF 05`: `Define your foundations`)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Header: `` | `02/08` · Badge: `● STEP 01 OF 05`
      - Heading: **`Define your`** *`foundations`*
      - Subtitle: `Decide the rules before you draw a single screen.`
      - 4 thẻ nền tảng (Foundations Bento Grid):
        1. **`Color`** (`primary + neutral`):
           - Dải màu cam Primary: `50` · `200` · `500` · `700` · `900`
           - Dải màu trung tính Neutral: `0` · `200` · `400` · `700` · `900`
        2. **`Type scale`** (`12 · 16 · 32 · 48`):
           - `Display` — `48`
           - `Heading` — `32`
           - `Body text` — `16`
           - `Caption` — `12`
        3. **`Spacing`** (`4pt grid`): Thang giá trị `4` · `8` · `12` · `16` · `24` · `32` · `48`
        4. **`Radius + elevation`** (`r / e`):
           - Bo góc (`Radius`): `4` · `8` · `16` · `full`
           - Độ nổi bóng đổ (`Elevation`): `sm` · `md` · `lg`
      - Dark Banner Callout: **`PRO TIP`** `Stick to a 4pt grid. If a number isn't divisible by 4, it doesn't ship.`
      - Footer: `NEXT · TOKENS ->` | `SAVE ✦`
    - **Giải thích & Thông số kỹ thuật**: Khóa chặt 4 trụ cột vật lý (Màu sắc theo thang `50–900`, Thang chữ gọn 4 bậc `12/16/32/48px`, Hệ lưới khoảng cách chia hết cho `4` từ `4px` đến `48px`, và Bo góc/Độ nổi) trước khi vẽ bất kỳ màn hình nào.

  - **Mục 3 (`03/08` — `STEP 02 OF 05`: `Turn values into tokens`)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Header: `` | `03/08` · Badge: `● STEP 02 OF 05`
      - Heading: **`Turn values into`** *`tokens`*
      - Subtitle: `A token is a name for a decision. Change it once, it updates everywhere.`
      - Sơ đồ kiến trúc 3 tầng Design Tokens (`references`):
        1. **`01 · PRIMITIVE` (`the raw value`)**: `orange/500` -> `#FF5B23`
           *(references)*
        2. **`02 · SEMANTIC` (`what it means`)**: `color/action/primary` -> `= orange/500`
           *(references)*
        3. **`03 · COMPONENT` (`where it lives`)**: `button/bg/default` -> `[ Get started ]`
      - 2 thẻ lợi ích thực tiễn:
        - **`Rebrand?`**: `Swap one primitive. Every button, link and badge follows.` (`[Cam] -> [Xanh] 1 change`)
        - **`Dark mode?`**: `Remap the semantic layer. Components never change.` (`Aa Light` | `Aa Dark`)
      - Dark Banner Callout: **`IN FIGMA`** `Variables -> 2 collections: Primitives, and Semantic with Light + Dark modes.`
      - Footer: `NEXT · COMPONENTS ->` | `SAVE ✦`
    - **Giải thích & Kiến trúc Figma Variables**: Thiết lập `Figma Variables` gồm 2 Collections cốt lõi: **Primitives** lưu trữ mã giá trị thô (`orange/500 = #FF5B23`), và **Semantic** ánh xạ ý nghĩa sử dụng (`color/action/primary`) chia 2 cột Mode (`Light` + `Dark`). Nhờ đó khi đổi nhận diện thương hiệu chỉ cần sửa 1 biến Primitive, còn khi bật Dark Mode chỉ cần đổi ánh xạ ở tầng Semantic mà không phải chạm vào từng Component.

  - **Mục 4 (`04/08` — `STEP 03 OF 05`: `Build your core components`)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Header: `` | `04/08` · Badge: `● STEP 03 OF 05`
      - Heading: **`Build your`** *`core`* **`components`**
      - Subtitle: `Start with the 5 you use on every screen. Not 50.`
      - 5 Core Component pills: `● Button` · `● Input` · `● Card` · `● Avatar` · `● Navigation`
      - Sơ đồ giải phẫu `Button / Primary / MD` (`[ Get started -> ]`):
        - Redlines: `height 48` · `padding 24` · `radius 12` · `gap 8 · icon 22`
        - Token bindings: `[bg ->] color/action/primary` · `text -> color/text/on-action` · `radius -> radius/md` · `[font ->] body/semibold`
      - Preview phụ bên dưới: Ô Input (`...tudio.com`) và `Card` (`Weekly report` / `Updated 2h ago`)
      - Dark Banner Callout: **`RULE`** `Auto layout + tokens only. Zero raw hex values inside a component.`
      - Footer: `NEXT · VARIANTS ->` | `SAVE ✦`
    - **Thông số kỹ thuật Component chuẩn**:
      - Đừng tham dựng 50 component ngay ngày đầu; chỉ cần làm thật chuẩn **5 thành phần cốt lõi xuất hiện trên mọi màn hình**: `Button`, `Input`, `Card`, `Avatar`, `Navigation`.
      - Thông số mẫu cho `Button / Primary / MD`: Chiều cao `48px`, đệm ngang `padding 24px`, bo góc `radius 12px` (`radius/md`), khoảng cách chữ–icon `gap 8px`, kích thước icon `22px` (hoặc `20px`/`16px` tùy bộ), gắn 100% bằng Auto Layout và Semantic Tokens (không chứa bất kỳ mã `#HEX` thô nào).

  - **Mục 5 (`05/08` — `STEP 04 OF 05`: `Add variants & states`)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Header: `` | `05/08` · Badge: `● STEP 04 OF 05`
      - Heading: **`Add`** *`variants`* **`& states`**
      - Subtitle: `One component. Every situation it will ever live in.`
      - Ma trận `Button` (`3 Types × 5 States`):
        - Hàng: `Primary` · `Secondary` · `Ghost`
        - Cột: `Default` · `Hover` · `Pressed` · `Focus` (viền xanh `2px` bao ngoài) · `Disabled`
      - Thẻ `Input`:
        - `Default`: `you@studio.com` (placeholder xám, viền nhạt)
        - `Focus`: `you@studio.co|` (chữ đậm có con trỏ gõ, viền xanh dương)
        - `Error`: `you@studio` (viền đỏ + dòng báo lỗi đỏ bên dưới `Enter a valid email`)
      - Thẻ `Sizes` (`sm · md · lg`): `Button SM` · `Button MD` · `Button LG`
      - Dark Banner Callout: **`NAMING`** `Button · Type=Primary · Size=MD · State=Hover`
      - Footer: `NEXT · DOCUMENTATION ->` | `SAVE ✦`
    - **Giải thích & Quy chuẩn đặt tên Props trong Figma**: Gom toàn bộ kiểu dáng (`Type`), kích thước (`Size`) và trạng thái tương tác (`State`) vào một **Component Set** duy nhất với cú pháp thuộc tính chuẩn `Type=Primary, Size=MD, State=Hover` để khớp trực tiếp với React/Vue/SwiftUI props của lập trình viên.

  - **Mục 6 (`06/08` — `STEP 05 OF 05`: `Document everything`)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Header: `` | `06/08` · Badge: `● STEP 05 OF 05`
      - Heading: **`Document`** *`everything`*
      - Subtitle: `Docs turn your file into a shared language.`
      - Mẫu thẻ tài liệu chuẩn cho **`Button`** (`v1.2 · stable` · `owner · @design-team`):
        - `WHEN TO USE`: `For the main action on a screen. One primary button per view.`
        - Khung xanh `✓ Do`: `[ Cancel ]` `[ Save ]` — `One primary, one secondary.`
        - Khung đỏ `✕ Don't`: `[ Save ]` `[ Publish ]` (cả 2 đều màu cam Primary) — `Two primaries fight for attention.`
        - `PROPERTIES`:
          - `Type`: `primary` · `secondary` · `ghost`
          - `Size`: `sm` · `md` · `lg`
          - `State`: `default` · `hover` · `pressed` · `focus` · `disabled`
        - `ACCESSIBILITY`:
          - `✓ Contrast >= 4.5:1`
          - `✓ Focus ring 2px`
          - `✓ Tap target >= 44px`
      - Dark Banner Callout: **`START SMALL`** `One page per component: when to use, do/don't, props, accessibility. That's it.`
      - Footer: `BONUS · MISTAKES ->` | `SAVE ✦`
    - **Giải thích & Tiêu chuẩn tài liệu hóa**: Mỗi component chỉ cần 1 trang tài liệu cô đọng gồm 4 mục bắt buộc: **Khi nào dùng (`When to use`)**, **Nên & Không nên (`Do / Don't`)**, **Bảng thuộc tính (`Props`)**, và **Chuẩn trợ năng (`Contrast >= 4.5:1`, `Focus ring 2px`, `Tap target >= 44px`)** kèm phiên bản (`v1.2`) và người chịu trách nhiệm (`owner`).

  - **Mục 7 (`07/08` — `BONUS`: `5 mistakes that kill design systems`)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Header: `` | `07/08` · Badge: `● BONUS`
      - Heading: **`5 mistakes that`** *`kill`* **`design systems`**
      - Subtitle: `Seen in almost every file. Skip these and you are ahead of most teams.`
      - Danh sách đầy đủ 5 sai lầm chí mạng và cách khắc phục:
        - **`01`** `✕ Building 40 components on day one`
          `-> Lock foundations and tokens first, then ship 5 core parts.`
        - **`02`** `✕ Hardcoding hex values`
          `-> Every color, space and radius comes from a token.`
        - **`03`** `✕ Naming by looks: "blue-button"`
          `-> Name by purpose: button/primary. Colors change, purpose doesn't.`
        - **`04`** `✕ No owner, no changelog`
          `-> One owner, versioned releases, written release notes.`
        - **`05`** `✕ Designing without developers`
          `-> Match token names to code from day one.`
      - Dark Banner Callout: **`REMEMBER`** `A design system is a product. It needs an owner, a roadmap and real users.`
      - Footer: `NEXT · YOUR CHECKLIST ->` | `SAVE ✦`
    - **Giải thích**: Nhấn mạnh tư duy quản trị sản phẩm: Design System không phải là một file Figma tĩnh làm một lần rồi bỏ, mà là một sản phẩm nội bộ sống động cần người sở hữu (`owner`), quản lý phiên bản (`changelog`) và đồng bộ tên token 1:1 với codebase của đội ngũ kỹ sư.

  - **Mục 8 (`08/08` — `CHEAT SHEET`: `Your design system checklist` — mục minh họa cuối)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Header: `` | `08/08` · Badge: `● CHEAT SHEET`
      - Heading: **`Your design system`** *`checklist`*
      - Subtitle: `Screenshot this. Tick one box a day.`
      - 8 hạng mục kiểm tra theo từng bước:
        1. `☑ Color ramp + neutrals` — `STEP 01`
        2. `☑ Type scale, 4 to 6 sizes` — `STEP 01`
        3. `☑ 4pt spacing, radius, elevation` — `STEP 01`
        4. `☐ Primitive + semantic tokens` — `STEP 02`
        5. `☐ Light + dark modes` — `STEP 02`
        6. `☐ 5 core components` — `STEP 03`
        7. `☐ Variants, states and sizes` — `STEP 04`
        8. `☐ Docs, owner, changelog` — `STEP 05`
      - CTA cuối bài:
        - `Which step do you usually skip?` / *`Tell me in the comments.`*
        - Footer: `MORE UI DESIGN, EVERY WEEK`
    - **Giải thích**: Bảng checklist hành động 8 bước giúp bất kỳ cá nhân hay đội nhóm sản phẩm nào cũng có thể tự kiểm toán và xây dựng Design System bài bản chỉ trong hơn 1 tuần (mỗi ngày hoàn thành 1 hạng mục).

---

---

### [Chuyên đề 11.02] How to build a UI design system with Claude — Quy trình 7 bước Xây dựng Design System tự động với Claude Design


#### Nội dung Quy chuẩn Chi tiết

- **Mục 1 (Tổng quan chuyên đề)**:
  - **Quy tắc & Nhãn chuẩn (English Spec)**:
    - Title: `How to set up a` / `Design System` / `in Claude`
    - Diagram cards:
      - `Colors` · `80 STYLES`
      - `Components` · `AUTO-LAYOUT` · `Primary` | `Secondary` | `Ghost`
      - `Typography` · `20 STYLES` · `Aa` `Aa` `Aa`
    - Footer: `Alex AI` `` | `Swipe to see more →`
  - **Giải thích & Bài học UX/UI**: Tổng quan kiến trúc một Design System hoàn chỉnh được khởi tạo trong Claude Design, bao gồm 3 trụ cột cốt lõi: **Colors** (`80 styles` gồm dải màu thương hiệu cam đất & thang xám trung tính), **Typography** (`20 styles` phân cấp rõ ràng), và **Components** (`Auto-layout` với các biến thể nút `Primary`, `Secondary`, `Ghost`).

- **Mục 2 (`STEP 01` — `2/9 →`)**:
  - **Quy tắc & Nhãn chuẩn (English Spec)**:
    - Badge: `STEP 01`
    - Heading: `START WITH YOUR ORGANIZATION`
    - Breadcrumb flow: `Open claude.ai/design → Click your org name (bottom-left) → Select or create one`
    - App UI (`Claude Design` `BETA`):
      - Sidebar: `+ New chat` · `Projects` · `Design`
      - Org Switcher Popover: `Search organizations` · `A` `AlexAI Empire` (`Your design org` `✓`) · `P` `Personal` (`4 projects`) · `+ Create an organization`
      - Main Canvas: `Start your design system` — `Bring your brand materials and Claude organizes them into a reusable system.`
      - 3 Action Cards: `Upload files` · `Add a link` (`Site or repo`) · `Paste` (`Text or tokens`)
    - Footer: `Alex AI` `` | `2/9 →`
  - **Giải thích & Bài học UX/UI**: Truy cập công cụ `claude.ai/design`, chọn đúng không gian làm việc của tổ chức (Organization) ở góc dưới bên trái trước khi khởi tạo để Design System sau khi xuất bản có thể dùng chung xuyên suốt mọi dự án của nhóm thay vì chỉ nằm trong tài khoản cá nhân.

- **Mục 3 (`STEP 02` — `3/9 →`)**:
  - **Quy tắc & Nhãn chuẩn (English Spec)**:
    - Badge: `STEP 02`
    - Heading: `ADD YOUR DESIGN REFERENCES`
    - Breadcrumb flow: `Brand guidelines → Screenshots → Colors → Fonts → Logos → Code`
    - Top cards:
      - `Brand guidelines` (`PDF` — `Brand Guidelines`)
      - `UI screenshots` (`8 files`)
      - `Color palette` (`1 file`)
    - Center dropzone: `Add design sources` — `Claude analyzes them and drafts your design system.`
      - Buttons: `Upload files` | `Add a link` | `Paste content` | `Link a repo`
    - Bottom cards:
      - `Logo files` (`3 files` — biểu tượng sao 4 cánh bản sáng & tối)
      - `Typography` (`Font files` — `Aa` `Inter Tight` / `Inter`)
      - `Codebase` (`GitHub repo` — `components/button.tsx`)
    - Footer: `Alex AI` `` | `3/9 →`
  - **Giải thích & Bài học UX/UI**: Nạp đa dạng 6 loại nguồn tham chiếu đầu vào cho AI để hệ thống trích xuất chính xác ngôn ngữ thương hiệu thay vì sinh giao diện chung chung: (1) File PDF Brand Guidelines, (2) Ảnh chụp màn hình UI hiện có (`8 files`), (3) Bảng màu (`Color palette`), (4) File font chữ (`Inter Tight`, `Inter`), (5) Bộ file Logo sáng/tối, và (6) Liên kết trực tiếp kho mã nguồn GitHub (`components/button.tsx`).

- **Mục 4 (`STEP 03` — `4/9 →`)**:
  - **Quy tắc & Nhãn chuẩn (English Spec)**:
    - Badge: `STEP 03`
    - Heading: `LET CLAUDE BUILD THE SYSTEM`
    - Breadcrumb flow: `Claude reads your references → Extracts styles → Drafts colors, type, components and layouts`
    - Column `1 Source materials` (`Your uploaded assets`):
      - `Brand guidelines` (`PDF`)
      - `Screenshots` (`8 files`)
      - `Logo files` (`3 files`)
      - `Color refs` (`1 file`)
      - `Component repo` (`GitHub`)
    - Column `2 Claude analyzes` (`Reviews and structures`):
      - `Reading brand materials` — `Values, voice, visual direction`
      - `Spotting visual patterns` — `Color use, type, component styles`
      - `Mapping design tokens` — `Semantic tokens from assets`
      - `Organizing components` — `Buttons, cards, nav, inputs`
      - `Building layout patterns` — `Spacing, grids, page structures`
    - Column `3 Your system` (`Reusable UI kit`):
      - `Color tokens` · `Typography` (`Aa` | `Aa`) · `Buttons` (`Primary` | `Ghost`)
    - Footer: `Alex AI` `` | `4/9 →`
  - **Giải thích & Bài học UX/UI**: Claude tiến hành phân tích tự động qua 5 tầng: đọc định hướng thị giác & giọng điệu thương hiệu -> nhận diện quy luật màu/chữ/component -> ánh xạ thành **Semantic Design Tokens** -> gom nhóm các thành phần (`Buttons, cards, nav, inputs`) -> xây dựng mẫu bố cục (`Spacing, grids, page structures`) thành một bộ Reusable UI Kit hoàn chỉnh.

- **Mục 5 (`STEP 04` — `5/9 →`)**:
  - **Quy tắc & Nhãn chuẩn (English Spec)**:
    - Badge: `STEP 04`
    - Heading: `REVIEW WHAT CLAUDE CREATED`
    - Breadcrumb flow: `Check colors → Typography → Components → Layouts → Fix anything off-brand`
    - Card 1 — `Colors` (`✓ Looks good`):
      - Brand scale: `#CF4F1F`, `#EA6A2E`, `#F5AE88`, `#FDEDE3`
      - Neutral scale: Chuẩn hệ thống, `#6B6B6B`, `#C9C6C0`, `#F6F5F2`
      - Semantic scale: `#2E7D32`, `#F59E0B`, `#DC2626`, `#2563EB`
    - Card 2 — `Typography` (`✓ Looks good`):
      - Font preview: `Aa` · `Inter Tight` · `Display`
      - Type scale:
        - `H1` · `Bold` · `60`
        - `H2` · `Bold` · `48`
        - `H3` · `Semibold` · `32`
        - `Body` · `Regular` · `16`
        - `Caption` · `Regular` · `14`
    - Card 3 — `Components` (`⚠ 1 issue`):
      - Buttons: `Primary` · `Secondary` · `Ghost`
      - Inputs: `Default` (`Type here`) · `Error state` (`Type here`)
      - Issue alert: `⚠ Ghost button contrast is too low`
    - Card 4 — `Layouts` (`⚠ Check`):
      - `Dashboard` · `List view` · `Detail page` · `Form layout`
    - Footer: `Alex AI` `` | `5/9 →`
  - **Thông số kỹ thuật & Công thức**:
    - **Bảng mã màu HEX chuẩn trong ví dụ**:
      - Dải màu chính (Brand Accent — Cam đất): `#CF4F1F` (đậm), `#EA6A2E` (chủ đạo), `#F5AE88` (nhạt), `#FDEDE3` (nền tint).
      - Dải màu trung tính (Neutrals): Chuẩn hệ thống (đen chữ chính), `#6B6B6B` (xám chữ phụ), `#C9C6C0` (xám viền), `#F6F5F2` (trắng ngà nền bề mặt).
      - Dải màu ngữ nghĩa (Semantic Status): `#2E7D32` (Success Green), `#F59E0B` (Warning Amber), `#DC2626` (Error Red), `#2563EB` (Info Blue).
    - **Thang chữ (Typography Scale — Font `Inter Tight`)**:
      - `H1`: `Bold` — `60px`
      - `H2`: `Bold` — `48px`
      - `H3`: `Semibold` — `32px`
      - `Body`: `Regular` — `16px`
      - `Caption`: `Regular` — `14px`
  - **Giải thích & Bài học UX/UI**: Không bao giờ chấp nhận mù quáng kết quả đầu ra của AI. Designer phải rà soát thủ công cả 4 mảng (`Colors`, `Typography`, `Components`, `Layouts`), đặc biệt kiểm tra độ tương phản trợ năng (ví dụ phát hiện lỗi `Ghost button contrast is too low` ở nút phụ và trạng thái `Error state` của ô nhập liệu) để chỉnh sửa kịp thời trước khi phát hành.

- **Mục 6 (`STEP 05` — `6/9 →`)**:
  - **Quy tắc & Nhãn chuẩn (English Spec)**:
    - Badge: `STEP 05`
    - Heading: `TEST IT ON A REAL PROJECT`
    - Breadcrumb flow: `Create a test project → Generate a landing page or dashboard → See if it matches your brand`
    - Preview 1 (`✓ Using design system`): `✦ Brand` · `Build a smarter workflow` · `Get started` — `Landing page` (`Hero + CTA`)
    - Preview 2 (`✓ Using design system`): `✦ Brand` · `Overview` · `248` | `12.8k` | `1,240` | `4.8%` — `Dashboard` (`KPIs + chart`)
    - Preview 3 (`✓ Using design system`): `✦ Brand` · `Prompt Pack` · `[PRICE]` · `Add to cart` — `Product page` (`E-commerce`)
    - Bottom verification bar: `Design system check` (`✓ All good`):
      - `✓ Colors` (`Brand + semantic`)
      - `✓ Type` (`Right fonts`)
      - `✓ Components` (`Reused`)
      - `✓ Spacing` (`On grid`)
    - Footer: `Alex AI` `` | `6/9 →`
  - **Giải thích & Bài học UX/UI**: Kiểm thử tính ứng dụng thực tế (stress-test) bằng cách tạo một dự án thử nghiệm sinh ra 3 loại màn hình khác hẳn nhau: **Landing page** (thiên về marketing & CTA), **Dashboard** (mật độ dữ liệu cao với KPI & biểu đồ), và **Product page** (thương mại điện tử). Đảm bảo cả 4 tiêu chí `Colors`, `Type`, `Components`, `Spacing` đều nhất quán trên lưới (on grid).

- **Mục 7 (`STEP 06` — `7/9 →`)**:
  - **Quy tắc & Nhãn chuẩn (English Spec)**:
    - Badge: `STEP 06`
    - Heading: `PUBLISH THE SYSTEM`
    - Breadcrumb flow: `Review the final system → Switch Published on → Every new project uses it`
    - Top left card: `AlexAI Design System` — `Colors, type, components and layout patterns`
    - Top right card: `✓ Published` (Toggle ON) — `New projects in your organization now use this system instead of the default.`
    - 4 Connected Project Cards (`Using your system`):
      - `Website`: `Grow with AI` · `Get started`
      - `Dashboard`: `12.4k` · `248`
      - `Store`: `Course bundle` · `Add to cart`
      - `Mobile app`: `Good morning` · `Projects`
    - Footer: `Alex AI` `` | `7/9 →`
  - **Giải thích & Bài học UX/UI**: Sau khi kiểm duyệt hoàn tất, bật công tắc **Published** để biến Design System thành nguồn chuẩn duy nhất (Single Source of Truth) mặc định cho toàn bộ tổ chức trên mọi nền tảng (`Website`, `Dashboard`, `Store`, `Mobile app`), thay thế hoàn toàn giao diện mặc định của AI.

- **Mục 8 (`STEP 07` — `8/9 →`)**:
  - **Quy tắc & Nhãn chuẩn (English Spec)**:
    - Badge: `STEP 07`
    - Heading: `REMIX AND KEEP IMPROVING`
    - Subtitle: `Update the system as your brand evolves`
    - Navigation trail: `Org settings › Open › Remix › Describe changes`
    - System update preview (`✦ AlexAI Design System` · `✓ Published`):
      - `Accent` (đổi token màu cam đậm sang cam ánh vàng ấm hơn)
      - `New: pill button` (`Get the guide` — nút bo tròn hoàn toàn dạng viên thuốc)
    - Chat prompt interaction:
      - User prompt: `Make the accent a bit warmer and add a pill-shaped button for CTAs.`
      - Claude reply: `Done. I updated the accent token and added a pill variant to Buttons. Every new project picks this up.`
      - Input placeholder: `Describe a change...`
    - Footer: `Alex AI` `` | `8/9 →`
  - **Giải thích & Bài học UX/UI**: Design System là một sản phẩm sống (living system). Khi thương hiệu thay đổi, truy cập `Org settings › Open › Remix › Describe changes` và mô tả bằng ngôn ngữ tự nhiên (ví dụ làm ấm token màu nhấn `Accent` và thêm biến thể nút `pill-shaped button`) để cập nhật đồng loạt cho mọi dự án mới.

---

---

### [Chuyên đề 11.03] 5 UI Design Styles you should know — 5 Phong Cách Thiết Kế UI Bạn Cần Biết

  - **Post ID**: `7692606562459798805`

- **Nội dung Quy chuẩn Chi tiết**:

  - **Mục 1 (`[1/7]` — Cover / Trang bìa)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Biểu tượng thư mục màu xanh coban đậm có in số `5` bên trong.
      - Tiêu đề chính: `UI Design Styles You Should Know` (`UI Design` in đậm trên nền trắng, toàn bộ chữ màu xanh coban `#001AFF`)
      - Chân trang: `` · `[1/7]`

  - **Mục 2 (`[2/7]`) — Phong cách 1: Glassmorphism (Hiệu ứng kính mờ)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Tiêu đề: `Glassmorphism`
      - Văn bản bên trong 3 mẫu UI minh họa:
        - Mẫu 1 (Smart Home / Apple visionOS dashboard): `64°`, `1.5 kWh`, `48.2%`, `68°F`
        - Mẫu 2 (Floating Account Menu trên nền phong cảnh mờ): `4,780 Credits`, `Profile`, `Settings`, `Billing`, `Sign Out`
        - Mẫu 3 (Analytics Hero Dashboard trên nền chân dung cam rực): `Optimize Your Metrics` · nút `Start Now` · các chỉ số `76k`, `1.5m`, `$3,6k`, `47`, `Latest Sales $ 586`
      - Chân trang: `` · `[2/7]`
    - **Đặc trưng kỹ thuật & Bài học UX/UI**:
      - **Đặc điểm nhận diện**: Sử dụng các lớp bề mặt bán trong suốt (`semi-transparent fill`, opacity trắng/đen khoảng `10%–25%`) kết hợp **Background Blur** (`backdrop-filter: blur`), đường viền mảnh `1px` sáng nhẹ mô phỏng cạnh kính bắt sáng và nền phía sau giàu màu sắc hoặc ảnh chụp để tôn lên độ xuyên thấu chiều sâu không gian (đặc trưng trên Apple visionOS, macOS, iOS Control Center).
      - **Lưu ý thực tế**: Phải kiểm soát độ mờ nền đủ mạnh để đảm bảo độ tương phản chữ (WCAG) không bị chìm vào chi tiết ảnh bên dưới.

  - **Mục 3 (`[3/7]`) — Phong cách 2: Neumorphism (Tân mô phỏng vật lý / Soft UI)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Tiêu đề: `Neumorphism`
      - Văn bản bên trong 3 mẫu UI minh họa:
        - Mẫu 1 (UI Kit nền xám sáng): các trạng thái nút `PRESSED`, `DISABLED`, `ITEM 1 >`, `ITEM 2 >`, `MENU 1`, `MENU 2`, `MENU 3`, `TOOL TIP`, thẻ hồ sơ `Jonathan Doe`
        - Mẫu 2 (Bảng điều khiển núm xoay & thanh trượt âm thanh nổi khối mềm mại có điểm nhấn đỏ cam)
        - Mẫu 3 (Dark Neumorphism — Lịch chọn ngày & số lượng hành khách): Lịch đánh dấu cam phát sáng từ ngày `6` đến `10`, bộ chọn độ tuổi `0-5`, `5-15`, `15-25`, `25-45`, `> 45`, cùng bộ đếm `Adults (2)`, `Kids (1)` với nút `-` / `+` dập nổi.
      - Chân trang: `` · `[3/7]`
    - **Đặc trưng kỹ thuật & Bài học UX/UI**:
      - **Đặc điểm nhận diện**: Các phần tử UI dường như được đúc nổi (`extruded`) hoặc dập lõm (`inset`) trực tiếp từ chính bề mặt nền đồng màu bằng cách phối hợp **kép 2 lớp bóng đổ (`Dual Drop/Inner Shadows`)**: một bóng sáng ở góc trên-trái và một bóng tối ở góc dưới-phải.
      - **Lưu ý thực tế**: Vì phần tử và nền dùng chung mã màu nên độ tương phản biên rất thấp — chỉ phù hợp làm công tắc, núm vặn âm thanh, ứng dụng điều khiển thiết bị thông minh và cần bổ sung màu nhấn rực (như xanh dương hoặc cam phát sáng) cho trạng thái `Active/Selected` để đảm bảo khả năng tiếp cận.

  - **Mục 4 (`[4/7]`) — Phong cách 3: Neobrutalism (Tân thô mộc kỹ thuật số)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Tiêu đề: `Neobrutalism`
      - Văn bản bên trong 3 mẫu UI minh họa:
        - Mẫu 1 (Giao diện cửa sổ hệ điều hành cổ điển màu lục lam – tím hồng): các cửa sổ thư mục vàng, trình phát video caro, thanh `LOADING`, ô `TEXT HERE`
        - Mẫu 2 (3 màn hình mobile rực rỡ trên nền tím): màu vàng chanh, hồng san hô, xanh lá mạ với viền đen dày
        - Mẫu 3 (Landing Page sách thiết kế): Tiêu đề lớn `Design loud. Ship bold.` · nút vàng `Pre-order the book →` · các chỉ số `47K`, `4.9`, `64` · bìa sách màu vàng rực `Brutal Pages` kèm các thẻ nổi `312`, `INSIDE THE BOOK`, `Oct 12`
      - Chân trang: `` · `[4/7]`
    - **Đặc trưng kỹ thuật & Bài học UX/UI**:
      - **Đặc điểm nhận diện**: Phá vỡ sự bóng bẩy truyền thống bằng **viền đen đặc dày (`2px–4px solid #000000`)**, **bóng đổ cứng không làm mờ (`Hard Offset Shadow`, `blur = 0px`, ví dụ `4px 4px 0px #000`)**, bảng màu tương phản cao rực rỡ (vàng chanh, hồng neon, xanh cyan trên nền kem/trắng) và typography đậm nét cá tính (như phong cách của Gumroad, Figma Config). Phù hợp cho thương hiệu sáng tạo, công cụ creator, agency cá tính mạnh.

  - **Mục 5 (`[5/7]`) — Phong cách 4: Flat Design (Thiết kế phẳng)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Tiêu đề: `Flat Design`
      - Văn bản bên trong tổ hợp UI Fintech/Web3 minh họa:
        - Thẻ trên (nền tím pastel phẳng): `Request Withdrawal` · các nút tỷ lệ `25%`, `50%`, `75%`, `Max` · con số `134.80` · `You will receive 128.06 Aztec` · nút `Withdraw →`
        - Thẻ dưới trái (nền đen than phẳng): `Transaction Successful!` kèm nút tím pastel
        - Thẻ dưới phải: Tabs `Stake` / `Redeem`, các pill `25%`, `50%`, `75%`, `Max`, và thẻ xanh da trời nhạt `Portfolio in Aztec`: `3000.00`, `205.00`
      - Chân trang: `` · `[5/7]`
    - **Đặc trưng kỹ thuật & Bài học UX/UI**:
      - **Đặc điểm nhận diện**: Loại bỏ hoàn toàn bóng đổ phức tạp, chất liệu 3D, độ dốc màu giả lập vật lý hay hiệu ứng kính; tập trung 100% vào các mảng màu phẳng (`2D solid colors`), góc bo sạch sẽ, phân cấp cỡ chữ rõ ràng và tốc độ tải/render cực nhẹ. Đây là nền tảng tiêu chuẩn vàng cho các sản phẩm SaaS, Fintech và ứng dụng quy mô lớn cần sự rõ ràng tuyệt đối.

  - **Mục 6 (`[6/7]` — mục minh họa cuối trên Reels/Shorts) — Phong cách 5: Minimalism (Chủ nghĩa tối giản)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Tiêu đề: `Minimalism`
      - Văn bản bên trong 3 mẫu Website Editorial minh họa:
        - Mẫu 1: `KATIE HUNTER DIGITAL DESIGNER` (đặt lệch trục với mảng trắng rộng lớn xung quanh)
        - Mẫu 2: `Studio⁹⁹` (chữ đen khổng lồ đặt góc dưới phải cân bằng với ảnh sản phẩm đen trắng nhỏ góc trên trái)
        - Mẫu 3: Thanh điều hướng tối giản (`New`, `About Us`, `Blog`, `Contact`) trên nền trắng tinh khiết cùng lưới ảnh kiến trúc đen trắng.
      - Chân trang: `` · `[6/7]`
    - **Đặc trưng kỹ thuật & Bài học UX/UI**:
      - **Đặc điểm nhận diện**: Giản lược màu sắc về đơn sắc (`Monochrome`: trắng `#FFFFFF` và đen Chuẩn hệ thống), sử dụng **khoảng trắng âm (`Negative Whitespace`) khổng lồ** làm thành phần bố cục chính, kết hợp Typography biên tập (`Editorial Typography`) cỡ lớn và lưới căn chỉnh chuẩn xác kiểu Thụy Sĩ (`Swiss Grid`). Thích hợp nhất cho portfolio giám đốc sáng tạo, studio kiến trúc, thời trang xa xỉ.

---

---

### [Chuyên đề 11.04] 2026 UX/UI Design trends — 6 Xu Hướng Thiết Kế UI/UX Năm 2026 Thực Sự Mang Lại Cảm Giác Mới Mẻ

  - **Views**: 98K
  - **Likes / Comments / Saves / Date**: 5,847 Likes · 7 Comments · 6,371 Saves · 10-28
  - **Original Creator**: ``
  - **Total mục minh họa**: 8 mục minh họa

- **Nội dung Quy chuẩn Chi tiết**:

  - **Mục 1 (Tổng quan chuyên đề)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Folder top label: `Part 1`
      - Main title: `2026 UI/UX Design` + script subtitle: `That Actually Feel New`
      - Bottom prompt: `DON'T MISS THIS OUT` / `swipe left`
      - Footer brand: ``
    - **Giải thích & Phân tích trực quan**:
      - mục minh họa bìa sử dụng hình ảnh tập hồ sơ giấy manila vật lý (skeuomorphic file folder) đặt trên nền xanh cobalt đậm (`#0D0A8C`), kết hợp font sans-serif hiện đại với chữ ký script cổ điển nhằm gợi mở sự giao thoa giữa xúc giác vật lý và giao diện số của năm 2026.

  - **Mục 2 (Trend 1 — Claymorphism)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Heading: `Claymorphism`
      - Bullet points:
        - `• Uses soft, inflated shapes with smooth shadows and pastel tones.`
        - `• Blends realism with playful, almost toy-like interface elements.`
        - `• Creates visuals that feel tactile, friendly, and instantly engaging.`
      - Footer brand: ``
    - **Giải thích & Phân tích trực quan**:
      - **Claymorphism** tạo hiệu ứng như đất sét nặn hoặc kẹo dẻo phồng mềm (3D inflated matte forms) nhờ kết hợp **2 lớp Inner Shadow** (một lớp sáng góc trên-trái tạo độ phồng, một lớp tối góc dưới-phải tạo độ dày) cộng với **Outer Drop Shadow** mịn trên bảng màu pastel ấm. Showcase minh họa bộ dashboard bo tròn mềm mại và bộ icon 3D đất sét (lịch, nhân vật cầm máy ảnh, cốc cà phê, chậu cây, phong thư) tạo cảm giác thân thiện, giàu tính xúc giác, rất hợp cho ứng dụng lifestyle, giáo dục, onboarding hoặc consumer apps.

  - **Mục 3 (Trend 2 — Bento UI Layouts)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Heading: `Bento UI Layouts`
      - Bullet points:
        - `• Organizes content into modular, grid-based card systems.`
        - `• Balances information density with clean visual hierarchy.`
        - `• Creates interfaces that feel structured, flexible, and modern.`
      - Showcase UI text visible inside mockup:
        - Left panel (`Kailash SR @kail.designs`): `Bento Inspo` · `Part 2` · `Bento UI's grid-based layout helps organize your website's content into sections. Each compartment is a dedicated space to flaunt a specific feature or highlight.`
        - Right panel (Brand bento grid): `Made in Small Batches`, `Founder-Led & Heart-Made`, `Handcrafted Like a Warm Hug`, `Global Flavours, Local Love`, `Real Ingredients Only`, `100% Eggless Always`, `Cute on the Outside, Incredible Inside`, `Community First`.
      - Footer brand: ``
    - **Giải thích & Bài học UX/UI**:
      - Lấy cảm hứng từ hộp cơm Bento Nhật Bản (và được phổ biến mạnh mẽ bởi Apple), **Bento UI** chia nội dung thành các ngăn thẻ module có kích thước đa dạng (`1x1`, `2x1`, `1x2`, `2x2`) nằm khít trong một lưới chữ nhật thống nhất. Cách bố trí này giải quyết xuất sắc bài toán hiển thị mật độ thông tin dày đặc (feature highlights, dashboard, brand storytelling) mà vẫn gọn gàng, dễ quét mắt và responsive mượt mà trên di động.

  - **Mục 4 (Trend 3 — Glassmorphism 2.0)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Heading: `Glassmorphism 2.0`
      - Bullet points:
        - `• Evolves frosted glass effects with depth, blur, and layered transparency.`
        - `• Combines soft gradients, light refraction, and subtle motion.`
        - `• Creates interfaces that feel modern, airy, and visually immersive.`
      - Showcase UI text visible inside mockup:
        - Left panel: `Liquid Glass UI Kit` (`Primary Button`, `Secondary Button`, `Search projects...`, `Create new workspace`, `whitespace`, `Toast`, `Tabs`, `Modern Glass UI Design`, `Upgrade plan`).
        - Right panel: Màn hình `Log In` (`Welcome back. Please log in to your account.`, `E-mail address`, `Password`, `Log in`) trong suốt đặt đè lên nền ảnh chụp quả chanh vàng có khúc xạ ánh sáng viền kính (specular border refraction).
      - Footer brand: ``
    - **Giải thích & Bài học UX/UI**:
      - **Glassmorphism 2.0** (tiến hóa cùng ngôn ngữ *Liquid Glass* / Spatial UI) vượt xa kiểu `background-blur` phẳng đơn điệu trước đây bằng cách bổ sung **khúc xạ ánh sáng ở cạnh viền (chromatic/light refraction)**, viền sáng specular 1px tinh tế, độ sâu đa lớp (multi-layered translucency) và chuyển động mượt, mang lại cảm giác không gian thoáng đãng, cao cấp.

  - **Mục 5 (Trend 4 — Dark Mode Elevation)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Heading: `Dark Mode Elevation`
      - Bullet points:
        - `• Enhances dark themes with depth, glow, and layered contrast.`
        - `• Uses lighting and color to guide focus and readability.`
        - `• Creates interfaces that feel sleek, immersive, and premium.`
      - Showcase UI text visible inside mockup:
        - App 1 (`EXPOSURE` / `TSI Sports Indonesia`): `Team Profiles`, `Tennis Rackets 12`, `Padel Rackets 8`, `MESH FACE MADE OF INTERLACED` với các thẻ neon xanh chanh/vàng nổi bật trên nền tối sâu.
        - App 2 (Meditation app): `It's Never Too Late to Begin`, các thẻ phát sáng chuyển sắc `Explore`, `Stories`, `About`, `Help`.
      - Footer brand: ``
    - **Giải thích & Bài học UX/UI**:
      - Thay vì chỉ đảo ngược nền trắng thành đen phẳng lì, **Dark Mode Elevation** dùng độ sáng bề mặt phân tầng (layered dark grays), hiệu ứng phát sáng viền/nền dịu (ambient glow) và điểm nhấn màu rực có kiểm soát để phân tách lớp cao độ (elevation), dẫn dắt sự chú ý và tạo chất cảm sang trọng, đắm chìm.

  - **Mục 6 (Trend 5 — 3D Soft Realism)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Heading: `3D Soft Realism`
      - Bullet points:
        - `• Blends realistic lighting with soft, playful 3D elements and forms.`
        - `• Uses depth, shadows, and tactile surfaces for visual engagement.`
        - `• Creates interfaces that feel tangible, friendly, and slightly surreal.`
      - Showcase UI text visible inside mockup:
        - Left mobile screen: Cảnh đàn ong mật 3D bay lượn chân thực trong ánh nắng dịu kèm tiêu đề `Hurry up` / `Order Your First Best Honey In The World` / nút trượt `Swipe to Start >>`.
        - Right spatial panel: Menu điều hướng kính mờ lơ lửng trong không gian nội thất gỗ 3D ấm áp (`Projects`, `Time Tracking`, `To-Do List`, `Team Portal`, `Image Library`, `Product Library`).
      - Footer brand: ``
    - **Giải thích & Bài học UX/UI**:
      - **3D Soft Realism** kết hợp ánh sáng vật lý chân thực (ray-traced soft lighting, depth of field) với tạo hình 3D mềm mại, hơi siêu thực để biến màn hình chào (onboarding/hero screen) hoặc giao diện không gian (spatial UI) thành trải nghiệm sống động, chạm tới cảm xúc ngay từ giây đầu tiên.

  - **Mục 7 (Trend 6 — Neo-Brutalism)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Heading: `Neo-Brutalism`
      - Bullet points:
        - `• Uses bold colors, harsh contrasts, and unapologetically raw layouts.`
        - `• Rejects polished aesthetics in favor of expressive, disruptive visuals.`
        - `• Creates designs that feel loud, edgy, and intentionally imperfect.`
      - Showcase UI text visible inside mockup:
        - Left mobile dashboard: `Your Analytics` (`Push your sale today!`, `Total sales`, `Total clients`, `Confectionery products $ 155,345`, `Japanese food $ 2200,739`) với viền đen dày (`2px–3px solid #000`), minh họa nhân vật hoạt hình retro ngộ nghĩnh.
        - Right UI kit: Các nút `Subscribe`, `Back`, `Careers`, `PressKit`, `Learn More!` dùng màu hồng, vàng, tím, cam phẳng kết hợp **bóng đổ cứng đen đặc không làm mờ (`hard offset shadow: 4px 4px 0px #000000`)**.
      - Footer brand: ``
    - **Giải thích & Bài học UX/UI**:
      - **Neo-Brutalism** cố tình phá vỡ vẻ bóng bẩy tròn trịa quen thuộc của SaaS truyền thống bằng đường viền đen đậm, bóng đổ cứng sắc cạnh (`0px blur`), bảng màu tương phản mạnh và bố cục thô mộc đầy cá tính — cực kỳ hiệu quả cho thương hiệu sáng tạo, Gen-Z, creator economy, Gumroad-style tools muốn tạo dấu ấn thị giác khác biệt tức thì.

---

---

### [Chuyên đề 11.05] Top UX/UI Trends in 2026 — 8 Xu Hướng Thiết Kế AI & UX/UI Đáng Chú Ý Nhất Năm 2026


- **Chi tiết từng mục minh họa**:

  - **Mục 1 (`1/10` — Cover / Trang bìa)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Tiêu đề: `AI UI/UX Trends (2026)`
      - Chân trang: `` (`CEO, `) · `SWAP TO SEE MORE ->`
    - **Phân tích trực quan**: Bìa tạp chí điện ảnh kết hợp font sans-serif hiện đại (`AI UI/UX`) với serif nghiêng cổ điển (`Trends (2026)`) trên nền hiệu ứng chuyển động mờ ảo (motion blur) bước qua cánh cổng ánh sáng xanh.

  - **Mục 2 (`2/10` — Xu hướng 1: Bố cục Bento Grid)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Tiêu đề: `Bento Grid Layouts`
      - Chữ trong showcase minh họa (`Worktail` · `@worktail`): `Smart HR Management for Modern Teams` · `Let AI manage tasks, focus on people` · `Payroll Summary` · Các thẻ chỉ số `89.4%`, `407`, `32`, `19`
      - Chân trang: `` (`CEO, `) · `2/10 ->`
    - **Giải thích & Bài học UX/UI**: Lấy cảm hứng từ hộp cơm Bento Nhật Bản, bố cục Bento Grid chia nội dung phức tạp (biểu đồ, KPI, nhận diện thương hiệu, mockup sản phẩm) thành các ô chữ nhật bo góc khít nhau trong một lưới chặt chẽ, vừa tối ưu hiển thị đa thiết bị (responsive) vừa tạo nhịp điệu thị giác giàu điểm nhấn.

  - **Mục 3 (`3/10` — Xu hướng 2: Phong cách Bản vẽ Kỹ thuật / Blueprint Style)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Tiêu đề: `Blueprint Style`
      - Chữ trong showcase minh họa (`Invisible`): `Advancing AI models from frontier innovation to professional sports` · `Building blocks, not black boxes` · `Synapse` · `Latest field notes from deployment` · `FAQ` · `From people to process to platform, we solve the thing behind the thing.`
      - Chân trang: `` (`CEO, `) · `3/10 ->`
    - **Giải thích & Bài học UX/UI**: Rất được ưa chuộng bởi các công ty AI hạ tầng và Deep Tech năm 2026 — sử dụng đường kẻ lưới mảnh `1px` lộ thiên (exposed gridlines), chú thích sơ đồ kỹ thuật, font monospace cho nhãn phụ và tương phản trắng/đen sắc lạnh để truyền tải cảm giác minh bạch, chuẩn xác về mặt kỹ thuật (`not black boxes`).

  - **Mục 4 (`4/10` — Xu hướng 3: Tương lai Hoài cổ / Retrofuturism)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Tiêu đề: `Retrofuturism`
      - Chữ trong showcase minh họa (`SHADER`): `A Creative Development Studio, Plugged into the Future` · `Scroll to Inspect Our Closed Deals` · `Making Digital Storytelling More Playful, Powerful, and Alive`
      - Chân trang: `` (`CEO, `) · `4/10 ->`
    - **Giải thích & Bài học UX/UI**: Kết hợp biểu tượng phần cứng máy tính thập niên 1980 (màn hình CRT dày, tông giấy báo ngả kem ấm, chữ serif biên tập cổ điển) với đồ họa WebGL/3D thời gian thực hiện đại, giúp thương hiệu sáng tạo thoát khỏi sự nhàm chán của các mẫu SaaS rập khuôn.

  - **Mục 5 (`5/10` — Xu hướng 4: Không gian 3D Nhập vai / Immersive 3D)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Tiêu đề: `Immersive 3D`
      - Chữ trong showcase minh họa (`ChainGPT`): `Blockchain AI` · `AI Application Layer` · `$CGPT` · `Live market intelligence in every answer`
      - Chân trang: `` (`CEO, `) · `5/10 ->`
    - **Giải thích & Bài học UX/UI**: Tích hợp các vật thể 3D có chiều sâu ánh sáng phản quang, chất liệu kim loại mờ và hoạt ảnh tương tác theo con trỏ trên nền tối để biến các khái niệm công nghệ trừu tượng (AI Layer, Blockchain) thành vật thể hữu hình.

  - **Mục 6 (`6/8` [mục minh họa thứ 6/10] — Xu hướng 5: Glassmorphism thế hệ 2.0)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Tiêu đề: `Glassmorphism 2.0`
      - Chữ trong showcase minh họa: `Skalieren statt spekulieren` · `Wir arbeiten mit den Besten und liefern Spitzenleistungen!` · `Die perfekte Mischung: Praktische E-Commerce Erfahrung und Expertise aus der Tech-Branche`
      - Chân trang: `` (`CEO, `) · `6/8 ->` *(ghi chú nguyên văn ký hiệu `6/8 ->` trên mẫu thiết kế gốc trong chuỗi 10 mục minh họa)*
    - **Giải thích & Bài học UX/UI**: Khác với Glassmorphism đời đầu hay bị lạm dụng làm nhòe chữ trên nền sặc sỡ, **Glassmorphism 2.0** tiết chế hơn nhiều: dùng mặt kính xám khói tối bán trong suốt đặt trên nguồn sáng hậu cảnh định hướng (như quầng vàng neon dịu), kết hợp viền sáng phản xạ mảnh `1px` (specular border) giúp giữ trọn độ tương phản chữ mà vẫn sang trọng.

  - **Mục 7 (`7/10` — Xu hướng 6: Hình ảnh chủ đạo tạo sinh bằng AI / AI-Generated Visuals)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Tiêu đề: `AI-Generated Visuals`
      - Chữ trong showcase minh họa (`sofi`): `feel better` · `shop sofi` · `purity of plants + power of people + preservation of planet` · `scroll down` `0%`
      - Chân trang: `` (`CEO, `) · `7/10 ->`
    - **Giải thích & Bài học UX/UI**: Sử dụng hình ảnh sản phẩm/concept độ phân giải cao được đồng sáng tạo và hậu kỳ bằng AI đạt chuẩn nhiếp ảnh thương mại, đặt trên nền trắng tối giản cùng typography cỡ đại để tạo điểm nhấn thị giác độc bản mà không phụ thuộc ảnh stock đại trà.

  - **Mục 8 (`8/10` — Xu hướng 7: Bảng màu Đơn sắc / Monochromatic Color Themes)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Tiêu đề: `Monochromatic Color Themes`
      - Chữ trong showcase minh họa (`Floca`): `ARCHITECTURAL` · `Design at the speed of thought` · `AI SOFTWARE` · `Try for free` · `Agentic Refinement` (`Mark up your intent, and Floca's agents execute the layout edits.`)
      - Chân trang: `` (`CEO, `) · `8/10 ->`
    - **Giải thích & Bài học UX/UI**: Xây dựng toàn bộ trang web xoay quanh một sắc độ chủ đạo duy nhất (như xanh cobalt đậm kết hợp nền giấy kem kẻ sọc mảnh), tạo bản sắc nhận diện cực mạnh và tính nhất quán tuyệt đối cho cả hình minh họa 3D lẫn UI.

  - **Mục 9 (`9/10` — Xu hướng 8: Bố cục Tạp chí Biên tập / Editorial Magazine Layouts)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Tiêu đề: `Editorial Magazine Layouts`
      - Chữ trong showcase minh họa (`MONOCLE`): `How Japan's fashion brands are designing clothes for longer, hotter summers` · `MONOCLE RADIO`
      - Chân trang: `` (`CEO, `) · `9/10 ->`
    - **Giải thích & Bài học UX/UI**: Đưa nghệ thuật dàn trang báo in kinh điển lên môi trường số — sử dụng lưới nhiều cột bất đối xứng phân tách bằng đường kẻ mảnh dọc/ngang, tiêu đề serif giàu cá tính và thứ bậc nội dung rõ ràng cho các nền tảng giàu thông tin.

---

---

### [Chuyên đề 11.06] How to create this linear blur effect in Figma — Hướng Dẫn Tạo Hiệu Ứng Làm Mờ Chuyển Tiếp Mượt Mà (Seamless Linear Blur) Trong Figma

  - **Views**: 3,107
  - **Likes / Comments / Saves / Date**: 77 Likes · 1 Comment · 91 Saves · 10-27
  - **Original Creator**: `` (`` · `` · `SPOTLIGHTDESIGN.IO` · `HTDB.CO`)
  - **Total mục minh họa**: 9 mục minh họa (Cover + 7 Steps + Mục 9 CTA)

- **Nội dung Quy chuẩn Chi tiết**:

  - **Mục 1 (Tổng quan chuyên đề)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Header: `©2025 // JANUARY` · ``
      - Badge: `CAROUSELS`
      - Subtitle: `how to create a seamless`
      - Main title: `LINEAR BLUR`
      - Showcase card UI text: `Bryant Park, New York` / `Navigate to location →`
    - **Giải thích & Phân tích trực quan**:
      - Giới thiệu kỹ thuật **Progressive / Seamless Linear Blur** (làm mờ chuyển tiếp mượt từ nét sang mờ mà không lộ ranh giới cắt cứng) đặt ở đáy thẻ hình ảnh, giúp chữ trắng (`Bryant Park, New York`) nổi bật sang trọng kiểu Apple iOS mà không làm tối đục bức ảnh.

  - **Mục 2 (`Step 1` — CREATE A FRAME)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Header: ` ` · ``
      - Step label: `Step 1`
      - Heading: `CREATE A FRAME`
      - Body: `This will be the container where your background image will be contained. Make sure it fits the dimension for whatever device you need. We'll create a card for website use so the size will be as follows:`
      - Figma dimension badge: `440 × 580`
      - Footer: `SPOTLIGHTDESIGN.IO` · `HTDB.CO`
    - **Thông số kỹ thuật**:
      - Tạo Frame chính đóng vai trò khung chứa card web với kích thước **`440 × 580px`** (có thể bo góc ví dụ `24px–32px` và bật `Clip content`).

  - **Mục 3 (`Step 2` — APPLY A BACKGROUND IMAGE)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Header: ` ` · ``
      - Step label: `Step 2`
      - Heading: `APPLY A BACKGROUND IMAGE`
      - Body: `Add a background image to your shape, this could be whatever you need to put as your card's background.`
      - Figma Context Menu labels:
        - Menu 1: `Add auto layout ⇧A` · `Create component ⌥⌘K` · `Plugins ▶` · `Widgets ▶`
        - Menu 2 (`Recents`): `A11y - Color Contrast Checker` · `Unsplash` (selected) · `Material Theme Builder` · `Isometric` · `Mesh Gradient`
      - Footer: `SPOTLIGHTDESIGN.IO` · `HTDB.CO`
    - **Danh sách Plugin hiển thị trong menu Figma & Cách thực hiện**:
      - Đổ ảnh nền chất lượng cao vào Frame `440 × 580px` thông qua plugin **`Unsplash`**. Ngoài ra menu `Recents` của tác giả còn hé lộ 4 plugin thực chiến đáng lưu ý: **`A11y - Color Contrast Checker`**, **`Material Theme Builder`**, **`Isometric`**, và **`Mesh Gradient`**.

  - **Mục 5 (`Step 4` — DUPLICATE AND ADD EFFECTS)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Header: ` ` · ``
      - Step label: `Step 4`
      - Heading: `DUPLICATE AND ADD EFFECTS`
      - Body: `Duplicate the rectangle and add two different effects to each one of them. Choose linear gradient on one shape and background blur on the other. You can set the fill on the second one to 1%, we can edit that later on.`
      - Left Figma Inspector (`Linear` gradient):
        - `Stops`:
          - `0%` → `#D9D9D9` · `0%`
          - `100%` → `#D9D9D9` · `100%`
        - Annotation: `choose linear gradient`
      - Right Figma Inspector (`Fill` + `Effects`):
        - `Fill`: `D9D9D9` · `1%`
        - `Stroke`: `+`
        - `Effects`: `Background blur` → `Blur 20`
        - Annotation: `modify the blur value`
      - Footer: `SPOTLIGHTDESIGN.IO` · `HTDB.CO`
    - **Thông số hiệu ứng Figma (100% đầy đủ)**:
      - Nhân đôi (`Ctrl/Cmd + D`) hình chữ nhật `440 × 200px` thành 2 bản:
        1. **Shape 1 (Lớp mặt nạ chuyển sắc — Linear Gradient)**: Chuyển `Fill` sang `Linear` dọc từ trên xuống dưới: điểm đầu `Stop 0%` = `#D9D9D9` ở **`0%` opacity**, điểm cuối `Stop 100%` = `#D9D9D9` ở **`100%` opacity**.
        2. **Shape 2 (Lớp kính mờ — Background Blur)**: Đặt `Fill` = `#D9D9D9` ở **`1%` opacity** (gần như trong suốt hoàn toàn để không làm đục màu ảnh, nhưng vẫn đủ để Figma kích hoạt bộ lọc làm mờ nền), sau đó thêm `Effects` → **`Background blur`** với giá trị **`Blur = 20`**.

  - **Mục 6 (`Step 5` — OVERLAY BOTH SHAPES)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Header: ` ` · ``
      - Step label: `Step 5`
      - Heading: `OVERLAY BOTH SHAPES`
      - Body: `Now put the background blur shape behind your linear gradient, select both shapes and mask them. Your rectangle will now disappear for a second but you'll see it again once you put it on top of a colorful image.`
      - Annotation under Figma `Use as mask` toolbar button: `put the blurred shape behind and use as mask`
      - Footer: `SPOTLIGHTDESIGN.IO` · `HTDB.CO`
    - **Giải thích cơ chế kỹ thuật trong Figma**:
      - Xếp chồng khít tọa độ 2 hình chữ nhật `440 × 200px` lên nhau, chọn cả hai và bấm biểu tượng **`Use as mask` (`Ctrl+Alt+M` / `⌃⌘M`)** trên thanh công cụ. Lớp `Linear Gradient (0% → 100% Alpha)` đóng vai trò **Alpha Mask** điều biến cường độ hiển thị của lớp `Background blur (20)`: ở cạnh trên (`0%` alpha) độ mờ bằng `0` nên tiệp hẳn vào ảnh gốc không có vết cắt; càng xuống đáy (`100%` alpha) lớp `Background blur: 20` càng hiện rõ tối đa. *(Lưu ý: Trong cây Layer của Figma, layer làm Mask luôn nằm dưới cùng của Mask Group và mang icon mũi tên hướng lên).*

  - **Mục 7 (`Step 6` — ADD THE SHAPE ON TOP)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Header: ` ` · ``
      - Step label: `Step 6`
      - Heading: `ADD THE SHAPE ON TOP`
      - Body: `Now drop the linear blur into the main image frame and position it on the bottom. Add some text elements on top to achieve a desired visual. See below how different it looks from a regular linear gradient.`
      - Visual comparison (`Bryant Park, New York` / `Navigate to location →`):
        - Left card: `regular linear gradient`
        - Right card: `gradient + blur`
      - Footer: `SPOTLIGHTDESIGN.IO` · `HTDB.CO`
    - **Phân tích trực quan (`regular linear gradient` vs `gradient + blur`)**:
      - **`regular linear gradient` (Trái)**: Chỉ phủ một dải màu đen mờ ở đáy; chi tiết tán cây phía sau chữ vẫn sắc cạnh gây nhiễu thị giác và làm vùng cỏ bị xỉn đen.
      - **`gradient + blur` (Phải)**: Các tán cây phía sau chữ tan chảy mượt mà thành mảng màu xanh tươi tắn mịn màng như ống kính khẩu độ lớn, vừa giữ trọn màu sắc rực rỡ của bức ảnh vừa làm nổi bật hoàn hảo dòng chữ trắng `Bryant Park, New York` và `Navigate to location →`.

  - **Mục 8 (`Step 7` — PLAY AROUND WITH VALUES)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Header: ` ` · ``
      - Step label: `Step 7`
      - Heading: `PLAY AROUND WITH VALUES`
      - Body: `You can now play around with the color of your fill and position of your gradient points to make the blur transition higher or lower, make it darker or lighter, or simply modify the amount of blur to your liking.`
      - Visual comparison (`Bryant Park, New York` / `Navigate to location →`):
        - Left card: `lighter fill + stronger blur`
        - Right card: `darker fill + lighter blur`
      - Footer: `SPOTLIGHTDESIGN.IO` · `HTDB.CO`
    - **Giải thích & Tinh chỉnh nâng cao**:
      - Bạn có thể biến tấu linh hoạt tùy độ sáng của ảnh nền:
        - **`lighter fill + stronger blur`**: Tăng `Blur` (ví dụ `30–40`) và giữ `Fill` sáng/trong suốt để tạo chất kính mờ tươi sáng, mộng mơ.
        - **`darker fill + lighter blur`**: Đổi `Fill` của lớp blur sang màu tối (Chuẩn hệ thống ở `20%–35%` opacity) kết hợp `Blur` nhẹ (`10–16`) khi ảnh nền quá chói sáng để đảm bảo chữ trắng luôn đạt chuẩn tương phản WCAG.

---

---

### [Chuyên đề 11.07] How to create this UI AI button style in Figma — Hướng dẫn từng bước tạo Nút bấm "Generate AI" phát sáng trong Figma


- **Chi tiết từng mục minh họa & Thông số kỹ thuật Figma 100% đầy đủ (`Mục 1` đến `Mục 9`)**:

  - **Mục 1 (Tổng quan chuyên đề)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Header: `✧ ` | `marina_uiux ✧`
      - Phụ đề: `Figma Tutorial`
      - Tiêu đề lớn: `AI Styled Button`
      - Nút mẫu hiển thị: Nút nhỏ nghiêng màu xanh dương `Press Me ✨` và nút lớn màu tím phát sáng `Generate AI ✨`.

  - **Mục 2 (Tổng quan 3 biến thể màu sắc)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - `Create AI styled button in Figma, step-by step 👇`
      - Hiển thị 3 phiên bản nút hoàn chỉnh `Generate AI ✨` ở 3 tông màu: Tím (Purple), Xanh lá (Emerald Green), Xanh dương (Royal Blue)
      - Footer: `` | ``.

  - **Mục 3 (`✺ Step 1: Create Simple Button` — Khởi tạo nút cơ bản bằng Auto Layout)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - `✺ Step 1` · `Create Simple Button`
      - `Add text layer and icon -> Shift+A to add auto-layout -> create a button`
      - Nhãn trên nút `Generate AI ✨`: `16px font size` · `20px icon size`.
    - **Thông số kỹ thuật Figma (`Frame` & `Auto layout`)**:
      - Cỡ chữ nhãn `Generate AI`: **`16px`**
      - Kích thước icon lấp lánh (`✨`): **`20px`** (`20x20px`)
      - Kích thước khung nút: Width **`W: 280`** (`Fixed`) · Height **`H: 56`** (`Fixed`)
      - Góc xoay (Angle): **`0°`** · Bán kính bo tròn góc (Corner Radius): **`32`** (`32px` tạo dáng pill tròn hai đầu)
      - Thiết lập `Auto layout`: Hướng ngang (`→` Horizontal), Căn giữa tâm (`Center` alignment), Khoảng cách giữa chữ và icon (Gap): **`8`** (`8px`), Padding ngang trái-phải: **`64`** (`64px`), Padding dọc trên-dưới: **`16`** (`16px`).

  - **Mục 4 (`✺ Step 2: Add radial fill and stroke` — Đổ màu Gradient tỏa tròn cho Nền và Viền)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - `✺ Step 2` · `Add radial fill and stroke`
      - `Change solid fill to radial, add subtle stroke`
    - **Thông số kỹ thuật Figma (`Fill` & `Stroke` Radial Gradient)**:
      - **Bảng `fill` (`Radial` gradient — tâm đặt gần cạnh trên giữa chữ `Generate AI`)**:
        - Stop `0%`: Mã màu **`#A083F7`** — Opacity **`100%`**
        - Stop `100%`: Mã màu **`#27009D`** — Opacity **`100%`**
      - **Bảng `stroke` (`Radial` gradient — viền sáng mảnh phản chiếu ánh sáng trên đỉnh nút)**:
        - Stop `0%`: Mã màu **`#FFFFFF`** — Opacity **`100%`**
        - Stop `100%`: Mã màu **`#FFFFFF`** — Opacity **`0%`**.

  - **Mục 5 (`✺ Step 3: Add effects` — Chồng 6 lớp hiệu ứng `Inner shadow` & `Drop shadow`)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - `✺ Step 3` · `Add effects`
      - `Change solid fill to radial fill` *(tiêu đề phụ giữ nguyên từ template gốc; nội dung chính là 6 bảng thông số Effects tạo độ bóng thủy tinh 3D)*
    - **Thông số kỹ thuật Figma (Đầy đủ 100% cả 6 lớp hiệu ứng)**:
      1. **`Inner shadow` #1** (Blend Mode: **`Plus Lighter Mode`**):
         - `X`: **`0`** · `Y`: **`8`** · `Blur`: **`24`** · `Spread`: **`-16`** · Color: **`#FFFFFF`** · Opacity: **`24%`**
      2. **`Inner shadow` #2** (Blend Mode: **`Plus Lighter Mode`**):
         - `X`: **`0`** · `Y`: **`-24`** · `Blur`: **`32`** · `Spread`: **`0`** · Color: **`#FFFFFF`** · Opacity: **`22%`**
      3. **`Inner shadow` #3** (viền sáng nội vi sắc nét):
         - `X`: **`0`** · `Y`: **`0`** · `Blur`: **`12`** · `Spread`: **`0`** · Color: **`#FFFFFF`** · Opacity: **`100%`**
      4. **`Drop shadow` #1** (quầng sáng tím tỏa rộng bên dưới):
         - `X`: **`0`** · `Y`: **`36`** · `Blur`: **`32`** · `Spread`: **`-16`** · Color: **`#4400BF`** · Opacity: **`21%`**
      5. **`Drop shadow` #2** (bóng màu tím trung tầng):
         - `X`: **`0`** · `Y`: **`8`** · `Blur`: **`16`** · `Spread`: **`-8`** · Color: **`#5B00FF`** · Opacity: **`12%`**
      6. **`Drop shadow` #3** (bóng tiếp xúc sát chân nút):
         - `X`: **`0`** · `Y`: **`2`** · `Blur`: **`4`** · `Spread`: **`-8`** · Color: **`#5B00FF`** · Opacity: **`8%`**.

  - **Mục 6 (`✺ Step 4: Add Extra Frame` — Bọc thêm khung viền hào quang ngoài)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - `✺ Step 4` · `Add Extra Frame`
      - `Add extra frame for this subtle background`
    - **Thông số kỹ thuật Figma**:
      - Bọc nút bên trong một `Auto layout` Frame ngoài cùng (outer bezel/halo ring):
        - Hướng dọc (`↓`), căn `Top-Left`, Gap: **`8`**
        - Padding ngang trái-phải: **`6`** (`6px`) · Padding dọc trên-dưới: **`6`** (`6px`)
        - Màu nền (`Fill`) của khung ngoài: Mã màu **`#3D00FF`** với Opacity **`8%`** (tạo lớp vỏ kính mờ dày `6px` bao quanh nút).

  - **Mục 7 (`✺ Step 5: Extra Details` — Tạo đốm sáng phát quang dưới đáy nút)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - `✺ Step 5` · `Extra Details`
      - `Press O -> create circle, place it inside, add layer blur and set mode to Plus Lighter`
    - **Thông số kỹ thuật Figma**:
      - Nhấn phím tắt `O` vẽ hình elip/tròn đặt ở mép dưới bên trong nút (kích hoạt `Clip content` của nút)
      - Màu `Fill`: **`#E5CBFF`** — Opacity **`32%`**
      - Hiệu ứng `Layer Blur`: **`Blur 48`**
      - Chế độ hòa trộn (`Blend mode`): **`Plus lighter`** (chọn trong menu `Lighten` / `Screen` / `✓ Plus lighter` / `Color dodge`).

  - **Mục 8 (`✺ Step 6: Add noise` — Phủ hạt nhiễu bề mặt bằng Noise Plugin)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - `✺ Step 6` · `Add noise`
      - `Run Noise plugin -> add noise with Overlay, 16% opacity, set constraints to top and bottom, left and right, apply absolute position`
    - **Thông số kỹ thuật Figma**:
      - Plugin sử dụng: **`Noise` plugin** trong Figma
      - Bật **`Absolute position`** cho lớp Noise bên trong Auto Layout frame
      - Thiết lập `Constraints`: Ngang **`Left and right`** · Dọc **`Top and bottom`** (để lớp hạt tự co giãn phủ kín 100% diện tích nút)
      - Thiết lập `Layer`: Blend mode **`Overlay`** · Opacity **`16%`**.

  - **Mục 9 (`✺ Step 7: Interactive Animation` — Tạo chuyển động tương tác Hover & Pressed)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - `✺ Step 7` · `Interactive Animation`
      - `Make it a component and create hover and pressed states, using prototype mode connect with smart animate`
      - Chú thích trên 3 trạng thái nút `Generate AI ✨`:
        1. Trạng thái mặc định (Default)
        2. Trạng thái di chuột (`Hover`): `Increase Inner light intensity for Hover` (tăng cường độ sáng của lớp elip `Plus lighter` và `Inner shadow` để nút rực sáng lên khi rê chuột vào)
        3. Trạng thái nhấn giữ (`Pressed`): `Decrease size for Pressed` (thu nhỏ nhẹ kích thước nút vào trong khung viền tạo phản hồi vật lý đàn hồi, nối bằng **`Smart Animate`** trong chế độ Prototype).

---

---

### [Chuyên đề 11.08] How to create blur effect in Figma: UI Cards — Cách tạo hiệu ứng làm mờ chuyển tiếp (Progressive Blur) cho thẻ UI trong Figma

  - **Post ID**: `7694470320434023701`
  - **Views**: `1,061`
  - **Likes / Comments / Saves / Date**: `51` Likes · `0` Comments · `35` Saves · Ngày đăng: `10-9`

- **Nội dung Quy chuẩn Chi tiết**:

  - **Mục 1 (`idx=0` — Cover / Trang bìa hiển thị thành phẩm `08. DONE MAKING CARD`)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Header: `uiux_hamad` | `09.`
      - Step badge: `08.`
      - Heading: **`DONE MAKING CARD`**
      - Body: `Your card is ready! Look at the blur gradient, and content. Make sure everything is clear, neat, and looks good.`
      - Nội dung trên Card thành phẩm:
        - Badge: `JULY 21, 7:00 PM EST`
        - Title: `The future of web design`
        - Speakers: `Michael Smith | Jessica Taylor`
    - **Giải thích & Bài học UX/UI**: mục minh họa mở đầu đóng vai trò bản xem trước thành phẩm (Preview Result): một thẻ sự kiện Podcast hiện đại sử dụng lớp mờ chuyển sắc (`Progressive Background Blur` kết hợp `Linear White Gradient`) giúp phần chữ bên dưới nổi bật tuyệt đối trên nền ảnh chân dung mà không tạo đường cắt ngang cứng nhắc.

  - **Mục 2 (`02.` — Bước `01. CREATE A BASE FRAME`)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Header: `uiux_hamad` | `02.`
      - `01.`
      - **`CREATE A BASE FRAME`**
      - `Hit F to grab the Frame tool, then draw a frame. Set the dimensions to 440 × 540 for a perfect card foundation.`
      - Figma dimension badge: `440 × 540`
    - **Giải thích & Thông số kỹ thuật Figma**:
      - Phím tắt công cụ Frame: `F`.
      - Kích thước Frame gốc (Base Card): **`W: 440px` × `H: 540px`** (tỷ lệ dọc xấp xỉ `4:5`, rất cân đối cho thẻ sự kiện, podcast, profile card).

  - **Mục 3 (`03.` — Bước `02. IMAGE ON CARD`)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Header: `uiux_hamad` | `03.`
      - `02.`
      - **`IMAGE ON CARD`**
      - `Drag your image into the frame and resize it so it fits well. Make sure the important parts of the image are visible inside the card.`
    - **Giải thích & Bài học UX/UI**: Kéo ảnh nhân vật/chủ thể vào bên trong Base Frame `440 × 540` và căn bố cục sao cho khuôn mặt và điểm nhấn chính (micro thu âm, biểu cảm) nằm gọn ở nửa trên của thẻ, chừa phần thân dưới cho lớp phủ blur và typography.

  - **Mục 4 (`04.` — Bước `03. BACKGROUND BLUR`)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Header: `uiux_hamad` | `04.`
      - `03.`
      - **`BACKGROUND BLUR`**
      - `Make a 440 × 271 white frame. Turn on Background Blur and adjust it until it looks soft and smooth behind your card.`
      - Figma `Layout` panel: `W: 440` · `H: 271`
    - **Giải thích & Thông số kỹ thuật Figma**:
      - Tạo một Frame con màu trắng đặt đè lên nửa dưới của thẻ gốc.
      - Kích thước Frame lớp phủ: **`W: 440px` × `H: 271px`** (chiếm đúng ~50% chiều cao của thẻ `540px`, căn sát đáy thẻ).

  - **Mục 5 (`05.` — Bước `04. ADD WHITE GRADIENT`)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Header: `uiux_hamad` | `05.`
      - `04.`
      - **`ADD WHITE GRADIENT`**
      - `Make a #FFFFFF linear gradient. Put it on the frame and adjust it until it looks soft and smooth on the card.`
      - Figma `Fill` (`Linear` gradient) panel:
        - `Linear`
        - `Stops`:
          - `0%` -> `#FFFFFF` · Opacity `0%`
          - `70%` -> `#FFFFFF` · Opacity `100%`
    - **Giải thích & Thông số kỹ thuật Figma**:
      - Thay màu Fill đặc của Frame `440 × 271` bằng **Linear Gradient** kéo dọc từ trên xuống dưới:
        - **Điểm đầu (`0%` ở cạnh trên của frame con)**: Mã màu `#FFFFFF`, độ trong suốt **`0%`** (trong suốt hoàn toàn để không tạo vệt cắt ngang bụng nhân vật).
        - **Điểm cuối (`70%` hướng xuống đáy thẻ)**: Mã màu `#FFFFFF`, độ trong suốt **`100%`** (trắng đặc hoàn toàn từ mốc 70% đến 100% đáy thẻ, đảm bảo nền sạch tuyệt đối cho chữ tối màu).

  - **Mục 6 (`06.` — Bước `05. ADD PROGRESSIVE BLUR`)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Header: `uiux_hamad` | `06.`
      - `05.`
      - **`ADD PROGRESSIVE BLUR`**
      - `Apply Background Blur on the frame. Set start to 0 and end to 80 to create a smooth, soft fade effect across the card.`
      - Figma `Background blur` popover:
        - Chế độ: `Uniform` | **`Progressive`** (đang chọn)
        - `Start`: `0`
        - `End`: `80`
    - **Giải thích & Thông số kỹ thuật Figma**:
      - Trong bảng `Effects` của Frame `440 × 271`, chọn **`Background blur`** và chuyển từ chế độ `Uniform` sang **`Progressive`** (tính năng Progressive Blur gốc của Figma):
        - **`Start`: `0`** (không làm mờ ở mép trên cùng của lớp phủ).
        - **`End`: `80`** (tăng dần bán kính làm mờ lên `80px` về phía đáy thẻ).
      - Sự kết hợp giữa **Progressive Background Blur (`0` -> `80`)** và **Linear Gradient `#FFFFFF` (`0%` opacity tại mốc `0%` -> `100%` opacity tại mốc `70%`)** chính là bí quyết tạo hiệu ứng kính mờ tan chảy mượt như giao diện Apple iOS/visionOS.

  - **Mục 7 (`07.` — Bước `06. ADD CONTENT`)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Header: `uiux_hamad` | `07.`
      - `06.`
      - **`ADD CONTENT`**
      - `Add text, buttons, or icons on the blur first. Arrange them well so they are easy to read, clear, and simple to see.`
      - Văn bản UI trên thẻ:
        - Pill badge: `JULY 21, 7:00 PM EST`
        - Heading: `The future of web design`
        - Speakers: `Michael Smith` | `Jessica Taylor`
    - **Giải thích & Thông số kỹ thuật Typography (từ 3 bảng Figma `Typography` trên mẫu thiết kế)**:
      - **Badge thời gian (`JULY 21, 7:00 PM EST`)**: Đặt trong khung viên thuốc nền trắng bo tròn, font `Inter`, `Semi Bold`, cỡ chữ `~14–15px`, căn giữa; phân tách màu chữ tinh tế (`JULY 21,` màu than đậm, `7:00 PM EST` màu xanh dương nhấn).
      - **Tiêu đề chính (`The future of web design`)**: Font `Inter`, `Semi Bold`, cỡ chữ lớn `~48–50px`, `Line-height ~52px`, `Letter-spacing` âm nhẹ (`-2%` đến `-3%`), căn giữa (`Center`), màu xanh đen than đậm tương phản cực cao trên nền trắng mờ.
      - **Dòng tên diễn giả (`Michael Smith | Jessica Taylor`)**: Font `Inter`, `Regular`, cỡ chữ `~15–16px`, `Line-height 140%`, `Letter-spacing 0%`, màu xám trung tính tạo phân cấp rõ ràng.

  - **Mục 8 (`08.` — Bước `07. ADD CORNER & SHADOW`)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Header: `uiux_hamad` | `08.`
      - `07.`
      - **`ADD CORNER & SHADOW`**
      - `Give your frame rounded corners and add a shadow this makes the card look soft and lift it from the background.`
      - Figma `Appearance` & `Drop shadow` panels:
        - `Appearance`: Opacity `100%` · Corner radius **`52`**
        - `Drop shadow` (2 lớp bóng đổ mềm xếp chồng):
          - Lớp 1: `X: 0`, `Y: 20` (hoặc `12`), `Blur: 24`, `Spread: -4`, Color Chuẩn hệ thống Opacity `~6–8%`
          - Lớp 2: `X: 0`, `Y: 20`, `Blur: 24`, `Spread: -4`, Color Chuẩn hệ thống Opacity `~6–8%`
    - **Giải thích & Thông số kỹ thuật Figma**:
      - Bo góc lớn **`Corner Radius = 52px`** (bật `Clip content` trên Base Frame để cắt gọn cả ảnh nền lẫn lớp phủ blur bên trong).
      - Áp dụng **2 lớp `Drop shadow` chồng nhau** với `Spread` âm (`-4`) và độ mờ thấp (`6%–8%` Chuẩn hệ thống, `Y: 20`, `Blur: 24`) để tạo chiều sâu tự nhiên, nâng nhẹ thẻ lên khỏi nền trắng mà không gây viền đen bẩn xung quanh cạnh thẻ.

  - **Mục 9 (`09.` — Bước `08. DONE MAKING CARD` — mục minh họa cuối)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Header: `uiux_hamad` | `09.`
      - `08.`
      - **`DONE MAKING CARD`**
      - `Your card is ready! Look at the blur gradient, and content. Make sure everything is clear, neat, and looks good.`
      - Card UI hoàn chỉnh: `JULY 21, 7:00 PM EST` · `The future of web design` · `Michael Smith | Jessica Taylor`
    - **Giải thích & Bài học UX/UI**: Kiểm tra tổng thể lần cuối độ mượt của vùng chuyển tiếp mờ dần từ ngực/đầu gối nhân vật xuống nền chữ trắng và độ sắc nét của toàn bộ hệ thống phân cấp chữ trên thẻ.

---

---

### [Chuyên đề 11.09] How to design this blur effect in Figma — Cách thiết kế hiệu ứng Progressive Layer Blur phát sáng cực nghệ trong Figma chỉ với 3 bước

  - **Post ID**: `7693272080531410182`
  - **Views**: `5,611`
  - **Likes / Comments / Saves / Date**: `249` Likes · `0` Comments · `210` Saves · Ngày đăng: `10-6`

- **Nội dung Quy chuẩn Chi tiết**:

  - **Mục 1 (Cover / Trang bìa)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Title: `Progressive Layer Blur Effect`
      - Visual: Khung vuông bo góc gồm 3 mảng màu sắc cạnh `->` Khung vuông hiệu ứng cực quang tím–trắng–đen chuyển mờ mượt mà
      - Subtitle: `Swipe and Learn in 3 steps`
    - **Giải thích**: Hướng dẫn kỹ thuật kết hợp `Progressive Layer Blur` (làm mờ lớp chuyển tiếp) và chế độ hòa trộn `Plus lighter` trong Figma để biến 3 mảng vector phẳng thành nền gradient ánh sáng đa chiều (aurora mesh look).

  - **Mục 2 (`Step 1` — Vẽ 3 mảng hình cơ bản)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Heading: `↓` / `Step 1`
      - Sơ đồ chỉ dẫn 3 lớp bên trong một Frame vuông bo góc (bật `Clip content`):
        - `Shape 1 ->` Mảng lượn sóng màu trắng (`#FFFFFF`) ở góc trên bên trái.
        - `Shape 2 ->` Dải cong chéo màu tím xanh điện (`Electric Violet / Indigo`) ở giữa.
        - `Shape 3 ->` Mảng nền màu đen thẫm (`#0B0B0B` / Chuẩn hệ thống) ở nửa dưới bên phải.
      - Bottom caption: `Draw 3 Shapes`
    - **Giải thích kỹ thuật**: Dùng công cụ Pen (`P`) hoặc các hình Ellipse cắt nhau bên trong một Frame vuông bo góc để tạo 3 dải màu tương phản mạnh: Sáng chói (`Shape 1` Trắng) – Trung gian rực rỡ (`Shape 2` Tím) – Nền tối sâu (`Shape 3` Đen).

  - **Mục 3 (`Step 2` — Thiết lập Progressive Layer Blur & Plus Lighter cho `Shape 1`)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Heading: `↓` / `Step 2`
      - Nhãn chỉ vào mảng trắng trên cùng: `Shape 1`
      - 2 bảng thông số Figma Inspector:
        1. Bảng **`Layer blur`**:
           - Chế độ: `Uniform` | **`Progressive`** (đang chọn)
           - **`Start`: `100`**
           - **`End`: `4`**
        2. Bảng **`Appearance`**:
           - **`Opacity`: `85%`**
           - **`Blend mode`: `Plus lighter`** (menu xổ xuống hiển thị `Plus lighter` đang chọn phía trên `Color dodge` và `Overlay`)
    - **Thông số kỹ thuật cốt lõi**:
      - Áp dụng `Effects -> Layer blur -> Progressive` với **`Start = 100`** và **`End = 4`**: làm một đầu mảng sáng tan nhòe cực rộng (`100px`) hòa vào dải tím, trong khi đầu kia giữ độ tụ sáng sắc hơn (`4px`).
      - Chuyển `Blend mode` sang **`Plus lighter`** ở mức **`85%` Opacity** giúp sắc trắng cộng hưởng độ sáng trực tiếp với lớp tím bên dưới tạo hiệu ứng phát quang neon chân thực thay vì bị đục màu như chế độ `Normal`.

  - **Mục 4 (`Step 3` — Thiết lập Progressive Layer Blur cho `Shape 2`)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Heading: `↓` / `Step 3`
      - Nhãn chỉ vào dải màu tím ở giữa: `Shape 2`
      - Bảng thông số Figma **`Layer blur`**:
        - Chế độ: `Uniform` | **`Progressive`** (đang chọn)
        - **`Start`: `100`**
        - **`End`: `4`**
    - **Thông số kỹ thuật**: Tiếp tục áp dụng `Layer blur -> Progressive` (**`Start: 100`**, **`End: 4`**) lên `Shape 2` để dải tím tan chảy mượt mà xuống nền đen `Shape 3` bên dưới mà không để lại ranh giới gắt.

  - **Mục 5 (`Final Result` — Thành phẩm cuối cùng — mục minh họa cuối)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Heading dưới hình: `↑` / `Final Result`
    - **Giải thích & Ứng dụng thực tế**: Thành phẩm tạo ra một bề mặt ánh sáng sâu thẳm, rất lý tưởng làm nền cho thẻ thành viên AI, icon ứng dụng, hero card hoặc màn hình khóa hiện đại.

---

---

### [Chuyên đề 11.10] How to design this icon effect in Figma — Hướng Dẫn Thiết Kế Hiệu Ứng Icon Kính Phát Sáng 3D Trong Figma

  - **Post ID**: `7691474945590775061`

- **Chi tiết từng mục minh họa & Thông số kỹ thuật Figma (`Mục 1` đến `Mục 6`)**:

  - **Mục 1 (Cover — `idx=0`)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Đầu trang: `` · `GMT+2`
      - Badge: `Figma Tutorial` (kèm logo Figma)
      - Tiêu đề chính: `How I design my Icons` (từ `Icons` được tô vùng chọn xám kèm con trỏ soạn thảo văn bản `I`)
      - Minh họa: Tổ hợp các icon máy bay giấy bo góc squircle phát sáng ba màu (hồng san hô, tím magenta, xanh lam) nổi bật phía trước các icon kính mờ đơn sắc có hiệu ứng làm mờ chuyển tiếp (`progressive blur`).

  - **Mục 4 (`idx=3`) — Bước 3: Đặt biểu tượng vào tâm & Tạo bóng đổ đa lớp bằng Plugin (Add an Icon)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Badge: `Figma Tutorial`
      - Tiêu đề: `Add an Icon`
      - Hướng dẫn: `Add an Icon and use the “Beautiful Shadows” Plugin on the it.` *(nguyên văn trên mẫu thiết kế ghi `on the it.`)*
      - Ghi chú mũi tên chỉ vào cửa sổ plugin: `The settings I used`
    - **Công cụ & Thông số kỹ thuật trong Plugin `"Beautiful Shadows"`**:
      - Icon sử dụng: Biểu tượng máy bay giấy màu trắng (`#FFFFFF`) đặt chính giữa khung.
      - Plugin Figma: **Beautiful Shadows**.
      - Chế độ bóng: `Drop Shadow` (nguồn sáng tròn đặt chính giữa phía trên đỉnh đối tượng).
      - Góc chiếu sáng (`A` — Angle): `90°`
      - Khoảng cách bóng (`D` — Distance): `77`
      - Độ tán mềm nguồn sáng (`☀` — Spread/Softness): `10%`
      - Độ đậm bóng (`👁` — Opacity): `15%`
      - Màu bóng đổ: Đen Chuẩn hệ thống → Nhấn nút `Apply`.

  - **Mục 5 (`idx=4`) — Bước 4: Tạo quầng sáng lan tỏa phía cạnh dưới (Add a color fade)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Badge: `Figma Tutorial`
      - Tiêu đề: `Add a color fade`
      - Hướng dẫn: `Create a [ r ] rectangle, use the same fill with 80% opacity and apply a layer blur. Place it above the existing icon box on the lower end.`
      - Ghi chú mũi tên: `Place it on the lower end`
    - **Thông số kỹ thuật Figma chính xác 100%**:
      - Tạo thêm 1 hình chữ nhật (`R`) dạng dải ngang đặt chồng lên phần cạnh đáy (`lower end`) của hộp icon.
      - **Fill**: Dùng cùng dải màu `Linear` (`#FF76AF` → `#F8494C`) với độ đậm **`80%`**.
      - **Effects**: Bật **`Layer blur`** — Chế độ `Uniform`, thông số **`Blur = 80`** (`80px`), tạo hiệu ứng quầng màu hồng đỏ phát sáng ấm áp tỏa ra từ đáy icon xuống mặt nền trắng.

  - **Mục 6 (`idx=5` — mục minh họa cuối) — Bước 5: Gom nhóm và hoàn thiện bằng hiệu ứng làm mờ chuyển tiếp (Add a progressive blur)**:
    - **Quy tắc & Nhãn chuẩn (English Spec)**:
      - Badge: `Figma Tutorial`
      - Tiêu đề: `Add a progressive blur`
      - Hướng dẫn: `[ Shift + g ] Group everything together and use a progressive blur for the finishing touches.`
    - **Thông số & Giải thích kỹ thuật**:
      - Gom toàn bộ các lớp thành một nhóm (trên mẫu thiết kế hiển thị phím `[ Shift + g ]`; lưu ý trong Figma chuẩn phím tắt Group mặc định là `⌘G` / `Ctrl + G`, còn `Shift + G` là bật/tắt Layout Grids), xoay nghiêng nhẹ góc icon và áp dụng **Progressive Blur** (chế độ `Progressive` trong bảng Blur mới của Figma hoặc plugin Progressive Blur) làm nhòe dần cạnh dưới-trái để tạo chiều sâu trường ảnh (`Depth of Field` / `Tilt-shift`) cực kỳ hiện đại.

---

---

