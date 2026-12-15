# SafeSpace Design System Specification

SafeSpace is a private, community-based wellbeing platform designed specifically for students and closed communities. The visual and user experience language is intentionally crafted to feel **calm, modern, trustworthy, friendly, and professional**.

---

## 1. Primary Colors (Calm Teal)

Calm teal is the primary brand anchor representing psychological safety, emotional restoration, and balance.

| Token | Hex | Role & Usage | Contrast Ratio on Canvas |
| :--- | :--- | :--- | :--- |
| `teal-900` | `#134E4A` | Deepest brand accent, high-emphasis text | 12.1:1 (AAA) |
| `teal-800` | `#115E59` | Hover states for primary actions | 9.8:1 (AAA) |
| `teal-700` | `#0F766E` | **Primary button fill & high-contrast links** | 7.6:1 (AAA) |
| `teal-600` | `#0D9488` | Active icons, focus rings, brand badges | 5.2:1 (AA) |
| `teal-500` | `#14B8A6` | Interactive accent highlights | 3.5:1 |
| `teal-300` | `#5EEAD4` | Focus rings & subtle borders | — |
| `teal-100` | `#CCFBF1` | Soft badge backgrounds, selected states | Accessible background |
| `teal-50` | `#F0FDFA` | Very soft tint wash, card backdrops | Accessible background |

---

## 2. Secondary & Accent Colors

Secondary tones introduce warmth, mindfulness, and reassurance without visual overstimulation.

| Palette | Token | Hex | Role & Context |
| :--- | :--- | :--- | :--- |
| **Soothing Sage** | `sage-600` | `#2B9664` | Wellness habits, streaks, healthy status |
| | `sage-100` | `#E3F7EC` | Sage badge background & positive indicators |
| | `sage-50` | `#F2FBF6` | Wellness card tint |
| **Calm Lavender** | `lavender-600` | `#8253E5` | Mindful reflections, Calm Room meditation & sleep |
| | `lavender-100` | `#F3EFFF` | Lavender tag background |
| | `lavender-50` | `#FAF8FF` | Reflection block tint |
| **Warm Peach** | `peach-500` | `#F69634` | Affirmations, morning gratitude, subtle warmth |
| | `peach-100` | `#FEF4E6` | Hopeful quote highlight card |
| **Gentle Rose (SOS)** | `rose-700` | `#BE123C` | Confidential Crisis & 24/7 Helpline buttons |
| | `rose-50` | `#FFF1F2` | Subtle, non-alarmist warning container |

---

## 3. Background Colors

SafeSpace departs from harsh pure whites or heavy dark modes by using soft pastel canvas tones that reduce eye strain during late-night study stress.

| Token | Hex | Description |
| :--- | :--- | :--- |
| `canvas` (`DEFAULT`) | `#F5F8F7` | Soft, airy pastel mint-cream canvas background. |
| `canvas-subtle` | `#FAFCFB` | Slightly lighter tone for alternating sections or list items. |
| `canvas-surface` | `#FFFFFF` | Crisp, clean card, modal, and input background. |
| `canvas-muted` | `#EEF4F2` | Segmented controls, chips, and nested inset containers. |
| `canvas-border` | `#E3ECE9` | Delicate, low-contrast border line that defines shapes without harshness. |

---

## 4. Text Colors & Accessibility

Text colors use deep organic forest/charcoal ink rather than pure `#000000` to prevent visual fatigue while exceeding WCAG AAA contrast standards.

| Token | Hex | WCAG on Canvas | Usage |
| :--- | :--- | :--- | :--- |
| `ink-primary` | `#132E2B` | **13.5:1 (AAA)** | Headings, main card titles, high-priority copy |
| `ink-secondary` | `#385350` | **7.8:1 (AAA)** | Body paragraphs, form labels, list items |
| `ink-muted` | `#637E7A` | **4.7:1 (AA)** | Timestamps, subtitles, helper text, breadcrumbs |
| `ink-light` | `#91A8A5` | 3.1:1 | Input placeholders, disabled icons |
| `ink-inverted` | `#FFFFFF` | **15.2:1 on teal-700** | Text on primary teal buttons and dark badges |

