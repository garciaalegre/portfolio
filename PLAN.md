# Plan técnico — Portfolio interactivo "Room Tour"

## 1. Objetivo

Un portfolio que **sorprenda en 5 segundos** pero que **no obligue** a nadie a jugar:

- **Modo habitación (interactivo):** una habitación 3D estilo dibujo animado, iluminada al atardecer.
  Un robot guía hace un _room tour_ y explica cada objeto:
  | Objeto                                  | Sección                         |
  | --------------------------------------- | ------------------------------- |
  | Tú (avatar cartoon) junto al escritorio | Sobre mí / información personal |
  | ThinkCentre + mini-rack (homelab)       | Proyectos                       |
  | Estantería con libros                   | Conocimientos / stack           |
  | Orla en la pared                        | Formación y títulos             |
  | Corcho con notas                        | Experiencia laboral             |
  | Puerta                                  | Contacto                        |
- **Modo CV (texto plano):** la misma información como currículum limpio, rápido, accesible,
  indexable por Google e **imprimible a PDF** con un clic.

Ambos modos leen **una única fuente de datos** (`src/data/profile.ts`): actualizas tu CV una vez y
cambia en los dos sitios.

## 2. Tecnologías elegidas y por qué

| Pieza            | Elección                                                                              | Por qué (y alternativas descartadas)                                                                                                                                                                                                                                                                                                     |
| ---------------- | ------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Framework        | **Astro** (salida estática)                                                           | Genera HTML estático con **0 KB de JS por defecto**. El modo CV pesa casi nada y es perfecto para SEO. Solo la habitación carga JS (_island architecture_). Next.js funcionaría, pero envía runtime de React a todas las páginas y empuja hacia Vercel; Astro es portable a cualquier hosting estático.                                  |
| UI interactiva   | **React 19** (isla)                                                                   | Ecosistema más grande para 3D en la web (React Three Fiber). Solo se hidrata en la página de la habitación.                                                                                                                                                                                                                              |
| 3D               | **Three.js + React Three Fiber + drei**                                               | R3F permite escribir la escena de forma declarativa y por componentes (cada mueble es un componente). drei aporta cámara animada, contornos _cartoon_ (`Outlines`), partículas, etc. Alternativas: Spline (pesado, dependes de su CDN y editor), Babylon (más pesado, menos ecosistema React), 2D con SVG (más ligero pero menos "wow"). |
| Estilo cartoon   | `MeshToonMaterial` + gradiente de 3 tonos + contornos                                 | Sombreado _cel-shading_ tipo dibujo animado sin postprocesado (más barato en móviles).                                                                                                                                                                                                                                                   |
| Modelado         | **Procedural** (primitivas en código)                                                 | Cero ficheros `.glb` que descargar → carga instantánea. Cada objeto está aislado en su componente para poder **sustituirlo por un modelo de Blender** más adelante (p. ej. tu avatar real).                                                                                                                                              |
| Estado           | **Zustand**                                                                           | 1 KB, compartido entre el canvas 3D y la interfaz HTML (diálogos, paneles) sin re-renderizar la escena.                                                                                                                                                                                                                                  |
| Diálogos         | HTML sobre el canvas + `aria-live`                                                    | Texto real (legible por lectores de pantalla, seleccionable, nítido), efecto máquina de escribir.                                                                                                                                                                                                                                        |
| Sonido           | **Web Audio API**: música lo-fi generativa y murmullo del robot (apagado por defecto) | Sin ficheros de audio ni derechos de autor; cero descargas.                                                                                                                                                                                                                                                                              |
| Estilos          | CSS propio con _design tokens_                                                        | Sin dependencias extra; control total del modo impresión.                                                                                                                                                                                                                                                                                |
| Proyectos GitHub | Fetch en _build_ a la API pública de GitHub                                           | Los repos con el _topic_ `portfolio` aparecen solos al recompilar. Hoy no tienes ninguno: se muestran los proyectos definidos a mano (homelab) y no falla nada.                                                                                                                                                                          |

### "IA" en el robot — por fases

