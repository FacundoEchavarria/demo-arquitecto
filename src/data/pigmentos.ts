// Pigmentos de la carta. Cada obra toma el color de la tierra de su lugar.
// `tinta` es el color de texto que va sobre el pigmento (contraste AA verificado).
export type PigmentoId = 'tafi' | 'oxido' | 'yunga' | 'aconquija' | 'ocre' | 'rosa';

export interface Pigmento {
  id: PigmentoId;
  nombre: string;
  origen: string;
  color: string;
  tinta: 'cal' | 'basalto';
}

export const pigmentos: Record<PigmentoId, Pigmento> = {
  tafi: { id: 'tafi', nombre: 'Gris Tafí', origen: 'Piedra del faldeo, Tafí del Valle', color: '#8A9084', tinta: 'basalto' },
  oxido: { id: 'oxido', nombre: 'Óxido de quebrada', origen: 'Arcilla cocida, pie del San Javier', color: '#8B2E1B', tinta: 'cal' },
  yunga: { id: 'yunga', nombre: 'Verde yunga', origen: 'Monte húmedo, El Siambón', color: '#1E3A2B', tinta: 'cal' },
  aconquija: { id: 'aconquija', nombre: 'Azul Aconquija', origen: 'El cerro visto desde la ciudad', color: '#3D5A73', tinta: 'cal' },
  ocre: { id: 'ocre', nombre: 'Ocre de Amaicha', origen: 'Tierra seca de los Valles', color: '#C88A2E', tinta: 'basalto' },
  rosa: { id: 'rosa', nombre: 'Rosa Cafayate', origen: 'Arenisca de la quebrada', color: '#D08E7E', tinta: 'basalto' },
};
