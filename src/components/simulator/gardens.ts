import deck from '../../assets/simulator/deck.webp';
import deckThumb from '../../assets/simulator/deck-thumb.webp';
import farmhouse from '../../assets/simulator/farmhouse.webp';
import farmhouseThumb from '../../assets/simulator/farmhouse-thumb.webp';
import palms from '../../assets/simulator/palms.webp';
import palmsThumb from '../../assets/simulator/palms-thumb.webp';
import porch from '../../assets/simulator/porch.webp';
import porchThumb from '../../assets/simulator/porch-thumb.webp';
import white from '../../assets/simulator/white.webp';
import whiteThumb from '../../assets/simulator/white-thumb.webp';
import type { SimulatorTexts } from '../../i18n/simulator';
import type { Placement } from './design';

export type GardenId = keyof SimulatorTexts['gardens'];

/**
 * Jardines de ejemplo, con la cámara calibrada a ojo. La escala se calcula al cargarlos.
 * Fotos de Pexels (https://www.pexels.com/license/: uso comercial permitido, sin atribución).
 */
export const GARDENS: { id: GardenId; photo: string; thumb: string; at: Omit<Placement, 'scale'> }[] = [
  // pexels.com/photo/7546776
  { id: 'porch', photo: porch.src, thumb: porchThumb.src, at: { x: 0.54, y: 0.79, horizon: 0.45, rotation: -6 } },
  // pexels.com/photo/28374832
  { id: 'farmhouse', photo: farmhouse.src, thumb: farmhouseThumb.src, at: { x: 0.5, y: 0.85, horizon: 0.5, rotation: 0 } },
  // pexels.com/photo/35361402
  { id: 'palms', photo: palms.src, thumb: palmsThumb.src, at: { x: 0.56, y: 0.85, horizon: 0.5, rotation: 0 } },
  // pexels.com/photo/8031890
  { id: 'white', photo: white.src, thumb: whiteThumb.src, at: { x: 0.5, y: 0.8, horizon: 0.45, rotation: 0 } },
  // pexels.com/photo/7587854
  { id: 'deck', photo: deck.src, thumb: deckThumb.src, at: { x: 0.42, y: 0.86, horizon: 0.42, rotation: 0 } },
];
