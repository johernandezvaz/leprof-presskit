/*
 * Perfiles y redes de Le Prof (proporcionados por el artista).
 * URLs limpias: sin parámetros de rastreo (si, hl, utm_*) ni prefijos de idioma.
 * Si una entrada se quita, el enlace o el botón correspondiente deja de renderizarse.
 */
export type Profile = { label: string; href: string };

/** Plataformas para escuchar: columna "Escuchar" del footer (§6.17). */
export const profiles: Profile[] = [
  { label: 'Spotify', href: 'https://open.spotify.com/artist/5M4kYlPCoCVnaY8BzRTLKO' },
  { label: 'Apple Music', href: 'https://music.apple.com/us/artist/le-prof/1755048266' },
  { label: 'SoundCloud', href: 'https://soundcloud.com/leprofmx' },
  { label: 'Audius', href: 'https://audius.co/leprof.mx' },
  { label: 'Mixcloud', href: 'https://www.mixcloud.com/LeProfMx/' },
];

/** Perfil de Spotify: acción "Ver todo en Spotify" de Works (§4.4). */
export const spotifyProfile = profiles.find((p) => p.label === 'Spotify');

export type SocialIcon = 'instagram' | 'tiktok' | 'x' | 'facebook';

/** Redes: IconButtons bajo el panel de Contact (§6.15). */
export const socials: (Profile & { icon: SocialIcon })[] = [
  { label: 'Instagram', icon: 'instagram', href: 'https://www.instagram.com/leprof.mx/' },
  { label: 'TikTok', icon: 'tiktok', href: 'https://www.tiktok.com/@leprof.mx' },
  { label: 'X', icon: 'x', href: 'https://x.com/leprof_mx' },
  { label: 'Facebook', icon: 'facebook', href: 'https://www.facebook.com/profile.php?id=61560888995049' },
];
