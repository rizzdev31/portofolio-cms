import type { Config } from "tailwindcss";

/**
 * Design tokens — Web Portfolio PPG (tema pink / feminim / modern / playful).
 *
 * Diturunkan dari estetika desain Figma "Web Portofolio"
 * (8n9XTrLR18fZVc0Vb6vnMA). Token dipusatkan di sini agar konsisten
 * dan mudah disesuaikan dengan nilai eksak Figma saat asset/variable
 * tersedia. Jangan hardcode warna acak di komponen — pakai token ini.
 */
const config: Config = {
  content: [
    "./src/app/**/*.{ts,tsx}",
    "./src/components/**/*.{ts,tsx}",
    "./src/data/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Palet utama pink (diekstrak dari SVG desain: #FD83B9, #FF85BB, #FFCEE3)
        blossom: {
          50: "#fff1f7",
          100: "#ffe0ee",
          200: "#ffcee3", // light pink desain
          300: "#ff99ce", // desain
          400: "#ff85bb", // desain
          500: "#fd83b9", // PRIMARY (desain)
          600: "#ec5a9b",
          700: "#9f386b", // rose tua desain
          800: "#822c57",
          900: "#5f1f3f",
        },
        blush: {
          50: "#fffafc",
          100: "#fdeef4",
          200: "#fbdce9",
        },
        cream: "#fffdf8",
        // Krem / kuning lembut desain (#FFFBDE)
        creamy: "#fffbde",
        // Teks: navy desain (#021A54) untuk heading, abu untuk body
        ink: {
          DEFAULT: "#021a54", // navy desain — heading & teks kuat
          soft: "#454650", // abu gelap — body
          muted: "#757681", // abu — caption
        },
        navy: {
          DEFAULT: "#021a54",
          light: "#1b2a63",
          deep: "#000520",
        },
        // Aksen pendukung
        lilac: "#c89bf0",
        mint: "#9be6c8",
        gold: "#ffd36e",
        sky: "#00beea", // teal/cyan aksen desain
        coral: "#ff473e",
      },
      fontFamily: {
        // Heading bold sans, body bersih, script untuk wordmark "Portofolio"
        display: ["var(--font-display)", "Poppins", "sans-serif"],
        sans: ["var(--font-sans)", "Poppins", "system-ui", "sans-serif"],
        script: ["var(--font-script)", "Pacifico", "cursive"],
      },
      borderRadius: {
        xl: "1rem",
        "2xl": "1.5rem",
        "3xl": "2rem",
        "4xl": "2.5rem",
        blob: "42% 58% 56% 44% / 49% 42% 58% 51%",
      },
      boxShadow: {
        soft: "0 8px 30px -12px rgba(253, 131, 185, 0.28)",
        card: "0 14px 44px -18px rgba(159, 56, 107, 0.25)",
        glow: "0 0 0 4px rgba(253, 131, 185, 0.18)",
        pill: "0 8px 26px -8px rgba(253, 131, 185, 0.45)",
      },
      backgroundImage: {
        "blossom-gradient":
          "linear-gradient(135deg, #ff99ce 0%, #fd83b9 50%, #ec5a9b 100%)",
        "cream-gradient":
          "linear-gradient(180deg, #fffdf8 0%, #ffe0ee 100%)",
        "soft-radial":
          "radial-gradient(circle at 30% 20%, #ffe0ee 0%, transparent 60%)",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-14px)" },
        },
        "float-slow": {
          "0%, 100%": { transform: "translateY(0px) rotate(0deg)" },
          "50%": { transform: "translateY(-22px) rotate(6deg)" },
        },
        "pulse-soft": {
          "0%, 100%": { opacity: "0.6" },
          "50%": { opacity: "1" },
        },
        "blob-spin": {
          "0%, 100%": { borderRadius: "42% 58% 56% 44% / 49% 42% 58% 51%" },
          "50%": { borderRadius: "58% 42% 44% 56% / 42% 58% 42% 58%" },
        },
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        "float-slow": "float-slow 9s ease-in-out infinite",
        "pulse-soft": "pulse-soft 4s ease-in-out infinite",
        "blob-spin": "blob-spin 12s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
