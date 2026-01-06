import type { Config } from 'tailwindcss';

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#0F172A',
        slate: '#475569',
        cloud: '#F7FBFA',
        mist: '#EAF3EF',
        mint: '#D9EEE6',
        jade: '#2F6F5E',
        jadeDark: '#255748',
        sea: '#67B9A1',
        coral: '#F4B7B2',
      },
      fontFamily: {
        display: ['"Sora"', 'sans-serif'],
        body: ['"DM Sans"', 'sans-serif'],
        mono: ['"Space Mono"', 'monospace'],
      },
      boxShadow: {
        card: '0 22px 48px -32px rgba(15, 23, 42, 0.35)',
        soft: '0 10px 26px -20px rgba(15, 23, 42, 0.25)',
      },
      backgroundImage: {
        hero: 'radial-gradient(circle at 15% 10%, rgba(103, 185, 161, 0.25), transparent 55%), radial-gradient(circle at 85% 15%, rgba(47, 111, 94, 0.12), transparent 50%)',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        reveal: {
          '0%': { opacity: '0', transform: 'translateY(18px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        scan: {
          '0%': { backgroundPosition: '0% 50%' },
          '100%': { backgroundPosition: '100% 50%' },
        },
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        reveal: 'reveal 0.8s ease forwards',
        scan: 'scan 3s ease-in-out infinite alternate',
      },
    },
  },
  plugins: [],
} satisfies Config;
