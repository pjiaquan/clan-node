---
version: alpha
name: Clan Node Design System
colors:
  primary: "#4F46E5"
  primary-hover: "#4338CA"
  primary-soft: "#EEF2FF"
  brand-gradient-end: "#764BA2"
  neutral-bg: "#F8FAFC"
  surface: "#FFFFFF"
  surface-soft: "#F1F5F9"
  text-primary: "#1E293B"
  text-strong: "#0F172A"
  text-muted: "#64748B"
  border: "#DBE3F0"
  border-strong: "#CBD5E1"
  dark-bg: "#0B1220"
  dark-surface: "#111827"
  dark-surface-soft: "#1F2937"
  dark-text: "#E2E8F0"
  dark-muted: "#94A3B8"
  dark-border: "#334155"
  success: "#047857"
  success-bg: "#ECFDF5"
  success-border: "#A7F3D0"
  warning: "#AE5F05"
  warning-bg: "#FFFBEB"
  danger: "#B91C1C"
  danger-hover: "#991B1B"
  danger-bg: "#FEF2F2"
  danger-border: "#FECACA"
  info: "#1D4ED8"
  info-bg: "#EFF6FF"
  info-border: "#BFDBFE"
  gender-male: "#3B82F6"
  gender-female: "#EC4899"
  gender-other: "#8B5CF6"
  edge-parent-child: "#6366F1"
  edge-spouse: "#EC4899"
  edge-ex-spouse: "#9CA3AF"
  edge-sibling: "#10B981"
  edge-in-law: "#F59E0B"
  edge-selected: "#EF4444"
typography:
  display:
    fontFamily: "system-ui, -apple-system, 'Noto Sans TC', 'Segoe UI', Roboto, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 700
    lineHeight: 1.3
  h1:
    fontFamily: "system-ui, -apple-system, 'Noto Sans TC', 'Segoe UI', Roboto, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 700
    lineHeight: 1.35
  h2:
    fontFamily: "system-ui, -apple-system, 'Noto Sans TC', 'Segoe UI', Roboto, sans-serif"
    fontSize: "1.05rem"
    fontWeight: 600
    lineHeight: 1.4
  body-md:
    fontFamily: "system-ui, -apple-system, 'Noto Sans TC', 'Segoe UI', Roboto, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.55
  body-sm:
    fontFamily: "system-ui, -apple-system, 'Noto Sans TC', 'Segoe UI', Roboto, sans-serif"
    fontSize: "0.85rem"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "system-ui, -apple-system, 'Noto Sans TC', 'Segoe UI', Roboto, sans-serif"
    fontSize: "0.78rem"
    fontWeight: 600
    lineHeight: 1.4
rounded:
  xs: "4px"
  sm: "6px"
  md: "10px"
  lg: "14px"
  xl: "16px"
  pill: "999px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "32px"
---

## Overview
Clan Node (家族譜圖) is a bilingual (Traditional Chinese `zh-TW` and English `en`) graph-based family tree and genealogy management application with role-based access control, MFA/Passkey security, graph layers, customizable kinship titles, audit logs, and encrypted backups.

The visual character balances **warm archival clarity** (easy for elders and family members to read on desktop or phone) with **crisp administrative structure** (clean tables, structured modals, and predictable controls). Every non-graph page shares a single unified shell instead of per-page duplicated styles.

## Colors
Color usage is split into four strict layers so light and dark themes map 1:1 through CSS custom properties without per-component overrides.

