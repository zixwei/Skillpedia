---
name: snap_video_by_monz
description: Build a video-downloader Space named "Snap video by Monz" in the user's own Muse — paste a TikTok, YouTube, Facebook, Bilibili, Instagram, or X link to extract the original watermark-free video, with quality options up to 4K, delivered as an iPhone-ready MP4 (H.264 + AAC) that saves straight to the Photos library. Server-side yt-dlp + ffmpeg backend, 80MB max per video, public videos only. Use when the user asks to install or rebuild the Snap video by Monz tool from this package. (Full English specification at the end of this file.)
---

# Snap video by Monz — Video Link Downloader

## Mục đích

Người dùng dán link video từ TikTok, YouTube, Facebook, Bilibili, Instagram
hoặc X → tool bóc ra video gốc **sạch watermark**, cho chọn chất lượng, tải về máy
dạng MP4 xem trước được ngay, và lưu lại vào lịch sử "Đã snap" để tải lại sau.

Tool này sống dưới dạng **một Không gian (Space) dạng fullstack** trong Muse của
người dùng (có backend và cơ sở dữ liệu riêng của Space). Mỗi người cài gói này
sẽ có một bản riêng, lịch sử trống, chạy bằng tài khoản Muse của chính họ.

## Việc Muse nhận gói này phải làm

Khi người dùng gửi gói ZIP này và yêu cầu cài/dựng Snap video by Monz:

1. Tạo một web artifact dạng **fullstack** mới:
   - Tên hiển thị, chính xác từng chữ: `Snap video by Monz`
   - Slug gợi ý: `snap-video-by-monz`
   - Khai báo khả năng đọc web công khai (public web read), không cần connector nào.
2. Dựng đúng giao diện, chức năng và các luật cứng ở dưới.
3. Kiểm chứng thật bằng một link video công khai (xem mục Kiểm chứng) rồi mới giao.

## Giao diện (đúng nguyên văn)

- Tiêu đề lớn: **Snap video** (chữ đen đậm) + **by Monz** (chữ đỏ) trên cùng một dòng.
- Dòng giới thiệu dưới tiêu đề, nguyên văn:
  `Dán link là bóc ra video gốc — sạch watermark, chọn được chất lượng cao nhất.`
- Hàng chip nền tảng: `TikTok` `YouTube` `Facebook` `Bilibili` `Instagram` `X`
- Ô nhập link, placeholder nguyên văn:
  `Dán link TikTok, YouTube, Facebook, Bilibili...`
- Hai nút cạnh nhau: `Dán link` (dán từ clipboard) và nút đỏ `SNAP →`
- Sau khi resolve: thẻ kết quả gồm ảnh bìa (thumbnail), tiêu đề, kênh/người đăng,
  thời lượng, và danh sách mức chất lượng dạng radio để chọn trước khi tải.
- Mục lịch sử, tiêu đề nguyên văn: `Đã snap`
  - Trạng thái trống, nguyên văn: `Chưa snap video nào. Dán link đầu tiên ở trên đi.`
  - Mỗi mục gồm: thumbnail, tiêu đề, dung lượng, các nút `Lưu MP4`, `Tải lại`, `Xoá`.
  - **KHÔNG thêm bất kỳ dòng hướng dẫn/ghi chú nào dưới tiêu đề "Đã snap".**
- Dòng chân trang, nguyên văn:
  `Chạy bằng yt-dlp + ffmpeg · tối đa 80MB mỗi video · chỉ tải video công khai.`
- Ngôn ngữ giao diện: mặc định tiếng Việt, và có **mục chọn ngôn ngữ ở dưới cùng trang** gồm hai lựa chọn `Tiếng Việt` và `English` — chọn English thì TOÀN BỘ dòng chữ trên giao diện (cả các dòng nguyên văn ở trên: nút bấm, trạng thái trống, chân trang) hiển thị bản tiếng Anh tương ứng, và thông báo lỗi từ server cũng trả về đúng ngôn ngữ đã chọn. Lựa chọn ngôn ngữ được lưu lại cho lần mở sau.
- Tối ưu cho iPhone (mobile-first), không tràn ngang.

