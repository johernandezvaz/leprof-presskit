export type WorkType = 'Release' | 'Unofficial Remix' | 'Mix';

export interface Work {
  /** Nombre del track o mix. */
  title: string;
  /** Artistas acreditados; se omite si no viene en el título original. */
  artist?: string;
  year: string;
  type: WorkType;
  /** Plataforma donde se escucha. */
  label: string;
  link: string;
}

export const works: Work[] = [
  {
    title: "NochesDeBerlin 340 / LeProf [ Chihuahua ]",
    year: "2026",
    type: "Mix",
    label: "YouTube",
    link: "https://www.youtube.com/watch?v=TSfyK4KR6ak",
  },
  {
    title: "MONDAY'S SESSION - 053 LE PROF",
    year: "2026",
    type: "Mix",
    label: "Mixcloud",
    link: "https://www.mixcloud.com/THEXOXKLUV/mondays-session-053-le-prof/",
  },
  {
    title: "Gozate (Radio Edit)",
    artist: "Le Prof",
    year: "2025",
    type: "Release",
    label: "Spotify",
    link: "https://open.spotify.com/intl-es/track/0oNwt56Jbrgztpp7Cv28VI?si=d82ed89d74544a39",
  },
  {
    title: "Malbec (Le Prof Remix)",
    artist: "Humbe & Reik",
    year: "2025",
    type: "Unofficial Remix",
    label: "Audius",
    link: "https://audius.co/leprof.mx/malbec-humbe-reik-le-prof-edit",
  },
  {
    title: "Showcase Set (Tech House)",
    year: "2025",
    type: "Mix",
    label: "Mixcloud",
    link: "https://www.mixcloud.com/LeProfMx/dystopia-set-tech-house-le-prof/",
  },
];

