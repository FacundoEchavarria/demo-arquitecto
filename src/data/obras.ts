import type { PigmentoId } from './pigmentos';

// Contenido de demostración: las obras, los textos y el estudio son ficticios.
// Los nombres del equipo son de personas reales; sus puestos, no.
// Las fotos son de Unsplash y no muestran obras reales de este estudio.

export type Tipo = 'Vivienda' | 'Reforma' | 'Vivienda colectiva' | 'Equipamiento';

export interface Foto {
  id: string; // id de Unsplash (lo que va después de "photo-")
  alt: string;
  autor: string;
  rol: 'exterior' | 'interior' | 'detalle';
  pie?: string;
  /** Cómo se muestra en la galería de la obra. Por defecto, vertical. */
  formato?: 'ancha' | 'vertical';
  /** Punto que no se puede perder al recortar, de 0 a 1 (x, y). Sin esto, el CDN elige solo. */
  foco?: [number, number];
}

export interface Obra {
  slug: string;
  nombre: string;
  lugar: string;
  coordenadas: string;
  tipo: Tipo;
  programa: string;
  anio: number;
  superficie: number; // m² cubiertos
  estado: 'Construida' | 'En obra';
  pigmento: PigmentoId;
  bajada: string;
  lugarTexto: string;
  idea: string;
  material: string;
  materiales: string[];
  fotos: Foto[];
}

