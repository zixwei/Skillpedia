---
name: uxui-laws-and-psychology
description: >-
  Apply the 14 foundational UX Psychology Laws (Fitts, Hick, Jakob, Miller, Proximity, Similarity, Von Restorff, Peak-End, Aesthetic-Usability, Tesler, Doherty Threshold, Goal Gradient, Occam's Razor), Senior multi-state UX thinking, and standard UI component taxonomy. Use when structuring user flows, reducing cognitive load, improving conversion, critiquing UX architecture, or explaining why an interface feels intuitive or confusing.
---

# UX Laws, Psychology & Senior Product Mindset

## Overview
Translates behavioral psychology and Senior UX product thinking into concrete interface decisions. Great UX is invisible because it aligns with human memory, motor control, and mental models rather than fighting them.

For all 15 unabridged lessons and visual examples, read [module-01-laws-and-glossary.md](./references/module-01-laws-and-glossary.md).

---

## 1. Junior vs Senior UX Mindset ("Design Every Reality")

- **UX vs UI Distinction**:
  - **UX (Skeleton & Flow)**: Information architecture, task steps, edge-case recovery, cognitive load, and ergonomics (*"Does it solve the problem effortlessly?"*).
  - **UI (Surface & Senses)**: Visual hierarchy, typography, color contrast, spacing, and micro-interactions (*"Does it guide the eye and feel trustworthy?"*).
- **Shift from Screen Design to State Design**:
  - **Junior**: Designs only the best-case screen with 12 perfect items, short names, and instant network.
  - **Senior**: Designs against **Real Users** (strangers in a hurry), **Real Content** (0 items, 500 items, 3-line German labels, missing avatars), and **Real Devices** (one-handed thumb reach, glare, slow 3G):
    1. **Empty State**: What if the user has `0` projects/orders?
    2. **Loading State**: What appears during a `300ms`–`5s` fetch?
    3. **Error / Partial Failure**: What if payment fails, email is taken, or connection drops?
    4. **Success / Confirmation**: How does the user know their action persisted?

---

## 2. Operational Matrix of the 14 Core UX Laws

| UX Law | Psychological Principle | Mandatory Interface Rule |
|---|---|---|
| **1. Jakob's Law** | Users spend most of their time on other apps and expect yours to work the same way. | Keep standard placements (logo top-left, search top, cart top-right, mobile nav bottom `3–5` tabs, OAuth buttons standard). Innovate on value, never on basic navigation conventions. |
| **2. Fitts's Law** | Time to acquire a target depends on distance to and size of the target. | Primary CTAs must be large (`48–56px` height, full-width on mobile forms) and placed in the natural **Thumb Zone** (bottom of mobile screen) or right beside the active input context. Keep destructive actions smaller and further away. |
| **3. Hick's Law** | Decision time increases logarithmically with the number and complexity of choices. | Limit primary nav to `<= 5` mobile tabs (`<= 6–8` web items); use progressive disclosure, smart defaults, and categorized filters instead of dumping 20 options at once. |
| **4. Miller's Law** | Working memory holds **`7 ± 2` (`5–9`) chunks** of information at once. | Chunk phone numbers/credit cards (`4444 2222 1111`), group settings into `3–5` items per section, and cap dashboard KPI rows at `3–4` cards. |
| **5. Law of Proximity** | Objects near each other are perceived as a single functional group. | Gap between a heading/label and its own content (`4–8px`) MUST be noticeably tighter than the gap to the previous section/field (`16–32px`). |
| **6. Law of Similarity** | Elements sharing color, shape, or size are perceived as having the same function. | Every interactive link/button of the same tier must look identical across the app; never use your primary button pill style for non-clickable static tags/badges! |
| **7. Von Restorff Effect** | Among similar items, the one distinctive item is remembered and clicked most. | Give ONLY the 1 Primary CTA (or Recommended pricing tier) the high-contrast filled brand accent; keep sibling options neutral/outlined. |
| **8. Peak-End Rule** | Users judge an experience by its **most intense moment (Peak)** and its **Ending**, not the average. | Turn friction peaks (errors, waits) into helpful moments, and celebrate task completion (checkout success, onboarding finish) with clear, reassuring confirmation. |
| **9. Aesthetic-Usability Effect** | Visually clean, harmonious interfaces are perceived as easier to use and more trustworthy. | Crisp alignment, `8pt` rhythm, and balanced contrast earn user patience for minor functional hiccups — messy UI destroys trust before features are even tested. |
| **10. Tesler's Law (Conservation of Complexity)** | Every process has irreducible complexity; either the system absorbs it or the user suffers it. | Auto-detect city/state from ZIP, auto-format dates/cards, pre-fill smart defaults, and infer defaults in code rather than adding extra form fields. |
| **11. Doherty Threshold** | Productivity soars when system feedback arrives in **`< 400ms`**. | Provide instant `<100ms` press/optimistic UI states, skeleton screens within `200ms`, and progress feedback whenever operations exceed `400ms`. |
| **12. Goal Gradient Effect** | Motivation accelerates as users see themselves getting closer to completion. | Show step indicators (`Step 2 of 3`), onboarding checklists, and pre-endowed progress bars (start visually slightly past `0%`). |
| **13. Occam's Razor** | Among competing designs that solve the task equally, the simplest one with fewest elements wins. | Remove decorative shapes, redundant helper paragraphs, duplicate nav links, and unnecessary confirmation steps. |
| **14. Core Principles** | **Simplicity · Consistency · Visual Hierarchy · Immediate Feedback** | Every interactive control must visually communicate *affordance* before interaction and *feedback* immediately upon interaction. |

---

## 3. Standard UI Element Taxonomy Check
Use exact component names in specs and code (never confuse them):
- **Input Controls**: Checkbox (multi-select), Radio Button (single-select `<=5`), Toggle Switch (instant binary state, no Save button), Dropdown (`>=6` options), Slider (approximate range), Stepper (small integer count), Chips/Tags (filter/attribute pills).
- **Navigation**: Breadcrumbs (hierarchy trail `Home > Category > Item`), Pagination, Tab Bar / Segmented Control, Sidebar, Hamburger/Bento Menu.
- **Feedback & Overlays**: Tooltip (hover/focus hint), Snackbar/Toast (non-blocking transient status), Modal/Dialog (blocking confirmation), Bottom Sheet (swipeable contextual panel), Skeleton / Progress Bar / Loader, Badge (notification count/dot).
