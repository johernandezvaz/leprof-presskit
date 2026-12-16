/** Constantes compartidas del sitio (§10: el email vive en una sola constante). */
export const EMAIL = 'leprofmx@gmail.com';

/** Foto en vivo del hero (§6.7), horizontal 1600×900. */
export const HERO_PHOTO =
  'https://res.cloudinary.com/dflhguvio/image/upload/v1797455600/WhatsApp_Image_2026-12-16_at_12.44.27_PM_ug173r.jpg';

/** Retrato vertical del artista (2860×4288). Se usa en About (§6.9). */
export const PORTRAIT =
  'https://res.cloudinary.com/dflhguvio/image/upload/v1770923965/_DSC0252_h2mnb4.jpg';

/**
 * SEO y previews al compartir. Meta estáticas en inglés, igual que el HTML del build
 * (el idioma se cambia por JS en el navegador).
 */
export const SEO = {
  url: 'https://leprofpresskit.netlify.app/',
  lang: 'en',
  locale: 'en_US',
  localeAlternate: 'es_MX',
  siteName: 'Le Prof',
  // Cuenta de X tomada de src/data/links.ts.
  twitterHandle: '@leprof_mx',
  // 57 caracteres: la versión con "Music Producer" pasaba de 60.
  title: 'Le Prof — DJ & Producer · House, Tech House & Latin House',
  // 156 caracteres.
  description:
    'Le Prof is a DJ and music producer from Chihuahua, Mexico, playing House, Tech House and Latin House, with dates in Chihuahua and Prague. Open for bookings.',
  themeColor: '#0e0e11',
  image: {
    path: '/og.jpg',
    width: 1200,
    height: 630,
    type: 'image/jpeg',
    alt: 'Le Prof, DJ and music producer, performing live. House, Tech House and Latin House.',
  },
  jobTitle: 'DJ and music producer',
  genres: ['House', 'Tech House', 'Latin House'],
  address: { locality: 'Chihuahua', region: 'Chihuahua', country: 'MX' },
} as const;
