import {ArrowRight} from 'lucide-react';
import {BUSINESS_CONFIG} from '../config/business';
import {SafeImage} from './SafeImage';

export function HeroSection() {
  return (
    <section
      id="inicio"
      className="relative min-h-screen flex items-end pb-14 pt-28 sm:pb-20 lg:items-center lg:py-28 overflow-hidden bg-[#0B0B0C]"
    >
      {/* Fotografia editorial ilustrativa de hospitalidade */}
      <div className="absolute inset-0">
        <SafeImage
          src="/src/assets/images/hero_chamariz_interior_1797307487473.jpg"
          alt="Imagem conceptual ilustrativa de sala de restaurante e bar contemporâneo à noite"
          loading="eager"
          className="h-full w-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#0B0B0C] via-[#0B0B0C]/68 to-[#0B0B0C]/45"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0B0B0C]/92 via-[#0B0B0C]/60 to-transparent"
        />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8">
        <div className="max-w-3xl">
          <p className="text-xs sm:text-sm font-medium tracking-[0.22em] uppercase text-[#C9A96E] mb-4">
            {BUSINESS_CONFIG.businessName} · {BUSINESS_CONFIG.address.streetAddress},{' '}
            {BUSINESS_CONFIG.address.city}
          </p>

          <h1 className="font-editorial text-[clamp(2.35rem,4.7vw,4.15rem)] font-medium leading-[1.06] tracking-[-0.01em] text-[#F5F0E6] text-balance">
            {BUSINESS_CONFIG.shortName} — {BUSINESS_CONFIG.motto.value}.
          </h1>

          <p className="mt-4 font-editorial italic text-xl sm:text-2xl text-[#DFC28C] max-w-2xl">
            Muito mais do que uma refeição: uma experiência para todos os sentidos.
          </p>

          <p className="mt-5 max-w-2xl text-base sm:text-lg leading-relaxed text-[#C2B9AA]">
            Descubra um espaço onde o sabor, a qualidade, o conforto e a experiência se encontram.
            Desfrute da gastronomia, relaxe num ambiente acolhedor e partilhe momentos especiais com
            a família, os amigos ou alguém especial.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#menu"
              className="inline-flex min-h-12 items-center gap-3 bg-[#C9A96E] px-7 py-3.5 text-xs sm:text-sm font-semibold tracking-[0.14em] uppercase text-[#0B0B0C] hover:bg-[#DFC28C] transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5F0E6]"
            >
              <span>Explorar a Carta</span>
              <ArrowRight className="h-4 w-4" />
            </a>

            <a
              href="#reservas"
              className="inline-flex min-h-12 items-center gap-3 border border-white/25 bg-[#0B0B0C]/60 backdrop-blur-sm px-7 py-3.5 text-xs sm:text-sm font-medium tracking-[0.14em] uppercase text-[#F5F0E6] hover:border-[#C9A96E] hover:text-[#C9A96E] transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A96E]"
            >
              <span>Reservar Mesa</span>
            </a>
          </div>
        </div>

        <div className="mt-14 pt-6 border-t border-white/15 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-xs text-[#C2B9AA]">
          <div className="flex flex-wrap items-center gap-x-3.5 gap-y-1 tracking-[0.14em] uppercase text-[#DFC28C]">
            {BUSINESS_CONFIG.brandPillars.map((pillar, index) => (
              <span key={pillar} className="inline-flex items-center gap-3.5">
                {index > 0 && (
                  <span aria-hidden="true" className="text-[#8E867A]">
                    ·
                  </span>
                )}
                <span>{pillar}</span>
              </span>
            ))}
          </div>

          <p className="text-[#C2B9AA]">
            Venha descobrir o sabor de bons momentos · {BUSINESS_CONFIG.address.streetAddress},{' '}
            {BUSINESS_CONFIG.address.city}, {BUSINESS_CONFIG.address.country}
          </p>
        </div>
      </div>
    </section>
  );
}
