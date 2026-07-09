import daisyui from 'daisyui';

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      boxShadow: {
        marketplace: '0 18px 50px rgba(15, 23, 42, 0.10)',
        'marketplace-sm': '0 10px 30px rgba(15, 23, 42, 0.08)',
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
    },
  },
  daisyui: {
    themes: [
      {
        market: {
          primary: '#0f766e',
          secondary: '#2563eb',
          accent: '#f59e0b',
          neutral: '#1f2937',
          'base-100': '#f8fafc',
          'base-200': '#eef2f7',
          'base-300': '#dbe4ef',
          info: '#0284c7',
          success: '#16a34a',
          warning: '#f59e0b',
          error: '#dc2626',
        },
      },
      {
        nightmarket: {
          primary: '#2dd4bf',
          secondary: '#60a5fa',
          accent: '#fbbf24',
          neutral: '#e5e7eb',
          'base-100': '#111827',
          'base-200': '#172033',
          'base-300': '#263247',
          info: '#38bdf8',
          success: '#4ade80',
          warning: '#facc15',
          error: '#f87171',
        },
      },
    ],
  },
  plugins: [daisyui],
};
