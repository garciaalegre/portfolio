# Portfolio — Room Tour 3D

Portfolio interactivo: una habitación cartoon al atardecer donde **Bit**, un robot guía, te enseña
cada objeto. Incluye un **modo CV** en texto plano, accesible e imprimible a PDF.

Plan y decisiones técnicas: [PLAN.md](PLAN.md).

## Puesta en marcha

```bash
npm install
```

```bash
npm run dev
```

Abre http://localhost:4321 (habitación) y http://localhost:4321/cv/ (CV).
La versión en inglés está en http://localhost:4321/en/ y http://localhost:4321/en/cv/.

| Comando           | Qué hace                                                  |
| ----------------- | --------------------------------------------------------- |
| `npm run dev`     | Servidor de desarrollo con recarga en caliente            |
| `npm run build`   | Comprueba los tipos y genera el sitio estático en `dist/` |
| `npm run preview` | Sirve `dist/` para probar el build                        |
| `npm run check`   | Comprobación de tipos (TypeScript + Astro)                |
| `npm run format`  | Formatea el código con Prettier                           |

## Personalizar (lo primero que tienes que hacer)

1. **Tus datos** → [src/data/profile.ts](src/data/profile.ts). Todo lo que ves en la habitación y en
   el CV, en los dos idiomas, sale de este fichero. Los textos que cambian de idioma se escriben como
   `{ es: '…', en: '…' }`; lo que es igual (fechas, niveles, "Docker") va tal cual.
2. **Tu avatar** → `profile.avatar`: color de piel, pelo, sudadera, pantalón, zapatillas y gafas.
3. **Tu dominio** → `SITE` en [astro.config.mjs](astro.config.mjs).
4. **El guion del robot** → [src/data/tour.ts](src/data/tour.ts), un bloque por idioma. Las frases se
   generan a partir de tu perfil, pero puedes reescribirlas a tu gusto.
5. **Textos de la interfaz** (botones, títulos del CV…) → [src/i18n/ui.ts](src/i18n/ui.ts).
6. **Imagen para compartir** (opcional, recomendable para LinkedIn): guarda una captura de 1200×630 px
   como `public/og.png`. Si existe, se enlaza automáticamente.

### Proyectos de GitHub automáticos

Pon tu usuario en `profile.githubUser`. En cada _build_ se consultan tus repos públicos y aparecen
los que tengan el **topic `portfolio`** (en GitHub: repo → ⚙️ junto a _About_ → _Topics_).
Si la API falla, el build sigue con los proyectos escritos a mano.

## Cómo está hecho

```
src/
├─ data/                 profile.ts (tus datos) · tour.ts (guion y cámaras) · types.ts
├─ i18n/                 index.ts (idiomas, rutas, localize) · ui.ts (textos de la interfaz)
├─ lib/                  github.ts (repos en build) · content.ts · format.ts
├─ pages/                index.astro · cv.astro · en/ (lo mismo en inglés) · 404.astro
├─ components/pages/     Home.astro y CvPage.astro, compartidas por los dos idiomas
└─ components/room/
   ├─ RoomExperience.tsx Canvas + interfaz (isla React)
   ├─ Scene.tsx          disposición de la habitación
   ├─ store.ts           estado del tour (Zustand)
   ├─ CameraRig.tsx      transiciones de cámara
   ├─ Lighting.tsx       sol del atardecer, haz de luz y partículas
   ├─ materials.tsx      material cartoon (toon + contornos)
   ├─ textures.ts        texturas dibujadas con Canvas (cielo, orla, notas…)
   ├─ audio.ts           música lo-fi y murmullo del robot (Web Audio, sin ficheros)
   ├─ objects/           Desk, Homelab, Bookshelf, WallFrames, Corkboard, Door, Window, Decor
   ├─ characters/        Avatar, Robot
   └─ ui/                DialogBox, InfoPanel, TopBar
```

- **Astro** genera HTML estático. La habitación es una _isla_ React que solo se carga en `/`;
  el CV no lleva JavaScript de React ni de Three.js.
- **React Three Fiber + drei**: la escena es 100 % procedural (sin modelos que descargar).
  Cada objeto es un componente: puedes sustituir cualquiera por un `.glb` hecho en Blender.
- La luz del sol entra **de verdad** por el hueco de la ventana (sombras en tiempo real) y un
  techo invisible evita que ilumine el resto: por eso se dibuja el recuadro de luz en el suelo.
- Accesibilidad: chips de navegación por teclado, `Esc` cierra la ficha y vuelve a la vista general, `Enter`/`→` avanzan el
  diálogo, texto real con `aria-live`, `prefers-reduced-motion` respetado y modo CV siempre a mano.

## Despliegue gratis con tu dominio `.dev`

Los `.dev` obligan a usar HTTPS (HSTS preload). Cualquiera de estas opciones lo da gratis.

### Opción recomendada: Cloudflare Workers (gratis)

Cloudflare recomienda ahora **Workers con static assets** para proyectos nuevos (Pages sigue
funcionando, pero las novedades van a Workers). Para una web estática como esta es gratis:
las peticiones a ficheros estáticos no cuentan para ningún límite.

El repo ya trae [wrangler.jsonc](wrangler.jsonc) (sirve `dist/`, usa `404.html` para rutas
que no existen) y [public/_headers](public/_headers) con cabeceras de seguridad y caché.

1. Cloudflare → _Compute_ → _Workers & Pages_ → _Create application_ → _Import a repository_
   → conecta GitHub y elige `garciaalegre/portfolio`.
2. Configuración:
   - Nombre del proyecto: **`portfolio`** (tiene que coincidir con `name` de `wrangler.jsonc`)
   - Build command: `npm run build`
   - Deploy command: `npx wrangler deploy`
   - Variable de build (opcional): `GITHUB_TOKEN`, un token sin permisos; solo evita el límite de
     la API de GitHub al leer tus repos con el topic `portfolio`.
3. _Save and Deploy_. En un par de minutos tendrás la web en `portfolio.<tu-subdominio>.workers.dev`.
4. Dominio: el `.dev` tiene que estar **en Cloudflare como zona activa** (si lo compraste en
   Cloudflare ya lo está; si no, añádelo con _Add a domain_ y cambia los _nameservers_ en tu
   registrador). Luego, en el Worker → _Settings_ → _Domains & Routes_ → _Add_ → _Custom Domain_
   → `garciaalegre.dev` (y repite con `www.garciaalegre.dev`). Cloudflare crea el DNS y el
   certificado solo. Si ya había un `CNAME` en ese nombre, bórralo antes.
5. Opcional: _Web Analytics_ (gratis y sin cookies, así que no necesitas banner).

Cada `git push` a `main` vuelve a desplegar. Desde tu ordenador también puedes hacer
`npx wrangler login` y `npm run deploy`.

### Alternativa: Vercel

Importa el repo en vercel.com (detecta Astro solo) y añade el dominio en _Settings → Domains_.
Ojo: el plan Hobby es para uso no comercial (un portfolio personal encaja).

### ¿Y Oracle Cloud Free?

Para un sitio estático es matar moscas a cañonazos: tú mantienes el SO, el TLS y las caídas.
Úsalo mejor para tu **homelab** y enséñalo como proyecto en el portfolio.

## Ideas para seguir

- Avatar hecho en Blender a tu imagen.
- "Pregúntale al robot": un Cloudflare Worker con un LLM y tu CV como contexto (con límite de uso).
- Publicar el homelab (configs, docker-compose, diagramas) como primer repo con topic `portfolio`.
