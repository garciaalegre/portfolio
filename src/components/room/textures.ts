import { CanvasTexture, RepeatWrapping, SRGBColorSpace } from 'three';

/**
 * Todas las "imágenes" de la escena se dibujan con Canvas 2D en tiempo de
 * ejecución: cero descargas, nitidez a cualquier tamaño y fáciles de cambiar.
 */
function makeTexture(w: number, h: number, draw: (ctx: CanvasRenderingContext2D) => void) {
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;
  draw(ctx);
  const tex = new CanvasTexture(canvas);
  tex.colorSpace = SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

const cache = new Map<string, CanvasTexture>();
function cached(key: string, factory: () => CanvasTexture) {
  let tex = cache.get(key);
  if (!tex) {
    tex = factory();
    cache.set(key, tex);
  }
  return tex;
}

const DISPLAY_FONT = '"Fredoka Variable", system-ui, sans-serif';

export const skyTexture = () =>
  cached('sky', () =>
    makeTexture(512, 512, (ctx) => {
      const g = ctx.createLinearGradient(0, 0, 0, 512);
      g.addColorStop(0, '#3b1f5c');
      g.addColorStop(0.35, '#a34a7a');
      g.addColorStop(0.6, '#ff7b5c');
      g.addColorStop(0.78, '#ffc46b');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, 512, 512);

      // Sol con halo
      const halo = ctx.createRadialGradient(300, 330, 20, 300, 330, 190);
      halo.addColorStop(0, 'rgba(255,240,180,0.95)');
      halo.addColorStop(1, 'rgba(255,200,120,0)');
      ctx.fillStyle = halo;
      ctx.fillRect(0, 0, 512, 512);
      ctx.fillStyle = '#fff1b8';
      ctx.beginPath();
      ctx.arc(300, 330, 52, 0, Math.PI * 2);
      ctx.fill();

      // Nubes alargadas
      ctx.fillStyle = 'rgba(255,170,160,0.75)';
      for (const [x, y, w] of [
        [60, 150, 170],
        [280, 210, 210],
        [120, 260, 120],
      ]) {
        ctx.beginPath();
        ctx.ellipse(x + w / 2, y, w / 2, 12, 0, 0, Math.PI * 2);
        ctx.fill();
      }

      // Colinas y ciudad en silueta
      ctx.fillStyle = '#7a3a6e';
      ctx.beginPath();
      ctx.moveTo(0, 400);
      ctx.quadraticCurveTo(140, 330, 280, 390);
      ctx.quadraticCurveTo(400, 350, 512, 380);
      ctx.lineTo(512, 512);
      ctx.lineTo(0, 512);
      ctx.fill();
      ctx.fillStyle = '#4b2552';
      let x = 0;
      while (x < 512) {
        const w = 18 + ((x * 7) % 26);
        const h = 30 + ((x * 13) % 70);
        ctx.fillRect(x, 470 - h, w, h + 50);
        x += w + 4;
      }
      ctx.fillStyle = 'rgba(255,214,120,0.85)';
      for (let i = 0; i < 40; i++) {
        ctx.fillRect((i * 97) % 500, 420 + ((i * 53) % 60), 4, 5);
      }
    }),
  );

export const floorTexture = () =>
  cached('floor', () =>
    makeTexture(512, 512, (ctx) => {
      ctx.fillStyle = '#c98a5b';
      ctx.fillRect(0, 0, 512, 512);
      const plank = 64;
      for (let row = 0; row < 512 / plank; row++) {
        ctx.fillStyle = row % 2 ? '#c48456' : '#cf9263';
        ctx.fillRect(0, row * plank, 512, plank);
        ctx.fillStyle = '#9c6340';
        ctx.fillRect(0, row * plank, 512, 3);
        const offset = (row * 173) % 512;
        ctx.fillRect(offset, row * plank, 3, plank);
        ctx.fillRect((offset + 256) % 512, row * plank, 3, plank);
      }
    }),
  );

