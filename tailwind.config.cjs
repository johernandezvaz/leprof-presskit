/** @type {import('tailwindcss').Config} */
// Tokens de DESIGN.md v3. Usar siempre por nombre, nunca valores sueltos.
module.exports = {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    // §4.5 — sustituye a los breakpoints por defecto de Tailwind.
    screens: {
      sm: '480px',
      md: '768px',
      lg: '1024px',
      xl: '1360px',
    },
    extend: {
      // §2.1 — sin cambios respecto a v2.
      colors: {
        dark: {
          DEFAULT: '#0e0e11', // canvas
          lifted: '#141418', // cards con chrome, paneles
          raised: '#1b1b21', // hover de card, thumbnails, superficies "soft"
        },
        'off-white': {
          DEFAULT: '#e8e8e8', // titulares, texto principal, botón primario general
          soft: '#a7a7a7', // párrafos y texto secundario
          muted: '#868688', // metadatos, captions, footer
          ghost: '#1a1a1e', // reservado; no se usa en la v3
        },
        accent: {
          DEFAULT: '#C6A75E', // oro: SOLO booking y selección activa de controles
          light: '#D6BC7E', // hover del CTA dorado
          deep: '#A68A47', // pressed del CTA dorado
        },
        line: {
          DEFAULT: 'rgba(232,232,232,0.08)', // hairline-soft: cards, separadores
          strong: 'rgba(232,232,232,0.16)', // hairline: controles, tabs inactivos
        },
      },
      // §3.1 — una sola familia.
      fontFamily: {
        sans: ['Figtree', 'Helvetica', 'Arial', 'sans-serif'],
      },
      // §3.2 — hero, display y heading-lg leen su tamaño de variables CSS
      // que cambian por breakpoint (§3.4, definidas en globals.css).
      fontSize: {
        hero: ['var(--text-hero)', { lineHeight: '1.16', letterSpacing: '0', fontWeight: '500' }],
        display: ['var(--text-display)', { lineHeight: '1.17', letterSpacing: '0', fontWeight: '500' }],
        'heading-lg': ['var(--text-heading-lg)', { lineHeight: '1.28', letterSpacing: '0', fontWeight: '500' }],
        'heading-md': ['28px', { lineHeight: '1.21', letterSpacing: '0', fontWeight: '300' }],
        'heading-sm': ['24px', { lineHeight: '1.25', letterSpacing: '0', fontWeight: '500' }],
        'subtitle-lg': ['18px', { lineHeight: '1.44', letterSpacing: '0', fontWeight: '700' }],
        subtitle: ['18px', { lineHeight: '1.44', letterSpacing: '0', fontWeight: '400' }],
        body: ['16px', { lineHeight: '1.5', letterSpacing: '-0.16px', fontWeight: '400' }],
        'body-bold': ['16px', { lineHeight: '1.5', letterSpacing: '-0.16px', fontWeight: '700' }],
        'body-sm': ['14px', { lineHeight: '1.43', letterSpacing: '-0.14px', fontWeight: '400' }],
        button: ['14px', { lineHeight: '1.43', letterSpacing: '-0.14px', fontWeight: '700' }],
        'caption-bold': ['12px', { lineHeight: '1.33', letterSpacing: '0', fontWeight: '700' }],
        caption: ['12px', { lineHeight: '1.33', letterSpacing: '0', fontWeight: '400' }],
      },
      // §4.1 — tokens de espaciado con nombre (los numéricos de Tailwind siguen disponibles).
      spacing: {
        xxs: '4px',
        xs: '8px',
        sm: '10px',
        md: '12px',
        base: '16px',
        lg: '20px',
        xl: '24px',
        xxl: '32px',
        xxxl: '40px',
        'section-sm': '48px',
        section: '64px',
        'section-lg': '80px',
        hero: '120px',
      },
      // §7
      transitionTimingFunction: {
        'out-soft': 'cubic-bezier(0.2, 0, 0, 1)',
      },
    },
  },
  plugins: [],
};
