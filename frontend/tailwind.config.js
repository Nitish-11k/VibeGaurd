/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: {
          dark: '#0F1419',
          card: '#161C23',
          surface: '#1E252F',
          hover: '#26303D',
          border: '#2A3441',
        },
        text: {
          primary: '#E8EAED',
          secondary: '#9BA1A6',
          muted: '#636D77',
        },
        risk: {
          high: '#F85149',
          'high-bg': 'rgba(248, 81, 73, 0.12)',
          medium: '#D29922',
          'medium-bg': 'rgba(210, 153, 34, 0.12)',
          low: '#3FB950',
          'low-bg': 'rgba(63, 185, 80, 0.12)',
          neutral: '#58A6FF',
        }
      },
      fontFamily: {
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'Fira Code', 'ui-monospace', 'monospace'],
      },
    },
  },
  plugins: [],
}
