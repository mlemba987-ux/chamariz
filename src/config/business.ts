export type VerificationStatus = 'VERIFIED' | 'PROVISIONAL' | 'UNKNOWN';

export interface SourcedField<T> {
  value: T;
  status: VerificationStatus;
  source: string;
  verifiedAt: string;
}

export interface OpeningHoursDay {
  day: string;
  hours: string;
  isUnconfirmed?: boolean;
}

export interface BusinessConfig {
  businessName: string;
  shortName: string;
  motto: SourcedField<string>;
  institutionalConcept: SourcedField<string>;
  communicationConcept: SourcedField<string>;
  brandPillars: readonly string[];
  foundedYear: SourcedField<number>;
  leadership: {
    name: string;
    alias: string;
    role: string;
    status: VerificationStatus;
    source: string;
    verifiedAt: string;
  };
  serviceEvolution: {
    title: string;
    description: string;
    disclaimer: string;
    status: VerificationStatus;
    source: string;
    verifiedAt: string;
  };
  communityInvolvement: {
    summary: string;
    status: VerificationStatus;
    source: string;
    verifiedAt: string;
  };
  address: {
    streetAddress: string;
    city: string;
    province: string;
    country: string;
    displayLabel: string;
    streetStatus: VerificationStatus;
    cityStatus: VerificationStatus;
    source: string;
    verifiedAt: string;
    note: string;
  };
  plusCode: {
    code: string;
    searchQuery: string;
    status: VerificationStatus;
    source: string;
    verifiedAt: string;
    note: string;
  };
  googleMapsUrl: string;
  googleProfileUrl: string;
  telephone: {
    value: string;
    display: string;
    telHref: string;
    status: VerificationStatus;
    source: string;
    verifiedAt: string;
    note: string;
  };
  whatsapp: {
    digits: string;
    display: string;
    defaultMessage: string;
    status: VerificationStatus;
    source: string;
    verifiedAt: string;
    note: string;
  };
  email: {
    value: string | null;
    status: VerificationStatus;
  };
  openingHours: {
    status: VerificationStatus;
    label: string;
    sourceNote: string;
    verifiedAt: string;
    days: OpeningHoursDay[];
  };
  instagram: {
    handle: string | null;
    url: string | null;
    status: VerificationStatus;
    source: string;
    verifiedAt: string;
  };
  facebook: {
    pageName: string | null;
    url: string | null;
    status: VerificationStatus;
    source: string;
    verifiedAt: string;
    note: string;
  };
  externalReferences: Array<{
    label: string;
    url: string;
    status: VerificationStatus;
    note: string;
  }>;
  menu: {
    status: VerificationStatus;
    noticeTitle: string;
    noticeBody: string;
  };
  photography: {
    isAuthenticEstablishmentMedia: boolean;
    status: VerificationStatus;
    notice: string;
  };
  ratings: {
    published: false;
    note: string;
  };
}

const VERIFICATION_DATE = '2026-12-14';

