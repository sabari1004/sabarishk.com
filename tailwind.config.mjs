/** @type {import('tailwindcss').Config} */
import typography from '@tailwindcss/typography';

export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  darkMode: 'class',
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: '1.25rem',
        sm: '2rem',
        lg: '2.5rem',
        xl: '3rem',
        '2xl': '4rem',
      },
      screens: {
        sm: '640px',
        md: '768px',
        lg: '1024px',
        xl: '1280px',
        '2xl': '1360px',
      },
    },
    extend: {
      colors: {
        obsidian: {
          DEFAULT: '#0E1116',
          elevated: '#151921',
          ink: '#F5F5F2',
          muted: '#9CA3AF',
        },
        alabaster: {
          DEFAULT: '#F7F7F4',
          alt: '#EFEEEA',
          ink: '#0E1116',
          muted: '#525864',
        },
        accent: {
          DEFAULT: '#047857',
          light: '#047857',
          dark: '#34D399',
        },
        brand: {
          emerald: '#047857',
          'emerald-dark': '#34D399',
        },
        zinc: {
          950: '#0E1116',
          900: '#151921',
          850: '#1C222D',
          800: '#262C36',
          700: '#3B4250',
          600: '#525864',
          500: '#6B7280',
          400: '#9CA3AF',
          300: '#D1D5DB',
          200: '#E2E2DC',
          100: '#EFEEEA',
          50: '#F7F7F4',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'Roboto', 'sans-serif'],
        serif: ['"Instrument Serif"', 'Georgia', '"Times New Roman"', 'serif'],
        display: ['"Instrument Serif"', 'Georgia', '"Times New Roman"', 'serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      borderRadius: {
        sm: '2px',
        DEFAULT: '3px',
        md: '4px',
      },
      typography: {
        DEFAULT: {
          css: {
            maxWidth: '100%',
            color: '#2A2F38',
            fontFamily: '"Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, sans-serif',
            lineHeight: '1.8',
            a: {
              color: '#047857',
              textDecoration: 'underline',
              textUnderlineOffset: '3px',
              textDecorationThickness: '1px',
              fontWeight: '500',
              '&:hover': {
                color: '#065F46',
              },
            },
            h1: {
              color: '#0E1116',
              fontWeight: '400',
              fontFamily: '"Instrument Serif", Georgia, serif',
              letterSpacing: '-0.015em',
            },
            h2: {
              color: '#0E1116',
              fontWeight: '400',
              fontFamily: '"Instrument Serif", Georgia, serif',
              letterSpacing: '-0.01em',
              borderBottom: '1px solid rgba(14, 17, 22, 0.12)',
              paddingBottom: '0.45rem',
              marginTop: '2.75rem',
              marginBottom: '1rem',
            },
            h3: {
              color: '#0E1116',
              fontWeight: '600',
              fontFamily: '"Plus Jakarta Sans", sans-serif',
              letterSpacing: '-0.01em',
              marginTop: '2rem',
              marginBottom: '0.75rem',
            },
            h4: {
              color: '#0E1116',
              fontWeight: '600',
              fontFamily: '"Plus Jakarta Sans", sans-serif',
            },
            p: {
              marginTop: '1.25rem',
              marginBottom: '1.25rem',
              color: '#2A2F38',
            },
            strong: {
              color: '#0E1116',
              fontWeight: '600',
            },
            code: {
              color: '#065F46',
              backgroundColor: '#EFEEEA',
              border: '1px solid rgba(14, 17, 22, 0.12)',
              padding: '0.15rem 0.35rem',
              borderRadius: '2px',
              fontFamily: '"IBM Plex Mono", ui-monospace, monospace',
              fontWeight: '500',
            },
            'code::before': { content: '""' },
            'code::after': { content: '""' },
            pre: {
              backgroundColor: '#0E1116',
              color: '#F5F5F2',
              border: '1px solid rgba(245, 245, 242, 0.14)',
              borderRadius: '3px',
              fontFamily: '"IBM Plex Mono", ui-monospace, monospace',
            },
            blockquote: {
              color: '#525864',
              borderLeftColor: '#047857',
              borderLeftWidth: '2px',
              backgroundColor: '#EFEEEA',
              padding: '0.85rem 1.25rem',
              borderRadius: '0 2px 2px 0',
              fontStyle: 'normal',
            },
            table: {
              width: '100%',
              marginTop: '1.75rem',
              marginBottom: '1.75rem',
              borderCollapse: 'collapse',
            },
            thead: {
              borderBottomColor: 'rgba(14, 17, 22, 0.16)',
              borderBottomWidth: '1px',
            },
            'thead th': {
              color: '#0E1116',
              fontWeight: '600',
              fontFamily: '"IBM Plex Mono", monospace',
              fontSize: '0.75rem',
              textTransform: 'uppercase',
              letterSpacing: '0.06em',
              padding: '0.75rem 1rem',
              textAlign: 'left',
            },
            'tbody tr': {
              borderBottomColor: 'rgba(14, 17, 22, 0.08)',
              borderBottomWidth: '1px',
            },
            'tbody td': {
              padding: '0.75rem 1rem',
              color: '#2A2F38',
            },
            hr: { borderColor: 'rgba(14, 17, 22, 0.12)' },
          },
        },
        invert: {
          css: {
            color: '#D5D8DD',
            a: {
              color: '#34D399',
              '&:hover': {
                color: '#6EE7B7',
              },
            },
            h1: { color: '#F5F5F2' },
            h2: {
              color: '#F5F5F2',
              borderBottomColor: 'rgba(245, 245, 242, 0.14)',
            },
            h3: { color: '#F5F5F2' },
            h4: { color: '#F5F5F2' },
            p: { color: '#D5D8DD' },
            strong: { color: '#F5F5F2' },
            code: {
              color: '#A7F3D0',
              backgroundColor: '#151921',
              borderColor: 'rgba(245, 245, 242, 0.14)',
            },
            pre: {
              backgroundColor: '#0A0C10',
              color: '#F5F5F2',
              borderColor: 'rgba(245, 245, 242, 0.14)',
            },
            blockquote: {
              color: '#9CA3AF',
              borderLeftColor: '#34D399',
              backgroundColor: '#151921',
            },
            'thead th': {
              color: '#F5F5F2',
            },
            thead: {
              borderBottomColor: 'rgba(245, 245, 242, 0.18)',
            },
            'tbody tr': {
              borderBottomColor: 'rgba(245, 245, 242, 0.1)',
            },
            'tbody td': {
              color: '#D5D8DD',
            },
            hr: { borderColor: 'rgba(245, 245, 242, 0.14)' },
          },
        },
      },
    },
  },
  plugins: [typography],
};