## Backend

- Dùng **yt-dlp** để resolve link: lấy tiêu đề, người đăng, thumbnail, thời lượng
  và danh sách format (từ thấp tới cao, tối đa 4K nếu nguồn có).
- **Chuẩn hoá URL trước khi bóc (bản sửa 27/11/2026):** link người dùng dán
  phải được server chuẩn hoá trước khi gọi yt-dlp:
  - Đi theo các link rút gọn chính thức (`b23.tv`, `vm.tiktok.com`,
    `vt.tiktok.com`, link share của Facebook…) tới địa chỉ đích thật.
  - Gọt tiền tố ngôn ngữ khỏi URL Bilibili: `bilibili.com/<locale>/video/…`
    (ví dụ `/vi/`) → `bilibili.com/video/…` — để nguyên tiền tố là yt-dlp
    không nhận diện được extractor Bilibili và báo "không tìm thấy" oan.
  - Bỏ các tham số tracking (`spm_id_from`, `vd_source`, `utm_*`…); GIỮ
    tham số `p` (phần) của video Bilibili nhiều phần.
- Dùng **yt-dlp + ffmpeg** để tải format người dùng chọn: nếu nguồn phát hình và
  tiếng tách riêng thì ffmpeg ghép lại thành một file MP4 duy nhất.
- Giới hạn cứng: **tối đa 80MB mỗi video** — format nào vượt thì không cho chọn
  hoặc báo rõ trước khi tải.
- **Chỉ tải video công khai.** Video riêng tư / cần đăng nhập / bị khoá vùng mà
  yt-dlp không lấy được thì báo lỗi rõ ràng cho người dùng, không tìm cách lách.
- **Douyin KHÔNG được hỗ trợ:** server kiểm tra link ngay từ đầu — link thuộc
  douyin.com / v.douyin.com thì từ chối ngay, không gọi yt-dlp, với thông báo
  theo ngôn ngữ đang chọn (tiếng Việt kiểu "Douyin không còn được hỗ trợ nữa…";
  English: "Douyin is no longer supported…"). Lý do: Douyin chặn tải từ server
  bằng cookie tươi và tham số API có chữ ký do JS của nó sinh ra. Mục lịch sử cũ
  là link Douyin (nếu có từ bản trước) vẫn xem/xoá được, chỉ không tải lại được.
- File video lưu vào kho blob của Space; metadata (link gốc, tiêu đề, thumbnail,
  format đã chọn, dung lượng, thời gian) lưu vào cơ sở dữ liệu của Space để hiện
  trong mục "Đã snap".

## Luật cứng về kiến trúc tải (bản sửa 27–28/11/2026 — THAY THẾ cách làm cũ)

Ba thay đổi dưới đây là kiến trúc chuẩn hiện tại. Dựng theo cách cũ (cài
yt-dlp nổi trên môi trường, tải đồng bộ trong một lượt xử lý) là tái tạo lại
đúng chuỗi sự cố đã xảy ra thật — KHÔNG làm vậy.

1. **yt-dlp PHẢI được đóng gói chết vào trong chính Space** tại
   `server/vendor/yt-dlp` (bản zipapp chính thức, ~3MB) và mọi lệnh
   resolve/tải đều gọi đúng file đóng gói này. Lý do: môi trường chạy của
   Space bị dựng lại theo thời gian và yt-dlp cài bằng pip trên môi trường
   **đã biến mất thật hai lần**, làm resolve chết với MỌI link dù link hoàn
   toàn tốt. File nằm trong thư mục của Space thì không lần dựng lại nào gỡ
   được. KHÔNG dựa vào pip install lúc chạy làm đường chính; đường đóng gói
   là đường duy nhất được tin cậy.