- **Brand & Primary Actions**: Anchor on **Indigo (`{colors.primary}`)** for solid primary buttons, active tabs, and focus rings. Compared to the legacy `#667EEA`, `#4F46E5` delivers markedly stronger contrast with white text (aim for WCAG AA ≥ 4.5:1 across all buttons). Reserve the `{colors.primary}` → `{colors.brand-gradient-end}` gradient strictly for the compact page header bar and authentication backdrop.
- **Light Surfaces & Neutrals**: Canvas uses `{colors.neutral-bg}`, elevated cards/modals use `{colors.surface}`, subtle secondary panels use `{colors.surface-soft}`, hairline borders use `{colors.border}` (controls use `{colors.border-strong}`). Primary copy uses `{colors.text-primary}` / `{colors.text-strong}`, metadata uses `{colors.text-muted}`.
- **Dark Mode Parity**: Map directly to `{colors.dark-bg}`, `{colors.dark-surface}`, `{colors.dark-surface-soft}`, `{colors.dark-text}`, `{colors.dark-muted}`, and `{colors.dark-border}`. Verify muted label contrast on `{colors.dark-surface-soft}` before shipping.
- **Semantic Status**: Success (`{colors.success}` on `{colors.success-bg}`), Warning (`{colors.warning}` on `{colors.warning-bg}`), Danger (`{colors.danger}` on `{colors.danger-bg}`), and Info (`{colors.info}` on `{colors.info-bg}`).
- **Genealogy Domain Semantics** (never repurpose for general UI):
  - Gender accent: Male `{colors.gender-male}`, Female `{colors.gender-female}`, Other `{colors.gender-other}`.
  - Relationship edges: Parent-child `{colors.edge-parent-child}`, Spouse `{colors.edge-spouse}`, Ex-spouse `{colors.edge-ex-spouse}`, Sibling `{colors.edge-sibling}`, In-law `{colors.edge-in-law}`, Selected edge `{colors.edge-selected}`.

## Typography
The app is bilingual (`zh-TW` default content alongside English UI switching). Rely on a clean CJK-ready sans-serif stack prioritizing `Noto Sans TC` with native system fallbacks.

- **Display (`display`)**: Auth card title and empty-state headings.
- **Page Heading (`h1`)**: Top bar titles inside the unified admin shell (clickable to return to the family graph).
- **Section Heading (`h2`)**: Modal titles, settings panels, and backup cards.
- **Body (`body-md`, `body-sm`)**: Forms, tables, notices, and modal descriptions.
- **Label (`label`)**: KPI labels, form labels, table column headers, and status pills. Avoid all-caps tracking on Chinese text.

## Layout
- **Spacing Scale**: Strict 4px/8px grid (`xs: 4px`, `sm: 8px`, `md: 16px`, `lg: 24px`, `xl: 32px`).
- **Breakpoints** (consolidate to a consistent set):
  - Mobile: `< 640px` (tables convert to stacked cards; modals become full-width or bottom-sheet dialogs; account for `env(safe-area-inset-bottom)`).
  - Tablet / Compact Landscape: `640px – 1023px`.
  - Desktop: `>= 1024px`.
- **Unified Non-Graph Shell**: Sticky header height `~56–64px` (control height `2.35rem` / ~38px for touch ergonomics), centered main container `min(1180px, calc(100vw - 2rem))`, generous bottom scroll clearance.
- **Graph Canvas**: Full viewport (`100dvh × 100vw`), floating minimal toolbar above the React Flow dot-grid canvas; zero permanent sidebars blocking mobile touch pan/zoom.

## Elevation & Depth
Prefer **crisp 1px borders (`{colors.border}`)** over heavy shadows for cards and tables on flat surfaces. Reserve stronger shadows exclusively for floating layers:
- **Level 0 (Flat)**: Page canvas, inline inputs, table rows.
- **Level 1 (Card)**: KPI cards, settings panels, person node cards (`0 6px 18px rgba(15, 23, 42, 0.06)` in light mode).
- **Level 2 (Floating Control)**: Graph header toolbar, overflow menus, tooltips, person node drag/floating state.
- **Level 3 (Modal / Dialog)**: Centered dialogs and confirm sheets with a subtle translucent backdrop (`rgba(15, 23, 42, 0.45)`).

## Shapes
- **Inputs & Standard Buttons**: `{rounded.md}` (`10px`).
- **Cards, Panels & Table Containers**: `{rounded.lg}` (`14px`).
- **Modals & Auth Cards**: `{rounded.xl}` (`16px`).
- **Badges, User Chips & Avatars**: `{rounded.pill}` (`999px`) / circular (`50%`).
- **Micro-indicators & Tooltips**: `{rounded.sm}` (`6px`) or `{rounded.xs}` (`4px`).

