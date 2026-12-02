# DESIGN SYSTEM: Warm Analog Studio

## 1. Visual Direction
- **Aesthetic**: Warm, cozy, tactile, and active. Soft linen/parchment in light mode; warm espresso/charcoal in dark mode.
- **Light Mode**:
  - Canvas: `oklch(0.962 0.014 68)` (warm linen)
  - Surface: `oklch(0.988 0.008 68)` (soft paper)
  - Surface Elevated: `oklch(0.935 0.016 64)` (warm sand)
  - Text Primary: `oklch(0.21 0.018 45)` (warm ink)
  - Text Secondary: `oklch(0.46 0.018 48)` (mutedumber)
  - Accent: `oklch(0.56 0.16 34)` (warm terracotta)
- **Dark Mode** (`[data-theme="dark"]`):
  - Canvas: `oklch(0.165 0.014 48)` (warm espresso)
  - Surface: `oklch(0.205 0.015 48)` (roasted carbon)
  - Surface Elevated: `oklch(0.25 0.018 48)` (warm slate-wood)
  - Text Primary: `oklch(0.94 0.012 68)` (warm cream)
  - Text Secondary: `oklch(0.72 0.015 62)` (soft sand)
  - Accent: `oklch(0.70 0.15 42)` (warm amber-terracotta)

## 2. Typography
- **Display**: `Bricolage Grotesque` (expressive, warm geometric-humanist), `text-wrap: balance`.
- **Body**: `Inter` (clean, legible), `line-height: 1.65`, `65ch` max measure.
- **Mono**: `JetBrains Mono` for timestamps, tags, and technical metadata.

## 3. Motion & Interactivity
- **Spring Physics**: Tactile, responsive springs (`stiffness: 380, damping: 28`) for pill tabs, cards, and expandable drawers.
- **Reduced Motion**: Every animated component respects `prefers-reduced-motion: reduce`.
- **Balance**: Interactive elements (filterable projects, craft explorer, live time/status pill, copy email, theme toggle, desk colophon) are purposeful and calm—never noisy.