2. **Lượt tải PHẢI chạy bằng job nền, không chạy trong một action duy nhất.**
   Cấu trúc: một action `startDownload` khởi động job tải trên server (job
   chạy NGOÀI ngân sách thời gian của từng request) → client poll một action
   `finishDownload` → job xong thì file hoàn chỉnh được chuyển/lưu vào kho
   theo từng khúc (bản chuẩn: khúc 3MB) và dòng lịch sử được ghi/cập nhật.
   Lý do: lượt tải nào kéo dài quá ~30 giây trong một request là **chết lặng**
   ở tầng truyền tải, không lưu được gì và không báo lỗi tử tế — YouTube và
   X dính nặng nhất. Hệ quả phải báo trung thực: nếu tiến trình server khởi
   động lại GIỮA một lượt tải thì job đó mất — giao diện hiện đúng thông báo
   "lượt tải bị gián đoạn, thử lại" chứ không treo im.
3. **YouTube gặp tường bot thì tự thử lại bằng client android:** khi yt-dlp
   trả về lỗi kiểu "Sign in to confirm you're not a bot" với client mặc
   định, resolve/tải thử lại với
   `extractor_args: youtube:player_client=android`. Khi tường đang lên,
   đường này tạm thời chỉ lấy được tới khoảng 360p — nói thẳng giới hạn đó
   cho người dùng, không hứa chất lượng cao trong lúc tường bot.
4. **Ánh xạ lỗi "không tìm thấy" phải HẸP:** chỉ hiện "không tìm thấy video /
   video không còn tồn tại" khi yt-dlp báo rõ tín hiệu không tồn tại/404.
   Tín hiệu bị nền tảng chặn (CDN trả 403 cho IP server — ca Bilibili: thông
   tin video vẫn bóc được nhưng file không tải được từ server) phải hiện
   thông báo riêng kiểu "nền tảng chặn tải từ máy chủ", TUYỆT ĐỐI không rơi
   về "không tìm thấy".

## Luật cứng về báo lỗi (rút ra từ sự cố thật)

- **Báo lỗi phải nói đúng lý do thật**, theo ngôn ngữ người dùng đang chọn:
  thiếu công cụ, link hỏng/không tồn tại, video riêng tư, bị nền tảng chặn,
  lượt tải bị gián đoạn là các lỗi khác nhau và phải hiện khác nhau. TUYỆT
  ĐỐI không giấu lỗi thật rồi thay bằng một câu chung chung kiểu "Không bóc
  được video. Kiểm tra lại link rồi thử lại nhé." — người dùng đã từng bị
  câu đó đánh lừa, tưởng link hỏng trong khi lỗi nằm ở máy chủ.

## Luật cứng về định dạng — chuẩn iPhone (quan trọng nhất)

Đây là bài học đã trả giá bằng lỗi thật, không được bỏ qua:

1. **Ưu tiên format H.264 ngay từ lúc chọn chất lượng:** trong danh sách format,
   ưu tiên codec video `avc1` (H.264) + âm thanh AAC.
2. **Sau khi tải, luôn kiểm tra codec bằng ffprobe.** Nếu video không phải H.264
   hoặc tiếng không phải AAC (rất hay gặp: YouTube phát **AV1** hoặc VP9 đóng trong
   vỏ MP4 ở các mức 1080p+), thì **chuyển mã (transcode) sang H.264 + AAC**
   bằng ffmpeg (`libx264`, `yuv420p`, `aac`, `+faststart`) trước khi lưu.
   - Lý do: file AV1/VP9 trong vỏ .mp4 nhìn vẫn là "MP4" nhưng **iPhone không
     giải mã được** — bấm "Lưu video" trong hộp chia sẻ sẽ im lặng không lưu gì,
     ô xem trước trắng xoá, không hề báo lỗi.
   - File H.264 sau chuyển mã sẽ nặng hơn bản AV1 gốc — đó là bình thường.
