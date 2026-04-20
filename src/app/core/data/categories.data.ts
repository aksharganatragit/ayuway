import { Category } from '../models/product.model';

export const CATEGORIES: Category[] = [
  {
    slug: 'wellness',
    label: 'Wellness Capsules',
    tagline: 'Formulated for daily strength',
    description:
      'Ayurvedic capsule blends crafted to support immunity, heart health, joints, and specialty wellness needs.',
    icon: 'leaf',
    accentColor: '#7BA568',
  },
  {
    slug: 'personal-care',
    label: 'Personal Care',
    tagline: 'Rituals for hair, skin, and oral health',
    description:
      'Gentle, plant-based formulations for your everyday self-care — from hair oils to face washes.',
    icon: 'droplet',
    accentColor: '#E8C468',
  },
  {
    slug: 'panchagavya',
    label: 'Panchagavya Essentials',
    tagline: 'Sacred purity from desi cow',
    description:
      'Time-honored Panchagavya products — A2 ghee, havan samagri, and daily pooja essentials.',
    icon: 'flame',
    accentColor: '#C97B5C',
  },
];
