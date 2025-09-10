import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ocean: {
          primary: "#0f1419",      // very dark primary
          secondary: "#1a1f2e",    // dark secondary
          accent: "#ffd700",       // bright gold accent
          neutral: "#a8b3c0",      // light neutral gray
          dark: "#21262d",         // darker accent
          light: "#ffffff",        // pure white for text
          muted: "#656c76",        // muted text
          success: "#00ff88",      // bright success green
          warning: "#ffaa00",      // bright warning orange
          error: "#ff4444",        // bright error red
          info: "#00aaff",         // bright info blue
        },
        background: "var(--background)",
        foreground: "var(--foreground)",
      },
      animation: {
        'wave': 'wave 6s ease-in-out infinite',
        'float': 'float 3s ease-in-out infinite',
        'pulse-soft': 'pulse-soft 2s ease-in-out infinite',
        'shimmer': 'shimmer 2s linear infinite',
      },
      keyframes: {
        wave: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px) scale(1)' },
          '50%': { transform: 'translateY(-5px) scale(1.02)' },
        },
        'pulse-soft': {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.8' },
        },
        shimmer: {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(100%)' },
        },
      },
      backdropBlur: {
        'xs': '2px',
      },
      backgroundImage: {
        'ocean-gradient': 'linear-gradient(135deg, #0f1419 0%, #1a1f2e 30%, #2a3441 70%, #21262d 100%)',
        'wave-pattern': 'url("data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%23ffd700\' fill-opacity=\'0.1\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")',
        'card-gradient': 'linear-gradient(135deg, rgba(42, 52, 65, 0.6) 0%, rgba(33, 38, 45, 0.8) 100%)',
        'button-gradient': 'linear-gradient(135deg, rgba(255, 215, 0, 0.2) 0%, rgba(255, 215, 0, 0.1) 100%)',
      },
    },
  },
  plugins: [],
};

export default config;