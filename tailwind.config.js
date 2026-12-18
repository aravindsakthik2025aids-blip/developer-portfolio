/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        void: '#080A09',
        surface: '#111613',
        'surface-elevated': '#161D19',
        accent: '#B6FF4A',
        'accent-dim': '#8BCC2E',
        ink: '#F5F5F5',
        'ink-muted': '#A3B1A8',
        'ink-subtle': '#6B7A70',
        border: 'rgba(245, 245, 245, 0.09)',
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      borderRadius: {
        card: '1.25rem',
      },
      boxShadow: {
        glow: '0 0 40px -10px rgba(182, 255, 74, 0.25)',
        'glow-strong': '0 0 60px -12px rgba(182, 255, 74, 0.35)',
        card: '0 20px 50px -20px rgba(0, 0, 0, 0.7)',
      },
    },
  },
  plugins: [],
};
