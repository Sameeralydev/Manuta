/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          red: '#BE0F19',
          dark: '#9F0D15',
        },
        surface: {
          page: '#F3F4F6',
          card: '#FFFFFF',
          border: '#D8DDE3',
        },
        ink: {
          dark: '#1F2937',
          muted: '#6B7280',
        },
        action: {
          blue: '#2563EB',
          green: '#159A55',
          orange: '#F59E0B',
        },
        state: {
          red: '#FDECEC',
          green: '#ECFDF3',
          orange: '#FFF7ED',
          blue: '#EFF6FF',
        },
      },
      boxShadow: {
        soft: '0 12px 40px rgba(15, 23, 42, 0.08)',
      },
      fontFamily: {
        sans: ['Inter', 'Segoe UI', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'hero-glow':
          'radial-gradient(circle at top right, rgba(190, 15, 25, 0.14), transparent 32%), radial-gradient(circle at bottom left, rgba(37, 99, 235, 0.12), transparent 28%)',
      },
    },
  },
  plugins: [],
}
