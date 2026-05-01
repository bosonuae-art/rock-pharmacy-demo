/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Primary navy — anchors typography and structural elements.
        // Sympathetic to (but darker than) the Rock Pharmacy logo's royal blue,
        // so the logo reads as belonging to the page rather than fighting it.
        brand: {
          DEFAULT: "#13345e",
          dark: "#0e2848",
          light: "#1d4d8a",
        },
        // Used only as a controlled background where the logo image sits.
        // Matches the logo JPG's built-in blue so the rectangle blends into
        // a continuous panel instead of looking like a sticker on cream.
        logoblue: "#1a4ea6",
        // Brick red drawn from the logo's typography, slightly desaturated
        // for web. Single CTA / emphasis color across the site.
        accent: {
          DEFAULT: "#b9303f",
          dark: "#931f2d",
        },
        // Warm gold drawn from the logo's sun rays. Used very sparingly
        // (review stars, ornamental glyphs). Never as a CTA color.
        gold: {
          DEFAULT: "#c89a3a",
          soft: "#e7c673",
        },
        ink: "#15233d",
        ink2: "#4f5a75",
        cream: "#fbf6ea",
        surface: "#fffdf6",
        rule: "#e4dccb",
      },
      fontFamily: {
        // Editorial serif for display headings — has slab-leaning character
        // via Fraunces' "soft" axis, gives the page a bookish/local feel
        // distinct from chain-pharmacy or SaaS aesthetics.
        display: [
          "Fraunces",
          "Georgia",
          "Times New Roman",
          "serif",
        ],
        // Humanist sans for body and UI. Public Sans (US Web Design System)
        // is precise and slightly distinctive without being trendy.
        sans: [
          "Public Sans",
          "system-ui",
          "-apple-system",
          "Segoe UI",
          "Roboto",
          "sans-serif",
        ],
      },
      maxWidth: {
        page: "72rem",
      },
      backgroundImage: {
        // Subtle warm wash for the hero — radial gold-on-cream, very soft.
        "hero-wash":
          "radial-gradient(60% 80% at 12% 0%, rgba(200,154,58,0.10) 0%, rgba(200,154,58,0) 60%), radial-gradient(50% 60% at 100% 30%, rgba(26,78,166,0.07) 0%, rgba(26,78,166,0) 70%)",
      },
      boxShadow: {
        card: "0 1px 0 0 rgba(21,35,61,0.04), 0 8px 24px -12px rgba(21,35,61,0.12)",
      },
    },
  },
  plugins: [],
}
