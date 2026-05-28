export const colors = {
  background: "#020617",
  surface: "#0F172A",
  elevated: "#111827",
  primary: "#F97316",
  primaryHover: "#FB923C",
  success: "#22C55E",
  warning: "#F59E0B",
  error: "#EF4444",
  textPrimary: "#FFFFFF",
  textSecondary: "#94A3B8",
  border: "rgba(255,255,255,0.08)",
  glow: "rgba(249,115,22,0.35)",
} as const;

export const spacing = {
  xs: "0.25rem",
  sm: "0.5rem",
  md: "0.75rem",
  lg: "1rem",
  xl: "1.5rem",
  "2xl": "2rem",
  "3xl": "3rem",
} as const;

export const radius = {
  sm: "0.375rem",
  md: "0.5rem",
  lg: "0.75rem",
  xl: "1rem",
  "2xl": "1.5rem",
  full: "9999px",
} as const;

export const shadows = {
  card: "0 18px 45px rgba(2, 6, 23, 0.28)",
  glow: "0 0 0 1px rgba(249, 115, 22, 0.2), 0 20px 50px rgba(249, 115, 22, 0.22)",
  modal: "0 28px 80px rgba(2, 6, 23, 0.45)",
} as const;

export const animations = {
  fast: "150ms",
  normal: "300ms",
  slow: "500ms",
} as const;

export const typography = {
  hero: {
    fontFamily: "var(--font-inter), Inter, sans-serif",
    fontSize: "clamp(3rem, 7vw, 5.5rem)",
    lineHeight: "0.95",
    fontWeight: 700,
    letterSpacing: "-0.04em",
  },
  heading: {
    fontFamily: "var(--font-inter), Inter, sans-serif",
    fontSize: "clamp(2rem, 4vw, 3rem)",
    lineHeight: "1.05",
    fontWeight: 700,
    letterSpacing: "-0.03em",
  },
  subheading: {
    fontFamily: "var(--font-inter), Inter, sans-serif",
    fontSize: "clamp(1.25rem, 2.2vw, 1.75rem)",
    lineHeight: "1.2",
    fontWeight: 600,
    letterSpacing: "-0.02em",
  },
  body: {
    fontFamily: "var(--font-inter), Inter, sans-serif",
    fontSize: "1rem",
    lineHeight: "1.6",
    fontWeight: 400,
    letterSpacing: "-0.01em",
  },
  caption: {
    fontFamily: "var(--font-inter), Inter, sans-serif",
    fontSize: "0.875rem",
    lineHeight: "1.5",
    fontWeight: 500,
    letterSpacing: "0",
  },
} as const;
