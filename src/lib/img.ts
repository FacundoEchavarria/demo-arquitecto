// Fotos servidas desde el CDN de Unsplash (licencia Unsplash). El CDN entrega AVIF/WebP
// según el navegador gracias a auto=format, así no hace falta procesarlas en el build.
const BASE = 'https://images.unsplash.com/photo-';
const ANCHOS = [240, 480, 720, 960, 1280, 1600, 2000];

export type Foco = [number, number];

export function unsplash(id: string, w: number, ratio?: number, foco?: Foco, q = 70) {
  const h = ratio ? `&h=${Math.round(w / ratio)}` : '';
  const recorte = foco ? `focalpoint&fp-x=${foco[0]}&fp-y=${foco[1]}` : 'entropy';
  return `${BASE}${id}?auto=format&fit=crop&crop=${recorte}&w=${w}${h}&q=${q}`;
}

export function srcset(id: string, ratio?: number, foco?: Foco) {
  return ANCHOS.map((w) => `${unsplash(id, w, ratio, foco)} ${w}w`).join(', ');
}
