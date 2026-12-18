/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Primary colors from design system
        background: '#0B0D0E',
        surface: '#141719',
        'surface-elevated': '#1B2020',
        border: '#292F2E',
        'text-primary': '#F3F4F2',
        'text-secondary': '#929A98',
        'accent-lime': '#B7F36B',
        'accent-muted': '#789F50',
      },
      fontFamily: {
        heading: ['Space Grotesk', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      fontSize: {
        // Fluid typography using clamp()
        'hero': ['clamp(2.75rem, 8vw, 6.25rem)', { lineHeight: '1.1', letterSpacing: '-0.02em' }],
        'section-heading': ['clamp(1.75rem, 4vw, 3rem)', { lineHeight: '1.2', letterSpacing: '-0.01em' }],
        'card-heading': ['clamp(1.25rem, 2vw, 1.5rem)', { lineHeight: '1.3' }],
        'body': ['clamp(1rem, 1.5vw, 1.125rem)', { lineHeight: '1.6' }],
        'metadata': ['clamp(0.6875rem, 1vw, 0.8125rem)', { lineHeight: '1.5', letterSpacing: '0.05em' }],
      },
      spacing: {
        'section-y': 'clamp(4.5rem, 10vw, 9.375rem)',
        'container-x': 'clamp(1.25rem, 4vw, 4rem)',
      },
      maxWidth: {
        'content': '1240px',
      },
      borderRadius: {
        'card': '14px',
        'card-lg': '20px',
        'button': '10px',
        'button-lg': '12px',
      },
      transitionDuration: {
        'standard': '250ms',
        'section': '500ms',
      },
      transitionTimingFunction: {
        'ease-out': 'cubic-bezier(0.25, 0.46, 0.45, 0.94)',
      },
      boxShadow: {
        'glow': '0 0 40px -10px rgba(183, 243, 107, 0.3)',
        'glow-sm': '0 0 20px -5px rgba(183, 243, 107, 0.2)',
        'card': '0 4px 24px rgba(0, 0, 0, 0.3)',
      },
    },
  },
  plugins: [],
}