3. Nút **Lưu MP4** tuyệt đối KHÔNG được là một thẻ link trỏ thẳng tới URL blob:
   URL blob có tên là chuỗi mã hoá, iOS nhận file thành loại "dữ liệu" chung chung,
   không mở được, không lưu được. Cách làm đúng:
   - `fetch` blob về → đóng gói thành `File` mang tên `<slug-từ-tiêu-đề>.mp4`,
     `type: "video/mp4"`.
   - Nếu trình duyệt hỗ trợ chia sẻ file (`navigator.canShare({ files })`):
     mở `navigator.share({ files })` — trên iOS, người dùng chọn **"Lưu video"**
     là video vào thẳng thư viện Ảnh.
   - Không hỗ trợ thì fallback: tải qua object URL như file download bình thường.
   - Trạng thái lỗi / người dùng huỷ chia sẻ phải được phản ánh trên nút bấm.
4. Nút **Tải lại** ở mỗi mục lịch sử: resolve + tải lại từ link gốc, áp dụng lại
   toàn bộ luật định dạng ở trên, và **thay thế** file đã lưu của mục đó
   (để cứu các file cũ bị sai codec).

## Giới hạn nền tảng phải biết

- Resolve chạy trong một action bình thường (nhẹ). **Tải + ghép + chuyển mã
  chạy bằng job nền** (xem luật kiến trúc ở trên) nên KHÔNG còn bị ngân sách
  ~30 giây của một request giết giữa chừng — video dài nhiều phút vẫn tải
  được trọn, miễn dưới cap 80MB.
- Giới hạn thật còn lại: (a) job tải bị mất nếu server khởi động lại giữa
  lượt tải — báo "bị gián đoạn, thử lại"; (b) YouTube khi tường bot lên thì
  đường android tạm cap ~360p; (c) Instagram cần phiên đăng nhập, Bilibili
  bị CDN chặn tải từ IP server, Douyin không hỗ trợ — ba nền tảng này là
  tường của chính nền tảng, không phải lỗi của tool, và thông báo lỗi phải
  nói đúng như vậy.

## Kiểm chứng trước khi giao (bắt buộc)

- [ ] Resolve một link YouTube công khai thật: ra đúng tiêu đề, thumbnail,
      thời lượng và danh sách chất lượng.
- [ ] Tải thử một clip ngắn: luồng tải + ghép + lưu + hiện trong "Đã snap" chạy hết.
- [ ] ffprobe file kết quả: video = `h264`, audio = `aac`.
- [ ] Bấm thử nút "Lưu MP4": file tải/chia sẻ mang tên `.mp4` đàng hoàng theo
      tiêu đề video (không phải chuỗi mã hoá).
- [ ] Giao diện đúng nguyên văn các dòng chữ ở mục Giao diện, không thừa dòng
      hướng dẫn dưới "Đã snap", không tràn ngang trên mobile.
- [ ] Báo lỗi phân biệt được nguyên nhân: một link hỏng phải cho thông báo
      khác với lỗi thiếu công cụ hay quá giờ — không phải lỗi nào cũng là
      một câu chung chung.
- [ ] Dán thử một link Douyin: bị từ chối ngay với thông báo rõ ràng theo
      đúng ngôn ngữ đang chọn, không phải lỗi yt-dlp khó hiểu.
- [ ] Mục chọn ngôn ngữ ở dưới cùng trang hoạt động: chuyển sang English thì
      toàn bộ giao diện và thông báo lỗi đổi sang tiếng Anh; mở lại trang vẫn
      giữ nguyên lựa chọn.
- [ ] Lịch sử bắt đầu trống — không có dữ liệu mẫu hay dữ liệu của người khác.
- [ ] yt-dlp đóng gói tại `server/vendor/yt-dlp` được dùng thật: kiểm chứng
      trong môi trường KHÔNG có yt-dlp hệ thống mà resolve/tải vẫn chạy.
