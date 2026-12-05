/** @type {import('tailwindcss').Config} */
module.exports = {
  // O site é estático e usa o Tailwind Play CDN (sem build).
  // O index.html espelha esta mesma configuração em um <script>
  // com `tailwind.config = {...}` — manter os dois sincronizados.
  // Os tokens canônicos vivem em css/tokens.css (:root).
  content: [
    "./index.html",
    "./js/**/*.js",
    "./script.js",
  ],
  theme: {
    extend: {
      colors: {
        // Escala da marca — âncoras: 400 #4DB8FF, 500 #007FFF,
        // 900 #0B2D4D, 950 #05070D (ver css/tokens.css)
        brand: {
          50: "#EBF6FF",
          100: "#D2EBFF",
          200: "#A5D9FF",
          300: "#6FC3FF",
          400: "#4DB8FF",
          500: "#007FFF",
          600: "#0068D6",
          700: "#0053AD",
          800: "#0A3D66",
          900: "#0B2D4D",
          950: "#05070D",
        },
        // Neutros azulados derivados do azul-marinho da marca
        neutral: {
          50: "#F4F7FA",
          100: "#E8EEF4",
          200: "#D3DDE7",
          300: "#AEBECD",
          400: "#8A9DB1",
          500: "#6B7F94",
          600: "#556575",
          700: "#43505E",
          800: "#2A3542",
          900: "#1A2330",
          950: "#0D141D",
        },
        surface: {
          DEFAULT: "#0B2D4D",
          elevated: "#123A63",
        },
        accent: {
          cream: "#FFF3D6",
        },
        whatsapp: "#25D366",
      },
      fontFamily: {
        sans: ["'Google Sans Code'", "ui-monospace", "SFMono-Regular", "Menlo", "monospace"],
        display: ["'Gravitas One'", "'Google Sans Code'", "cursive"],
      },
      // Breakpoints novos do design system. Os breakpoints legados do
      // CSS customizado (900px, 991px, 1199px) continuam valendo até a
      // migração completa dos arquivos CSS para utilitários Tailwind.
      screens: {
        sm: "480px",
        md: "768px",
        lg: "1024px",
        xl: "1280px",
      },
      container: {
        center: true,
        padding: {
          DEFAULT: "1rem",
          sm: "1.5rem",
          lg: "2rem",
          xl: "2.5rem",
        },
      },
    },
  },
  plugins: [],
};
