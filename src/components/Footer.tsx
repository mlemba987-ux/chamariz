import {ExternalLink, Facebook} from 'lucide-react';
import {BUSINESS_CONFIG, buildWhatsAppUrl} from '../config/business';

const FOOTER_LINKS = [
  {href: '#sobre', label: 'Sobre Nós'},
  {href: '#menu', label: 'Carta Digital'},
  {href: '#experiencia', label: 'Experiência'},
  {href: '#galeria', label: 'Galeria'},
  {href: '#reservas', label: 'Reservas'},
  {href: '#localizacao', label: 'Localização'},
];

export function Footer() {
  const year = new Date().getFullYear();
  const whatsappHref = buildWhatsAppUrl(BUSINESS_CONFIG.whatsapp.defaultMessage);

  return (
    <footer className="bg-[#0B0B0C] border-t border-white/10 py-14 sm:py-16">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-white/10">
          <div className="md:col-span-5">
            <a
              href="#inicio"
              className="font-editorial text-2xl font-semibold tracking-[0.18em] text-[#F5F0E6] hover:text-[#C9A96E] transition-colors"
            >
              {BUSINESS_CONFIG.shortName}
            </a>
            <p className="mt-2 font-editorial italic text-lg text-[#C9A96E]">
              “{BUSINESS_CONFIG.motto.value}.”
            </p>
            <p className="mt-2 max-w-sm text-xs leading-relaxed text-[#8E867A]">
              {BUSINESS_CONFIG.businessName} · “{BUSINESS_CONFIG.institutionalConcept.value}”
            </p>
            <p className="mt-3 text-[11px] uppercase tracking-[0.16em] text-[#C2B9AA]">
              {BUSINESS_CONFIG.brandPillars.join(' · ')}
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#C9A96E]">
              Navegação
            </p>
            <ul className="mt-4 grid grid-cols-2 md:grid-cols-1 gap-x-6 gap-y-2.5 text-sm text-[#C2B9AA]">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="hover:text-[#F5F0E6] transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#C9A96E]">
              Contacto &amp; Redes
            </p>
            <div className="mt-4 space-y-2.5 text-sm text-[#C2B9AA]">
              <p>{BUSINESS_CONFIG.address.displayLabel}</p>
              <p>
                <a
                  href={BUSINESS_CONFIG.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#C9A96E] transition-colors underline decoration-[#C9A96E]/40 underline-offset-4"
                >
                  Google Maps · Plus Code {BUSINESS_CONFIG.plusCode.code}
                </a>
              </p>

              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 pt-1">
                <a
                  href={BUSINESS_CONFIG.telephone.telHref}
                  className="text-[#F5F0E6] hover:text-[#C9A96E] transition-colors tabular-nums"
                >
                  {BUSINESS_CONFIG.telephone.display}
                </a>
                <span aria-hidden="true" className="text-[#8E867A]">
                  ·
                </span>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#C9A96E] hover:text-[#DFC28C] transition-colors"
                >
                  WhatsApp
                </a>
              </div>

              {BUSINESS_CONFIG.telephone.status === 'PROVISIONAL' && (
                <p className="text-[11px] text-[#8E867A]">
                  Contacto fornecido — sujeito a confirmação oficial da gerência.
                </p>
              )}

              {(BUSINESS_CONFIG.facebook.url || BUSINESS_CONFIG.instagram.url) && (
                <div className="pt-2 flex flex-wrap gap-3">
                  {BUSINESS_CONFIG.facebook.url && (
                    <a
                      href={BUSINESS_CONFIG.facebook.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-10 items-center gap-2 border border-white/15 bg-[#131316] px-4 py-2 text-xs font-medium tracking-[0.12em] uppercase text-[#F5F0E6] hover:border-[#C9A96E] hover:text-[#C9A96E] transition-colors whitespace-nowrap"
                    >
                      <Facebook className="h-3.5 w-3.5 text-[#C9A96E]" />
                      <span>Facebook</span>
                      <ExternalLink className="h-3 w-3 opacity-75" />
                    </a>
                  )}
                  {BUSINESS_CONFIG.instagram.url && (
                    <a
                      href={BUSINESS_CONFIG.instagram.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-10 items-center gap-2 border border-white/15 bg-[#131316] px-4 py-2 text-xs font-medium tracking-[0.12em] uppercase text-[#F5F0E6] hover:border-[#C9A96E] hover:text-[#C9A96E] transition-colors whitespace-nowrap"
                    >
                      <span>Instagram</span>
                      <ExternalLink className="h-3 w-3 opacity-75" />
                    </a>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 text-xs text-[#8E867A]">
          <p>
            © {year} {BUSINESS_CONFIG.businessName}. Todos os direitos reservados.
          </p>
          <p>
            {BUSINESS_CONFIG.address.city} · {BUSINESS_CONFIG.address.province} ·{' '}
            {BUSINESS_CONFIG.address.country}
          </p>
        </div>
      </div>
    </footer>
  );
}