- [ ] Tải một video dài (vài phút, ví dụ một link X dài): job nền chạy trọn,
      file hoàn chỉnh hiện trong "Đã snap" — không chết ở mốc ~30 giây.
- [ ] Dán một link rút gọn (ví dụ `b23.tv` hoặc `vt.tiktok.com`): resolve ra
      đúng video đích, không báo "không tìm thấy".

## Riêng tư

Gói này chỉ chứa bản đặc tả dựng tool. Không chứa dữ liệu cá nhân, lịch sử tải,
link đã snap, tài khoản, mật khẩu hay token của bất kỳ ai. Bản dựng từ gói này
luôn bắt đầu với lịch sử trống trong Muse của người cài.

---

# ENGLISH SPECIFICATION

## Purpose

The user pastes a video link from TikTok, YouTube, Facebook, Bilibili,
Instagram, or X → the tool extracts the original **watermark-free** video, lets
them pick a quality, downloads it as a previewable MP4, and keeps it in a
"Đã snap" (Snapped) history for later re-download.

The tool lives as a **fullstack Space** inside the user's own Muse (with its
own server backend and database). Everyone who installs this package gets their
own copy, with an empty history, running under their own Muse account.

## What the receiving Muse must do

When the user shares this package and asks to install / build Snap video by Monz:

1. Create a new **fullstack** web artifact:
   - Display name, exactly: `Snap video by Monz`
   - Suggested slug: `snap-video-by-monz`
   - Declare public web read; no connectors are needed.
2. Build the UI, features, and hard rules below — exactly.
3. Verify against a real public link (see Verification) before handing over.

## UI (exact copy)

The UI defaults to Vietnamese; keep these strings verbatim for the Vietnamese UI:

- Big title: **Snap video** (bold black) + **by Monz** (red), on one line.
- Intro line: `Dán link là bóc ra video gốc — sạch watermark, chọn được chất lượng cao nhất.`
  ("Paste a link to extract the original video — watermark-free, with the highest quality options.")
- Platform chips: `TikTok` `YouTube` `Facebook` `Bilibili` `Instagram` `X`
- Link input placeholder: `Dán link TikTok, YouTube, Facebook, Bilibili...`
- Buttons: `Dán link` ("Paste link", from clipboard) and a red `SNAP →` button.
- After resolving: a result card with thumbnail, title, uploader, duration,
  and a radio list of quality options to pick before downloading.
- History section, heading: `Đã snap`
  - Empty state: `Chưa snap video nào. Dán link đầu tiên ở trên đi.`
  - Each item: thumbnail, title, file size, and `Lưu MP4` (Save MP4),
    `Tải lại` (Re-download), `Xoá` (Delete) buttons.
  - **Do NOT add any guidance/note line under the "Đã snap" heading.**
- Footer: `Chạy bằng yt-dlp + ffmpeg · tối đa 80MB mỗi video · chỉ tải video công khai.`
  ("Powered by yt-dlp + ffmpeg · 80MB max per video · public videos only.")
- **Language selector at the very bottom of the page:** two options,
  `Tiếng Việt` and `English`. Choosing English switches EVERY UI string
  (including the verbatim strings above — buttons, empty state, footer) to
  its English equivalent, and server error messages are also returned in the
  selected language. The choice is persisted for the next visit.
- Mobile-first (iPhone), no horizontal overflow.

## Backend

- Use **yt-dlp** to resolve links: title, uploader, thumbnail, duration, and
  the format list (lowest to highest, up to 4K when the source offers it).
- **Normalize the URL before extraction (2026-11-27 fix):** the server must
  normalize the pasted URL before calling yt-dlp:
  - Follow official short links (`b23.tv`, `vm.tiktok.com`, `vt.tiktok.com`,
    Facebook share links…) to their real destination.
  - Strip locale prefixes from Bilibili URLs: `bilibili.com/<locale>/video/…`
    (e.g. `/vi/`) → `bilibili.com/video/…` — with the prefix left in, yt-dlp
    misses the Bilibili extractor and falsely reports "not found".
  - Drop tracking parameters (`spm_id_from`, `vd_source`, `utm_*`…); KEEP
    the `p` (part) parameter of multi-part Bilibili videos.
