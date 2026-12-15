export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  caption: string;
  src: string;
  alt: string;
  aspectClass: string;
}

/**
 * Imagens conceptuais ilustrativas usadas na apresentação visual do website
 * enquanto o acervo fotográfico oficial do Restaurante & Bar Chamariz não é integrado.
 */
export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Salão & Luz de Entardecer',
    category: 'Ambiente',
    caption:
      'Atmosfera acolhedora e iluminação intimista pensadas para jantares demorados e encontros em Menongue.',
    src: '/src/assets/images/hero_chamariz_interior_1797307487473.jpg',
    alt: 'Imagem conceptual ilustrativa de sala de restaurante e bar à noite',
    aspectClass: 'md:col-span-7 aspect-[16/10]',
  },
  {
    id: 'gal-2',
    title: 'Atenção ao Serviço de Mesa',
    category: 'Hospitalidade',
    caption:
      'Cuidado na apresentação e ritmo sereno à mesa, refletindo o propósito de eternizar memórias.',
    src: '/src/assets/images/about_chamariz_dining_1797307486671.jpg',
    alt: 'Imagem conceptual ilustrativa de mesa posta à luz de velas',
    aspectClass: 'md:col-span-5 aspect-[4/3] md:aspect-auto',
  },
  {
    id: 'gal-3',
    title: 'Sabor & Apresentação na Brasa',
    category: 'Gastronomia',
    caption:
      'Estética culinária de referência para pratos de grelha e momentos de partilha.',
    src: '/src/assets/images/dish_signature_steak_1797307488446.jpg',
    alt: 'Imagem conceptual ilustrativa de prato grelhado',
    aspectClass: 'md:col-span-4 aspect-[4/3]',
  },
  {
    id: 'gal-4',
    title: 'Abertura da Refeição',
    category: 'Gastronomia',
    caption:
      'Propostas pensadas para abrir o apetite ou acompanhar os primeiros brindes da noite.',
    src: '/src/assets/images/dish_seafood_starter_1797307487494.jpg',
    alt: 'Imagem conceptual ilustrativa de entrada gastronómica',
    aspectClass: 'md:col-span-4 aspect-[4/3]',
  },
  {
    id: 'gal-5',
    title: 'Balcão & Encontros ao Fim da Tarde',
    category: 'Bar & Convívio',
    caption:
      'Um espaço de convívio onde o serviço de bar acompanha conversas e celebrações.',
    src: '/src/assets/images/bar_signature_cocktails_1797307488848.jpg',
    alt: 'Imagem conceptual ilustrativa de serviço de bar',
    aspectClass: 'md:col-span-4 aspect-[4/3]',
  },
  {
    id: 'gal-6',
    title: 'Espaço Social & Convívio Noturno',
    category: 'Experiência',
    caption:
      'Transição natural entre almoços, jantares em família e noites de descontração.',
    src: '/src/assets/images/experience_lounge_terrace_1797307488727.jpg',
    alt: 'Imagem conceptual ilustrativa de área lounge e jantar noturno',
    aspectClass: 'md:col-span-12 aspect-[21/9]',
  },
];
