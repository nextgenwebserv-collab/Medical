export type ProductIcon =
  'pill' | 'thermometer' | 'sparkles' | 'heart' | 'baby' | 'bandage' | 'activity' | 'shield';

export type Product = {
  name: string;
  category: string;
  description: string;
  icon: ProductIcon;
  image: string;
  alt: string;
  tone: 'mint' | 'sage' | 'sand' | 'sky';
};

export const products: Product[] = [
  {
    name: 'Everyday medicine essentials',
    category: 'General Medicines',
    description: 'Common healthcare essentials for everyday needs.',
    icon: 'pill',
    image:
      'https://images.pexels.com/photos/14027296/pexels-photo-14027296.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Sample medicine bottle and supplements on a white surface',
    tone: 'mint',
  },
  {
    name: 'Digital thermometer',
    category: 'Fever & Pain Relief',
    description: 'Enquire about suitable over-the-counter essentials.',
    icon: 'thermometer',
    image:
      'https://images.pexels.com/photos/13704354/pexels-photo-13704354.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Clean healthcare product presentation on a white background',
    tone: 'sky',
  },
  {
    name: 'Daily wellness vitamins',
    category: 'Vitamins & Supplements',
    description: 'Everyday vitamins and wellness products to explore.',
    icon: 'sparkles',
    image:
      'https://images.pexels.com/photos/14029289/pexels-photo-14029289.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Red gummy vitamins in a clear jar',
    tone: 'sand',
  },
  {
    name: 'Men deodorant spray 150ml',
    category: 'Personal Care',
    description: 'Thoughtful care products for your daily routine.',
    icon: 'heart',
    image:
      'https://images.pexels.com/photos/7546589/pexels-photo-7546589.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Deodorant bottle presented as a personal care product',
    tone: 'sage',
  },
  {
    name: 'Baby massage oil 100ml',
    category: 'Baby Care',
    description: 'Ask our team about gentle baby care essentials.',
    icon: 'baby',
    image:
      'https://images.pexels.com/photos/13787562/pexels-photo-13787562.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Clear bottle with golden capsules on a white surface',
    tone: 'sky',
  },
  {
    name: 'First aid essentials',
    category: 'First Aid',
    description: 'Useful supplies for your home healthcare kit.',
    icon: 'bandage',
    image:
      'https://images.pexels.com/photos/6608038/pexels-photo-6608038.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Prepared essentials arranged for a first aid kit',
    tone: 'mint',
  },
  {
    name: 'Home health device',
    category: 'Healthcare Devices',
    description: 'Enquire about practical devices for home monitoring.',
    icon: 'activity',
    image:
      'https://images.pexels.com/photos/32532077/pexels-photo-32532077.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Healthcare device and medicine product on a white surface',
    tone: 'sage',
  },
  {
    name: 'Hand sanitizer 50ml',
    category: 'Hygiene Products',
    description: 'Everyday hygiene products for home and travel.',
    icon: 'shield',
    image:
      'https://images.pexels.com/photos/12997255/pexels-photo-12997255.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Green hygiene spray bottle close-up',
    tone: 'sand',
  },
];
