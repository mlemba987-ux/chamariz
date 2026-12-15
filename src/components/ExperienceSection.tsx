import {BUSINESS_CONFIG} from '../config/business';
import {SafeImage} from './SafeImage';

const EXPERIENCE_PILLARS = [
  {
    code: '01',
    title: 'Sabor & Gastronomia',
    description:
      'Uma proposta gastronómica para acompanhar diferentes momentos, dos almoços aos jantares e às refeições partilhadas.',
    image: '/src/assets/images/dish_signature_steak_1797307488446.jpg',
    alt: 'Imagem conceptual ilustrativa de prato de gastronomia',
  },
  {
    code: '02',
    title: 'Conforto & Ambiente',
    description:
      'Um ambiente pensado para proporcionar bem-estar, tranquilidade e momentos agradáveis.',
    image: '/src/assets/images/about_chamariz_dining_1797307486671.jpg',
    alt: 'Imagem conceptual ilustrativa de mesa posta e ambiente acolhedor',
  },
  {
    code: '03',
    title: 'Convívio & Experiência',
    description:
      'O lugar para reunir a família, encontrar os amigos ou desfrutar de um momento especial.',
    image: '/src/assets/images/bar_signature_cocktails_1797307488848.jpg',
    alt: 'Imagem conceptual ilustrativa de serviço de bar e convívio',
  },
];

export function ExperienceSection() {
  return (
    <section id="experiencia" className="bg-[#0B0B0C] py-24 sm:py-32 border-t border-white/10">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.22em] uppercase text-[#C9A96E]">
              A Nossa Experiência
            </p>
            <h2 className="mt-3 font-editorial text-3xl sm:text-4xl lg:text-5xl font-medium leading-[1.12] text-[#F5F0E6] text-balance">
              Um espaço para viver e aproveitar o momento.
            </h2>
          </div>

          <p className="max-w-xl text-sm sm:text-base leading-relaxed text-[#C2B9AA]">
            Se procura um lugar agradável para estar com os amigos, conversar, comer, beber, relaxar
            ou simplesmente aproveitar o momento, o {BUSINESS_CONFIG.businessName} convida-o a
            descobrir uma experiência de gastronomia, conforto e convívio.
          </p>
        </div>

        {/* Três blocos visuais principais */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-7">
          {EXPERIENCE_PILLARS.map((pillar) => (
            <article
              key={pillar.code}
              className="group overflow-hidden border border-white/10 bg-[#131316] flex flex-col"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <SafeImage
                  src={pillar.image}
                  alt={pillar.alt}
                  className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <div className="p-7 flex-1 flex flex-col">
                <span className="font-editorial text-sm tracking-[0.18em] text-[#C9A96E]">
                  {pillar.code}
                </span>
                <h3 className="mt-1.5 font-editorial text-2xl sm:text-[1.7rem] font-medium uppercase tracking-[0.04em] text-[#F5F0E6]">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#C2B9AA]">
                  {pillar.description}
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* Modalidade divulgada: Buffet Assistido */}
        <div className="mt-10 overflow-hidden border border-white/10 bg-[#131316] group">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-7 aspect-[16/9] lg:aspect-auto lg:min-h-[360px] overflow-hidden">
              <SafeImage
                src="/src/assets/images/experience_lounge_terrace_1797307488727.jpg"
                alt="Imagem conceptual ilustrativa de sala de refeições e ambiente noturno"
                className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.02]"
              />
            </div>
            <div className="lg:col-span-5 flex flex-col justify-between p-8 sm:p-10 border-t lg:border-t-0 lg:border-l border-white/10">
              <div>
                <p className="text-xs tracking-[0.18em] uppercase text-[#C9A96E]">
                  Modalidade de Atendimento Divulgada
                </p>
                <h3 className="mt-3 font-editorial text-3xl font-medium text-[#F5F0E6]">
                  {BUSINESS_CONFIG.serviceEvolution.title}
                </h3>
                <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#C2B9AA]">
                  Entre as práticas divulgadas publicamente sobre a evolução do restaurante,
                  destaca-se a adoção do formato de buffet assistido — em que uma equipa dedicada
                  serve os convidados diretamente — privilegiando higiene, atenção e cuidado à mesa.
                </p>
                <p className="mt-3 text-xs leading-relaxed text-[#8E867A]">
                  Modalidade divulgada publicamente; a disponibilidade atual deste formato deve ser
                  confirmada junto da equipa do restaurante.
                </p>
              </div>
              <div className="mt-8 pt-6 border-t border-white/10 flex flex-col gap-2">
                <p className="text-sm font-editorial italic text-[#DFC28C]">
                  A sua próxima experiência começa no Chamariz.
                </p>
                <a
                  href="#reservas"
                  className="inline-flex items-center text-xs font-semibold tracking-[0.16em] uppercase text-[#C9A96E] hover:text-[#DFC28C] transition-colors"
                >
                  Confirmar disponibilidade para a sua visita →
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