export const obras: Obra[] = [
  {
    slug: 'casa-pedregal',
    nombre: 'Casa Pedregal',
    lugar: 'Tafí del Valle',
    coordenadas: '26°51′ S · 65°42′ O · 2.010 m',
    tipo: 'Vivienda',
    programa: 'Casa permanente para una familia de cuatro',
    anio: 2024,
    superficie: 186,
    estado: 'Construida',
    pigmento: 'tafi',
    bajada: 'Cajas de hormigón apoyadas sobre muros de pirca, con la piedra del propio terreno.',
    lugarTexto:
      'Un faldeo a dos mil metros, con viento del oeste casi todas las tardes y heladas de mayo a septiembre. El terreno estaba cubierto de piedra suelta que había bajado de la ladera.',
    idea:
      'Juntamos esa piedra y con ella levantamos muros bajos que cortan el viento y arman dos patios reparados. Encima apoyamos las cajas de hormigón, con pocas aberturas y todas grandes hacia el norte, para ganar sol en invierno.',
    material:
      'La pirca se hizo con una cuadrilla del valle que sigue trabajando la piedra como hace cien años. El hormigón quedó visto por dentro y por fuera, y las carpinterías son de algarrobo.',
    materiales: ['Piedra del lugar', 'Hormigón visto', 'Algarrobo'],
    fotos: [
      { id: '1782795799303-cf81a5d47c70', alt: 'Casa de cajas de hormigón sobre muros de piedra, con flores silvestres y un cerro verde detrás', autor: 'Lachlan Wang', rol: 'exterior', foco: [0.66, 0.5] },
      { id: '1720001855008-b30bd720cafc', alt: 'Casa baja y alargada al pie de los cerros, con luz de última hora', autor: 'Asher Pardey', rol: 'exterior', formato: 'ancha', pie: 'La casa vista desde el bajo, a la última luz.' },
      { id: '1601993957728-1e56ab70c5a8', alt: 'Escalera clara que sube hacia un muro liso', autor: 'Alesia Kazantceva', rol: 'interior', pie: 'La escalera que une los dos patios.' },
      { id: '1779650073164-4818b97d7201', alt: 'Muro de piedra con sombras marcadas', autor: 'Alexey', rol: 'detalle', pie: 'La piedra a la tarde.' },
    ],
  },
  {
    slug: 'casa-galeria',
    nombre: 'Casa Galería',
    lugar: 'Yerba Buena',
    coordenadas: '26°49′ S · 65°19′ O · 560 m',
    tipo: 'Vivienda',
    programa: 'Casa para una pareja y sus visitas',
    anio: 2023,
    superficie: 240,
    estado: 'Construida',
    pigmento: 'oxido',
    bajada: 'Una galería de seis metros de fondo que es el living del verano y la sombra de toda la casa.',
    lugarTexto:
      'Un lote en pendiente al pie del cerro San Javier. En verano llueve fuerte casi todas las tardes y el sol del oeste pega de lleno sobre el frente.',
    idea:
      'La casa es una tira larga de habitaciones protegida por una galería profunda que la recorre entera. Ahí se come, se duerme la siesta y se mira la lluvia. Las habitaciones ventilan de lado a lado y casi nunca necesitan aire acondicionado.',
    material:
      'Ladrillo visto de un horno de Lules, en muros dobles con cámara de aire. Donde hace falta que pase el aire, el mismo ladrillo se coloca salteado y arma una celosía.',
    materiales: ['Ladrillo visto', 'Losa de hormigón', 'Celosía de ladrillo'],
    fotos: [
      { id: '1696237461860-630be53f179c', alt: 'Casa de ladrillo visto con aleros, sombrilla y un jardín en pendiente', autor: 'Bohdan Stocek', rol: 'exterior', foco: [0.52, 0.45] },
      { id: '1724582586458-a51791349977', alt: 'Living en grises con un ventanal que da al jardín', autor: 'Prydumano Design', rol: 'interior', formato: 'ancha', pie: 'El living se abre al jardín.' },
      { id: '1522623925630-28071b794383', alt: 'Encuentro de dos muros de ladrillo cortado por una sombra diagonal', autor: 'Bernard Hermant', rol: 'detalle', pie: 'Ladrillo de Lules.' },
      { id: '1777209125602-f92cd1e3b060', alt: 'Celosía de ladrillos salteados con sombras de hojas', autor: 'Heng Chiu', rol: 'detalle', pie: 'La celosía: el mismo ladrillo, colocado salteado.' },
    ],
  },
  {
    slug: 'refugio-el-siambon',
    nombre: 'Refugio El Siambón',
    lugar: 'El Siambón',
    coordenadas: '26°43′ S · 65°27′ O · 1.150 m',
    tipo: 'Vivienda',
    programa: 'Casa de fin de semana',
    anio: 2022,
    superficie: 92,
    estado: 'Construida',
    pigmento: 'yunga',
    bajada: 'Una casa de madera levantada sobre pilotes para no tocar las raíces del monte.',
    lugarTexto:
      'Un claro en la yunga, con humedad todo el año y un camino de ripio que se corta cuando llueve mucho. Los árboles del terreno tienen más de cuarenta años.',
    idea:
      'La casa flota medio metro sobre el suelo para que el agua corra por debajo y la madera no se pudra. Se prefabricó en un taller de Tafí Viejo y se montó en tres semanas, sin talar un solo árbol.',
    material:
      'Estructura de pino tratado, revestimiento de eucalipto que se va poniendo gris con los años y techo de chapa con aislación de lana de oveja.',
    materiales: ['Pino tratado', 'Eucalipto', 'Chapa'],
    fotos: [
      { id: '1595877244574-e90ce41ce089', alt: 'Casa de madera con balcón corrido entre árboles altos', autor: 'Josh Hild', rol: 'exterior', foco: [0.6, 0.5] },
      { id: '1631756964162-25c8c07579b5', alt: 'Ambiente de madera con cocina, estufa y un ventanal al monte', autor: 'Hans', rol: 'interior', formato: 'ancha', pie: 'La estufa calienta toda la casa.' },
      { id: '1651823130579-8b83410fbd95', alt: 'Ventana con postigos de madera abiertos hacia el bosque', autor: 'Matthew', rol: 'detalle', formato: 'ancha', pie: 'La ventana del dormitorio, al monte.' },
    ],
  },
  {
    slug: 'edificio-patio-norte',
    nombre: 'Edificio Patio Norte',
    lugar: 'San Miguel de Tucumán',
    coordenadas: '26°49′ S · 65°13′ O · 450 m',
    tipo: 'Vivienda colectiva',
    programa: 'Doce departamentos alrededor de un patio',
    anio: 2026,
    superficie: 1450,
    estado: 'En obra',
    pigmento: 'aconquija',
    bajada: 'Doce departamentos alrededor de un patio con un lapacho, en un lote angosto del centro.',
    lugarTexto:
      'Un lote entre medianeras en el macrocentro, de diez metros de frente y sesenta de fondo, rodeado de edificios más altos que le quitan el sol.',
    idea:
      'En lugar de llenar el lote, lo vaciamos en el medio: un patio de seis por doce con un lapacho reparte luz y aire. Todos los departamentos ventilan a dos frentes y ninguno da a un pozo de aire.',
    material:
      'Hormigón visto en la estructura, ladrillo en los cerramientos y barandas de hierro pintado. La obra avanza por el cuarto piso.',
    materiales: ['Hormigón visto', 'Ladrillo', 'Hierro'],
    fotos: [
      { id: '1615461476249-718ef8bc369c', alt: 'Estructura de hormigón de un edificio en obra, con las losas a la vista', autor: 'Mathias Reding', rol: 'exterior', foco: [0.55, 0.45] },
      { id: '1563166423-482a8c14b2d6', alt: 'Obrero con casco y arnés agachado sobre una losa, entre hierros verticales', autor: 'Ivan Henao', rol: 'exterior', formato: 'ancha', pie: 'La losa del cuarto piso, lista para seguir subiendo.' },
      { id: '1625390711106-3728815ebcd9', alt: 'Paso cubierto de hormigón visto que abre a un patio con sol', autor: 'Ricardo Gomez Angel', rol: 'exterior', formato: 'ancha', pie: 'Referencia de proyecto: así entra el sol a un patio de hormigón.' },
    ],
  },
  {
    slug: 'pabellon-de-los-valles',
    nombre: 'Pabellón de los Valles',
    lugar: 'Amaicha del Valle',
    coordenadas: '26°35′ S · 65°55′ O · 1.990 m',
    tipo: 'Equipamiento',
    programa: 'Centro de visitantes y sala de usos múltiples',
    anio: 2021,
    superficie: 320,
    estado: 'Construida',
    pigmento: 'ocre',
    bajada: 'Muros gruesos teñidos con la tierra del valle que guardan el fresco de la noche.',
    lugarTexto:
      'Un valle seco con trescientos días de sol al año y veinte grados de diferencia entre el mediodía y la madrugada.',
    idea:
      'Los muros de hormigón tienen cuarenta centímetros y se cargan de frío durante la noche; a la tarde todavía lo devuelven. El alero y los árboles dan sombra a la plaza de entrada, donde espera la gente antes de subir a los cerros.',
    material:
      'Hormigón con pigmento hecho con tierra del lugar, piso de laja y un cielorraso de cañizo que se teje a mano.',
    materiales: ['Hormigón pigmentado', 'Laja', 'Cañizo'],
    fotos: [
      { id: '1611627386899-b2798f73e6cc', alt: 'Edificio de muros ocres con árboles y enredaderas frente a una plaza seca', autor: 'Joonyeop Baek', rol: 'exterior', foco: [0.5, 0.45] },
      { id: '1766119608982-3f90367d0b2f', alt: 'Muros lisos color tierra que se cruzan contra el cielo', autor: 'Susan Q Yin', rol: 'exterior', formato: 'ancha', pie: 'Los muros del patio, al atardecer.' },
      { id: '1792012568365-210cbabc91fd', alt: 'Escalera entre muros de hormigón ocre con una franja de sol', autor: 'Ryan Waldman', rol: 'interior', pie: 'La subida a la sala.' },
      { id: '1779031241903-b074899648c4', alt: 'Ventana angosta en un muro grueso color tierra', autor: 'Imitat', rol: 'detalle', pie: 'Ventanas chicas, muros gruesos.' },
    ],
  },
  {
    slug: 'casa-barrio-sur',
    nombre: 'Casa Barrio Sur',
    lugar: 'San Miguel de Tucumán',
    coordenadas: '26°50′ S · 65°12′ O · 440 m',
    tipo: 'Reforma',
    programa: 'Reforma y ampliación de una casa chorizo de 1930',
    anio: 2023,
    superficie: 165,
    estado: 'Construida',
    pigmento: 'rosa',
    bajada: 'Una casa chorizo de 1930 con un patio nuevo en el medio y una terraza con sombra.',
    lugarTexto:
      'Una casa de habitaciones en fila, con techos de cuatro metros, pisos calcáreos y un fondo que nadie usaba desde hacía años.',
    idea:
      'Conservamos la fachada, los techos altos y los pisos. Sacamos una habitación del medio para abrir un patio nuevo, y desde ahí sube una escalera a una terraza cubierta con vista a los techos del barrio.',
    material:
      'Revoque a la cal en todos los muros viejos, mosaicos recuperados de la misma casa y una estructura liviana de hierro para la terraza.',
    materiales: ['Revoque a la cal', 'Mosaico calcáreo', 'Hierro'],
    fotos: [
      { id: '1636026093316-ae12fc4ebe64', alt: 'Patio de una casa antigua con muros blancos, macetas y una mesa con sillas de hierro', autor: 'Manuel Torres Garcia', rol: 'exterior', foco: [0.4, 0.5] },
      { id: '1789261532388-7692bc0da051', alt: 'Galería antigua de techo alto con piso en damero', autor: 'Jonathan Phelps', rol: 'interior', foco: [0.5, 0.72], pie: 'Referencia de época para los pisos y los techos.' },
      { id: '1676828372428-af50688e0950', alt: 'Puerta antigua de madera de dos hojas con banderola', autor: 'Trent Palmer', rol: 'detalle', pie: 'La puerta de calle, restaurada.' },
    ],
  },
];

