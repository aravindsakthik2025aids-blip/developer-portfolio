/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        void: '#050706',
        surface: '#0B100D',
        'surface-elevated': '#121915',
        accent: '#B6FF4A',
        'accent-bright': '#8CFF00',
        'accent-dim': '#8BCC2E',
        ink: '#F5F7F4',
        'ink-muted': '#929A94',
        'ink-subtle': '#5E6861',
        chrome: '#D4DCD6',
        'border-neon': 'rgba(182, 255, 74, 0.18)',
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      borderRadius: {
        card: '1.35rem',
      },
      boxShadow: {
        glow: '0 0 36px -8px rgba(182, 255, 74, 0.28)',
        'glow-strong': '0 0 64px -10px rgba(140, 255, 0, 0.38)',
        card: '0 24px 60px -20px rgba(0, 0, 0, 0.85)',
      },
    },
  },
  plugins: [],
};
