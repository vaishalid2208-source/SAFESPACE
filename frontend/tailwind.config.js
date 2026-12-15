/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // SafeSpace Primary Calm Teal Palette
        teal: {
          50: '#F0FDFA',
          100: '#CCFBF1',
          200: '#99F6E4',
          300: '#5EEAD4',
          400: '#2DD4BF',
          500: '#14B8A6',
          600: '#0D9488', // Main primary accent
          700: '#0F766E', // High-contrast primary (text & focused buttons)
          800: '#115E59',
          900: '#134E4A',
        },
        // Secondary Soothing Sage Green
        sage: {
          50: '#F2FBF6',
          100: '#E3F7EC',
          200: '#C7EFD8',
          300: '#9AE2BD',
          400: '#62CE9B',
          500: '#3BB77E',
          600: '#2B9664',
          700: '#257751',
          800: '#215E42',
        },
        // Secondary Calm Lavender (Reflection & Sleep)
        lavender: {
          50: '#FAF8FF',
          100: '#F3EFFF',
          200: '#E7DEFF',
          300: '#D4C4FC',
          400: '#B89EF8',
          500: '#9D77F1',
          600: '#8253E5',
          700: '#6F3ECE',
        },
        // Warm Hopeful Peach (Affirmations & Gratitude)
        peach: {
          50: '#FFFBF5',
          100: '#FEF4E6',
          200: '#FDE5C7',
          300: '#FCD29E',
          400: '#FAB465',
          500: '#F69634',
        },
        // SafeSpace Canvas & Background Colors
        canvas: {
          DEFAULT: '#F5F8F7', // Soft, soothing pastel canvas background
          subtle: '#FAFCFB',  // Light alt background
          surface: '#FFFFFF', // Crisp clean card & dialog surface
          muted: '#EEF4F2',   // Chip / pill / segmented button background
          border: '#E3ECE9',  // Calm, low-friction border line
        },
        // Calm Accessible Typography Colors
        ink: {
          primary: '#132E2B',   // Deep forest ink (softer than harsh #000, 100% WCAG AAA)
          secondary: '#385350', // Balanced secondary body text
          muted: '#637E7A',     // Subtle helper and timestamp text
          light: '#91A8A5',     // Placeholder and inactive icons
          inverted: '#FFFFFF',  // Text on dark/primary teal buttons
        }
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        'calm-xs': '6px',
        'calm-sm': '10px',
        'calm': '14px',
        'calm-md': '18px',
        'calm-lg': '22px',
        'calm-xl': '28px',
        'calm-pill': '9999px',
      },
      boxShadow: {
        'calm-xs': '0 1px 3px rgba(19, 46, 43, 0.04), 0 1px 2px rgba(19, 46, 43, 0.02)',
        'calm-sm': '0 2px 8px -1px rgba(13, 148, 136, 0.06), 0 1px 3px rgba(19, 46, 43, 0.03)',
        'calm': '0 6px 20px -3px rgba(13, 148, 136, 0.07), 0 2px 6px -1px rgba(19, 46, 43, 0.04)',
        'calm-hover': '0 10px 28px -4px rgba(13, 148, 136, 0.12), 0 3px 8px -2px rgba(19, 46, 43, 0.05)',
        'calm-float': '0 20px 45px -8px rgba(13, 148, 136, 0.15), 0 6px 14px -3px rgba(19, 46, 43, 0.06)',
      },
      transitionTimingFunction: {
        'calm': 'cubic-bezier(0.16, 1, 0.3, 1)', // Smooth ease-out deceleration
      }
    },
  },
  plugins: [],
}
