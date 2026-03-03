/**
 * Design System for Ramanujan Platform
 * An educational math website with academic yet magical aesthetic
 */

export const theme = {
  // Primary color: Deep indigo for trust and academic feel
  primary: {
    light: "#6366F1",
    main: "#4F46E5",
    dark: "#3730A3",
    darker: "#1E1B4B",
  },

  // Accent color: Warm gold for magical touches
  accent: {
    light: "#FCD34D",
    main: "#F59E0B",
    dark: "#D97706",
    darker: "#92400E",
  },

  // Background colors with soft, non-white tones
  background: {
    primary: "#FAFAF9", // Warm off-white
    secondary: "#F5F3FF", // Soft indigo tint
    tertiary: "#FFFBEB", // Soft gold tint
  },

  // Text colors
  text: {
    primary: "#1F2937", // Dark gray for readability
    secondary: "#4B5563", // Medium gray
    muted: "#9CA3AF", // Muted/disabled text
    light: "#F9FAFB", // Light text on dark backgrounds
  },

  // Gradient backgrounds for visual interest
  gradients: {
    // Primary gradient: indigo to deeper indigo
    primary: "linear-gradient(135deg, #4F46E5 0%, #3730A3 100%)",

    // Accent gradient: gold to warm indigo
    accent: "linear-gradient(135deg, #F59E0B 0%, #6366F1 100%)",

    // Mystical gradient: soft indigo to gold
    mystical: "linear-gradient(135deg, #EDE9FE 0%, #FFFBEB 100%)",

    // Page background: subtle soft gradient
    pageBackground:
      "linear-gradient(180deg, #FAFAF9 0%, #F5F3FF 50%, #FFFBEB 100%)",

    // Dark mystical gradient for cards
    cardDark: "linear-gradient(135deg, #1E1B4B 0%, #2D1F3D 100%)",

    // Light mystical gradient for cards
    cardLight: "linear-gradient(135deg, #F0F9FF 0%, #FEF7E8 100%)",
  },

  // Semantic colors
  semantic: {
    success: "#10B981",
    error: "#EF4444",
    warning: "#F59E0B",
    info: "#3B82F6",
  },

  // Typography scale
  typography: {
    fontSize: {
      xs: "0.75rem",
      sm: "0.875rem",
      base: "1rem",
      lg: "1.125rem",
      xl: "1.25rem",
      "2xl": "1.5rem",
      "3xl": "1.875rem",
      "4xl": "2.25rem",
    },
    fontFamily: {
      sans: "system-ui, -apple-system, sans-serif",
      serif: "Georgia, serif",
      mono: "Menlo, monospace",
    },
  },

  // Spacing scale
  spacing: {
    xs: "0.25rem",
    sm: "0.5rem",
    md: "1rem",
    lg: "1.5rem",
    xl: "2rem",
    "2xl": "3rem",
    "3xl": "4rem",
  },

  // Border radius for consistency
  borderRadius: {
    sm: "0.375rem",
    md: "0.5rem",
    lg: "0.75rem",
    xl: "1rem",
    "2xl": "1.5rem",
    full: "9999px",
  },

  // Shadow definitions for depth
  shadows: {
    sm: "0 1px 2px 0 rgba(0, 0, 0, 0.05)",
    md: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
    lg: "0 10px 15px -3px rgba(0, 0, 0, 0.1)",
    xl: "0 20px 25px -5px rgba(0, 0, 0, 0.1)",
    glow: "0 0 20px rgba(79, 70, 229, 0.3)", // Indigo glow
    glowAccent: "0 0 20px rgba(245, 158, 11, 0.3)", // Gold glow
  },
} as const;

export type Theme = typeof theme;
