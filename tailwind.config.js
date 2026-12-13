/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Brand palette, taken from the logo: deep navy "ink" and gold
        ink: {
          DEFAULT: '#0c1726',
          950: '#070e18',
          900: '#0c1726',
          800: '#13233a',
          700: '#1d3150',
          600: '#2b4366',
        },
        gold: {
          DEFAULT: '#c4841e',
          600: '#a86f14',
          500: '#c4841e',
          400: '#dc9d3a',
          300: '#e9bb6c',
          100: '#f7ecd9',
          50: '#fcf7ee',
        },
        cream: '#faf8f4',
        stone: {
          50: '#f7f5f0',
          100: '#efebe3',
          200: '#e2ddd2',
        },
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        ring: 'hsl(var(--ring))',
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        primary: {
          DEFAULT: 'hsl(var(--primary))',
          foreground: 'hsl(var(--primary-foreground))',
        },
        muted: {
          DEFAULT: 'hsl(var(--muted))',
          foreground: 'hsl(var(--muted-foreground))',
        },
      },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        serif: ['"Source Serif 4"', 'Georgia', 'serif'],
      },
      boxShadow: {
        card: '0 1px 2px rgba(12, 23, 38, 0.04), 0 4px 16px rgba(12, 23, 38, 0.06)',
        lift: '0 2px 4px rgba(12, 23, 38, 0.05), 0 12px 32px rgba(12, 23, 38, 0.10)',
      },
      keyframes: {
        // Movement only: content never depends on the animation running to be visible
        'fade-up': {
          '0%': { transform: 'translateY(12px)' },
          '100%': { transform: 'translateY(0)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.6s ease-out both',
        marquee: 'marquee 40s linear infinite',
      },
    },
  },
  plugins: [],
}
