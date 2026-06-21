import type { Config } from "tailwindcss";

/* ============================================================
   NG INSURANCE ONLINE — "Industrial Flame" design system
   White page bg · flame orange primary · charcoal accents
   clay = flame orange · sage = amber · espresso = near-black
   ============================================================ */

const config: Config = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/content/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: "#ffffff",
        sand: "#f5f5f5",
        white: "#ffffff",
        clay: {
          DEFAULT: "#f97316",
          dark: "#ea6c08",
          light: "#fb923c",
          50: "#fff7ed",
          100: "#ffedd5",
          200: "#fed7aa",
          300: "#fdba74",
          400: "#fb923c",
          500: "#f97316",
          600: "#ea6c08",
          700: "#c2570a",
          800: "#9a3d0b",
          900: "#7c2d12",
        },
        sage: {
          DEFAULT: "#f97316",
          dark: "#ea6c08",
          light: "#fb923c",
          50: "#fff7ed",
          100: "#ffedd5",
          200: "#fed7aa",
          300: "#fdba74",
          400: "#fb923c",
          500: "#f97316",
          600: "#ea6c08",
          700: "#c2570a",
        },
        gold: {
          DEFAULT: "#fbbf24",
          dark: "#d97706",
          light: "#fcd34d",
          50: "#fffbeb",
          100: "#fef3c7",
          200: "#fde68a",
          300: "#fcd34d",
          400: "#fbbf24",
          500: "#f59e0b",
          600: "#d97706",
        },
        espresso: "#1c1c1c",
        cocoa: "#2d2d2d",
        mocha: "#666666",
        adobe: "#e5e5e5",
        adobeDark: "#d4d4d4",
      },
      fontFamily: {
        heading: ["var(--font-heading)", "DM Sans", "system-ui", "sans-serif"],
        body: ["var(--font-body)", "DM Sans", "system-ui", "sans-serif"],
      },
      borderRadius: {
        arch: "0.5rem 0.5rem 0.5rem 0.5rem",
        arch2: "0.75rem 0.75rem 0.5rem 0.5rem",
        "4xl": "0.5rem",
        "5xl": "0.75rem",
      },
      backgroundImage: {
        "sunrise-bands":
          "linear-gradient(180deg, #ffffff 0%, #f5f5f5 40%, #fafafa 70%, #ffffff 100%)",
        "warm-radial":
          "radial-gradient(circle at 30% 20%, rgba(249,115,22,0.06) 0%, transparent 50%), radial-gradient(circle at 80% 70%, rgba(251,191,36,0.05) 0%, transparent 55%)",
        "clay-gradient": "linear-gradient(135deg, #f97316 0%, #fb923c 100%)",
        "sage-gradient": "linear-gradient(135deg, #fbbf24 0%, #fcd34d 100%)",
        "gold-gradient": "linear-gradient(135deg, #f97316 0%, #fbbf24 100%)",
      },
      boxShadow: {
        warm: "0 10px 40px -15px rgba(249, 115, 22, 0.25), 0 4px 12px -6px rgba(28, 28, 28, 0.08)",
        "warm-lg": "0 30px 70px -20px rgba(249, 115, 22, 0.30), 0 10px 30px -10px rgba(28, 28, 28, 0.10)",
        card: "0 2px 8px -2px rgba(28, 28, 28, 0.06), 0 1px 3px -1px rgba(28, 28, 28, 0.04)",
        "card-hover": "0 20px 50px -15px rgba(249, 115, 22, 0.20), 0 8px 20px -8px rgba(28, 28, 28, 0.08)",
        arch: "inset 0 -8px 30px -10px rgba(249, 115, 22, 0.10)",
      },
      keyframes: {
        "fade-up": { "0%": { opacity: "0", transform: "translateY(20px)" }, "100%": { opacity: "1", transform: "translateY(0)" } },
        "slow-zoom": { "0%, 100%": { transform: "scale(1)" }, "50%": { transform: "scale(1.05)" } },
        shimmer: { "0%": { backgroundPosition: "-200% 0" }, "100%": { backgroundPosition: "200% 0" } },
        "arch-rise": { "0%": { transform: "scaleY(0.6)", opacity: "0", transformOrigin: "bottom" }, "100%": { transform: "scaleY(1)", opacity: "1", transformOrigin: "bottom" } },
      },
      animation: {
        "fade-up": "fade-up 0.7s ease-out forwards",
        "slow-zoom": "slow-zoom 20s ease-in-out infinite",
        shimmer: "shimmer 3s linear infinite",
        "arch-rise": "arch-rise 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards",
      },
    },
  },
  plugins: [],
};

export default config;
