/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        'bg-primary': '#f8fafc',
        'bg-card': '#ffffff',
        'bg-dark': '#0f172a',
        'bg-mid': '#1e293b',
        accent: '#2563eb',
        'accent-orange': '#f59e0b',
        'text-primary': '#1e293b',
        'text-muted': '#64748b',
        border: '#e2e8f0',
        'badge-green': '#10b981',
        'badge-red': '#ef4444',
        star: '#f59e0b',
      },
      fontFamily: {
        body: ['Inter', 'sans-serif'],
        heading: ['Poppins', 'sans-serif'],
      },
      boxShadow: {
        card: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)',
        'card-hover': '0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)',
      },
    },
  },
  plugins: [],
}