export const tipos: Tipo[] = ['Vivienda', 'Reforma', 'Vivienda colectiva', 'Equipamiento'];

export const equipo = [
  { nombre: 'Facundo Echavarría', rol: 'Proyecto', texto: 'Diseño y relación con cada familia, desde la primera visita al terreno.' },
  { nombre: 'Benjamín López Ávila', rol: 'Estructura y costos', texto: 'Cálculo, materiales y presupuestos. Pasa más tiempo en obra que en el taller.' },
  { nombre: 'Hernán González', rol: 'Dirección de obra', texto: 'Coordina cuadrillas, proveedores y plazos. Responde el teléfono a las siete de la mañana.' },
  { nombre: 'Pablo Collante', rol: 'Documentación y maquetas', texto: 'Planos, modelos 3D y las maquetas de cartón que siempre terminan en la mesa del cliente.' },
];

export const estudioFotos: Pick<Foto, 'id' | 'alt' | 'autor' | 'foco'>[] = [
  { id: '1653164494885-a8526f62678c', alt: 'Maqueta de madera de una casa con alero y una palmera', autor: 'Fernando Andrade', foco: [0.52, 0.5] },
  { id: '1598368195835-91e67f80c9d7', alt: 'Manos que dibujan sobre planos en una mesa de madera', autor: 'Ryan Ancill', foco: [0.4, 0.62] },
  { id: '1772340163600-ae81082b02df', alt: 'Maqueta de estudio de cartón y varillas de madera', autor: 'Osmany M Leyva Aldana' },
];

