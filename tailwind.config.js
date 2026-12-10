/** @type {import('tailwindcss').Config} */

// Adaptify CI (Dezember 2026): Alle Farben kommen aus CSS-Variablen in src/index.css.
// So wechseln hell und dunkel ohne Sonderregeln. Die alten Tailwind-Farbnamen im Code
// (cyan, violet, gray, white ...) zeigen auf die Marken-Tokens, damit keine
// Tailwind-Standardfarben mehr auf der Seite landen.
const v = (name) => `rgb(var(--${name}) / <alpha-value>)`;

const steps = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950];
const scale = (pick) => Object.fromEntries(steps.map((s) => [s, pick(s)]));

// Cyan (Marke): 200/300 = Hover-Ton, alles andere = Markenfarbe
const brand = scale((s) => (s === 200 || s === 300 ? v('brand-hover') : v('brand')));
// Violett (Zweitfarbe, sparsam)
const brand2 = scale(() => v('brand-2'));
// Neutrale Töne
const neutral = scale((s) => {
  if (s <= 200) return v('fg');
  if (s === 300) return v('fg-2');
  if (s <= 600) return v('muted');
  if (s === 700) return v('line');
  if (s === 800) return v('surface');
  return v('bg');
});
const danger = scale(() => v('danger'));

module.exports = {
  content: ['./src/**/*.{js,jsx,ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Manrope Variable"', 'Manrope', 'system-ui', 'sans-serif'],
      },
      colors: {
        // Tokens
        ink: v('bg'),
        surface: v('surface'),
        line: v('line'),
        fg: v('fg'),
        'fg-2': v('fg-2'),
        muted: v('muted'),
        brand: {
          DEFAULT: v('brand'),
          hover: v('brand-hover'),
          on: v('on-brand'),
          2: v('brand-2'),
        },
        danger: v('danger'),

        // Alte Namen auf Tokens umgebogen
        white: v('fg'),
        gray: neutral,
        slate: neutral,
        cyan: brand,
        teal: brand,
        sky: brand,
        blue: brand,
        emerald: brand,
        green: brand,
        violet: brand2,
        purple: brand2,
        fuchsia: brand2,
        pink: brand2,
        indigo: brand2,
        orange: brand2,
        amber: brand2,
        yellow: brand2,
        red: danger,
      },
      letterSpacing: {
        kicker: '0.3em',
      },
      keyframes: {
        'logo-drop': {
          '0%': { opacity: '0', transform: 'translateY(-28px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
};
