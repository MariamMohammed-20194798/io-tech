import type { Config } from 'tailwindcss';
import plugin from 'tailwindcss/plugin';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Comprehensive brown theme colors for dark theme
        brown: {
          50: '#fdf8f6',
          100: '#f2e8e5',
          200: '#eaddd7',
          300: '#e0cfc7',
          400: '#d2bab0',
          500: '#bfa094',
          600: '#a0522d', // Sienna
          700: '#8b4513', // Saddle Brown
          800: '#654321', // Dark Brown
          900: '#4a2c17', // Very Dark Brown
          950: '#2d1810', // Darkest Brown
          DEFAULT: '#8b4513',
          light: '#a0522d',
          dark: '#654321',
        },
        // Enhanced grayscale for dark theme
        dark: {
          50: '#fafafa',
          100: '#f5f5f5',
          200: '#e5e5e5',
          300: '#d4d4d4',
          400: '#a3a3a3',
          500: '#737373',
          600: '#525252',
          700: '#404040',
          800: '#262626',
          900: '#171717',
          950: '#0a0a0a',
        },
        // Theme-specific colors
        background: {
          DEFAULT: 'hsl(var(--background))', // Very dark for main background
          secondary: 'hsl(var(--secondary-background))', // Slightly lighter for cards
          tertiary: 'hsl(var(--tertiary-background))', // For borders and dividers
        },
        foreground: {
          DEFAULT: 'hsl(var(--foreground))', // Primary text color
          secondary: 'hsl(var(--secondary-foreground))', // Secondary text
          muted: 'hsl(var(--muted-foreground))', // Muted text
        },
        primary: {
          DEFAULT: 'hsl(var(--primary))',
          foreground: 'hsl(var(--primary-foreground))',
        },
        secondary: {
          DEFAULT: 'hsl(var(--secondary))',
          foreground: 'hsl(var(--secondary-foreground))',
        },
        muted: {
          DEFAULT: 'hsl(var(--muted))',
          foreground: 'hsl(var(--muted-foreground))',
        },
        accent: {
          DEFAULT: 'hsl(var(--accent))', // Brown accent
          foreground: 'hsl(var(--accent-foreground))',
        },
        destructive: {
          DEFAULT: 'hsl(var(--destructive))',
          foreground: 'hsl(var(--destructive-foreground))',
        },
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        ring: 'hsl(var(--ring))',
        card: {
          DEFAULT: 'hsl(var(--card))',
          foreground: 'hsl(var(--card-foreground))',
        },
        popover: {
          DEFAULT: 'hsl(var(--popover))',
          foreground: 'hsl(var(--popover-foreground))',
        },
        chart: {
          1: 'hsl(var(--chart-1))',
          2: 'hsl(var(--chart-2))',
          3: 'hsl(var(--chart-3))',
          4: 'hsl(var(--chart-4))',
          5: 'hsl(var(--chart-5))',
        },
        sidebar: {
          DEFAULT: 'hsl(var(--sidebar))',
          foreground: 'hsl(var(--sidebar-foreground))',
          primary: {
            DEFAULT: 'hsl(var(--sidebar-primary))',
            foreground: 'hsl(var(--sidebar-primary-foreground))',
          },
          accent: {
            DEFAULT: 'hsl(var(--sidebar-accent))',
            foreground: 'hsl(var(--sidebar-accent-foreground))',
          },
          border: 'hsl(var(--sidebar-border))',
          ring: 'hsl(var(--sidebar-ring))',
        },
      },
      borderRadius: {
        lg: `var(--radius)`,
        md: `calc(var(--radius) - 2px)`,
        sm: `calc(var(--radius) - 4px)`,
      },
      fontFamily: {
        sans: ['var(--font-geist-sans)', 'Arial', 'Helvetica', 'sans-serif'],
        mono: ['var(--font-geist-mono)', 'monospace'],
      },
      animation: {
        'fade-in': 'fadeIn 1s ease-out',
        'fade-in-up': 'fadeInUp 1s ease-out',
        'fade-in-delay': 'fadeIn 1s ease-out 0.5s both',
        'fade-in-delay-2': 'fadeIn 1s ease-out 1s both',
        shimmer: 'shimmer 2s infinite linear',
      },
      keyframes: {
        fadeIn: {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
        fadeInUp: {
          from: {
            opacity: '0',
            transform: 'translateY(30px)',
          },
          to: {
            opacity: '1',
            transform: 'translateY(0)',
          },
        },
        shimmer: {
          '0%': { backgroundPosition: '-468px 0' },
          '100%': { backgroundPosition: '468px 0' },
        },
      },
    },
  },
  plugins: [
    plugin(function ({ addUtilities, addVariant, theme }) {
      addVariant('rtl', '[dir="rtl"] &');
      addUtilities({
        '.bg-brown-gradient': {
          background:
            'linear-gradient(135deg, ' +
            theme('colors.brown.800') +
            ' 0%, ' +
            theme('colors.brown.900') +
            ' 50%, ' +
            theme('colors.brown.950') +
            ' 100%)',
        },
        '.text-brown-gradient': {
          background:
            'linear-gradient(135deg, ' +
            theme('colors.brown.600') +
            ', ' +
            theme('colors.brown.800') +
            ')',
          webkitBackgroundClip: 'text',
          backgroundClip: 'text',
          webkitTextFillColor: 'transparent',
        },
        '.border-brown-gradient': {
          borderImage:
            'linear-gradient(135deg, ' +
            theme('colors.brown.600') +
            ', ' +
            theme('colors.brown.800') +
            ') 1',
        },
        '.shadow-brown': {
          boxShadow:
            '0 10px 25px -3px rgba(139, 69, 19, 0.1), 0 4px 6px -2px rgba(139, 69, 19, 0.05)',
        },
        '.shadow-brown-lg': {
          boxShadow:
            '0 25px 50px -12px rgba(139, 69, 19, 0.15), 0 10px 20px -5px rgba(139, 69, 19, 0.1)',
        },
        '.bg-pattern-dots': {
          backgroundImage:
            'radial-gradient(circle, ' +
            theme('colors.brown.200') +
            ' 1px, transparent 1px)',
          backgroundSize: '20px 20px',
        },
        '.dark .bg-pattern-dots': {
          backgroundImage:
            'radial-gradient(circle, ' +
            theme('colors.brown.800') +
            ' 1px, transparent 1px)',
        },
        '.scrollbar-brown::-webkit-scrollbar': {
          width: '8px',
          height: '8px',
        },
        '.scrollbar-brown::-webkit-scrollbar-track': {
          background: theme('colors.brown.100'),
        },
        '.scrollbar-brown::-webkit-scrollbar-thumb': {
          background: theme('colors.brown.400'),
          borderRadius: '4px',
        },
        '.scrollbar-brown::-webkit-scrollbar-thumb:hover': {
          background: theme('colors.brown.500'),
        },
        '.dark .scrollbar-brown::-webkit-scrollbar-track': {
          background: theme('colors.brown.950'),
        },
        '.dark .scrollbar-brown::-webkit-scrollbar-thumb': {
          background: theme('colors.brown.700'),
        },
        '.dark .scrollbar-brown::-webkit-scrollbar-thumb:hover': {
          background: theme('colors.brown.600'),
        },
      });
    }),
  ],
  darkMode: 'class', // Enable class-based dark mode
  // Enable RTL support
  // experimental: {
  //   optimizeUniversalDefaults: true,
  // },
} satisfies Config;

export default config;
