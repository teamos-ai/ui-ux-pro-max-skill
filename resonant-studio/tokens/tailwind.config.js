/** @type {import('tailwindcss').Config} */
/* Resonant Studio — Tailwind config. Paste into your project. */

module.exports = {
  content: ['./**/*.{html,js,jsx,ts,tsx}'],
  darkMode: ['class', '[data-theme="dark"]'],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#EA580C',
          hover: '#C2410C',
          foreground: '#FFFFFF',
        },
        secondary: {
          DEFAULT: '#B45309',
          foreground: '#FFFFFF',
        },
        accent: {
          DEFAULT: '#F59E0B',
          foreground: '#1C1917',
        },
        background: '#FFF9F0',
        foreground: '#1C1917',
        card: {
          DEFAULT: '#FFFFFF',
          foreground: '#1C1917',
        },
        muted: {
          DEFAULT: '#F5EFE6',
          foreground: '#57534E',
        },
        border: '#E7DFD1',
        input: '#E7DFD1',
        ring: '#EA580C',
        destructive: {
          DEFAULT: '#B91C1C',
          foreground: '#FFFFFF',
        },
        success: '#15803D',
        wood: '#92400E',
        tan: '#D4A373',
        // Dark-mode overrides via data-theme="dark" on root
        'dark-bg': '#1A1814',
        'dark-card': '#24211D',
        'dark-muted': '#2B2724',
        'dark-fg': '#FAF7F2',
      },
      fontFamily: {
        display: ['Calistoga', 'Georgia', 'serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'monospace'],
      },
      fontSize: {
        'display-xl': ['clamp(2.5rem, 5vw + 1rem, 4rem)', { lineHeight: '1.05' }],
        'display-lg': ['clamp(2rem, 3vw + 1rem, 2.75rem)', { lineHeight: '1.1' }],
        'display-md': ['clamp(1.75rem, 2vw + 1rem, 2rem)', { lineHeight: '1.15' }],
        'body-lg': ['1.125rem', { lineHeight: '1.6' }],
        'body': ['1rem', { lineHeight: '1.65' }],
        'body-sm': ['0.875rem', { lineHeight: '1.55' }],
        'label': ['0.75rem', { lineHeight: '1.2', letterSpacing: '0.1em' }],
      },
      borderRadius: {
        sm: '6px',
        md: '10px',
        lg: '16px',
        xl: '24px',
      },
      boxShadow: {
        sm: '0 1px 2px 0 rgba(124, 45, 18, 0.06)',
        md: '0 4px 12px -2px rgba(124, 45, 18, 0.08), 0 2px 4px -2px rgba(124, 45, 18, 0.05)',
        lg: '0 12px 32px -8px rgba(124, 45, 18, 0.12), 0 4px 12px -4px rgba(124, 45, 18, 0.06)',
        glow: '0 0 32px -4px rgba(234, 88, 12, 0.25)',
      },
      transitionTimingFunction: {
        'out-soft': 'cubic-bezier(0.2, 0.8, 0.2, 1)',
        'in-soft': 'cubic-bezier(0.4, 0, 1, 1)',
      },
      transitionDuration: {
        fast: '150ms',
        base: '250ms',
        slow: '400ms',
      },
      container: {
        center: true,
        padding: {
          DEFAULT: '1rem',
          sm: '1.5rem',
          lg: '2rem',
        },
        screens: {
          sm: '640px',
          md: '768px',
          lg: '1024px',
          xl: '1280px',
          '2xl': '1400px',
        },
      },
    },
  },
  plugins: [],
};