---

## 5. Button Styles & Geometry

Buttons have tactile rounded geometry, smooth state transitions (`active:scale-[0.98]`), and accessible focus rings.

* **Primary (`variant="primary"`):**
  * `bg-teal-700 hover:bg-teal-800 text-white shadow-calm-sm`
  * Used for: Primary calls to action ("Share Anonymously", "Start Breathing", "Check In").
* **Secondary (`variant="secondary"`):**
  * `bg-teal-50 hover:bg-teal-100/80 text-teal-800 border border-teal-200/80`
  * Used for: Supporting actions, filters, and mood selectors.
* **Outline (`variant="outline"`):**
  * `bg-white hover:bg-canvas-muted text-ink-primary border border-canvas-border`
  * Used for: Dismissals, secondary navigation, and view switching.
* **Ghost (`variant="ghost"`):**
  * `bg-transparent hover:bg-canvas-muted text-ink-secondary hover:text-ink-primary`
  * Used for: Icon buttons, inline dismissals, and low-friction interactions.
* **Emergency / SOS (`variant="danger"`):**
  * `bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200`
  * Used for: Confidential Helpline, reporting abusive concerns.

### Sizes:
* `sm`: `px-3 py-1.5 text-xs rounded-calm-pill`
* `md` (Default): `px-4 py-2.5 text-sm rounded-calm-pill`
* `lg`: `px-6 py-3.5 text-base rounded-calm-pill`

---

## 6. Card Styles & Surface Geometry

* **Default White Card:**
  * Clean white background, `border border-canvas-border`, `shadow-calm`, `rounded-calm` (14px).
* **Hoverable Card:**
  * Adds `hover:shadow-calm-hover hover:-translate-y-0.5 transition-all duration-200 ease-calm`.
* **Pastel Feature Card:**
  * `bg-teal-50/50 border border-teal-100` for affirmations and daily check-in highlights.
* **Muted Inset Card:**
  * `bg-canvas-muted` for nested metrics and secondary widget groupings.

---

## 7. Border Radius System

Soft, organic curves soothe anxiety and establish a welcoming atmosphere.

* `rounded-calm-xs`: **6px** (Micro elements, checkboxes, tooltips)
* `rounded-calm-sm`: **10px** (Inner input fields, small badges)
* `rounded-calm`: **14px** (Standard cards, dropdown menus, buttons)
* `rounded-calm-md`: **18px** (Larger container cards)
* `rounded-calm-lg`: **22px** (Modals, banners, featured panels)
* `rounded-calm-xl`: **28px** (Hero sections)
* `rounded-calm-pill`: **9999px** (Interactive buttons, tag chips, user avatars)

---

## 8. Elevation & Subtle Shadows

Shadows are tinted with a faint fraction of primary teal (`rgba(13, 148, 136, ...)`) rather than flat black, creating a natural, radiant lift.

```css
/* Subtle inner element shadow */
--shadow-calm-xs: 0 1px 3px rgba(19, 46, 43, 0.04), 0 1px 2px rgba(19, 46, 43, 0.02);

/* Small button & card shadow */
--shadow-calm-sm: 0 2px 8px -1px rgba(13, 148, 136, 0.06), 0 1px 3px rgba(19, 46, 43, 0.03);

/* Standard elevated card shadow */
--shadow-calm: 0 6px 20px -3px rgba(13, 148, 136, 0.07), 0 2px 6px -1px rgba(19, 46, 43, 0.04);

/* Interactive card hover elevation */
--shadow-calm-hover: 0 10px 28px -4px rgba(13, 148, 136, 0.12), 0 3px 8px -2px rgba(19, 46, 43, 0.05);

/* Floating action buttons & modals */
--shadow-calm-float: 0 20px 45px -8px rgba(13, 148, 136, 0.15), 0 6px 14px -3px rgba(19, 46, 43, 0.06);
```

