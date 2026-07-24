/**
 * Chai Reader Design Tokens
 * Single source of truth — every value here is mirrored in app/globals.css @theme.
 * Sourced from PRD Section 3 (vector fill color extraction + pixel sampling).
 *
 * TODO: Verify font family "Inter" against Figma Dev Mode.
 *       Open Dev Mode → click any body text layer → read the font panel.
 *       Replace the value in globals.css --font-body and here if different.
 */

export const colors = {
  // ─── Surfaces ──────────────────────────────────────────────────────────────
  surfacePage:   "#F8FAFC", // warm off-white — page bg + sidebar bg
  surfaceCard:   "#FFFFFF", // book/detail cards
  surfaceHero:   "#F1F5F9", // hero banner + promo card tint
  surfaceFooter: "#F4F9FF", // footer background

  // ─── Brand ─────────────────────────────────────────────────────────────────
  // Blue is reserved ONLY for: logo wordmark, footer link text, active link states
  logoBlue:      "#0D5FD6",

  // ─── Primary Buttons ───────────────────────────────────────────────────────
  // Verified from PDF vector fill: all action buttons (Read & Chat, Chat Now,
  // Read, Explore More) use this charcoal fill with white text.
  btnPrimary:    "#2E2E2E",
  btnPrimaryText:"#FFFFFF",

  // ─── Accent ────────────────────────────────────────────────────────────────
  accentRed:     "#C62123", // active sidebar nav pill + rating star icon

  // ─── Text ──────────────────────────────────────────────────────────────────
  textPrimary:   "#0F172A",
  textMuted:     "#64748B",

  // ─── Borders ───────────────────────────────────────────────────────────────
  border:        "#E4E4E4",
  borderSubtle:  "#EAEAE6",

  // ─── Dark Pill Chips (genre filter strip on Home) ──────────────────────────
  pillDark:      "#1E293B",
  pillDarkText:  "#FFFFFF",

  // ─── Category Pastel Circles (Dive into Different Genres section) ──────────
  categoryPastels: {
    blue:   "#C9E2F4",
    peach:  "#FFE4CF",
    cyan:   "#E7FAFB",
    tan:    "#FFEAD9",
    aqua:   "#A4EFFE",
    yellow: "#FFF8D7",
  },
} as const;

// TODO: verify exact family name against Figma Dev Mode — click any text layer
export const fonts = {
  body: "'Inter', system-ui, sans-serif",
} as const;

export const radii = {
  pill:   "9999px",
  card:   "12px",
  circle: "50%",
} as const;

export const breakpoints = {
  mobile:  "480px",
  tablet:  "768px",
  desktop: "1280px",
} as const;
