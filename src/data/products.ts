export type ProductKind = 'liquid' | 'accessory';
export type ProductCategory = 'Shampoo' | 'Tyre care' | 'Glass care' | 'Interior care' | 'Accessories';

export interface Product {
  slug: string;
  name: string;
  category: ProductCategory;
  kind: ProductKind;
  grade?: string;
  description: string;
  size: string;
  accent: string;
  mark: string;
  visual: 'bottle' | 'spray' | 'cloth' | 'towel' | 'mitt' | 'brush' | 'pad';
}

export const products: Product[] = [
  {
    slug: 'wash-basic',
    name: 'GLOSSERA WASH',
    category: 'Shampoo',
    kind: 'liquid',
    grade: 'Basic',
    description: 'An everyday car-washing shampoo for regular vehicle cleaning.',
    size: 'Packaging to be confirmed',
    accent: '#aeb4bb',
    mark: 'BASIC',
    visual: 'bottle',
  },
  {
    slug: 'foam-mid',
    name: 'GLOSSERA FOAM',
    category: 'Shampoo',
    kind: 'liquid',
    grade: 'Mid',
    description: 'A higher-tier car shampoo designed for a richer washing experience.',
    size: 'Packaging to be confirmed',
    accent: '#8faec4',
    mark: 'MID',
    visual: 'bottle',
  },
  {
    slug: 'elite-premium',
    name: 'GLOSSERA ELITE',
    category: 'Shampoo',
    kind: 'liquid',
    grade: 'Premium',
    description: 'The premium shampoo in the GLOSSERA collection.',
    size: 'Packaging to be confirmed',
    accent: '#c9baa1',
    mark: 'PREMIUM',
    visual: 'bottle',
  },
  {
    slug: 'tyre-cleaner',
    name: 'GLOSSERA TYRE',
    category: 'Tyre care',
    kind: 'liquid',
    description: 'A dedicated automotive tyre-cleaning product designed to help remove dirt and road grime.',
    size: 'Packaging to be confirmed',
    accent: '#aeb4bb',
    mark: 'TYRE',
    visual: 'spray',
  },
  {
    slug: 'glass-cleaner',
    name: 'GLOSSERA CRYSTAL',
    category: 'Glass care',
    kind: 'liquid',
    description: 'A glass-cleaning solution for vehicle windows and windshields.',
    size: 'Packaging to be confirmed',
    accent: '#aeb4bb',
    mark: 'GLASS',
    visual: 'spray',
  },
  {
    slug: 'interior-cleaner',
    name: 'GLOSSERA INTERIOR',
    category: 'Interior care',
    kind: 'liquid',
    description: 'A dedicated cleaning liquid for suitable automotive interior surfaces.',
    size: 'Packaging to be confirmed',
    accent: '#aeb4bb',
    mark: 'INTERIOR',
    visual: 'spray',
  },
  {
    slug: 'microfiber-cloth',
    name: 'MICROFIBER CLOTH',
    category: 'Accessories',
    kind: 'accessory',
    description: 'A considered essential for everyday vehicle care.',
    size: 'Details to be confirmed',
    accent: '#aeb4bb',
    mark: 'G',
    visual: 'cloth',
  },
  {
    slug: 'drying-towel',
    name: 'PREMIUM DRYING TOWEL',
    category: 'Accessories',
    kind: 'accessory',
    description: 'A dedicated towel for the vehicle-drying stage of your care routine.',
    size: 'Details to be confirmed',
    accent: '#aeb4bb',
    mark: 'G',
    visual: 'towel',
  },
  {
    slug: 'wash-mitt',
    name: 'WASH MITT',
    category: 'Accessories',
    kind: 'accessory',
    description: 'A practical wash mitt for hands-on exterior cleaning.',
    size: 'Details to be confirmed',
    accent: '#aeb4bb',
    mark: 'G',
    visual: 'mitt',
  },
  {
    slug: 'detailing-brush',
    name: 'DETAILING BRUSH',
    category: 'Accessories',
    kind: 'accessory',
    description: 'A dedicated brush for reaching into the finer details.',
    size: 'Details to be confirmed',
    accent: '#aeb4bb',
    mark: 'G',
    visual: 'brush',
  },
  {
    slug: 'foam-applicator',
    name: 'FOAM APPLICATOR PAD',
    category: 'Accessories',
    kind: 'accessory',
    description: 'A useful companion for a thoughtful detailing routine.',
    size: 'Details to be confirmed',
    accent: '#aeb4bb',
    mark: 'G',
    visual: 'pad',
  },
  {
    slug: 'polishing-cloth',
    name: 'POLISHING CLOTH',
    category: 'Accessories',
    kind: 'accessory',
    description: 'A finishing cloth for the final moments of your care routine.',
    size: 'Details to be confirmed',
    accent: '#aeb4bb',
    mark: 'G',
    visual: 'cloth',
  },
];

export const liquidProducts = products.filter((product) => product.kind === 'liquid');
export const accessoryProducts = products.filter((product) => product.kind === 'accessory');

export const comparisonRows = [
  ['Product grade', 'Basic', 'Mid', 'Premium'],
  ['Intended use', 'Everyday washing', 'Enhanced washing experience', 'Premium-range washing'],
  ['Packaging', 'To be confirmed', 'To be confirmed', 'To be confirmed'],
  ['Dilution', 'To be confirmed', 'To be confirmed', 'To be confirmed'],
];