## Components
```yaml
components:
  page-header:
    background: "{colors.primary}"
    textColor: "#FFFFFF"
    minHeight: "56px"
    padding: "{spacing.sm} {spacing.md}"
  button:
    primary:
      backgroundColor: "{colors.primary}"
      hoverBackgroundColor: "{colors.primary-hover}"
      textColor: "#FFFFFF"
      borderRadius: "{rounded.md}"
      padding: "{spacing.sm} {spacing.md}"
    secondary:
      backgroundColor: "{colors.surface}"
      borderColor: "{colors.border-strong}"
      textColor: "{colors.text-primary}"
      borderRadius: "{rounded.md}"
      padding: "{spacing.sm} {spacing.md}"
    ghost-on-header:
      backgroundColor: "rgba(255, 255, 255, 0.14)"
      borderColor: "rgba(255, 255, 255, 0.32)"
      textColor: "#FFFFFF"
      borderRadius: "{rounded.md}"
    danger:
      backgroundColor: "{colors.danger-bg}"
      borderColor: "{colors.danger-border}"
      textColor: "{colors.danger}"
      borderRadius: "{rounded.md}"
  card:
    backgroundColor: "{colors.surface}"
    borderColor: "{colors.border}"
    borderRadius: "{rounded.lg}"
    padding: "{spacing.md}"
  modal:
    backgroundColor: "{colors.surface}"
    borderColor: "{colors.border}"
    borderRadius: "{rounded.xl}"
    padding: "{spacing.lg}"
  badge:
    borderRadius: "{rounded.pill}"
    fontSize: "0.75rem"
    fontWeight: 600
    padding: "2px 10px"
  person-node:
    backgroundColor: "{colors.surface}"
    borderRadius: "{rounded.lg}"
    padding: "{spacing.sm} {spacing.md}"
    avatarSize: "48px"
    borderWidth: "2px"
```

Key component behaviors:
- **Modals & Confirmation Dialogs**: Replace all native `window.prompt()` and `window.confirm()` calls with custom accessible modals supporting `Escape` close, focus trapping, clear Cancel/Confirm hierarchy, and passphrase masking for encrypted backup export/import.
- **Person Node Card**: Keep `4` directional React Flow connector zones intact; gender color applies to border and fallback avatar background; long Chinese names and kinship titles truncate cleanly with hover/tap tooltips.
- **Edit Person Modal**: Group dense fields (Identity & Lock, Account Invite, Avatar Gallery/Crop, Partial Dates/Times, Custom Fields) with clear visual separation and a sticky action footer.
- **Page Overflow Menu**: Single consistent overflow menu (`PageHeaderMenu`) across every non-graph page displaying current username, back to graph, theme toggle, language switch, and role-appropriate links.

## Do's and Don'ts
- **Do** use semantic CSS variables mapped to `:root` and `:root[data-theme='dark']` instead of duplicating per-page dark-mode overrides.
- **Do** reuse one unified shell (`page-header`, `page-main`, `panel`, `btn`, `table`, `dialog`) across Account, Users, Sessions, Notifications, Audit Logs, Kinship Labels, Graph Settings, and Data Management.
- **Do** preserve keyboard accessibility (`Escape` closes modals, visible `:focus-visible` outlines, `aria-label` on icon-only controls) and verify both `zh-TW` and `en` text lengths.
- **Do** use gender and relationship edge colors consistently with graph settings defaults and ensure distinguishability in both light and dark modes.
- **Don't** introduce Tailwind utility classes alongside plain CSS; translate Stitch visual outputs directly into the project's CSS variables and React components.
- **Don't** use raw `window.prompt()` or `window.confirm()` for sensitive flows such as encrypted backup passphrases, layer deletion, or account revocation.
- **Don't** scatter `#667EEA → #764BA2` gradients onto content cards, tables, or inline buttons; reserve gradients for top chrome and auth backdrops only.
- **Don't** use real family names, avatars, or email addresses inside design prompts or Stitch prototypes.
