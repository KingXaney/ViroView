import type { OrganMeta } from '../types';

export const ORGAN_DATA: Record<string, OrganMeta> = {
  lungs: {
    id: 'lungs',
    name: 'Lungs',
    position: [0, 1.2, 0],
    baseColor: 0xee8888,
    description: 'Primary respiratory organs responsible for gas exchange.',
  },
  heart: {
    id: 'heart',
    name: 'Heart',
    position: [0.3, 1.5, 0.3],
    baseColor: 0xcc3333,
    description: 'Muscular organ that pumps blood throughout the body.',
  },
  liver: {
    id: 'liver',
    name: 'Liver',
    position: [0.9, 0.3, 0.2],
    baseColor: 0x884433,
    description: 'Largest internal organ; filters blood and metabolizes substances.',
  },
  brain: {
    id: 'brain',
    name: 'Brain',
    position: [0, 3.8, 0],
    baseColor: 0xddaaaa,
    description: 'Central organ of the nervous system controlling all body functions.',
  },
  kidneys: {
    id: 'kidneys',
    name: 'Kidneys',
    position: [0, -0.1, -0.3],
    baseColor: 0xbb5544,
    description: 'Filter blood, remove waste, and regulate fluid balance.',
  },
  intestines: {
    id: 'intestines',
    name: 'Intestines',
    position: [0, -0.7, 0.15],
    baseColor: 0xddaa88,
    description: 'Digestive tract responsible for nutrient absorption.',
  },
};

export const ALL_ORGAN_IDS = Object.keys(ORGAN_DATA) as (keyof typeof ORGAN_DATA)[];
