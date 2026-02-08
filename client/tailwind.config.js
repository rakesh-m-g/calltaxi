/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: [
          "\"Noto Sans Malayalam\"",
          "\"Noto Sans Tamil\"",
          "\"Noto Sans\"",
          "system-ui",
          "-apple-system",
          "\"Segoe UI\"",
          "sans-serif"
        ]
      },
      colors: {
        ink: "#0f172a",
        muted: "#64748b",
        panel: "#ffffff",
        soft: "#f1f5f9",
        accent: "#2563eb"
      },
      boxShadow: {
        soft: "0 10px 30px rgba(15, 23, 42, 0.08)"
      }
    }
  },
  plugins: []
};
