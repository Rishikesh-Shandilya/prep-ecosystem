import type { Config }
from "tailwindcss";

const config: Config = {

  content: [

    "./index.html",

    "./src/**/*.{js,ts,jsx,tsx}"

  ],

  theme: {

    container: {

      center: true,

      padding: {

        DEFAULT: "1rem",

        sm: "2rem",

        lg: "4rem",

        xl: "5rem",

        "2xl": "6rem"

      }

    },

    extend: {

      colors: {

        background: "#0F172A",

        foreground: "#F8FAFC",

        muted: "#1E293B",

        border: "#334155",

        primary: {

          DEFAULT: "#6366F1",

          foreground: "#FFFFFF"

        },

        secondary: {

          DEFAULT: "#0EA5E9",

          foreground: "#FFFFFF"

        },

        success: "#22C55E",

        warning: "#F59E0B",

        danger: "#EF4444"

      },

      borderRadius: {

        lg: "0.75rem",

        xl: "1rem",

        "2xl": "1.5rem"

      },

      boxShadow: {

        card:
          "0 8px 24px rgba(0,0,0,0.15)"

      },

      fontFamily: {

        sans: [

          "Inter",

          "sans-serif"

        ]

      }

    }

  },

  plugins: []

};

export default config;