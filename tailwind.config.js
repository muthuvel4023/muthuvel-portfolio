export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: { extend: {
    colors: { ink: '#0a0f1f', panel: '#111a31', line: '#223052', mist: '#a7b4d1', blue: '#5b8cff', violet: '#9b7bff' },
    fontFamily: { display: ['"Space Grotesk"', 'system-ui', 'sans-serif'], sans: ['Inter', 'system-ui', 'sans-serif'] },
  } },
};
