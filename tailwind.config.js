/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        ui: ['"SF Pro Display"', '"SF Pro Text"', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        mono: ['"SF Mono"', '"JetBrains Mono"', '"Fira Code"', 'monospace'],
      },
      colors: {
        crust:   '#11111b',
        mantle:  '#181825',
        base:    '#1e1e2e',
        surface0:'#313244',
        surface1:'#45475a',
        surface2:'#585b70',
        overlay0:'#6c7086',
        overlay1:'#7f849c',
        overlay2:'#9399b2',
        subtext0:'#a6adc8',
        subtext1:'#bac2de',
        text:    '#cdd6f4',
        lavender:'#b4befe',
        blue:    '#89b4fa',
        sapphire:'#74c7ec',
        sky:     '#89dceb',
        teal:    '#94e2d5',
        green:   '#a6e3a1',
        yellow:  '#f9e2af',
        peach:   '#fab387',
        maroon:  '#eba0ac',
        red:     '#f38ba8',
        mauve:   '#cba6f7',
        pink:    '#f5c2e7',
      },
      keyframes: {
        fadeUp: {
          '0%':   { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%':   { opacity: '0' },
          '100%': { opacity: '1' },
        },
        shimmer: {
          '0%':   { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        pulse: {
          '0%, 100%': { opacity: '1' },
          '50%':       { opacity: '0.4' },
        },
      },
      animation: {
        'fade-up':    'fadeUp 0.6s ease-out forwards',
        'fade-in':    'fadeIn 0.5s ease-out forwards',
        'shimmer':    'shimmer 2.5s linear infinite',
        'pulse-slow': 'pulse 3s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
