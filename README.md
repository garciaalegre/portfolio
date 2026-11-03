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

Abre http://localhost:4321 (habitación) y http://localhost:4321/cv (CV).

| Comando | Qué hace |
|---|---|
| `npm run dev` | Servidor de desarrollo con recarga en caliente |
| `npm run build` | Genera el sitio estático en `dist/` |
| `npm run preview` | Sirve `dist/` para probar el build |
| `npm run check` | Comprobación de tipos (TypeScript + Astro) |

## Personalizar (lo primero que tienes que hacer)

1. **Tus datos** → [src/data/profile.ts](src/data/profile.ts). Busca `TODO`. Todo lo que ves en la
   habitación y en el CV sale de este fichero: experiencia, proyectos, formación, conocimientos…
2. **Tu avatar** → `profile.avatar`: color de piel, pelo, sudadera, pantalón, zapatillas y gafas.
3. **Tu dominio** → `SITE` en [astro.config.mjs](astro.config.mjs).
4. **El guion del robot** → [src/data/tour.ts](src/data/tour.ts). Las frases se generan a partir de tu
   perfil, pero puedes reescribirlas a tu gusto.
5. **Imagen para compartir** (opcional, recomendable para LinkedIn): guarda una captura de 1200×630 px
   como `public/og.png`. Si existe, se enlaza automáticamente.

### Proyectos de GitHub automáticos

Pon tu usuario en `profile.githubUser`. En cada *build* se consultan tus repos públicos y aparecen
los que tengan el **topic `portfolio`** (en GitHub: repo → ⚙️ junto a *About* → *Topics*).
Si la API falla, el build sigue con los proyectos escritos a mano.

## Cómo está hecho

```
src/
├─ data/                 profile.ts (tus datos) · tour.ts (guion y cámaras) · types.ts
├─ lib/                  github.ts (repos en build) · content.ts · format.ts
├─ pages/                index.astro (portada + habitación) · cv.astro · 404.astro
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

- **Astro** genera HTML estático. La habitación es una *isla* React que solo se carga en `/`;
  el CV no lleva JavaScript de React ni de Three.js.
- **React Three Fiber + drei**: la escena es 100 % procedural (sin modelos que descargar).
  Cada objeto es un componente: puedes sustituir cualquiera por un `.glb` hecho en Blender.
- La luz del sol entra **de verdad** por el hueco de la ventana (sombras en tiempo real) y un
  techo invisible evita que ilumine el resto: por eso se dibuja el recuadro de luz en el suelo.
- Accesibilidad: chips de navegación por teclado, `Esc` cierra la ficha y vuelve a la vista general, `Enter`/`→` avanzan el
  diálogo, texto real con `aria-live`, `prefers-reduced-motion` respetado y modo CV siempre a mano.

## Despliegue gratis con tu dominio `.dev`

Los `.dev` obligan a usar HTTPS (HSTS preload). Cualquiera de estas opciones lo da gratis.

### Opción recomendada: Cloudflare Pages

1. Sube el proyecto a un repositorio de GitHub.
2. Cloudflare → *Workers & Pages* → *Create* → *Pages* → *Connect to Git* → elige el repo.
3. Configuración de build:
   - Framework preset: **Astro**
   - Build command: `npm run build`
   - Output directory: `dist`
   - Variable de entorno (opcional): `GITHUB_TOKEN` (token sin permisos, solo evita el límite de la API)
4. *Custom domains* → añade `tunombre.dev` y `www.tunombre.dev`.
   - Lo más cómodo es **pasar el DNS del dominio a Cloudflare** (cambia los *nameservers* en tu
     registrador). Si no, crea un `CNAME` hacia `tu-proyecto.pages.dev`.
5. Activa *Web Analytics* (gratis, sin cookies → no necesitas banner de cookies).

Cada `git push` a `main` despliega solo; cada rama/PR tiene su URL de previsualización.
El fichero [public/_headers](public/_headers) añade cabeceras de seguridad y caché.

### Alternativa: Vercel

Importa el repo en vercel.com (detecta Astro solo) y añade el dominio en *Settings → Domains*.
Ojo: el plan Hobby es para uso no comercial (un portfolio personal encaja).

### ¿Y Oracle Cloud Free?

Para un sitio estático es matar moscas a cañonazos: tú mantienes el SO, el TLS y las caídas.
Úsalo mejor para tu **homelab** y enséñalo como proyecto en el portfolio.

## Ideas para seguir

- Versión en inglés (la estructura de datos lo permite).
- Avatar hecho en Blender a tu imagen.
- "Pregúntale al robot": un Cloudflare Worker con un LLM y tu CV como contexto (con límite de uso).
- Publicar el homelab (configs, docker-compose, diagramas) como primer repo con topic `portfolio`.
