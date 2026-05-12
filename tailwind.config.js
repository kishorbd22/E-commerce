/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        'bg-primary': '#F5F5F5',
        'bg-card': '#FFFFFF',
        'bg-dark': '#1C1C1C',
        'bg-mid': '#2E2E2E',
        accent: '#2874F0',
        'accent-orange': '#FF6000',
        'text-primary': '#212121',
        'text-muted': '#717171',
        border: '#E0E0E0',
        'badge-green': '#388E3C',
        'badge-red': '#D32F2F',
        star: '#FFB400',
      },
      fontFamily: {
        body: ['Inter', 'sans-serif'],
        heading: ['Poppins', 'sans-serif'],
      },
      boxShadow: {
        card: '0 1px 4px rgba(0,0,0,0.08)',
      },
    },
  },
  plugins: [],
}

