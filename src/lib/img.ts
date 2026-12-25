// Fotos servidas desde el CDN de Unsplash (licencia Unsplash). El CDN entrega AVIF/WebP
// según el navegador gracias a auto=format, así no hace falta procesarlas en el build.
const BASE = 'https://images.unsplash.com/photo-';
const ANCHOS = [480, 720, 960, 1280, 1600, 2000];

export function unsplash(id: string, w: number, ratio?: number, q = 70) {
  const h = ratio ? `&h=${Math.round(w / ratio)}` : '';
  return `${BASE}${id}?auto=format&fit=crop&crop=entropy&w=${w}${h}&q=${q}`;
}

export function srcset(id: string, ratio?: number, max = 2000) {
  return ANCHOS.filter((w) => w <= max)
    .map((w) => `${unsplash(id, w, ratio)} ${w}w`)
    .join(', ');
}
