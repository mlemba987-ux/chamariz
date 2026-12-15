export type MenuCategoryId =
  | 'entradas'
  | 'pratos-principais'
  | 'grelhados'
  | 'bebidas'
  | 'sobremesas';

export interface MenuCategory {
  id: MenuCategoryId;
  label: string;
  tagline: string;
  editorialSummary: string;
  moments: string[];
  image?: string;
  imageAlt?: string;
}

export const MENU_CATEGORIES: MenuCategory[] = [
  {
    id: 'entradas',
    label: 'Entradas',
    tagline: 'Abertura da refeição & petiscos para partilhar',
    editorialSummary:
      'Secção dedicada às sugestões de abertura da casa, pensada para iniciar a refeição com leveza ou acompanhar uma conversa ao final da tarde.',
    moments: ['Petiscos à mesa', 'Partilha em grupo', 'Acompanhamento de aperitivos'],
    image: '/src/assets/images/dish_seafood_starter_1797307487494.jpg',
    imageAlt: 'Imagem conceptual ilustrativa de entrada gastronómica',
  },
  {
    id: 'pratos-principais',
    label: 'Pratos principais',
    tagline: 'Almoços, jantares & cozinha do dia',
    editorialSummary:
      'Seleção central da cozinha para diferentes momentos do dia — do ritmo prático dos almoços executivos ao conforto de um jantar demorado.',
    moments: ['Almoços e jantares', 'Sugestões da cozinha', 'Serviço à mesa'],
  },
  {
    id: 'grelhados',
    label: 'Grelhados',
    tagline: 'Na brasa & guarnições de acompanhamento',
    editorialSummary:
      'Espaço reservado às preparações na grelha e aos respetivos acompanhamentos, preparados para servir individualmente ou em mesa partilhada.',
    moments: ['Preparação na grelha', 'Pratos individuais ou de partilha', 'Guarnições clássicas'],
    image: '/src/assets/images/dish_signature_steak_1797307488446.jpg',
    imageAlt: 'Imagem conceptual ilustrativa de prato grelhado',
  },
  {
    id: 'bebidas',
    label: 'Bebidas',
    tagline: 'Serviço de bar, vinhos, cervejas & cafetaria',
    editorialSummary:
      'Carta de bebidas concebida para acompanhar cada refeição ou animar o convívio ao balcão, incluindo cafetaria, cervejas, vinhos e misturas de bar.',
    moments: ['Serviço de bar', 'Cafés e refrescos', 'Vinhos e cervejas'],
    image: '/src/assets/images/bar_signature_cocktails_1797307488848.jpg',
    imageAlt: 'Imagem conceptual ilustrativa de serviço de bar',
  },
  {
    id: 'sobremesas',
    label: 'Sobremesas',
    tagline: 'Finalizações doces para encerrar a experiência',
    editorialSummary:
      'Secção destinada às propostas doces da casa, pensadas para prolongar a conversa à mesa após o prato principal ou acompanhar um café.',
    moments: ['Doçaria da casa', 'Acompanhamento de café', 'Encerramento do jantar'],
  },
];
