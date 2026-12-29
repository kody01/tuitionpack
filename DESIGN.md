# Design System Specification (DESIGN.md)

## 1. Aesthetic Direction & Persona
- **Theme:** Editorial Precision Fintech Workbench (Light Daylight Ledger)
- **Audience:** High school students (ages 14–18), parents, and school counselors comparing real financial aid letters and funding tradeoffs.
- **Mood:** Calm, trustworthy, razor-sharp, mathematical clarity. Feels like a thoughtfully crafted financial ledger and engineering instrument — never loud, never neon, never childish, never generic SaaS slop.
- **Character & Identity:** Crisp cool-stone studio paper canvas (`#F4F6F8`), solid white sheets bordered by crisp 1px hairlines (`#DCE2E9`), deep navy-slate ink (`#0D1B2A`), evergreen money/optimal signal (`#17594A`), and cobalt interactive focus/action signal (`#234EB8`).

## 2. Color Palette & Tokens
- **Canvas & Surfaces:**
  - `--bg-canvas: #F4F6F8`
  - `--bg-surface: #FFFFFF`
  - `--bg-recessed: #EBF0F4`
  - `--bg-optimal: #E6F3EE`
- **Typography Ink:**
  - `--ink-primary: #0D1B2A` (contrast ~16.5:1 on white)
  - `--ink-secondary: #485668` (contrast ~7.1:1 on white)
  - `--ink-tertiary: #5C6B7F` (contrast ~5.1:1 on white — WCAG AA safe)
- **Brand & Semantic Accents:**
  - `--accent-evergreen: #17594A` (optimal pack, grants, savings, primary action)
  - `--accent-evergreen-hover: #114539`
  - `--accent-cobalt: #234EB8` (active focus ring, loan bar, slider thumb, frontier cursor)
  - `--accent-cobalt-soft: #EAF0FC`
  - `--status-amber: #A14A07` (manageable debt caution)
  - `--status-amber-soft: #FDF2E4`
  - `--status-danger: #A61B1B` (high debt stress / over weekly hours cap)
  - `--status-danger-soft: #FDECEC`
- **Borders:**
  - `--border-subtle: #DCE2E9`
  - `--border-strong: #BFC9D5`
  - `--border-optimal: #17594A`

## 3. Typography Rules
- **Display & Headings:** `Outfit` (crisp geometric character with high x-height, distinct from generic system sans)
- **UI & Body Copy:** `Plus Jakarta Sans` (clean, warm, legible at 13–15px)
- **Numeric Data & Currency:** `JetBrains Mono` strictly for aligned `tabular-nums` currency figures, loan rates, hours, and solver readouts — never for headings.
- **Scale & Leading:**
  - H1: `clamp(1.75rem, 3vw, 2.35rem)` / `line-height: 1.12` / `letter-spacing: -0.025em` / `text-wrap: balance`
  - H2: `1.125rem` / `line-height: 1.25` / `letter-spacing: -0.015em`
  - H3: `0.98rem` / `line-height: 1.3`
  - Body: `0.9rem–0.95rem` / `line-height: 1.55`

## 4. Layout & Spacing Scale (8pt Grid)
- Spacing units: `4px, 8px, 12px, 16px, 24px, 32px, 48px`
- Max container width: `1240px`, centered, horizontal padding `24px` (`16px` mobile)
- Hero composition: Asymmetric editorial overview anchored by the crisp TuitionPack logo mark, plain active-voice headline, live scenario KPI strip with hairline top rules (not 4 identical shadowed float cards), and zero filler badges.
- Elevation discipline: Flat architectural borders by default; subtle elevation shadow ONLY on focused/optimal winner card, active modals, and floating toast. One glassmorphic element max (sticky topbar).

## 5. Component Specifications
- **Border Radius Hierarchy:**
  - Outer workspace sheets & modal dialogs: `12px`
  - Inner data trays, summary callouts & cards: `8px`
  - Buttons, selects, text inputs: `6px`
  - Real status tags: `999px` (only for functional status, never decorative hype)
- **Interactive Tap Targets:** All buttons, tabs, dropdowns, and checkboxes hit comfortable `>= 40–44px` hit areas on touch viewports.
- **Focus Visibility:** Crisp `2px solid var(--accent-cobalt)` outline with `2px` offset on `:focus-visible`.

## 6. Motion & Micro-Interactions
- Easing curve: `cubic-bezier(0.16, 1, 0.3, 1)`
- Respect `prefers-reduced-motion: reduce`.
- Stateful transitions: subtle `transform` press compression (`scale(0.98)`) on buttons, gentle tab panel opacity/translateY reveal (180ms), smooth SVG bar/curve reflow answering user input. No random floating or looping animations.

## 7. Copywriting & Honesty Standards
- Zero em-dash (`—`) filler in UI copy; use commas, periods, or colons.
- Zero AI marketing buzzwords ("AI-powered", "revolutionary", "seamless", "unlock").
- Active-voice button labels ("Print report", "Auto-pack optimal bundle", "Add college").
- Clearly mark illustrative sample scenarios as estimates.