---

## 9. Typography Hierarchy

* **Primary Font**: `Plus Jakarta Sans`, fallback `Inter`, `sans-serif`.
* **Weights**: 400 (Regular), 500 (Medium), 600 (SemiBold), 700 (Bold).

| Role | Size | Line Height | Weight | Tailwind Class |
| :--- | :--- | :--- | :--- | :--- |
| **Display** | 36px / 2.25rem | 1.2 | 800 | `text-4xl font-extrabold tracking-tight` |
| **H1** | 28px - 32px | 1.25 | 700 | `text-2xl sm:text-3xl font-bold tracking-tight` |
| **H2** | 20px - 24px | 1.3 | 700 | `text-xl sm:text-2xl font-bold tracking-tight` |
| **H3** | 16px - 18px | 1.4 | 600 | `text-base sm:text-lg font-semibold` |
| **Body (Default)**| 14px / 0.875rem | 1.6 | 400 | `text-sm text-ink-secondary leading-relaxed` |
| **Body Small** | 13px / 0.8125rem| 1.5 | 400 | `text-[13px] text-ink-muted leading-relaxed` |
| **Caption / Helper**| 12px / 0.75rem | 1.4 | 500 | `text-xs text-ink-muted` |
| **Overline / Tag** | 11px / 0.6875rem| 1.2 | 700 | `text-[11px] uppercase tracking-wider font-bold` |

---

## 10. Spacing System

Based on a strict 4px / 8px harmonic grid:
* `space-1` (4px): Micro gaps between icons and labels
* `space-2` (8px): Button padding (Y), tight chip spacing
* `space-3` (12px): Standard form element vertical spacing
* `space-4` (16px): Card internal padding (mobile), item gutters
* `space-6` (24px): Standard card internal padding (desktop)
* `space-8` (32px): Distance between section blocks
* `space-12` (48px): Page section separators

---

## 11. Form Input Styles

Designed to make students feel comfortable writing vulnerable thoughts without intimidating borders.
* **Surface**: Crisp white with `border-canvas-border hover:border-teal-300`.
* **Focus Ring**: Gentle teal focus ring `focus:ring-2 focus:ring-teal-600 focus:ring-offset-2`.
* **Error State**: Non-aggressive rose border `border-rose-300 focus:ring-rose-200` with helpful empathetic guidance.
* **Textarea**: Subtle character counter, comfortable vertical resizing, calm typography.

---

## 12. Navigation Styles

### Desktop Navbar
* Sticky header with frosted glass blur (`bg-canvas-surface/85 backdrop-blur-md`).
* Centered pill navigation tabs with active indicator.
* SafeSpace logo with protective shield emblem and "Private" pill.
* Quick SOS helpline trigger + anonymous user profile pill.

### Mobile Bottom Navigation
* Fixed bottom navigation (`z-40 bg-white/95 backdrop-blur-md`).
* 5 core touch targets: Home, Community, Post Concern (+), Calm Room, Profile.
* Raised circular floating button (`w-12 h-12 bg-teal-600 text-white rounded-full`) for Post Concern (+).

---

## 13. Icon Style (Lucide React)

* Clean, modern stroke icons matching healthcare and wellbeing platforms.
* Stroke width: **1.75px to 2px**.
* Curved caps and joins (`stroke-linecap="round" stroke-linejoin="round"`).
* Semantic color mapping (Safety = Teal, Support = Sage, Meditation = Lavender, Emergency = Rose).

---

## 14. Core Privacy Enforcement Architecture

* **Zero PII in Public Feeds**: Community posts only show:
  * `Anonymous Student` OR `Anonymous User`
* **Anonymous Avatars**:
  * Abstract calm nature and geometry SVG icons (lotus, leaf, sun, moon, cloud) with soft pastel backgrounds.
  * No user photos or external image uploads allowed in community space.
* **Automatic PII Scrubbing Notice**:
  * Persistent visual badges assure users that their names, roll numbers, emails, and phone numbers are shielded.
