// tailwind.config.ts
import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'spotify-green': '#1DB954',
        'spotify-black': '#080808',
        'surface': '#111111',
        'surface2': '#181818',
        'surface3': '#222222',
        'muted': '#888888',
      },
      fontFamily: {
        display: ['Clash Display', 'Satoshi', 'sans-serif'],
        body: ['Satoshi', 'system-ui', 'sans-serif'],
      },
      keyframes: {
        'wave-bar': {
          '0%, 100%': { transform: 'scaleY(0.2)' },
          '50%': { transform: 'scaleY(1)' },
        },
        'float-note': {
          '0%': { opacity: '0', transform: 'translateY(0) rotate(0deg)' },
          '20%': { opacity: '0.4' },
          '80%': { opacity: '0.4' },
          '100%': { opacity: '0', transform: 'translateY(-100px) rotate(20deg)' },
        },
        'aurora-shift': {
          '0%': { backgroundPosition: '0% center' },
          '100%': { backgroundPosition: '200% center' },
        },
        'glow-pulse': {
          '0%, 100%': { boxShadow: '0 0 20px rgba(29,185,84,0.3)' },
          '50%': { boxShadow: '0 0 50px rgba(29,185,84,0.7)' },
        },
        bounce: {
          '0%, 100%': { transform: 'translateX(-50%) translateY(0)' },
          '50%': { transform: 'translateX(-50%) translateY(8px)' },
        },
      },
      animation: {
        'wave-bar': 'wave-bar 0.8s ease-in-out infinite alternate',
        'float-note': 'float-note 8s ease-in-out infinite',
        'aurora-shift': 'aurora-shift 6s linear infinite',
        'glow-pulse': 'glow-pulse 3s ease-in-out infinite',
      },
      backgroundImage: {
        'gradient-aurora': 'linear-gradient(135deg, #1DB954 0%, #7C3AED 50%, #2563EB 100%)',
      },
    },
  },
  plugins: [],
};

export default config;
