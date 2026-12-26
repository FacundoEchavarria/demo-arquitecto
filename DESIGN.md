---
name: Cardón
description: Taller de arquitectura ficticio del noroeste argentino; una carta de pigmentos de tierra.
colors:
  cal: "#ecede9"
  cal-2: "#e1e3dd"
  basalto: "#1b1a18"
  basalto-2: "#2a2825"
  gris-tafi: "#8a9084"
  oxido-quebrada: "#8b2e1b"
  verde-yunga: "#1e3a2b"
  azul-aconquija: "#3d5a73"
  ocre-amaicha: "#c88a2e"
  rosa-cafayate: "#d08e7e"
typography:
  display:
    fontFamily: "Archivo Variable, Archivo, system-ui, sans-serif"
    fontSize: "clamp(2.6rem, 6.2vw + 0.6rem, 6rem)"
    fontWeight: 760
    lineHeight: 0.96
    letterSpacing: "-0.025em"
    fontVariation: "'wdth' 125"
  heading:
    fontFamily: "Archivo Variable, Archivo, system-ui, sans-serif"
    fontSize: "clamp(1.9rem, 3.2vw + 0.7rem, 3.5rem)"
    fontWeight: 700
    lineHeight: 1.02
    letterSpacing: "-0.02em"
    fontVariation: "'wdth' 118"
  subheading:
    fontFamily: "Archivo Variable, Archivo, system-ui, sans-serif"
    fontSize: "clamp(1.25rem, 0.8vw + 1rem, 1.6rem)"
    fontWeight: 650
    lineHeight: 1.15
    letterSpacing: "-0.01em"
    fontVariation: "'wdth' 112"
  lead:
    fontFamily: "Archivo Variable, Archivo, system-ui, sans-serif"
    fontSize: "clamp(1.2rem, 1vw + 0.95rem, 1.6rem)"
    fontWeight: 420
    lineHeight: 1.38
  body:
    fontFamily: "Archivo Variable, Archivo, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.55
  meta:
    fontFamily: "Archivo Variable, Archivo, system-ui, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 560
    lineHeight: 1.4
    letterSpacing: "0.02em"
    fontFeature: "'tnum' 1"
    fontVariation: "'wdth' 112"
rounded:
  none: "0px"
spacing:
  s-2: "8px"
  s-3: "12px"
  s-4: "16px"
  s-5: "24px"
  s-6: "32px"
  s-7: "48px"
  s-8: "64px"
  s-9: "96px"
  s-10: "128px"
components:
  button-primary:
    backgroundColor: "{colors.basalto}"
    textColor: "{colors.cal}"
    rounded: "{rounded.none}"
    padding: "0 24px"
    height: "48px"
  button-primary-hover:
    backgroundColor: "{colors.cal}"
    textColor: "{colors.basalto}"
  button-outline:
    textColor: "{colors.basalto}"
    rounded: "{rounded.none}"
    padding: "0 24px"
    height: "48px"
  chip:
    textColor: "{colors.basalto}"
    rounded: "{rounded.none}"
    padding: "0 16px"
    height: "44px"
  chip-pressed:
    backgroundColor: "{colors.basalto}"
    textColor: "{colors.cal}"
  input:
    backgroundColor: "{colors.cal-2}"
    textColor: "{colors.basalto}"
    rounded: "{rounded.none}"
    padding: "12px"
    height: "48px"
---

# Design System: Cardón

## Overview

**La carta de tierras.** Cada obra trae el color de la tierra de su lugar y el sitio entero es una carta de pigmentos: campos planos de color que ocupan regiones completas, sobre cal fría y basalto. Las obras mandan desde la primera pantalla; la interfaz se corre.

- Campos de pigmento a pantalla completa, nunca acentos sueltos.
- Una sola familia tipográfica; el ancho variable separa voces (expandida para títulos, normal para leer).
- Sin sombras ni esquinas redondeadas: superficies planas, bordes de 1,5 a 2 px y líneas de suelo gruesas.
- Fichas técnicas con nombre de pigmento, origen y coordenadas, como una etiqueta de muestra.

## Colors

### Primary
Los seis pigmentos son de igual rango: cada obra tiene uno y tiñe su página, su franja en la carta y su ficha.

### Neutral
Cal (fondo de lectura) y basalto (texto, controles, secciones oscuras y pie).

### Named Rules
**The Earth Field Rule.** Un pigmento siempre cubre una región entera (sección, franja, página de obra); nunca se usa como color de un botón o un ícono sobre fondo neutro.

**The Ink Pair Rule.** Cada pigmento tiene su tinta fija: cal sobre óxido, yunga y Aconquija; basalto sobre Tafí, ocre y rosa. El texto secundario se mezcla menos sobre los pigmentos claros para sostener AA.

## Typography

Archivo Variable con eje de ancho (62 a 125 %) y peso (100 a 900), servida desde el propio sitio.

### Hierarchy
display para la tesis de cada página y los nombres de obra; heading para títulos de sección; subheading para nombres en listas y pasos; lead para bajadas; body para texto corrido (máximo 62ch); meta para datos, fechas, superficies y etiquetas de pigmento, con números tabulares.

## Layout

Contenedor de 90rem con margen fluido de 1,25 a 3rem. Secciones con 4 a 8rem de aire vertical. Grillas de 12 columnas en la galería de obra, alternando una foto ancha y dos desfasadas. Escritorio desde 60rem, tablet desde 52rem.

## Elevation & Depth

Plano. La profundidad la dan el cambio de pigmento entre secciones y el marco de color alrededor de cada foto, no las sombras.

## Shapes

Rectángulos rectos en todo. La única forma dibujada es el isotipo del cardón, de trazo redondeado.

## Components

- **Carta de tierras:** seis franjas verticales de pigmento (en celular, estratos horizontales con un recorte teñido de la obra al borde derecho). La abierta muestra la foto a color; las cerradas, la foto teñida con su pigmento y el nombre en vertical.
- **Fila de obra:** fila de índice que se pinta con el pigmento de la obra al pasar el mouse o enfocarla.
- **Ficha de obra:** muestra de pigmento con anillo, nombre y origen, seguida de una lista de datos con líneas finas.
- **Galería de obra:** fotos anchas alternadas a un lado y al otro, y pares verticales desfasados. Cada foto declara su `formato` y, si hace falta, su `foco`.
- **Cabecera:** fija; se esconde al bajar y vuelve al subir, con el pigmento de la página.
- **Botón:** rectángulo con borde de 2px; lleno en basalto para la acción principal.
- **Chip:** filtro y vista en obras; presionado se llena de basalto.

## Do's and Don'ts

- Do usar el pigmento de cada obra para su página, su franja y su ficha.
- Do mostrar las obras en la primera pantalla de cada página de portfolio.
- Do elegir fotos que muestren el material y el lugar que cuenta el texto de la obra; mirarlas antes de publicarlas.
- Do etiquetar el contenido como demostración mientras no haya material real.
- Don't usar sombras, degradés, vidrio ni esquinas redondeadas.
- Don't poner etiquetas pequeñas encima de los títulos.
- Don't usar un pigmento como acento sobre fondo neutro.
