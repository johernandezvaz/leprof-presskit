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
    title: "See The Light",
    artist: "Sunday on Fire & Le Prof",
    year: "2026",
    type: "Release",
    label: "Spotify",
    link: "https://open.spotify.com/intl-es/track/3zWLhiEnUb6TADott9lZI5?si=af087c7e70494a6d",
  },
  {
    title: "Ven Acercate",
    artist: "TOAN GASVEN & Le Prof",
    year: "2026",
    type: "Release",
    label: "Spotify",
    link: "https://open.spotify.com/intl-es/track/0vYX4BfyCRbx2vDGw28anA?si=d6d2958094504bc3",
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

