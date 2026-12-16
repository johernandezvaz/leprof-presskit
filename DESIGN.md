# DESIGN.md — Le Prof Presskit (v3)

Sistema de diseño **objetivo** del presskit. Sustituye a la v2.
**Se conservan intactos** los colores de la v2 (§2) y el stack (Astro 5 + Tailwind 3). Lo que cambia es todo lo demás: tipografía, layout, formas, componentes y movimiento. La referencia es el sistema de los sitios de comercio de Meta (meta.com), **adaptado a fondo oscuro**.

> Regla para agentes: si algo no está en este documento, no se inventa. Cada token tiene nombre; úsalo por nombre, nunca con valores sueltos. Si un dato (stat, red social, rider, fecha próxima) no existe en el contenido, el componente que lo usa **no se renderiza**.

---

## 1. Concepto

**"La foto vende, el texto acompaña."** El presskit se comporta como una página de producto premium: imágenes grandes en marcos redondeados, mucho aire, tipografía firme pero sin estridencia y una sola ruta de conversión clara (booking).

### Por qué la v2 se veía "hecha con IA"
La v2 acumulaba recursos que hoy se leen como plantilla generada: numeración `01 / 06` en cada sección, eyebrows en mayúsculas con punto dorado, marca de agua gigante, grano, anillos de vinilo girando, navegación de vidrio esmerilado, retrato circular con botón satélite y titulares enormes con tracking muy negativo. **Todo eso se elimina.** La identidad sale ahora de la fotografía, de la consistencia de formas y de la disciplina en el uso del oro.

