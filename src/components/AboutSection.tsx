import {BUSINESS_CONFIG} from '../config/business';
import {SafeImage} from './SafeImage';

const STORY_MILESTONES = [
  {
    value: String(BUSINESS_CONFIG.foundedYear.value),
    label: 'Ano de fundação',
    detail: `Início do projeto em ${BUSINESS_CONFIG.address.city}, na ${BUSINESS_CONFIG.address.streetAddress}.`,
  },
  {
    value: BUSINESS_CONFIG.address.city,
    label: 'A nossa origem',
    detail: `Presença ligada à vida local da província do ${BUSINESS_CONFIG.address.province}.`,
  },
  {
    value: `${BUSINESS_CONFIG.leadership.name} (${BUSINESS_CONFIG.leadership.alias})`,
    label: 'Liderança publicamente identificada',
    detail: `${BUSINESS_CONFIG.leadership.role} associado ao restaurante em referências públicas locais.`,
  },
];

export function AboutSection() {
  return (
    <section id="sobre" className="bg-[#0B0B0C] py-24 sm:py-32 border-t border-white/10">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          {/* Coluna visual */}
          <div className="lg:col-span-5 flex flex-col">
            <div className="relative flex-1 min-h-[400px] sm:min-h-[500px] overflow-hidden border border-white/10 bg-[#131316]">
              <SafeImage
                src="/src/assets/images/about_chamariz_dining_1797307486671.jpg"
                alt="Imagem conceptual ilustrativa de mesa posta à luz de velas"
                className="h-full w-full object-cover object-center transition-transform duration-500 hover:scale-[1.02]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0B0C]/88 via-transparent to-transparent"
              />
              <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
                <p className="text-xs tracking-[0.18em] uppercase text-[#C9A96E]">
                  {BUSINESS_CONFIG.communicationConcept.value}
                </p>
                <p className="mt-1.5 font-editorial text-2xl text-[#F5F0E6]">
                  “{BUSINESS_CONFIG.institutionalConcept.value}”
                </p>
                <p className="mt-1 text-[11px] text-[#8E867A]">
                  Imagem conceptual ilustrativa.
                </p>
              </div>
            </div>
          </div>

          {/* Coluna narrativa */}
          <div className="lg:col-span-7 flex flex-col justify-between py-1">
            <div>
              <p className="text-xs font-medium tracking-[0.22em] uppercase text-[#C9A96E]">
                Sobre Nós
              </p>

              <h2 className="mt-4 font-editorial text-3xl sm:text-4xl lg:text-5xl font-medium leading-[1.12] text-[#F5F0E6] text-balance">
                Um lugar onde os bons momentos ganham sabor.
              </h2>

              <div className="mt-7 space-y-5 text-base sm:text-[17px] leading-relaxed text-[#C2B9AA] max-w-2xl">
                <p>
                  Fundado em {BUSINESS_CONFIG.foundedYear.value}, na cidade de{' '}
                  {BUSINESS_CONFIG.address.city}, o{' '}
                  <strong className="font-medium text-[#F5F0E6]">
                    {BUSINESS_CONFIG.businessName}
                  </strong>{' '}
                  nasceu com uma proposta que vai além da gastronomia: proporcionar experiências de
                  sabor, conforto e hospitalidade.
                </p>
                <p>
                  Sob a liderança publicamente associada a{' '}
                  <strong className="font-medium text-[#F5F0E6]">
                    {BUSINESS_CONFIG.leadership.name} ({BUSINESS_CONFIG.leadership.alias})
                  </strong>
                  , o Chamariz procura reunir pessoas e transformar cada visita numa oportunidade de
                  criar memórias especiais.
                </p>
                <p>
                  Com o lema{' '}
                  <em className="font-editorial text-xl text-[#DFC28C]">
                    “{BUSINESS_CONFIG.motto.value}”
                  </em>{' '}
                  e o propósito de{' '}
                  <span className="text-[#F5F0E6]">
                    “{BUSINESS_CONFIG.institutionalConcept.value}”
                  </span>
                  , o restaurante constrói a sua identidade em torno da qualidade, do acolhimento e
                  do prazer de estar à mesa.
                </p>
                <p className="text-sm leading-relaxed text-[#C9A96E] font-medium">
                  Reúna quem mais gosta à volta da mesa.
                </p>
              </div>
            </div>

            {/* Marcos visuais documentados */}
            <div className="mt-12 pt-10 border-t border-white/10 grid grid-cols-1 sm:grid-cols-3 gap-8">
              {STORY_MILESTONES.map((item) => (
                <div key={item.label}>
                  <p className="font-editorial text-2xl sm:text-[1.65rem] leading-tight text-[#C9A96E] tabular-nums">
                    {item.value}
                  </p>
                  <h3 className="mt-2 text-xs font-medium tracking-[0.14em] uppercase text-[#F5F0E6]">
                    {item.label}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#8E867A]">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
