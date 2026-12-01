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
        // Palet utama pink — membaca CSS variable (bisa diubah dinamis dari CMS Tema Warna).
        blossom: {
          50: "rgb(var(--blossom-50) / <alpha-value>)",
          100: "rgb(var(--blossom-100) / <alpha-value>)",
          200: "rgb(var(--blossom-200) / <alpha-value>)",
          300: "rgb(var(--blossom-300) / <alpha-value>)",
          400: "rgb(var(--blossom-400) / <alpha-value>)",
          500: "rgb(var(--blossom-500) / <alpha-value>)",
          600: "rgb(var(--blossom-600) / <alpha-value>)",
          700: "rgb(var(--blossom-700) / <alpha-value>)",
          800: "rgb(var(--blossom-800) / <alpha-value>)",
          900: "rgb(var(--blossom-900) / <alpha-value>)",
        },
        blush: {
          50: "#fffafc",
          100: "#fdeef4",
          200: "#fbdce9",
        },
        cream: "rgb(var(--bg-page) / <alpha-value>)",
        creamy: "rgb(var(--accent) / <alpha-value>)",
        // Teks: heading navy + abu body (semua via CSS variable).
        ink: {
          DEFAULT: "rgb(var(--ink) / <alpha-value>)",
          soft: "rgb(var(--ink-soft) / <alpha-value>)",
          muted: "rgb(var(--ink-muted) / <alpha-value>)",
        },
        navy: {
          DEFAULT: "rgb(var(--navy) / <alpha-value>)",
          light: "rgb(var(--navy-light) / <alpha-value>)",
          deep: "rgb(var(--navy-deep) / <alpha-value>)",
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
          "linear-gradient(135deg, rgb(var(--blossom-300)) 0%, rgb(var(--blossom-500)) 50%, rgb(var(--blossom-600)) 100%)",
        "cream-gradient":
          "linear-gradient(180deg, rgb(var(--bg-page)) 0%, rgb(var(--blossom-100)) 100%)",
        "soft-radial":
          "radial-gradient(circle at 30% 20%, rgb(var(--blossom-100)) 0%, transparent 60%)",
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
