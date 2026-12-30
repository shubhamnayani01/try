import { Category } from '../types';

import imgPenda from '../../photos/penda.jpeg';
import imgMesuk from '../../photos/mesuk.jpeg';
import imgKajuKatli from '../../photos/kaju-katli.jpeg';
import imgMohanthal from '../../photos/special-mohanthal.jpeg';
import imgShrikhand from '../../photos/srikhand.jpeg';
import imgChevdo from '../../photos/chevdo.jpeg';
import imgChamCham from '../../photos/cham-cham.jpeg';
import imgMilkCake from '../../photos/roasted-milk-cake.jpeg';

export const CATEGORIES: Category[] = [
  {
    id: 'mava-items',
    name: 'Mava Items',
    slug: 'mava-items',
    image: imgPenda,
    description: 'Traditional milk khoya delicacies including Penda, Gulab Pak, Dudhi Halvo, and Adadiya.',
    itemCount: 9,
    iconName: 'Crown'
  },
  {
    id: 'pure-ghee',
    name: 'Pure Ghee Items',
    slug: 'pure-ghee',
    image: imgMohanthal,
    description: 'Slow-cooked in 100% pure Desi Ghee — Mohanthar, Laddus, Sata, Meshukh, and Halvo.',
    itemCount: 11,
    iconName: 'Crown'
  },
  {
    id: 'tel-items',
    name: 'Tel Items',
    slug: 'tel-items',
    image: imgMesuk,
    description: 'Crispy and traditional sweet delicacies prepared in refined oil.',
    itemCount: 1,
    iconName: 'Sparkles'
  },
  {
    id: 'kaju-special',
    name: 'Kaju Special',
    slug: 'kaju-special',
    image: imgKajuKatli,
    description: 'Luxury cashew creations — Kaju Katli, Rolls, Pizza, Biscoff, and Dryfruit combinations.',
    itemCount: 12,
    iconName: 'Sparkles'
  },
  {
    id: 'milk-items',
    name: 'Milk Items',
    slug: 'milk-items',
    image: imgMilkCake,
    description: 'Fresh milk barfi varieties, Milk Cake, Sekela Penda, and Malai Penda.',
    itemCount: 6,
    iconName: 'Heart'
  },
  {
    id: 'bengali-sweets',
    name: 'Bengali Sweets',
    slug: 'bengali-sweets',
    image: imgChamCham,
    description: 'Authentic chhena sweets — Rasgulla, Malai Sandwich, Cham Cham, and Saffron Rabadi.',
    itemCount: 6,
    iconName: 'Heart'
  },
  {
    id: 'shrikhand',
    name: 'Shrikhand',
    slug: 'shrikhand',
    image: imgShrikhand,
    description: 'Rich, creamy whipped hung curd in White and Keshar Dryfruits flavors.',
    itemCount: 2,
    iconName: 'Flame'
  },
  {
    id: 'farsan',
    name: 'Farsan',
    slug: 'farsan',
    image: imgChevdo,
    description: 'Crispy Gujarati savories — Papadi, Sev, Gathiya, Chavdo, and special mixtures.',
    itemCount: 18,
    iconName: 'Flame'
  }
];