### Características clave
- Lienzo `dark` (#0e0e11) liso, sin grano ni degradados decorativos.
- Fotografía a gran tamaño en marcos de `rounded-[32px]`; las cards fotográficas **no llevan borde ni sombra**: la imagen es la superficie.
- Una sola familia variable (**Figtree**) en tres pesos con ritmo 500 / 300 / 400–700.
- Botones **siempre** en píldora. Sistema de dos primarios: off-white para acciones generales, **oro solo para booking**.
- Sistema casi plano: la profundidad viene de superficies (`dark` → `dark-lifted`) y bordes finos, no de sombras.
- Navegación sólida con tabs en píldora y estado activo relleno.
- En móvil, barra fija inferior con el CTA de booking (equivalente a la barra de compra de Meta).

---

## 2. Color (sin cambios respecto a v2)

### 2.1 Tokens (`tailwind.config.cjs`)

```js
colors: {
  dark: {
    DEFAULT: '#0e0e11', // canvas
    lifted:  '#141418', // cards con chrome, paneles
    raised:  '#1b1b21', // hover de card, thumbnails, superficies "soft"
  },
  'off-white': {
    DEFAULT: '#e8e8e8', // titulares, texto principal, botón primario general
    soft:    '#a7a7a7', // párrafos y texto secundario
    muted:   '#868688', // metadatos, captions, footer (mínimo para texto)
    ghost:   '#1a1a1e', // reservado; no se usa en la v3
  },
  accent: {
    DEFAULT: '#C6A75E', // oro: SOLO flujo de booking y selección activa de formularios
    light:   '#D6BC7E', // hover del CTA dorado
    deep:    '#A68A47', // pressed del CTA dorado
  },
  line: {
    DEFAULT: 'rgba(232,232,232,0.08)', // hairline-soft: bordes de card, separadores
    strong:  'rgba(232,232,232,0.16)', // hairline: bordes de control, tabs inactivos
  },
}
```

### 2.2 Traducción de roles de Meta a la paleta de Le Prof

| Rol en Meta (fondo blanco) | Equivalente en Le Prof (fondo oscuro) |
|---|---|
| `canvas` blanco | `dark` |
| `surface-soft` (thumbnails, fondo de tiles) | `dark-raised` |
| `ink-deep` (titulares) | `off-white` |
| `ink` / `charcoal` (cuerpo) | `off-white-soft` |
| `steel` / `stone` (captions, legal) | `off-white-muted` |
| `hairline` (inputs, controles) | `line-strong` |
| `hairline-soft` (cards, separadores) | `line` |
| `ink-button` negro (primario de marketing) | botón **off-white** con texto `dark` |
| `primary` cobalto (primario de compra) | botón **oro** (`accent`) con texto `dark` |
| `primary-deep` (pressed / activo) | `accent-deep` |
| Banner de promo oscuro | `dark-lifted` con borde inferior `line` |

### 2.3 Reglas
- **El oro es escaso a propósito**, igual que el cobalto en Meta: aparece solo en el CTA "Booking", en "Enviar consulta" y en estados seleccionados de controles. Si aparece oro en otro lugar, sobra.
- No se usan `black`, `white`, `gray-*` ni colores de Tailwind fuera de estos tokens. Overlays con `dark/xx`.
- Sin estados semánticos: el sitio no tiene formularios.
- Solo modo oscuro. `theme-color` y manifest: `#0e0e11`.

### 2.4 Contraste (de la v2, se mantiene)

| Texto | Sobre `dark` | Sobre `dark-lifted` | Sobre `dark-raised` |
|---|---|---|---|
| `off-white` | 15.7:1 | 14.9:1 | 13.9:1 |
| `off-white-soft` | 8.0:1 | 7.6:1 | 7.1:1 |
| `off-white-muted` | 5.3:1 | 5.0:1 | 4.7:1 |
| `dark` sobre `accent` | 8.3:1 | — | — |

---

## 3. Tipografía

### 3.1 Familia
Una sola familia variable para display y texto, como Optimistic VF en Meta: **Figtree** (geométrica con rasgos humanistas, `wght 300..900`; se usan 300, 400, 500 y 700).

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Figtree:wght@300..700&display=swap" rel="stylesheet">
```

```js
fontFamily: {
  sans: ['Figtree', 'Helvetica', 'Arial', 'sans-serif'],
},
```

Se elimina `Inter Tight` e `Inter`. No hay `font-display`: los titulares usan la misma familia.

### 3.2 Escala (tamaños fijos, no fluidos)
Tokens en `theme.extend.fontSize` con `[size, { lineHeight, letterSpacing, fontWeight }]`.

| Token | Tamaño | Peso | Interlineado | Tracking | Uso |
|---|---|---|---|---|---|
| `text-hero` | 64px | 500 | 1.16 | 0 | Nombre del artista (h1). Uno por página |
| `text-display` | 48px | 500 | 1.17 | 0 | Título de sección (h2) |
| `text-heading-lg` | 36px | 500 | 1.28 | 0 | Titular del panel de booking, subsecciones |
| `text-heading-md` | 28px | **300** | 1.21 | 0 | Subtítulos editoriales ligeros (statement, email) |
| `text-heading-sm` | 24px | 500 | 1.25 | 0 | h3: venue, título de card |
| `text-subtitle-lg` | 18px | 700 | 1.44 | 0 | Títulos de track, etiquetas de stat |
| `text-subtitle` | 18px | 400 | 1.44 | 0 | Párrafo introductorio, tagline del hero |
| `text-body` | 16px | 400 | 1.50 | -0.16px | Párrafo |
| `text-body-bold` | 16px | 700 | 1.50 | -0.16px | Énfasis, enlaces inline |
| `text-body-sm` | 14px | 400 | 1.43 | -0.14px | Texto secundario, metadatos (`tabular-nums`) |
| `text-button` | 14px | 700 | 1.43 | -0.14px | Botones, tabs en píldora, encabezados de footer |
| `text-caption-bold` | 12px | 700 | 1.33 | 0 | Badges |
| `text-caption` | 12px | 400 | 1.33 | 0 | Pies de foto, legal |

### 3.3 Principios
- **Tracking 0 en titulares.** Nada de titulares comprimidos con tracking negativo fuerte; el tracking negativo leve vive solo en cuerpo y botones.
- **Ritmo de tres pesos:** titulares en 500, subtítulos editoriales en 300 y cuerpo en 400, con 700 para botones y énfasis.
- **Sin mayúsculas forzadas.** Se elimina `uppercase` en todo el sitio (eyebrows incluidos). Todo va en sentence case. Única excepción: códigos de idioma `EN` / `ES`.
- Botones, tabs en píldora y encabezados de footer comparten `text-button`: lo interactivo se reconoce por su tipografía.
- No bajar el interlineado de `text-body` de 1.50.
- Párrafos con `max-w-[60ch]`. `text-balance` en h1–h3, `text-pretty` en párrafos.

### 3.4 Escala responsive del hero y los titulares

| Token | ≥ 1024 | 768–1023 | < 768 |
|---|---|---|---|
| `text-hero` | 64px | 56px | 44px |
| `text-display` | 48px | 40px | 32px |
| `text-heading-lg` | 36px | 32px | 28px |

---

## 4. Layout y espaciado

### 4.1 Escala de espaciado
Base de 4px con 8px como paso dominante. Solo estos tokens (`theme.extend.spacing` opcional; si no, sus equivalentes de Tailwind):

`xxs` 4 · `xs` 8 · `sm` 10 · `md` 12 · `base` 16 · `lg` 20 · `xl` 24 · `xxl` 32 · `xxxl` 40 · `section-sm` 48 · `section` 64 · `section-lg` 80 · `hero` 120

### 4.2 Ritmo de secciones
| Contexto | Separación vertical |
|---|---|
| Entre secciones principales | `section-lg` (80px) desktop, `section` (64px) móvil |
| Cabecera de sección → contenido | `xxxl` (40px) |
| Dentro de un panel denso (booking, lista de tracks) | `base` a `lg` (16–20px) |

### 4.3 Contenedor
- Ancho máximo **1280px** (`max-w-[1280px] mx-auto`), gutters `px-6 md:px-8 lg:px-12`.
- Nav, secciones y footer usan el mismo contenedor.
- Las imágenes del hero y de la galería viven **dentro** del contenedor con radio 32; no hay sangrado a borde de pantalla.

### 4.4 Cabecera de sección
Sin eyebrow, sin numeración. Solo:
```html
<header class="mb-10 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
  <h2 class="text-display text-off-white text-balance">Trabajos seleccionados</h2>
  <p class="text-subtitle text-off-white-soft max-w-[48ch]">Releases, remixes y mixes.</p>
</header>
```
Opcionalmente, a la derecha, un botón ghost ("Ver todo en Spotify") si existe el enlace.

### 4.5 Breakpoints (`theme.screens`)
```js
screens: { sm: '480px', md: '768px', lg: '1024px', xl: '1360px' }
```

| Nombre | Ancho | Cambios clave |
|---|---|---|
| Móvil chico | < 480 | Una columna. Nav colapsada. Barra de booking fija abajo |
| Móvil grande | 480–767 | Cards de venues y mosaico de galería a 2 columnas. **Excepciones:** stats (§6.8) y miniaturas de flyers (§6.11) van siempre a 3 columnas |
| Tablet | 768–1023 | Tabs de la nav visibles. Grids a 2 columnas |
| Desktop | 1024–1359 | Grids completos (3 y 4 columnas). Hero a dos columnas |
| Desktop ancho | ≥ 1360 | Igual, con fotos más grandes |

### 4.6 Orden de la página

| Sección | Ancla | Superficie | Patrón Meta de referencia |
|---|---|---|---|
| Banner (opcional) | — | `dark-lifted` | `promo-banner` |
| Nav | — | `dark` + borde inferior | Top navigation |
| Hero | `#hero` | `dark` | `hero-band-marketing` |
| Datos | dentro de hero | tiles | `why-buy-tile` / `feature-icon-row` |
| About | `#statement` | `dark` | `card-feature-photo` + texto |
| Selected works | `#works` | `dark` | `tech-specs-table` (filas) |
| Venues | `#venues` | `dark` | tabs en píldora + `card-product-feature` + `product-thumbnail` |
| Gallery | `#gallery` | `dark` | `card-feature-photo` en mosaico |
| Rider técnico (opcional) | `#rider` | `dark` | `tech-specs-table` |
| Contact | `#contact` | panel `dark-lifted` | `card-promo-strip` |
| Footer | — | `dark` + borde superior | `footer-region` |

---

## 5. Forma y profundidad

### 5.1 Escala de radios

| Token Tailwind | Valor | Uso |
|---|---|---|
| `rounded-[2px]` | 2px | Marcas finas de UI (si hicieran falta) |
| `rounded` | 4px | Micro-controles |
| `rounded-md` | 6px | Miniaturas pequeñas cuadradas |
| `rounded-lg` | 8px | Miniaturas de flyer en grid denso |
| `rounded-2xl` | 16px | Tiles de datos, filas de track en hover, cards de información |
| `rounded-3xl` | 24px | Cards de venue, panel de rider |
| `rounded-[32px]` | 32px | **Toda superficie fotográfica**: hero, about, galería; panel de booking |
| `rounded-[40px]` | 40px | Reservado para un único panel destacado si se agrega |
| `rounded-full` | 9999px | Botones, tabs, badges, chips, toggle de idioma |
| `rounded-full aspect-square` | círculo | Botones de icono |

Reglas:
- **Ninguna foto grande va sin redondear**: 32px es el mínimo para fotografía de showcase.
- La jerarquía se lee por radio: foto (32) > card de contenido (24) > tile de información (16) > miniatura (8).
- **Botones nunca cuadrados.** Siempre píldora.

### 5.2 Elevación
Sistema plano. Solo tres niveles:

| Nivel | Tratamiento | Uso |
|---|---|---|
| 0 | Sin sombra; radio + `border border-line` (o sin borde si es foto) | Cards, tiles, filas |
| 1 | `shadow-[inset_0_-2px_0_theme(colors.off-white.DEFAULT)]` | Indicador de tab activo en la nav (opcional) |
| 2 | `bg-dark-lifted border-t border-line shadow-[0_-1px_4px_rgba(0,0,0,0.5)]` | Barra fija de booking en móvil |

No hay vidrio esmerilado, no hay sombras grandes en cards, no hay grano.

### 5.3 Legibilidad sobre foto
Cuando hay texto encima de una foto (hero, card de about, pies de galería), se usa un velo inferior:
`bg-gradient-to-t from-dark/80 via-dark/20 to-transparent`.
Es el **único degradado** del sistema.

### 5.4 z-index
Contenido `z-0`, nav `z-40`, barra de booking móvil `z-40`, menú móvil `z-50`, lightbox `z-[70]`.

---

## 6. Componentes

Componentes en `src/components/ui/`: `Button.astro`, `IconButton.astro`, `PillTab.astro`, `Badge.astro`, `SectionHeader.astro`, `PhotoCard.astro`, `StatTile.astro`, `SpecRow.astro`. Las secciones los consumen; no repiten clases.

### 6.1 Botones
Base común: `inline-flex items-center justify-center gap-2 rounded-full text-button transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-off-white focus-visible:ring-offset-2 focus-visible:ring-offset-dark disabled:opacity-40 disabled:pointer-events-none`.

| Variante | Clases | Uso |
|---|---|---|
| **Primary** (off-white) | `h-12 px-[30px] bg-off-white text-dark hover:bg-off-white-soft active:bg-off-white-muted` | Acción principal general: "Escuchar", "Ver en Spotify" |
| **Booking** (oro) | `h-12 px-[30px] bg-accent text-dark hover:bg-accent-light active:bg-accent-deep` | **Solo** "Booking" y "Enviar consulta". Uno por vista |
| **Secondary** (contorno) | `h-12 px-7 border-2 border-off-white text-off-white hover:bg-off-white hover:text-dark` | Acción complementaria junto a un primario |
| **Ghost** | `h-10 px-[22px] border-2 border-line-strong text-off-white hover:border-off-white` | Terciarias: "Ver todo", "Copiar email" |
| **Small** | `h-9 px-4` sobre cualquiera | CTA dentro de la nav |

Patrón de doble CTA (hero, contacto): **un primario sólido + un secundario de contorno**, nunca dos sólidos.

**Botón de icono:** `size-11 rounded-full bg-dark-raised text-off-white hover:bg-line-strong` + icono de 20px + `aria-label` obligatorio. Se usa en flechas de lightbox, cerrar, volver arriba y redes.

### 6.2 Tabs en píldora (`PillTab.astro`)
- Inactivo: `h-9 px-4 rounded-full border border-line-strong bg-dark text-off-white-soft text-button hover:text-off-white`.
- Activo: `bg-off-white text-dark border-transparent` + `aria-current="true"` (nav) o `aria-selected="true"` (filtros). El relleno sustituye al borde.
- Se usan en la nav desktop y como filtros de Venues.

### 6.3 Badges
`inline-flex items-center rounded-full px-[10px] py-1 text-caption-bold`.

| Variante | Clases | Uso |
|---|---|---|
| Neutro | `bg-dark-raised text-off-white-soft` | Plataforma (Spotify, Audius, Mixcloud), tipo (Release, Remix, Mix) |
| Contorno | `border border-line-strong text-off-white-soft` | Ciudad, año |
| Oro | `bg-accent text-dark` | **Solo** "Próxima fecha" si existe un evento futuro |

### 6.4 Banner superior (opcional)
- Solo se muestra si existe un evento futuro en el contenido.
- `bg-dark-lifted border-b border-line text-body-sm text-off-white py-3 px-6 text-center`, con enlace inline `text-body-bold underline underline-offset-4` hacia `#venues` o `#contact`.
- Una línea. En móvil se trunca con `truncate` y conserva el enlace.

### 6.5 Navegación (`Navigation.astro`)
- `sticky top-0 z-40 bg-dark border-b border-line`, altura `h-16`, contenedor de §4.3.
- Izquierda: wordmark "Le Prof" en `text-subtitle-lg text-off-white` (o el logo real si existe) → `#hero`.
- Centro (`hidden md:flex gap-2`): `PillTab` por sección (About, Works, Venues, Gallery, Contact). Activo por IntersectionObserver.
- Derecha: toggle de idioma + Button **Booking Small** → `#contact`, visible solo desde `lg` (1024px). Por debajo, el booking lo cubre la barra móvil (§6.16) o el CTA del hero.
- Controles de 36–40px de alto amplían su área de clic a 44px con un pseudo-elemento invisible (§10).
- Móvil (< 768): wordmark + toggle de idioma + IconButton de menú. El menú abre un drawer a pantalla completa `fixed inset-0 z-50 bg-dark` con los enlaces apilados en `text-heading-lg`, separados por `border-b border-line`, y el botón Booking al final. `aria-expanded` en el disparador y `overflow-hidden` en `<body>`.
- Se elimina el índice lateral fijo "01 Home … 06 Contact".

### 6.6 Toggle de idioma
`flex p-1 rounded-full border border-line-strong` con botones `h-8 px-3 rounded-full text-caption-bold`.
Activo: `bg-off-white text-dark` + `aria-pressed="true"`. Inactivo: `text-off-white-muted hover:text-off-white`.

### 6.7 Hero (`Hero.astro`) — patrón `hero-band-marketing`
- Una **foto grande** del artista en acción (no retrato circular) dentro de `PhotoCard`: `relative overflow-hidden rounded-[32px] aspect-[4/5] md:aspect-[16/9] lg:aspect-[21/9]`, `object-cover`, `fetchpriority="high"`.
- Texto **superpuesto abajo a la izquierda** sobre el velo de §5.3, con padding `p-6 md:p-12`:
  1. Línea de contexto en `text-body-sm text-off-white-soft`: "Music producer / DJ · Chihuahua – Mexico".
  2. h1 `text-hero text-off-white`: "Le Prof".
  3. Tagline en `text-subtitle text-off-white-soft`: "House, Tech House & Latin House".
  4. Doble CTA: **Booking** (oro) + **Secondary** "Escuchar" → `#works`.
- Altura: la manda la proporción de la foto, no el viewport. No se fija un porcentaje de alto y el hero no fuerza `100svh`.
- Fuente de la foto: Cloudinary, igual que el resto de imágenes (§8), para tener `srcset` hasta 2400px.
- Si no hay una foto horizontal de calidad, alternativa a dos columnas: texto `lg:col-span-5` sobre `dark` + foto `lg:col-span-7` con radio 32.

### 6.8 Fila de datos (`StatTile.astro`) — patrón `why-buy-tile`
- Debajo del hero, `mt-6`, grid `grid-cols-3 gap-3 md:gap-6`.
- Tile: `rounded-2xl border border-line p-6 md:p-8`. Número en `text-display text-off-white tabular-nums` y etiqueta en `text-body-sm text-off-white-muted`.
- **Los números se calculan del contenido** (número de works, número de venues, número de fechas). No se escriben a mano. Sin ceros a la izquierda ("5", no "05").

### 6.9 About (`#statement`)
- Grid `lg:grid-cols-12 gap-8 items-center`.
- Foto en `lg:col-span-6` como `PhotoCard` `aspect-[4/5] rounded-[32px]` sin borde.
- Texto en `lg:col-span-6`: h2 `text-display` → statement en `text-heading-md` (peso 300) `text-off-white` → bio en `text-body text-off-white-soft max-w-[60ch]` → botón Ghost "Contactar" → `#contact`.

### 6.10 Selected works (`Tracks.astro`) — patrón `tech-specs-table`
Lista de filas, toda la fila es el enlace:
```html
<a class="group grid grid-cols-[1fr_auto] md:grid-cols-[1fr_auto_auto] items-center gap-4 md:gap-8
          py-5 border-b border-line px-4 -mx-4 rounded-2xl
          transition-colors duration-150 hover:bg-dark-lifted
          focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-off-white"
   href="…" target="_blank" rel="noopener noreferrer">
  <span>
    <span class="block text-subtitle-lg text-off-white">See The Light</span>
    <span class="block text-body-sm text-off-white-muted">Sunday on Fire & Le Prof · 2026</span>
  </span>
  <span class="hidden md:flex gap-2">[Badge tipo] [Badge plataforma]</span>
  <span class="size-10 rounded-full bg-dark-raised grid place-items-center
               group-hover:bg-off-white group-hover:text-dark transition-colors">[↗ 18px]</span>
</a>
```
- Sin índice numérico.
- **Si existen portadas**, la alternativa es una grilla tipo `color-sku-picker-row`: `grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3`, tile `aspect-square rounded-2xl bg-dark-raised overflow-hidden` con la portada, y debajo el título en `text-button` y "año · tipo" en `text-body-sm text-off-white-muted`. Si no hay portadas, se queda la lista.

### 6.11 Venues (`Events.astro`)
- Filtros en píldora (`PillTab`) arriba: "Todos" + una por ciudad presente en el contenido (ej. Chihuahua, Praga). Solo si hay más de una ciudad.
- Grid `md:grid-cols-2 gap-6`.
- Card: `rounded-3xl bg-dark-lifted border border-line p-6 md:p-8` (patrón `card-product-feature`).
  - Cabecera: venue en `text-heading-sm text-off-white`; debajo ciudad y fecha en `text-body-sm text-off-white-muted`. Fecha con `Intl.DateTimeFormat(lang, { month: 'short', year: 'numeric' })`; rangos como "abr – jul 2026".
  - Flyers: grid `grid-cols-3 gap-3 mt-6`, cada uno `aspect-[3/4] rounded-lg overflow-hidden bg-dark-raised` (patrón `product-thumbnail`). Clic abre el lightbox.
  - Con un solo flyer, se muestra completo en su proporción original (`aspect-[3/4] rounded-2xl`, `w-full max-w-[280px]`). **Los flyers nunca se recortan**: llevan texto e información del evento.
- Hover de card: `hover:border-line-strong` (sin escala ni sombra).

### 6.12 Gallery (`Gallery.astro`) — patrón `card-feature-photo`
- Mosaico `grid grid-cols-12 gap-4 md:gap-6`. Con 4 fotos: `col-span-12 md:col-span-7` + `md:col-span-5`, luego `md:col-span-5` + `md:col-span-7`.
- Cada foto: `rounded-[32px] overflow-hidden`, sin borde ni sombra, proporciones alternas `aspect-[4/3]`, `aspect-[16/9]`, `aspect-square`.
- Pie opcional superpuesto abajo a la izquierda en `text-body-bold text-off-white` sobre el velo de §5.3.
- Hover: `scale-[1.02]` de la imagen en 300ms. Clic abre el lightbox.

### 6.13 Lightbox
- `fixed inset-0 z-[70] bg-dark/95 grid place-items-center p-6`.
- Imagen `max-h-[85svh] w-auto rounded-3xl`. Pie en `text-body-sm text-off-white-muted text-center mt-4`.
- IconButtons: cerrar arriba a la derecha; anterior/siguiente a los lados si hay más de una imagen.
- Fade de 200ms. Obligatorio: `role="dialog" aria-modal="true" aria-label`, focus trap, foco inicial en cerrar, devolver foco al cerrar, `Escape`, clic en fondo, `overflow-hidden` en body.

### 6.14 Rider técnico (opcional) — patrón `tech-specs-table`
- Solo si el contenido incluye rider o requerimientos.
- Panel `rounded-3xl border border-line p-6 md:p-8`. Grupos con título `text-heading-sm`; filas `grid grid-cols-2 py-4 border-b border-line` con etiqueta `text-button text-off-white` y valor `text-body-sm text-off-white-soft`.

### 6.15 Contact (`#contact`) — patrón `card-promo-strip`
- Panel `rounded-[32px] bg-dark-lifted border border-line px-6 py-12 md:p-16`.
- Grid `lg:grid-cols-12 gap-8 items-end`:
  - `lg:col-span-7`: h2 `text-display` ("Let's make it happen" vía i18n) → email en `text-heading-md` (300) `text-off-white` con `underline underline-offset-8 decoration-line-strong hover:decoration-off-white`.
  - `lg:col-span-5 lg:justify-self-end`: doble CTA vertical en móvil, horizontal en desktop: **Booking** "Enviar consulta" (mailto) + **Ghost** "Copiar email" (cambia a "Copiado" con icono check durante 2s).
- Redes: IconButtons debajo, solo si existen en el contenido.

### 6.16 Barra de booking móvil
- Solo `< 768px`. `fixed inset-x-0 bottom-0 z-40` con el tratamiento de nivel 2 (§5.2), `px-4 py-3` + `pb-[max(0.75rem,env(safe-area-inset-bottom))]`.
- Contenido: "Le Prof" en `text-button` + "Disponible para booking" en `text-caption text-off-white-muted` a la izquierda; Button **Booking Small** a la derecha.
- Aparece solo cuando el CTA Booking del hero sale del viewport y se oculta cuando `#contact` está visible, para que nunca haya dos botones Booking en pantalla a la vez (§6.1: uno por vista). El `<body>` lleva `pb-20 md:pb-0` para no tapar el footer.

### 6.17 Footer — patrón `footer-region`
- `border-t border-line py-16`, mismo contenedor.
- Fila superior: wordmark "Le Prof" `text-heading-sm` a la izquierda; columna "Navegación" (anclas) y columna "Escuchar" (Spotify, Audius, Mixcloud) con encabezados `text-button text-off-white` y enlaces `text-body-sm text-off-white-muted hover:text-off-white`.
- Fila inferior `mt-12 pt-6 border-t border-line flex justify-between`: © año en `text-caption text-off-white-muted` + IconButton "volver arriba".

---

## 7. Movimiento

```js
transitionTimingFunction: { 'out-soft': 'cubic-bezier(0.2, 0, 0, 1)' },
```

| Duración | Uso |
|---|---|
| 150ms | Color, fondo y borde (hover de botones, tabs, filas) |
| 200–250ms | Fade de lightbox, aparición de barra móvil |
| 300ms | Drawer del menú, zoom de fotos en hover |

- **Revelado al hacer scroll:** solo fade + `translate-y-2` (8px) en 400ms, una vez, en cabeceras de sección y cards. Sin escalonados ni revelado línea por línea.
- `prefers-reduced-motion: reduce`: sin revelado ni zoom, en CSS global.
- Sin JS, todo es visible (la clase de estado inicial la pone el script).
- **Prohibido:** rotaciones continuas, loops, parallax, rebotes, cursores custom, texto que se escribe solo.

---

## 8. Iconografía e imágenes
- Iconos SVG de trazo (estilo Lucide), `stroke-width="1.5"`, `stroke="currentColor"`. Tamaños 16 / 18 / 20 / 24. En `src/components/ui/icons/`. Sin librerías nuevas.
- Iconos en uso: flecha ↗, flecha ↑, menú, cerrar, chevron izquierda/derecha, copiar, check.
- **Fotografía:** es el elemento principal del diseño; se priorizan fotos en vivo, horizontales y de buena luz. Cloudinary `f_auto,q_auto,w_…` con `srcset` 640/1024/1600/2400 y `sizes`. Siempre `object-cover`. `loading="lazy"` salvo la foto del hero.
- Sin filtros ni duotonos. Si una foto es demasiado brillante, `brightness-90`.
- Proporciones: 1:1 (portadas), 3:4 (flyers), 4:3 / 4:5 (about, galería), 16:9 / 21:9 (hero desktop, galería).

---

## 9. Contenido e i18n
- Se conserva `src/lib/i18n.ts` (`id`/`data-key`, evento `languagechange`). Todo texto nuevo en EN y ES, incluidos `alt` y `aria-label`. `<html lang>` dinámico.
- Sentence case en todo: "Selected works" / "Trabajos seleccionados".
- Separadores: `·` en metadatos, `/` en roles, `–` en ubicaciones y rangos de fecha.
- Email en una sola constante compartida.
- **Los datos derivados (stats, filtros de ciudad, banner de próxima fecha) se calculan del contenido.** Nunca se escriben a mano.

---

## 10. Accesibilidad
- Foco visible en todo: `focus-visible:ring-2 ring-off-white ring-offset-2 ring-offset-dark` (en el botón oro, `ring-accent`). Nunca `outline-none` sin reemplazo.
- Objetivos táctiles ≥ 44×44px; botones de 48px de alto.
- Contraste ≥ 4.5:1 (§2.4). Texto sobre foto siempre con velo.
- `aria-expanded` (menú), `aria-pressed` (idioma), `aria-current` (nav), `aria-selected` (filtros), `aria-hidden` en iconos decorativos.
- Skip link como primer elemento focusable.
- Anclas con `scroll-mt-20`.
- Un `h1`, un `h2` por sección, `h3` en items.

---

## 11. Hacer / No hacer

**Hacer**
- Dejar que la fotografía lleve el peso visual, siempre en marcos de 32px.
- Usar el oro solo para booking y selección activa.
- Doble CTA: un sólido + uno de contorno.
- Botones, tabs y badges siempre en píldora.
- Respetar la jerarquía de radios: 32 foto > 24 card > 16 tile > 8 miniatura.
- Titulares en 500 con tracking 0; subtítulos editoriales en 300.
- Calcular stats y filtros a partir del contenido.

**No hacer**
- Numerar secciones (`01 / 06`), usar eyebrows en mayúsculas, puntos dorados decorativos o índices laterales.
- Marcas de agua, grano, anillos de vinilo, halos o degradados decorativos.
- Vidrio esmerilado (`backdrop-blur`) en nav o chips.
- Titulares gigantes con tracking muy negativo.
- Retrato circular como imagen principal.
- Oro en párrafos, fondos, badges genéricos o más de un CTA por vista.
- Sombras en cards de contenido.
- Fotos sin redondear o con radio menor a 32px en showcase.
- Introducir colores fuera de §2.

---

## 12. Migración desde v2 (checklist)

**Eliminar**
- [ ] `Grooves.astro`, `Watermark.astro`, capa de grano y halo del hero.
- [ ] Eyebrows con punto, numeración `0X / 06` e índice lateral.
- [ ] `backdrop-blur` de la nav; nav pasa a barra sólida `sticky`.
- [ ] Retrato circular y botón satélite.
- [ ] Fuentes Inter e Inter Tight; tokens `display-xl`, `display-l`, `watermark`, etc.
- [ ] `uppercase` en todo el sitio salvo `EN` / `ES`.
- [ ] Revelado línea por línea del h1 y escalonados.

**Agregar / cambiar**
- [ ] Figtree variable y escala tipográfica de §3.
- [ ] Breakpoints de §4.5 y contenedor de 1280px.
- [ ] `PhotoCard`, `PillTab`, `StatTile`, `Badge`, `SpecRow`.
- [ ] Hero con foto grande redondeada y texto superpuesto.
- [ ] Stats calculadas del contenido (hoy dice "Shows 11" pero hay 6 venues listados: verificar el origen del número).
- [ ] Works como filas tipo tabla de especificaciones.
- [ ] Filtros por ciudad en Venues.
- [ ] Panel de contacto tipo promo-strip.
- [ ] Barra de booking fija en móvil.
- [ ] Footer con columnas.

**No borrar sin confirmar** (listar en el reporte final): `Mixes.astro`, `Welcome.astro`, `astro.svg`, `background.svg`, `public/favicon.svg` y el README de plantilla.