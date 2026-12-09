---
name: uxui-forms-states-uxwriting
description: >-
  Build high-converting Forms, accessible Input Fields, Profile Settings screens, Empty States, Loading Skeletons/Optimistic UI, and clear UX Microcopy (Bad -> Good -> Great error messages, dialogs, permissions, tooltips, notifications). Use when creating forms, login/signup/checkout flows, empty states, loading states, or writing UI copy and error messages.
---

# Forms, Input Specs, System States & UX Writing (`Bad -> Good -> Great`)

## Overview
Eliminates form abandonment, dead-end empty screens, jarring spinners, and robotic error messages through exact input anatomy and human-first UX copywriting formulas.

For all 13 unabridged lessons and `Bad -> Good -> Great` side-by-side rewrites:
- Forms, Inputs, Settings, Empty & Loading States: [module-07-forms-and-states.md](./references/module-07-forms-and-states.md)
- UX Writing & Microcopy: [module-08-ux-writing.md](./references/module-08-ux-writing.md)

---

## 1. Anatomy of a Senior Input Field ("Placeholder Is Not a Label")

```text
  Email address                          <-- 1. Persistent Label ABOVE (14-15px Semibold, #1F2328)
┌──────────────────────────────────────┐
│ name@company.com                     │ <-- 2. Field: 48-56px tall, 8-12px radius, 1.5px border (#79747E >=3:1),
└──────────────────────────────────────┘     input font >= 16px (prevents iOS Safari auto-zoom!), 12-16px h-padding
  We'll send your receipt here.          <-- 3. Persistent Helper / Inline Error UNDER (12-13px, never inside placeholder)
```

### Nine Non-Negotiable Form UX Rules
1. **Single-Column Layout Always**: Multi-column forms zig-zag eye tracking and slow completion (only pair tightly coupled sub-fields like `MM/YY + CVC` or `City + ZIP`).
2. **Left-Align Labels Directly Above Inputs**: Fastest scan path on both desktop and mobile (never right-aligned labels or disappearing placeholders).
3. **Mark Rare `(Optional)` Fields Instead of Red Asterisks (`*`) Everywhere**: If 90% of fields are required, cluttering every label with `*` adds anxiety; label only the optional minority `(Optional)`.
4. **Match Field Width & Keyboard to Expected Input**: Use `type="email"`, `inputmode="numeric"`, `autocomplete="..."`, password visibility eye toggle, and single `Full name` / `Email` fields instead of splitting `First/Middle/Last` unnecessarily.
5. **Inline Validation on Blur (After Typing, Not Mid-Keystroke)**: Show specific red border + icon + fix instruction right beneath the offending input; preserve all typed data on error!
6. **Group Long Forms (>6 fields) into Logical Chunks or Multi-Step Progress**.
7. **Actionable Submit Button**: `"Create free account"` or `"Pay $29.00"` — never generic `"Submit"`.
8. **Switches vs Checkboxes**: Toggle Switch = instant live setting change (no Save button); Checkbox = selection submitted later via form button (and ideal for Terms consent).
9. **Profile & App Settings Screens**: Group into `4–6` scannable categories with leading icons, clear plain-language labels, current value previews on the right (`Language: English >`), safe defaults, and isolated danger zone (`Log out` / `Delete account`).

---

## 2. Empty States & Loading States Engineering

### A. Empty State 3-Part Formula (`Context + Direction + Action`)
- **Bad (`❌`)**: `"No items"` or blank white table (user wonders if the app is broken).
- **Great (`✅`)**:
  1. **Context (Headline + subtle icon/illustration)**: *"No invoices yet"* (explains clearly why it's empty).
  2. **Direction (1–2 line benefit/instruction)**: *"Create your first invoice to get paid online and track overdue balances automatically."*
  3. **Action (Primary CTA right inside the empty state)**: `[+ Create first invoice]` (or sample template trigger).

### B. Loading State 3-Tier Rule ("Loading Is Not Just a Spinner")
1. **Page / Card Layout Load (`200ms – 3s`)** -> **Skeleton Screen** matching exact geometry of incoming content (shimmer pulse, zero layout shift).
2. **Long Background Process (`> 3s`: export, upload, AI generation)** -> **Determinate Progress Bar** + step/time copy (`"Rendering video — 64% (~12s left)"`).
3. **Micro-Interactions (`< 300ms`: Like, Bookmark, Archive, Reorder)** -> **Optimistic UI**: Update the UI state *instantly* on tap, sync in background, and roll back with an Undo toast only if the network fails.

---

## 3. UX Writing Formulas (`Bad -> Good -> Great`)

| Surface | Bad (`❌`) | Good (`⚠️`) | Great (`✅` — Senior Formula) |
|---|---|---|---|
| **Error Message** (`What + Why + Next`) | `"Error 403"` | `"Access denied."` | **"This file is private."** *"Ask the owner for view access, or switch to a connected workspace account."* `[Request access]` |
| **Destructive Confirmation** (`Consequence + Specific Verb`) | `"Are you sure? [Yes] [No]"` | `"Delete project? [Cancel] [OK]"` | **"Delete 'Q4 Launch'?"** *"All 18 videos and comments will be permanently removed. This can't be undone."* `[Cancel]` `[Delete project]` |
| **Permission Prompt** (`Benefit before System Prompt`) | Immediate OS popup on launch | `"Allow camera access"` | **"Scan receipts in one snap"** *"Allow camera access so we can auto-fill merchant, date, and totals for you."* `[Continue]` `[Not now]` |
| **404 Page** | `"404 Not Found"` | `"Page doesn't exist."` | **"This page moved or no longer exists."** *"Check the URL, search below, or head back to your dashboard."* `[Go to dashboard]` |
| **Desktop Tooltip** | Repeat button text `"Lock"` | `"Lock document"` | **"Lock page editing (`⌘L`)"** *(Action + keyboard shortcut in `<= 6` words)* |
| **Push Notification** | `"Check out our app!"` | `"Your weekly report is ready."` | **"You saved 4.2 hours this week"** *"Tap to see which workflows ran fastest."* *(Specific user value upfront)* |

### Multilingual UX Microcopy Adaptation (`EN · VI · JA · Global`)
Always write UI copy natively in the product's target language(s) — never ship literal machine-translated calques:
- **English (`en`)**: Concise active voice, verb-first CTAs (`"Create project"`, `"Keep editing"`, `"Delete project"`), Sentence case.
- **Tiếng Việt (`vi`)**: Tự nhiên, lịch sự, trực diện bằng động từ hành động (`"Tạo dự án mới"`, `"Tiếp tục chỉnh sửa"`, `"Xóa dự án"`, `"Chưa có hóa đơn nào — Tạo hóa đơn đầu tiên để theo dõi thanh toán tự động"`); tránh dịch máy kiểu thụ động dài dòng (`"Sự xóa dự án đã được thực hiện"` ❌) hoặc dùng từ mơ hồ (`"Đồng ý / Hủy bỏ"` chung chung khi xóa dữ liệu ❌).
- **日本語 (`ja`)**: Chuẩn văn phong giao diện lịch sự ngắn gọn (`です・ます` cho thông báo giải thích: `"このファイルは非公開です。オーナーに閲覧権限をリクエストしてください。"`, danh động từ ngắn gọn cho nút hành động: `"プロジェクトを作成"`, `"削除する"`, `"キャンセル"`).
- **Bilingual / Localized Apps (`i18n` keys)**: Keep dynamic variables intact (`{count}`, `{projectName}` — never concatenate split sentence fragments in code because word order flips across EN/VI/JA/DE!) and support pluralization rules (`Intl.PluralRules` / ICU MessageFormat).
