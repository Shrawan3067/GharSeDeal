/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './context/**/*.{js,ts,jsx,tsx}',
    './hooks/**/*.{js,ts,jsx,tsx}',
    './lib/**/*.{js,ts,jsx,tsx}',
  ],
  // Enable JIT (default in Tailwind 3, but explicit is safer)
  // Treeshake: only generate classes actually used in content above
  future: {
    hoverOnlyWhenSupported: true, // Don't emit hover: classes for touch devices
  },
  theme: {
    extend: {
      screens: {
        'xs': '475px',
        '3xl': '1680px',
      },
      colors: {
        primary: '#004896',
        featured: '#F59E0B',
        accent: '#23E5DB',
        'accent-dark': '#17b8af',
        secondary: '#1F2937',
        background: '#ffffff',
        card: '#FFFFFF',
        border: '#E5E7EB',
        boost: '#FF6B00',
        'boost-light': '#FFF0E6',
        'primary-light': '#E8F5F5',
        muted: '#6B7280',
        success: '#10B981',
        warning: '#F59E0B',
        danger: '#EF4444',
      },
      fontFamily: {
        // CSS variables injected by next/font — falls back gracefully
        sans: ['var(--font-inter)', 'Inter', 'system-ui', 'sans-serif'],
        poppins: ['var(--font-poppins)', 'Poppins', 'system-ui', 'sans-serif'],
        display: ['var(--font-poppins)', 'Poppins', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        'xl': '12px',
        '2xl': '16px',
        '3xl': '20px',
      },
      boxShadow: {
        'card': '0 2px 12px rgba(0, 47, 52, 0.08)',
        'card-hover': '0 8px 32px rgba(0, 47, 52, 0.16)',
        'nav': '0 2px 20px rgba(0, 47, 52, 0.1)',
        'sidebar': '2px 0 20px rgba(0, 47, 52, 0.06)',
        'cta': '0 4px 20px rgba(35, 229, 219, 0.4)',
      },
      animation: {
        'shimmer': 'shimmer 1.5s infinite',
        'slide-in': 'slideIn 0.3s ease-out',
        'fade-in': 'fadeIn 0.3s ease-out',
        'scale-in': 'scaleIn 0.2s ease-out',
        'pulse-slow': 'pulse 3s infinite',
      },
      keyframes: {
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        slideIn: {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        scaleIn: {
          '0%': { opacity: '0', transform: 'scale(0.95)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
      },
    },
  },
  plugins: [],
};
