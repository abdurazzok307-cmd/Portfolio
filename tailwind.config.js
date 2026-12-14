
const v = (name) => `rgb(var(${name}) / <alpha-value>)`;

export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        bg: v('--color-bg'),
        card: v('--color-card'),
        fg: v('--color-fg'),
        muted: v('--color-muted'),
        line: v('--color-line'),
        accent: v('--accent'),
        brand: {
          1: v('--brand-1'),
          2: v('--brand-2'),
          3: v('--brand-3'),
        },
        success: v('--success'),
        danger: v('--danger'),
        warning: v('--warning'),
      },
      fontFamily: {
        display: ['"Space Grotesk Variable"', '"Space Grotesk"', 'system-ui', 'sans-serif'],
        sans: ['"Inter Variable"', 'Inter', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif'],
        hand: ['Caveat', 'cursive'],
        mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'Consolas', 'monospace'],
      },
      backgroundImage: {
        'brand-gradient':
          'linear-gradient(135deg, rgb(var(--brand-1)), rgb(var(--brand-2)), rgb(var(--brand-3)))',
      },
      transitionTimingFunction: {
        DEFAULT: 'cubic-bezier(0.4, 0, 0.2, 1)',
      },
      transitionDuration: {
        DEFAULT: '300ms',
      },
      screens: {
        xs: '400px',
        '3xl': '1920px',
      },
    },
  },
  plugins: [],
};
