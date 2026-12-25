import type { PigmentoId } from './pigmentos';

// Contenido de demostración: las obras, los textos y el estudio son ficticios.
// Las fotos son de Unsplash y no muestran obras reales de este estudio.

export type Tipo = 'Vivienda' | 'Reforma' | 'Vivienda colectiva' | 'Equipamiento';

export interface Foto {
  id: string; // id de Unsplash (lo que va después de "photo-")
  alt: string;
  autor: string;
  rol: 'exterior' | 'interior' | 'detalle';
  pie?: string;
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
    bajada: 'Muros de pirca con la piedra del propio terreno y una caja liviana que mira al valle.',
    lugarTexto:
      'Un faldeo a dos mil metros, con viento del oeste casi todas las tardes y heladas de mayo a septiembre. El terreno estaba cubierto de piedra suelta que había bajado de la ladera.',
    idea:
      'Juntamos esa piedra y con ella levantamos muros bajos que cortan el viento y arman dos patios reparados. Encima apoyamos una caja de hormigón con una sola abertura grande hacia el valle, orientada al norte para ganar sol en invierno.',
    material:
      'La pirca se hizo con una cuadrilla del valle que sigue trabajando la piedra como hace cien años. El hormigón quedó visto por dentro y por fuera, y las carpinterías son de algarrobo.',
    materiales: ['Piedra del lugar', 'Hormigón visto', 'Algarrobo'],
    fotos: [
      { id: '1520681902979-0784b03b638a', alt: 'Casa de hormigón marrón con cerros nublados detrás', autor: 'Vidar Nordli-Mathisen', rol: 'exterior' },
      { id: '1720001855008-b30bd720cafc', alt: 'Casa sola en un paisaje seco con montañas al fondo', autor: 'Asher Pardey', rol: 'exterior', pie: 'El faldeo y el valle al norte.' },
      { id: '1601993957728-1e56ab70c5a8', alt: 'Escalera de hormigón blanco que sube a un descanso con un jarrón', autor: 'Alesia Kazantceva', rol: 'interior', pie: 'La escalera que une los dos patios.' },
      { id: '1779650073164-4818b97d7201', alt: 'Muro de piedra con sombras marcadas', autor: 'Alexey', rol: 'detalle', pie: 'Pirca a la tarde.' },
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
      { id: '1633354747567-e0682586f082', alt: 'Casa moderna con techo de pérgola y jardín al frente', autor: 'juan verdaguer aguerrebehere', rol: 'exterior' },
      { id: '1724582586458-a51791349977', alt: 'Living moderno con un ventanal grande', autor: 'Prydumano Design', rol: 'interior', pie: 'El living se abre entero a la galería.' },
      { id: '1522623925630-28071b794383', alt: 'Muro de ladrillo marrón', autor: 'Bernard Hermant', rol: 'detalle', pie: 'Ladrillo de Lules, junta rehundida.' },
      { id: '1777209125602-f92cd1e3b060', alt: 'Pared de ladrillo con sombras de hojas', autor: 'Heng Chiu', rol: 'detalle', pie: 'La sombra del lapacho sobre la celosía.' },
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
      { id: '1583138789007-daf8be3b54b9', alt: 'Casa de madera marrón entre árboles verdes', autor: 'Sorin Gheorghita', rol: 'exterior' },
      { id: '1631756964162-25c8c07579b5', alt: 'Living con salamandra y un ventanal grande', autor: 'Hans', rol: 'interior', pie: 'La salamandra calienta toda la casa.' },
      { id: '1714400766512-b0628cbc7c45', alt: 'Habitación con paredes y piso de madera', autor: 'Maria Krasnova', rol: 'interior' },
      { id: '1651823130579-8b83410fbd95', alt: 'Ventana de madera en una pared de madera', autor: 'Matthew', rol: 'detalle', pie: 'Eucalipto sin tratar.' },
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
      'En lugar de llenar el lote, lo vaciamos en el medio: un patio de doce por doce con un lapacho reparte luz y aire. Todos los departamentos ventilan a dos frentes y ninguno da a un pozo de aire.',
    material:
      'Hormigón visto en la estructura, ladrillo en los cerramientos y barandas de hierro pintado. La obra avanza por el cuarto piso.',
    materiales: ['Hormigón visto', 'Ladrillo', 'Hierro'],
    fotos: [
      { id: '1625390711106-3728815ebcd9', alt: 'Edificio de hormigón gris de día', autor: 'Ricardo Gomez Angel', rol: 'exterior' },
      { id: '1785281571594-37797c0d2c3a', alt: 'Persona que camina por un patio sombreado rodeado de edificios', autor: 'Ali Abbas Kadhim', rol: 'exterior', pie: 'Así queremos que se use el patio.' },
      { id: '1483366774565-c783b9f70e2c', alt: 'Edificio de hormigón visto desde abajo', autor: 'Kimon Maritz', rol: 'detalle', pie: 'Losas en voladizo sobre el patio.' },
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
      'Los muros de hormigón tienen cuarenta centímetros y se cargan de frío durante la noche; a la tarde todavía lo devuelven. Un único techo plano da sombra a la plaza de entrada, donde espera la gente antes de subir a los cerros.',
    material:
      'Hormigón con pigmento hecho con tierra del lugar, piso de laja y un cielorraso de cañizo que se teje a mano.',
    materiales: ['Hormigón pigmentado', 'Laja', 'Cañizo'],
    fotos: [
      { id: '1730170787463-53a7074137fa', alt: 'Edificio de hormigón con una escalera que sube hacia la entrada', autor: 'Declan Sun', rol: 'exterior' },
      { id: '1730170787456-1deb1ed7503f', alt: 'Estructura de hormigón con una ventana en el centro', autor: 'Declan Sun', rol: 'detalle', pie: 'Una sola ventana al cerro.' },
      { id: '1730170787342-28825e03d9ae', alt: 'Foto en blanco y negro de un edificio de hormigón', autor: 'Declan Sun', rol: 'detalle' },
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
      { id: '1711873316332-acb6930211e1', alt: 'Pasillo blanco largo con una claraboya arriba', autor: 'Declan Sun', rol: 'interior' },
      { id: '1792336455412-448bdbc39f9f', alt: 'Patio de ladrillo antiguo con arcos y columnas en luz cálida', autor: 'Leila Kazemi', rol: 'exterior', pie: 'Referencia de patio que usamos con los dueños.' },
      { id: '1654722439127-0645ad92650b', alt: 'Escalera curva entre paredes blancas', autor: 'Lucas Calloch', rol: 'interior', pie: 'La escalera a la terraza.' },
      { id: '1520529890308-f503006340b4', alt: 'Escalones de hormigón blanco', autor: 'Rubén García', rol: 'detalle' },
    ],
  },
];

export const tipos: Tipo[] = ['Vivienda', 'Reforma', 'Vivienda colectiva', 'Equipamiento'];

export const equipo = [
  { nombre: 'Julia Rearte', rol: 'Arquitecta, socia', texto: 'Proyecto y relación con cada familia, desde la primera visita al terreno.' },
  { nombre: 'Mateo Lizondo', rol: 'Arquitecto, socio', texto: 'Estructura, materiales y costos. Pasa más tiempo en obra que en el taller.' },
  { nombre: 'Carla Ibáñez', rol: 'Dirección de obra', texto: 'Coordina cuadrillas, proveedores y plazos. Responde el teléfono a las siete de la mañana.' },
  { nombre: 'Nicolás Paz', rol: 'Documentación y maquetas', texto: 'Planos, modelos 3D y las maquetas de cartón que siempre terminan en la mesa del cliente.' },
];

export const estudioFotos = [
  { id: '1653164494885-a8526f62678c', alt: 'Maqueta de una casa apoyada sobre un libro', autor: 'Fernando Andrade' },
  { id: '1721244653757-b76cc4679dfb', alt: 'Planos de arquitectura con escaleras curvas', autor: 'Amsterdam City Archives' },
  { id: '1772340163600-ae81082b02df', alt: 'Maqueta compleja de cartón y madera', autor: 'Osmany M Leyva Aldana' },
];

export const contacto = {
  // Datos de demostración: reemplazar por los del estudio real.
  whatsapp: '5493810000000',
  whatsappVisible: '+54 9 381 000-0000',
  mail: 'hola@cardon.example',
  ciudad: 'Yerba Buena, Tucumán',
  horario: 'Lunes a viernes, de 8 a 17',
};