export function buildWhatsAppUrl(message: string): string {
  const digits = BUSINESS_CONFIG.whatsapp.digits.replace(/\D/g, '');
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

/**
 * Configuração centralizada do Restaurante & Bar Chamariz.
 * Todos os campos incluem estado de confiança (VERIFIED, PROVISIONAL, UNKNOWN),
 * origem da informação e data de verificação.
 */
export const BUSINESS_CONFIG: BusinessConfig = {
  businessName: 'Restaurante & Bar Chamariz',
  shortName: 'CHAMARIZ',
  motto: {
    value: 'Onde o sabor chama por você',
    status: 'PROVISIONAL',
    source: 'Comunicação de marca associada à página de Facebook de referência e ao briefing institucional.',
    verifiedAt: VERIFICATION_DATE,
  },
  institutionalConcept: {
    value: 'Eternizar memórias',
    status: 'PROVISIONAL',
    source: 'Conceito institucional fornecido no briefing.',
    verifiedAt: VERIFICATION_DATE,
  },
  communicationConcept: {
    value: 'Mais do que uma refeição, uma experiência completa.',
    status: 'PROVISIONAL',
    source: 'Posicionamento editorial associado à comunicação de marca do estabelecimento.',
    verifiedAt: VERIFICATION_DATE,
  },
  brandPillars: ['Sabor', 'Qualidade', 'Conforto', 'Experiência'],
  foundedYear: {
    value: 2022,
    status: 'PROVISIONAL',
    source: 'Referência institucional fornecida (abertura em Menongue em 2022).',
    verifiedAt: VERIFICATION_DATE,
  },
  leadership: {
    name: 'Bernardino Manuel',
    alias: 'BM / Hélio',
    role: 'CEO',
    status: 'PROVISIONAL',
    source: 'Referência de vídeo do portal Antopal InforNews no Facebook fornecida no briefing (não indexada na pesquisa pública web).',
    verifiedAt: VERIFICATION_DATE,
  },
  serviceEvolution: {
    title: 'Buffet Assistido & Atenção à Mesa',
    description:
      'Como parte da evolução do atendimento divulgada publicamente, o Chamariz adotou o modelo de buffet assistido, no qual a equipa acompanha e serve diretamente cada convidado com maior higiene, precisão e cuidado personalizado.',
    disclaimer:
      'Referência de modelo de atendimento sujeita a confirmação atual da gerência.',
    status: 'PROVISIONAL',
    source: 'Informação divulgada sobre adaptação do atendimento; aguarda confirmação direta da gerência.',
    verifiedAt: VERIFICATION_DATE,
  },
  communityInvolvement: {
    summary:
      'Presença associada ao apoio a iniciativas culturais locais em Menongue, com registos divulgados pelo portal regional Antopal InforNews.',
    status: 'PROVISIONAL',
    source: 'Portal Antopal InforNews (existência do portal confirmada em Menongue; publicação específica no Facebook não indexada publicamente).',
    verifiedAt: VERIFICATION_DATE,
  },
  address: {
    streetAddress: 'Rua da Rádio',
    city: 'Menongue',
    province: 'Cubango',
    country: 'Angola',
    displayLabel: 'Rua da Rádio, Menongue, Cubango, Angola',
    streetStatus: 'PROVISIONAL',
    cityStatus: 'VERIFIED',
    source:
      'Menongue como capital da Província do Cubango verificada (ANGOP/CIPRA); Rua da Rádio verificada como artéria urbana de Menongue; associação específica ao Chamariz fornecida no briefing.',
    verifiedAt: VERIFICATION_DATE,
    note: 'Rua da Rádio, Menongue, Angola. Plus Code 8MRQ+55G apresentado como referência complementar.',
  },
  plusCode: {
    code: '8MRQ+55G',
    searchQuery: 'Restaurante & Bar Chamariz, 8MRQ+55G, Menongue, Angola',
    status: 'PROVISIONAL',
    source: 'Referência Plus Code fornecida; estrutura Plus Code válida para Menongue, sujeita a validação direta dos proprietários.',
    verifiedAt: VERIFICATION_DATE,
    note: 'Referência complementar no Google Maps (não representa coordenadas GPS exatas verificadas).',
  },
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=8MRQ%2B55G%2C+Menongue%2C+Angola',
  googleProfileUrl: 'https://www.google.com/search?kgmid=%2Fg%2F11w_m7tvpv',
  telephone: {
    value: '+244926643573',
    display: '+244 926 643 573',
    telHref: 'tel:+244926643573',
    status: 'PROVISIONAL',
    source: 'Contacto fornecido com referência pública; não localizado em índice público web até à data.',
    verifiedAt: VERIFICATION_DATE,
    note: 'Contacto telefónico fornecido — sujeito a confirmação oficial da gerência.',
  },
  whatsapp: {
    digits: '244926643573',
    display: '+244 926 643 573',
    defaultMessage:
      'Olá! Gostaria de obter informações sobre o Restaurante & Bar Chamariz.',
    status: 'PROVISIONAL',
    source: 'Número fornecido associado ao estabelecimento; aguarda confirmação direta da gerência.',
    verifiedAt: VERIFICATION_DATE,
    note: 'Contacto fornecido — pedidos e reservas dependem sempre de confirmação do restaurante.',
  },
  email: {
    value: null,
    status: 'UNKNOWN',
  },
  openingHours: {
    status: 'PROVISIONAL',
    label: 'Horário publicado — sujeito a confirmação',
    sourceNote:
      'Horário recolhido em referências públicas e diretórios externos; não confirmado diretamente pelos proprietários. O funcionamento ao domingo carece de confirmação suficiente.',
    verifiedAt: VERIFICATION_DATE,
    days: [
      {day: 'Segunda-feira', hours: '07h30 – 23h30'},
      {day: 'Terça-feira', hours: '08h00 – 23h00'},
      {day: 'Quarta-feira', hours: '08h00 – 23h30'},
      {day: 'Quinta-feira', hours: '08h30 – 23h30'},
      {day: 'Sexta-feira', hours: '08h00 – 23h30'},
      {day: 'Sábado', hours: '08h00 – 23h30'},
      {day: 'Domingo', hours: 'Sem confirmação suficiente', isUnconfirmed: true},
    ],
  },
  instagram: {
    handle: null,
    url: null,
    status: 'UNKNOWN',
    source: 'Nenhuma conta oficial no Instagram identificada em pesquisa pública.',
    verifiedAt: VERIFICATION_DATE,
  },
  facebook: {
    pageName: 'Restaurante & Bar Chamariz',
    url: 'https://www.facebook.com/people/Restaurante-Bar-Chamariz/61594134847960/',
    status: 'PROVISIONAL',
    source: 'Página de Facebook de referência fornecida no briefing do estabelecimento (não indexada na pesquisa pública web).',
    verifiedAt: VERIFICATION_DATE,
    note: 'Ligação de referência do Facebook associada ao estabelecimento; titularidade sujeita a confirmação final da gerência.',
  },
  externalReferences: [
    {
      label: 'Perfil de Pesquisa Google associado',
      url: 'https://www.google.com/search?kgmid=%2Fg%2F11w_m7tvpv',
      status: 'PROVISIONAL',
      note: 'Perfil de conhecimento associado ao estabelecimento.',
    },
    {
      label: 'Página de Facebook de referência',
      url: 'https://www.facebook.com/people/Restaurante-Bar-Chamariz/61594134847960/',
      status: 'PROVISIONAL',
      note: 'Página de referência utilizada na comunicação editorial.',
    },
    {
      label: 'Antopal InforNews — Vídeo CEO Bernardino Manuel',
      url: 'https://www.facebook.com/AntopalInfornews/videos/bernardino-manuel-bm-h%C3%A9lio-ceo-do-restaurante-chamariz-em-menongue/2123096338550710/',
      status: 'PROVISIONAL',
      note: 'Publicação do portal regional Antopal InforNews (terceiros).',
    },
  ],
  menu: {
    status: 'UNKNOWN',
    noticeTitle: 'Carta oficial em preparação',
    noticeBody:
      'A nossa carta está a ser preparada para lhe apresentar as opções disponíveis no Restaurante & Bar Chamariz. Para informações sobre pratos, bebidas e preços, entre em contacto diretamente com a nossa equipa.',
  },
  photography: {
    isAuthenticEstablishmentMedia: false,
    status: 'UNKNOWN',
    notice:
      'Imagens conceptuais ilustrativas de hospitalidade e gastronomia enquanto aguardamos as fotografias oficiais do espaço.',
  },
  ratings: {
    published: false,
    note: 'Avaliações externas divergentes omitidas até verificação da ficha oficial.',
  },
};