1. **Fase 1 (ahora):** guion escrito por ti, presentado por el robot. Coste 0, sin riesgos, controlas lo que dice.
2. **Fase 2 (opcional):** botón "Pregúntale al robot" → función serverless (Cloudflare Worker) que llama a un LLM
   con tu CV como contexto y _rate limit_. Tiene coste por uso, por eso va detrás de un límite y no es necesaria para lanzar.

## 3. Hosting gratuito y dominio `.dev`

Los dominios `.dev` están en la lista HSTS _preload_: **solo funcionan con HTTPS**. Todas las opciones
siguientes lo dan automáticamente.

| Opción                                       | Pros                                                                                                                                      | Contras                                                                     | Veredicto                                                           |
| -------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------- | ------------------------------------------------------------------- |
| **Cloudflare (Pages/Workers static assets)** | Ancho de banda ilimitado, CDN global, uso comercial permitido, DNS + SSL + analítica sin cookies gratis, y Workers para la futura fase IA | Panel algo más denso                                                        | ✅ **Recomendado**                                                  |
| Vercel (Hobby)                               | DX excelente, previews por PR                                                                                                             | Plan gratuito solo uso no comercial, límites de ancho de banda              | ✅ Alternativa válida                                               |
| Netlify / GitHub Pages                       | Simples                                                                                                                                   | Menos extras                                                                | Válidas                                                             |
| Oracle Cloud Free (VM)                       | Control total, aprendes sysadmin                                                                                                          | Tú mantienes SO, parches, TLS, caídas; es _overkill_ para un sitio estático | ❌ para el portfolio — ✅ como **proyecto** del homelab que enseñar |

Como el sitio es estático (`dist/`), cambiar de proveedor es trivial.

## 4. Arquitectura

```
src/
├─ data/profile.ts        ← ÚNICA fuente de verdad (edita aquí tus datos)
├─ data/tour.ts           ← guion del robot y estaciones de la habitación
├─ lib/github.ts          ← proyectos de GitHub en build
├─ layouts/Base.astro     ← <head>, SEO, Open Graph, tema
├─ pages/index.astro      ← portada + habitación (isla React)
├─ pages/cv.astro         ← modo CV (HTML puro, imprimible)
└─ components/room/       ← escena 3D (un componente por objeto)
   ├─ RoomExperience.tsx  ← canvas + overlay
   ├─ Scene.tsx, Room.tsx, Lighting.tsx
   ├─ objects/*           ← Desk, Homelab, Bookshelf, Diploma, Corkboard, Door, Window…
   ├─ characters/*        ← Robot, Avatar
   └─ ui/*                ← DialogBox, InfoPanel, Controls
```

## 5. UX y accesibilidad

- La portada pinta **HTML real al instante** (nombre, rol, dos botones: _Entrar a la habitación_ / _Ver CV_).
  La escena 3D se carga detrás, así nunca hay pantalla en blanco.
- Sin WebGL, con `prefers-reduced-motion` o con ahorro de datos → se recomienda el modo CV.
- Navegación por teclado: chips con cada estación; `Esc` cierra paneles; flechas avanzan el diálogo.
- Móvil: cámara ortográfica que ajusta el zoom al ancho, diálogo a pantalla completa abajo.
- Rendimiento: `PerformanceMonitor` baja la resolución si el móvil sufre; sin texturas externas.

## 6. Fases de desarrollo

1. ✅ Plan.
2. Scaffold Astro + React + R3F, tokens de diseño, layout SEO.
3. Modelo de datos con contenido de ejemplo (marcado con `TODO`).
4. Modo CV + estilos de impresión.
5. Habitación: estructura, ventana con atardecer, luces, muebles y objetos.
6. Personajes: robot flotante y avatar chibi personalizable (colores de pelo, piel, sudadera).
7. Tour: estaciones, cámara animada, diálogos, panel de detalle, modo exploración libre.
8. QA: navegador (escritorio + móvil), build de producción.
9. Despliegue (Cloudflare) + README.

## 7. Siguientes pasos después del lanzamiento

- Traducción al inglés (la estructura de datos ya lo permite).
- Sustituir el avatar procedural por un modelo hecho en Blender a tu imagen.
- Fase IA (Worker + LLM) con límite de uso.
- Publicar el homelab como primer repo con _topic_ `portfolio` → aparece solo.