export const contacto = {
  // En la demo nada sale del sitio: el formulario muestra el mensaje armado en vez de abrir WhatsApp.
  // Para un estudio real: poner `demo: false` y reemplazar los datos de abajo.
  demo: true,
  whatsapp: '5493810000000',
  whatsappVisible: '+54 9 381 000-0000',
  mail: 'hola@cardon.example',
  ciudad: 'Yerba Buena, Tucumán',
  horario: 'Lunes a viernes, de 8 a 17',
};

/** Texto para la URL: "Vivienda colectiva" pasa a "vivienda-colectiva". */
export const aSlug = (t: string) => t.toLowerCase().replace(/\s+/g, '-');

/** En títulos grandes, los artículos no quedan sueltos al final del renglón. */
export const enTitulo = (t: string) => t.replace(/\b(El|los) /g, '$1\u00a0');

/** Opciones del formulario, en palabras de quien consulta, y los tipos de obra que les corresponden. */
export const consultas: { valor: string; frase: string; tipos: Tipo[] }[] = [
  { valor: 'Casa nueva', frase: 'una casa nueva', tipos: ['Vivienda'] },
  { valor: 'Reforma o ampliación', frase: 'una reforma o ampliación', tipos: ['Reforma'] },
  { valor: 'Edificio', frase: 'un edificio', tipos: ['Vivienda colectiva'] },
  { valor: 'Otra cosa', frase: 'un proyecto', tipos: ['Equipamiento'] },
];