- Use **yt-dlp + ffmpeg** to download the chosen format; when the source serves
  video and audio separately, ffmpeg merges them into a single MP4.
- Hard cap: **80MB per video** — formats above the cap are not selectable, or
  are flagged clearly before downloading.
- **Public videos only.** Private, login-gated, or region-locked videos that
  yt-dlp cannot fetch must produce a clear error — never attempt to bypass.
- **Douyin is NOT supported:** the server checks the link up front —
  douyin.com / v.douyin.com links are rejected immediately, without calling
  yt-dlp, with a message in the selected language ("Douyin is no longer
  supported…"). Reason: Douyin blocks server-side downloads using fresh
  JS-generated cookies and signed API parameters. Pre-existing Douyin rows
  in the history remain viewable and deletable but cannot be re-downloaded.
- Store video files in the Space's blob storage; store metadata (source URL,
  title, thumbnail, chosen format, size, timestamp) in the Space's database
  for the "Đã snap" history.

## Hard rules on download architecture (2026-11-27/28 fixes — these REPLACE the old approach)

The three changes below are the current standard architecture. Building the
old way (yt-dlp installed loosely into the environment, downloads running
synchronously inside one action) recreates the exact incident chain that
really happened — do NOT build it that way.

1. **yt-dlp MUST be vendored inside the Space itself** at
   `server/vendor/yt-dlp` (the official zipapp, ~3MB), and every
   resolve/download command must call that vendored file. Reason: the
   Space's runtime environment gets rebuilt over time, and a pip-installed
   yt-dlp **really disappeared twice**, killing resolves for EVERY link
   while the links were fine. A file inside the Space's own directory
   survives every rebuild. Do NOT rely on a runtime pip install as the
   primary path; the vendored copy is the only trusted one.
