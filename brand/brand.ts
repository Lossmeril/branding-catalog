export const brand = {
  name: "Acme Studio",
  tagline: "Tools for modern teams",
  description: "Acme Studio brand guidelines for web, print, and product.",

  links: {
    website: "https://example.com",
    contactEmail: "hello@example.com",
  },

  logos: [
    {
      name: "Primary",
      src: "/assets/logos/logo-primary.svg",
      background: "light" as const,
      fileType: "svg" as const,
    },
    {
      name: "Inverse",
      src: "/assets/logos/logo-inverse.svg",
      background: "dark" as const,
      fileType: "svg" as const,
    },
  ],

  colors: {
    primary: [
      { name: "Primary / 500", token: "primary-500", value: "#2F6BFF" },
      { name: "Primary / 700", token: "primary-700", value: "#1E3FAE" },
    ],
    neutral: [
      { name: "Neutral / 0", token: "neutral-0", value: "#FFFFFF" },
      { name: "Neutral / 900", token: "neutral-900", value: "#0B1220" },
    ],
    semantic: [
      { name: "Success", token: "success", value: "#22C55E" },
      { name: "Warning", token: "warning", value: "#F59E0B" },
      { name: "Error", token: "error", value: "#EF4444" },
    ],
  },

  typography: {
    fontFamily: {
      sans: "Inter, ui-sans-serif, system-ui",
      mono: "ui-monospace, SFMono-Regular, Menlo, monospace",
    },
    scale: [
      { name: "Display", size: "48px", lineHeight: "56px", weight: 600 },
      { name: "H1", size: "36px", lineHeight: "44px", weight: 600 },
      { name: "H2", size: "28px", lineHeight: "36px", weight: 600 },
      { name: "Body", size: "16px", lineHeight: "24px", weight: 400 },
      { name: "Small", size: "14px", lineHeight: "20px", weight: 400 },
    ],
  },
} as const;

export type Brand = typeof brand;
