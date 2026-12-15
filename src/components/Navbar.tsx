import {useEffect, useState} from 'react';
import {Menu, X} from 'lucide-react';
import {BUSINESS_CONFIG} from '../config/business';

const NAV_LINKS = [
  {href: '#sobre', label: 'Sobre'},
  {href: '#menu', label: 'Menu'},
  {href: '#experiencia', label: 'Experiência'},
  {href: '#galeria', label: 'Galeria'},
  {href: '#localizacao', label: 'Localização'},
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, {passive: true});
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileMenuOpen]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-200 ${
        scrolled
          ? 'bg-[#0B0B0C]/92 backdrop-blur-md border-b border-white/10'
          : 'bg-gradient-to-b from-[#0B0B0C]/85 via-[#0B0B0C]/45 to-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 md:h-20 max-w-7xl items-center justify-between gap-8 px-5 sm:px-8">
        {/* Zona 1: Wordmark em linha única */}
        <a
          href="#inicio"
          className="font-editorial text-2xl sm:text-[1.75rem] font-semibold tracking-[0.18em] text-[#F5F0E6] hover:text-[#C9A96E] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A96E]"
        >
          {BUSINESS_CONFIG.shortName}
        </a>

        {/* Zona 2: Ligações de navegação concisas em linha única */}
        <nav
          aria-label="Navegação principal"
          className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#C2B9AA]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 hover:text-[#F5F0E6] transition-colors whitespace-nowrap shrink-0 after:absolute after:bottom-0 after:left-0 after:h-px after:w-0 after:bg-[#C9A96E] after:transition-all after:duration-200 hover:after:w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A96E]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zona 3: Ação primária única + controlo de gaveta móvel */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#reservas"
            className="hidden sm:inline-flex items-center justify-center border border-[#C9A96E]/70 bg-[#C9A96E]/10 px-5 py-2.5 text-xs font-medium tracking-[0.14em] uppercase text-[#F5F0E6] hover:bg-[#C9A96E] hover:text-[#0B0B0C] transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A96E]"
          >
            Reservar Mesa
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação'}
            className="lg:hidden inline-flex h-11 w-11 items-center justify-center border border-white/15 bg-[#131316]/80 text-[#F5F0E6] hover:border-[#C9A96E]/60 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A96E]"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Menu móvel */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-white/10 bg-[#0B0B0C]/98 backdrop-blur-lg px-6 py-6">
          <nav aria-label="Navegação móvel" className="flex flex-col space-y-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="flex min-h-11 items-center border-b border-white/5 text-base font-medium text-[#C2B9AA] hover:text-[#F5F0E6] transition-colors"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-4">
              <a
                href="#reservas"
                onClick={() => setMobileMenuOpen(false)}
                className="flex min-h-11 w-full items-center justify-center bg-[#C9A96E] px-5 py-3 text-xs font-semibold tracking-[0.16em] uppercase text-[#0B0B0C] hover:bg-[#DFC28C] transition-colors"
              >
                Reservar Mesa
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