2. **Downloads MUST run as background jobs, never inside a single action.**
   Shape: a `startDownload` action starts a download job on the server (the
   job runs OUTSIDE any single request's time budget) → the client polls a
   `finishDownload` action → when the job completes, the finished file is
   transferred/stored in chunks (reference build: 3MB chunks) and the
   history row is written/updated. Reason: any download running longer
   than ~30 seconds inside one request **died silently** at the transport
   layer, saving nothing and reporting no useful error — YouTube and X
   were hit hardest. Honest consequence: if the server process restarts
   MID-download, that job is lost — the UI must show a truthful
   "download interrupted, please try again" message, not hang silently.
3. **YouTube bot wall → retry with the android client:** when yt-dlp
   returns a "Sign in to confirm you're not a bot" style error with the
   default client, retry resolve/download with
   `extractor_args: youtube:player_client=android`. While the wall is up
   this path caps at roughly 360p — state that limit honestly to the user;
   do not promise high quality during a bot wall.
4. **Keep the "not found" error mapping NARROW:** show "video not found /
   no longer exists" ONLY when yt-dlp reports an explicit
   unavailability/404 signal. Platform-block signals (the CDN returns 403
   to server IPs — the Bilibili case: metadata resolves fine but the file
   cannot be downloaded from a server) must get their own "the platform
   blocks server downloads" message and must NEVER fall through to
   "not found".

## Hard rules on error reporting (from a real incident)

- **Error messages must state the real reason**, in the user's selected
  language: missing tool, broken/nonexistent link, private video, platform
  block, and interrupted download are different failures and must read
  differently. NEVER hide the real error behind one generic line like
  "Could not extract the video. Check the link and try again." — that exact
  line once fooled the user into thinking their link was broken when the
  fault was on the server.

## Hard format rules — iPhone-ready output (most important)

Lessons paid for with real bugs; do not skip them:

1. **Prefer H.264 when picking formats:** prefer video codec `avc1` (H.264)
   with AAC audio in the quality list.
2. **Always probe the downloaded file with ffprobe.** If the video is not
   H.264 or the audio is not AAC (very common: YouTube serves **AV1** or VP9
   inside an MP4 container at 1080p+), **transcode to H.264 + AAC** with ffmpeg
   (`libx264`, `yuv420p`, `aac`, `+faststart`) before storing.
   - Why: an AV1/VP9 file in an .mp4 wrapper still looks like "MP4", but
     **iPhones cannot decode it** — tapping "Save Video" in the share sheet
     silently saves nothing, with a blank preview and no error.
   - A transcoded H.264 file will be larger than the AV1 original. That is normal.
3. The **Save MP4** button must NEVER be a plain anchor to the blob URL: blob
   URLs carry an encoded name, so iOS receives the file as generic "data" that
   cannot be opened or saved. Correct approach:
   - `fetch` the blob → wrap it in a `File` named `<title-slug>.mp4`,
     `type: "video/mp4"`.
   - If file sharing is supported (`navigator.canShare({ files })`), open
     `navigator.share({ files })` — on iOS the user picks **"Save Video"**
     and the video lands in the Photos library.
   - Otherwise fall back to a normal object-URL download.
   - Errors and user cancellations must be reflected in the button's state.
4. The **Re-download** button on each history item re-resolves and re-downloads
   from the source URL, re-applies all format rules above, and **replaces**
   that item's stored file (this rescues older files with the wrong codec).

## Platform limits to know

- Resolving runs inside a normal action (light). **Download + merge +
  transcode run as a background job** (see the architecture rules above),
  so they are no longer killed by the ~30-second per-request budget —
  multi-minute videos download completely, as long as they stay under the
  80MB cap.
- The real remaining limits: (a) a download job is lost if the server
  restarts mid-download — report "interrupted, try again"; (b) during a
  YouTube bot wall the android path caps at ~360p; (c) Instagram needs a
  logged-in session, Bilibili's CDN blocks file downloads from server IPs,
  and Douyin is unsupported — those three are walls of the platforms
  themselves, not bugs in this tool, and error messages must say so.

## Verification (mandatory before hand-over)

- [ ] Resolve a real public YouTube link: correct title, thumbnail, duration,
      and quality list.
- [ ] Download a short clip end to end: download + merge + store + appears in "Đã snap".
- [ ] ffprobe the result: video = `h264`, audio = `aac`.
- [ ] Test the "Lưu MP4" button: the shared/downloaded file has a proper
      title-based `.mp4` name (not an encoded string).
- [ ] UI copy matches the spec verbatim, no extra guidance line under
      "Đã snap", no horizontal overflow on mobile.
- [ ] Error messages distinguish causes: a broken link must read differently
      from a missing-tool or timeout failure — not one generic line for all.
- [ ] Paste a Douyin link: it is rejected immediately with a clear message
      in the selected language, not a cryptic yt-dlp error.
- [ ] The language selector at the bottom works: switching to English turns
      the whole UI and error messages English, and the choice survives a reload.
- [ ] History starts empty — no sample data, nobody else's data.
- [ ] The vendored yt-dlp at `server/vendor/yt-dlp` is really used: verify
      in an environment with NO system yt-dlp that resolve/download still work.
- [ ] Download a long video (several minutes, e.g. a long X link): the
      background job completes and the full file appears in "Đã snap" —
      nothing dies at the ~30-second mark.
- [ ] Paste a short link (e.g. `b23.tv` or `vt.tiktok.com`): it resolves to
      the correct target video, not "not found".

## Privacy

This package contains only the build specification. It contains no personal
data, download history, snapped links, accounts, passwords, or tokens.
Any build from this package starts with an empty history inside the
installer's own Muse.
