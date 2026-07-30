/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        devos: {
          bg: 'var(--devos-bg, #0B0D13)',
          card: 'var(--devos-card, #12151E)',
          surface: 'var(--devos-surface, #181C28)',
          border: 'var(--devos-border, #232838)',
          hover: 'var(--devos-hover, #1F2434)',
          accent: 'var(--devos-accent, #5E6AD2)',
          cyan: 'var(--devos-cyan, #00E5FF)',
          emerald: 'var(--devos-emerald, #10B981)',
          amber: 'var(--devos-amber, #F59E0B)',
          rose: 'var(--devos-rose, #F43F5E)',
          purple: 'var(--devos-purple, #A855F7)',
          text: 'var(--devos-text, #F3F4F6)',
          muted: 'var(--devos-muted, #9CA3AF)'
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace']
      },
      boxShadow: {
        glow: '0 0 20px var(--devos-accent)',
        'glow-cyan': '0 0 20px var(--devos-cyan)',
        'glow-emerald': '0 0 20px var(--devos-emerald)',
        glass: '0 8px 32px 0 rgba(0, 0, 0, 0.37)'
      }
    },
  },
  plugins: [],
}
