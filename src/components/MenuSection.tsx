import {useMemo, useState} from 'react';
import {MessageCircle, Phone} from 'lucide-react';
import {BUSINESS_CONFIG, buildWhatsAppUrl} from '../config/business';
import {MENU_CATEGORIES, type MenuCategoryId} from '../data/menuData';
import {SafeImage} from './SafeImage';

export function MenuSection() {
  const [activeCategory, setActiveCategory] = useState<MenuCategoryId>('entradas');

  const currentCategory = useMemo(
    () => MENU_CATEGORIES.find((cat) => cat.id === activeCategory) ?? MENU_CATEGORIES[0],
    [activeCategory],
  );

  const menuInquiryWhatsappUrl = useMemo(
    () =>
      buildWhatsAppUrl(
        `Olá! Gostaria de receber informações sobre a carta e os preços disponíveis no ${BUSINESS_CONFIG.businessName}.`,
      ),
    [],
  );

  return (
    <section id="menu" className="bg-[#131316] py-24 sm:py-32 border-t border-white/10">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Cabeçalho da secção */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.22em] uppercase text-[#C9A96E]">
              Carta Digital
            </p>
            <h2 className="mt-3 font-editorial text-3xl sm:text-4xl lg:text-5xl font-medium leading-[1.12] text-[#F5F0E6] text-balance">
              Cinco secções pensadas para cada momento da refeição.
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-[#C2B9AA]">
            Um espaço para conversar, saborear e relaxar — explore as cinco categorias que estruturam
            a proposta do {BUSINESS_CONFIG.businessName}.
          </p>
        </div>

        {/* Separadores interativos das 5 categorias */}
        <div
          role="tablist"
          aria-label="Categorias da carta digital"
          className="mt-12 flex items-center gap-2 overflow-x-auto border-b border-white/10 pb-px"
        >
          {MENU_CATEGORIES.map((category) => {
            const isSelected = category.id === activeCategory;
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveCategory(category.id)}
                className={`relative min-h-11 px-4 py-3 text-sm font-medium transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A96E] ${
                  isSelected ? 'text-[#C9A96E]' : 'text-[#8E867A] hover:text-[#F5F0E6]'
                }`}
              >
                {category.label}
                {isSelected && (
                  <span
                    aria-hidden="true"
                    className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#C9A96E]"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Painel editorial da categoria selecionada */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className={currentCategory.image ? 'lg:col-span-7 flex' : 'lg:col-span-12 flex'}>
            <div className="w-full border border-white/10 bg-[#0B0B0C] p-8 sm:p-10 flex flex-col justify-between">
              <div>
                <p className="text-xs tracking-[0.18em] uppercase text-[#C9A96E]">
                  {currentCategory.tagline}
                </p>

                <h3 className="mt-3 font-editorial text-3xl sm:text-4xl font-medium text-[#F5F0E6]">
                  {currentCategory.label}
                </h3>

                <p className="mt-4 text-base leading-relaxed text-[#C2B9AA] max-w-2xl">
                  {currentCategory.editorialSummary}
                </p>

                {/* Momentos de consumo em texto limpo com separadores · */}
                <div className="mt-7 pt-6 border-t border-white/10 flex flex-wrap items-center gap-x-3 gap-y-2 text-xs text-[#C2B9AA]">
                  {currentCategory.moments.map((moment, idx) => (
                    <span key={moment} className="inline-flex items-center gap-3">
                      {idx > 0 && (
                        <span aria-hidden="true" className="text-[#C9A96E]">
                          ·
                        </span>
                      )}
                      <span>{moment}</span>
                    </span>
                  ))}
                </div>
              </div>

              {/* Resumo rápido de navegação entre categorias */}
              <div className="mt-10 pt-6 border-t border-white/10 grid grid-cols-2 sm:grid-cols-5 gap-3">
                {MENU_CATEGORIES.map((cat) => {
                  const isActive = cat.id === activeCategory;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setActiveCategory(cat.id)}
                      className={`text-left px-3 py-2.5 border transition-colors text-xs ${
                        isActive
                          ? 'border-[#C9A96E]/70 bg-[#C9A96E]/10 text-[#F5F0E6]'
                          : 'border-white/10 bg-[#131316]/60 text-[#8E867A] hover:text-[#F5F0E6] hover:border-white/25'
                      }`}
                    >
                      <span className="block font-medium truncate">{cat.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {currentCategory.image && (
            <aside className="lg:col-span-5 flex">
              <div className="w-full overflow-hidden border border-white/10 bg-[#0B0B0C] flex flex-col">
                <div className="aspect-[4/3] overflow-hidden">
                  <SafeImage
                    src={currentCategory.image}
                    alt={currentCategory.imageAlt ?? currentCategory.label}
                    className="h-full w-full object-cover object-center transition-transform duration-500 hover:scale-[1.03]"
                  />
                </div>
                <div className="px-6 py-4 border-t border-white/10">
                  <p className="text-xs text-[#8E867A]">
                    Imagem conceptual ilustrativa · {currentCategory.label}
                  </p>
                </div>
              </div>
            </aside>
          )}
        </div>

        {/* Mensagem única elegante de carta em preparação com contacto direto */}
        <div className="mt-8 border border-[#C9A96E]/30 bg-[#0B0B0C] p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#C9A96E]">
              {BUSINESS_CONFIG.menu.noticeTitle}
            </p>
            <p className="mt-2 text-sm sm:text-base leading-relaxed text-[#C2B9AA]">
              {BUSINESS_CONFIG.menu.noticeBody}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={menuInquiryWhatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2 bg-[#C9A96E] px-5 py-2.5 text-xs font-semibold tracking-[0.14em] uppercase text-[#0B0B0C] hover:bg-[#DFC28C] transition-colors whitespace-nowrap shrink-0"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Consultar por WhatsApp</span>
            </a>

            <a
              href={BUSINESS_CONFIG.telephone.telHref}
              className="inline-flex min-h-11 items-center gap-2 border border-white/20 px-5 py-2.5 text-xs font-medium tracking-[0.14em] uppercase text-[#F5F0E6] hover:border-[#C9A96E] hover:text-[#C9A96E] transition-colors whitespace-nowrap shrink-0"
            >
              <Phone className="h-3.5 w-3.5" />
              <span>Ligar</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