export const screenTexture = () =>
  cached('screen', () =>
    makeTexture(512, 320, (ctx) => {
      ctx.fillStyle = '#1b1530';
      ctx.fillRect(0, 0, 512, 320);
      ctx.fillStyle = '#2b2346';
      ctx.fillRect(0, 0, 512, 26);
      ['#ff6b6b', '#ffd166', '#06d6a0'].forEach((c, i) => {
        ctx.fillStyle = c;
        ctx.beginPath();
        ctx.arc(18 + i * 18, 13, 5, 0, Math.PI * 2);
        ctx.fill();
      });
      const palette = ['#ff8a65', '#c792ea', '#82aaff', '#c3e88d', '#ffcb6b', '#89ddff'];
      for (let line = 0; line < 13; line++) {
        let x = 20 + (line % 4) * 18;
        const y = 48 + line * 20;
        const tokens = 2 + ((line * 7) % 4);
        for (let t = 0; t < tokens; t++) {
          const w = 24 + ((line * 31 + t * 17) % 70);
          ctx.fillStyle = palette[(line + t) % palette.length];
          ctx.fillRect(x, y, w, 8);
          x += w + 10;
        }
      }
    }),
  );

export const orlaTexture = (title: string, subtitle: string) =>
  cached(`orla:${title}:${subtitle}`, () =>
    makeTexture(512, 384, (ctx) => {
      ctx.fillStyle = '#f8f1e3';
      ctx.fillRect(0, 0, 512, 384);
      ctx.strokeStyle = '#b08d57';
      ctx.lineWidth = 6;
      ctx.strokeRect(14, 14, 484, 356);

      ctx.fillStyle = '#5a3d2b';
      ctx.textAlign = 'center';
      ctx.font = `600 26px ${DISPLAY_FONT}`;
      ctx.fillText(title.toUpperCase().slice(0, 34), 256, 54);
      ctx.font = `500 18px ${DISPLAY_FONT}`;
      ctx.fillText(subtitle.slice(0, 44), 256, 80);

      // Retratos en óvalo de la promoción
      const skins = ['#f1c7a5', '#e0ac85', '#c68863', '#f5d3b8', '#a8714f'];
      const hairs = ['#3b2a20', '#1d1d1d', '#7a4a2a', '#d9a35b', '#4a2f22'];
      let i = 0;
      for (let row = 0; row < 3; row++) {
        for (let col = 0; col < 8; col++) {
          const x = 64 + col * 55;
          const y = 130 + row * 78;
          ctx.fillStyle = '#e6dccb';
          ctx.beginPath();
          ctx.ellipse(x, y, 20, 27, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = skins[i % skins.length];
          ctx.beginPath();
          ctx.arc(x, y + 2, 13, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = hairs[(i * 3) % hairs.length];
          ctx.beginPath();
          ctx.arc(x, y - 3, 13, Math.PI, 0);
          ctx.fill();
          ctx.fillStyle = '#2f3e5c';
          ctx.fillRect(x - 14, y + 15, 28, 10);
          i++;
        }
      }
    }),
  );

export const diplomaTexture = (title: string, label: string) =>
  cached(`diploma:${label}:${title}`, () =>
    makeTexture(256, 192, (ctx) => {
      ctx.fillStyle = '#fffaf0';
      ctx.fillRect(0, 0, 256, 192);
      ctx.strokeStyle = '#c9a25e';
      ctx.lineWidth = 4;
      ctx.strokeRect(10, 10, 236, 172);
      ctx.fillStyle = '#5a3d2b';
      ctx.textAlign = 'center';
      ctx.font = `600 18px ${DISPLAY_FONT}`;
      ctx.fillText(label, 128, 48);
      ctx.font = `500 13px ${DISPLAY_FONT}`;
      wrap(ctx, title, 128, 78, 200, 16);
      ctx.fillStyle = '#d9534f';
      ctx.beginPath();
      ctx.arc(200, 150, 16, 0, Math.PI * 2);
      ctx.fill();
    }),
  );

export const noteTexture = (heading: string, body: string, color: string) =>
  cached(`note:${heading}:${body}:${color}`, () =>
    makeTexture(256, 256, (ctx) => {
      ctx.fillStyle = color;
      ctx.fillRect(0, 0, 256, 256);
      ctx.fillStyle = 'rgba(0,0,0,0.07)';
      ctx.fillRect(0, 0, 256, 34);
      ctx.fillStyle = '#3a2433';
      ctx.textAlign = 'center';
      ctx.font = `700 28px ${DISPLAY_FONT}`;
      wrap(ctx, heading, 128, 82, 220, 30);
      ctx.font = `500 20px ${DISPLAY_FONT}`;
      wrap(ctx, body, 128, 170, 220, 24);
    }),
  );

export const doorSignTexture = (text: string) =>
  cached(`door-sign:${text}`, () =>
    makeTexture(512, 160, (ctx) => {
      ctx.fillStyle = '#fff6ec';
      ctx.strokeStyle = '#2a1730';
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.roundRect(6, 6, 500, 148, 34);
      ctx.fill();
      ctx.stroke();

      // Sobre de carta
      ctx.fillStyle = '#e46a7c';
      ctx.beginPath();
      ctx.roundRect(40, 46, 96, 68, 10);
      ctx.fill();
      ctx.strokeStyle = '#fff6ec';
      ctx.lineWidth = 6;
      ctx.lineJoin = 'round';
      ctx.beginPath();
      ctx.moveTo(48, 54);
      ctx.lineTo(88, 86);
      ctx.lineTo(128, 54);
      ctx.stroke();

      // El texto se encoge si no cabe, para que nunca salga cortado
      ctx.fillStyle = '#2a1730';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      let size = 64;
      do {
        ctx.font = `700 ${size}px ${DISPLAY_FONT}`;
        size -= 2;
      } while (ctx.measureText(text).width > 320 && size > 20);
      ctx.fillText(text, 316, 84);
    }),
  );

export const posterTexture = () =>
  cached('poster', () =>
    makeTexture(256, 352, (ctx) => {
      const g = ctx.createLinearGradient(0, 0, 0, 352);
      g.addColorStop(0, '#2d1b4e');
      g.addColorStop(1, '#7b3f7a');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, 256, 352);
      ctx.fillStyle = '#ffd86b';
      ctx.font = `700 120px ${DISPLAY_FONT}`;
      ctx.textAlign = 'center';
      ctx.fillText('</>', 128, 200);
      ctx.font = `600 26px ${DISPLAY_FONT}`;
      ctx.fillStyle = '#ffc49b';
      ctx.fillText('HELLO, WORLD', 128, 290);
    }),
  );

function wrap(ctx: CanvasRenderingContext2D, text: string, x: number, y: number, maxWidth: number, lineHeight: number) {
  const words = text.split(' ');
  let line = '';
  let row = 0;
  for (const word of words) {
    const test = line ? `${line} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && line) {
      ctx.fillText(line, x, y + row * lineHeight);
      line = word;
      row++;
      if (row > 3) return;
    } else {
      line = test;
    }
  }
  ctx.fillText(line, x, y + row * lineHeight);
}

/** Parche redondo del gorro del avatar: el mismo "</>" del póster. */
export const beanieLogoTexture = () =>
  cached('beanie-logo', () =>
    makeTexture(128, 128, (ctx) => {
      ctx.fillStyle = '#e2725b';
      ctx.strokeStyle = '#fff6ec';
      ctx.lineWidth = 8;
      ctx.beginPath();
      ctx.arc(64, 64, 58, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#fff6ec';
      ctx.font = `700 52px ${DISPLAY_FONT}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('</>', 64, 68);
    }),
  );

/** Canalé del dobladillo del gorro: rayas verticales un poco más claras que el color base. */
export const beanieRibTexture = (color: string) =>
  cached(`beanie-rib:${color}`, () => {
    const tex = makeTexture(64, 8, (ctx) => {
      ctx.fillStyle = color;
      ctx.fillRect(0, 0, 64, 8);
      ctx.fillStyle = 'rgba(255, 255, 255, 0.14)';
      for (let x = 0; x < 64; x += 16) ctx.fillRect(x, 0, 6, 8);
    });
    tex.wrapS = RepeatWrapping;
    tex.repeat.set(10, 1);
    return tex;
  });
