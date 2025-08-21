/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ["class"],
  content: [
    './pages/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './app/**/*.{ts,tsx}',
    './src/**/*.{ts,tsx}',
  ],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    fontFamily: {
      'sans': ['Inter', 'Roboto', 'ui-sans-serif', 'system-ui'],
      'display': ['Space Grotesk', 'Poppins', 'ui-sans-serif', 'system-ui'],
      'body': ['Inter', 'Roboto', 'ui-sans-serif', 'system-ui'],
    },
    extend: {
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        // UpRank futuristic arcade theme colors
        'space': '#0C0C0C', // Deep space black / charcoal
        'electric-blue': '#00F0FF', // Electric Blue
        'cyber-purple': '#8A2BE2', // Cyber Purple
        'neon-lime': '#39FF14', // Lime Green
        'cyber': {
          50: '#f0f9ff',
          100: '#e0f2fe',
          200: '#bae6fd',
          300: '#7dd3fc',
          400: '#00F0FF', // Electric blue updated
          500: '#0ea5e9',
          600: '#0284c7',
          700: '#0369a1',
          800: '#075985',
          900: '#0c4a6e',
        },
        'neon': {
          50: '#f0fdf4',
          100: '#dcfce7',
          200: '#bbf7d0',
          300: '#86efac',
          400: '#39FF14', // Neon lime updated
          500: '#22c55e',
          600: '#16a34a',
          700: '#15803d',
          800: '#166534',
          900: '#14532d',
        },
        'glow': {
          50: '#faf5ff',
          100: '#f3e8ff',
          200: '#e9d5ff',
          300: '#d8b4fe',
          400: '#c084fc',
          500: '#8A2BE2', // Cyber Purple updated
          600: '#9333ea',
          700: '#7c3aed',
          800: '#6b21a8',
          900: '#581c87',
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
        "glow-pulse": {
          "0%, 100%": {
            opacity: "1",
            transform: "scale(1)",
          },
          "50%": {
            opacity: "0.8",
            transform: "scale(1.05)",
          },
        },
        "neon-flicker": {
          "0%, 100%": {
            opacity: "1",
          },
          "50%": {
            opacity: "0.8",
          },
        },
        "float": {
          "0%, 100%": {
            transform: "translateY(0px)",
          },
          "50%": {
            transform: "translateY(-10px)",
          },
        },
        "radar-sweep": {
          "0%": {
            transform: "rotate(0deg)",
            opacity: "0.5",
          },
          "50%": {
            opacity: "1",
          },
          "100%": {
            transform: "rotate(360deg)",
            opacity: "0.5",
          },
        },
        "arcade-glow": {
          "0%": {
            boxShadow: "0 0 10px rgba(0, 240, 255, 0.5), 0 0 20px rgba(0, 240, 255, 0.2)",
          },
          "100%": {
            boxShadow: "0 0 20px rgba(0, 240, 255, 0.8), 0 0 40px rgba(0, 240, 255, 0.4)",
          },
        },
        "confetti": {
          "0%": {
            transform: "translateY(0) scale(0)",
            opacity: "1",
          },
          "100%": {
            transform: "translateY(-20px) scale(1)",
            opacity: "0",
          },
        },
        "swipe-in": {
          "0%": {
            transform: "translateX(-30px)",
            opacity: "0",
          },
          "100%": {
            transform: "translateX(0)",
            opacity: "1",
          },
        },
        "score-bounce": {
          "0%": {
            transform: "scale(0.8)",
          },
          "50%": {
            transform: "scale(1.1)",
          },
          "100%": {
            transform: "scale(1)",
          },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        "glow-pulse": "glow-pulse 2s ease-in-out infinite",
        "neon-flicker": "neon-flicker 0.5s ease-in-out infinite alternate",
        "float": "float 3s ease-in-out infinite",
        "radar-sweep": "radar-sweep 3s ease-in-out infinite",
        "arcade-glow": "arcade-glow 1.5s ease-in-out infinite alternate",
        "confetti": "confetti 0.75s ease-out forwards",
        "swipe-in": "swipe-in 0.6s ease-out forwards",
        "score-bounce": "score-bounce 0.5s ease-out",
        "radar-sweep": "radar-sweep 3s ease-in-out infinite",
        "arcade-glow": "arcade-glow 1.5s ease-in-out infinite alternate",
        "confetti": "confetti 0.75s ease-out forwards",
        "swipe-in": "swipe-in 0.6s ease-out forwards",
        "score-bounce": "score-bounce 0.5s ease-out",
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
        'cyber-grid': "url('data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%2300F0FF' fill-opacity='0.1' fill-rule='evenodd'%3E%3Cpath d='M0 40L40 0H20L0 20M40 40V20L20 40'/%3E%3C/g%3E%3C/svg%3E')",
        'arcade-gradient': 'linear-gradient(to right, #00F0FF, #8A2BE2)',
        'neon-grid': 'linear-gradient(rgba(0, 240, 255, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(0, 240, 255, 0.1) 1px, transparent 1px)',
        'radar-sweep': 'conic-gradient(from 0deg, transparent 30%, rgba(0, 240, 255, 0.2) 40%, transparent 50%)',
      },
      backdropBlur: {
        'xs': '2px',
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
}