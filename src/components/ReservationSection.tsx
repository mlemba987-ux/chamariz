import {useMemo, useState, type FormEvent} from 'react';
import {AlertCircle, Check, Copy, ExternalLink, MessageCircle, Phone} from 'lucide-react';
import {BUSINESS_CONFIG, buildWhatsAppUrl} from '../config/business';

interface ReservationFormState {
  name: string;
  phone: string;
  date: string;
  time: string;
  guests: string;
  notes: string;
}

const TIME_SLOTS = [
  '12:30',
  '13:30',
  '14:30',
  '19:00',
  '19:30',
  '20:00',
  '20:30',
  '21:00',
  '21:30',
  '22:00',
];

function getTodayIso(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function ReservationSection() {
  const minDate = useMemo(() => getTodayIso(), []);

  const [form, setForm] = useState<ReservationFormState>({
    name: '',
    phone: '',
    date: minDate,
    time: '20:00',
    guests: '2',
    notes: '',
  });

  const [errors, setErrors] = useState<Partial<Record<keyof ReservationFormState, string>>>({});
  const [preparedMessage, setPreparedMessage] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const whatsappUrl = useMemo(() => {
    if (!preparedMessage) return null;
    return buildWhatsAppUrl(preparedMessage);
  }, [preparedMessage]);

  const directInquiryWhatsappUrl = useMemo(
    () => buildWhatsAppUrl(BUSINESS_CONFIG.whatsapp.defaultMessage),
    [],
  );

  const validate = (): boolean => {
    const nextErrors: Partial<Record<keyof ReservationFormState, string>> = {};

    if (!form.name.trim() || form.name.trim().length < 2) {
      nextErrors.name = 'Indique o seu nome completo.';
    }

    const digits = form.phone.replace(/\D/g, '');
    if (digits.length < 7) {
      nextErrors.phone = 'Indique um número de telefone válido para contacto.';
    }

    if (!form.date) {
      nextErrors.date = 'Selecione a data pretendida.';
    }

    if (!form.time) {
      nextErrors.time = 'Selecione a hora pretendida.';
    }

    const guestCount = Number(form.guests);
    if (!Number.isFinite(guestCount) || guestCount < 1) {
      nextErrors.guests = 'Indique o número de pessoas.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const formattedDate = form.date.split('-').reverse().join('/');
    const guestsLabel =
      form.guests === '12+'
        ? 'Mais de 10 pessoas'
        : `${form.guests} ${form.guests === '1' ? 'pessoa' : 'pessoas'}`;

    const lines = [
      `Olá! Gostaria de fazer um pedido de reserva no ${BUSINESS_CONFIG.businessName}. Seguem os meus dados:`,
      '',
      `• Nome: ${form.name.trim()}`,
      `• Número de contacto: ${form.phone.trim()}`,
      `• Data: ${formattedDate}`,
      `• Hora: ${form.time}`,
      `• Número de pessoas: ${guestsLabel}`,
    ];

    if (form.notes.trim()) {
      lines.push(`• Observações: ${form.notes.trim()}`);
    }

    lines.push('', 'Aguardo a confirmação da disponibilidade por parte do restaurante.');

    setPreparedMessage(lines.join('\n'));
    setCopied(false);
  };

  const handleCopy = async () => {
    if (!preparedMessage) return;
    try {
      await navigator.clipboard.writeText(preparedMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="reservas" className="bg-[#0B0B0C] py-24 sm:py-32 border-t border-white/10">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Coluna informativa */}
          <div className="lg:col-span-5">
            <p className="text-xs font-medium tracking-[0.22em] uppercase text-[#C9A96E]">
              Reservas
            </p>
            <h2 className="mt-3 font-editorial text-3xl sm:text-4xl lg:text-5xl font-medium leading-[1.12] text-[#F5F0E6] text-balance">
              Reserve a sua mesa com atendimento direto.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[#C2B9AA]">
              Crie momentos inesquecíveis connosco. Preencha os seus dados para gerar
              automaticamente o pedido de reserva via WhatsApp, pronto a enviar à equipa do{' '}
              {BUSINESS_CONFIG.businessName}.
            </p>

            <div className="mt-8 border-t border-white/10 pt-8 space-y-6 text-sm text-[#C2B9AA]">
              <div>
                <p className="text-xs tracking-[0.16em] uppercase text-[#C9A96E]">
                  Confirmação da mesa
                </p>
                <p className="mt-1.5 leading-relaxed text-[#8E867A]">
                  O envio do pedido não garante reserva automática. A disponibilidade é confirmada
                  diretamente mediante resposta do restaurante.
                </p>
              </div>

              <div>
                <p className="text-xs tracking-[0.16em] uppercase text-[#C9A96E]">
                  Atendimento direto
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#8E867A]">
                  {BUSINESS_CONFIG.whatsapp.note}
                </p>

                <div className="mt-4 flex flex-wrap gap-3">
                  <a
                    href={directInquiryWhatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center gap-2 border border-[#C9A96E]/60 px-4 py-2 text-xs font-medium tracking-[0.12em] uppercase text-[#C9A96E] hover:bg-[#C9A96E] hover:text-[#0B0B0C] transition-colors whitespace-nowrap shrink-0"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    <span>WhatsApp Direto</span>
                  </a>

                  <a
                    href={BUSINESS_CONFIG.telephone.telHref}
                    className="inline-flex min-h-11 items-center gap-2 border border-white/20 px-4 py-2 text-xs font-medium tracking-[0.12em] uppercase text-[#F5F0E6] hover:border-[#C9A96E] hover:text-[#C9A96E] transition-colors whitespace-nowrap shrink-0"
                  >
                    <Phone className="h-3.5 w-3.5" />
                    <span>Ligar ({BUSINESS_CONFIG.telephone.display})</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Coluna do formulário e resumo WhatsApp */}
          <div className="lg:col-span-7">
            <div className="border border-white/10 bg-[#131316] p-6 sm:p-10">
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="res-name"
                      className="block text-xs font-medium tracking-[0.14em] uppercase text-[#C2B9AA] mb-2"
                    >
                      Nome completo
                    </label>
                    <input
                      id="res-name"
                      type="text"
                      autoComplete="name"
                      value={form.name}
                      onChange={(e) => {
                        setForm((prev) => ({...prev, name: e.target.value}));
                        if (errors.name) setErrors((prev) => ({...prev, name: undefined}));
                      }}
                      placeholder="Indique o seu nome completo"
                      className="w-full min-h-11 border border-white/15 bg-[#0B0B0C] px-4 py-2.5 text-sm text-[#F5F0E6] placeholder:text-[#8E867A]/60 focus:border-[#C9A96E] focus:outline-none"
                    />
                    {errors.name && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs text-amber-300">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                        <span>{errors.name}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="res-phone"
                      className="block text-xs font-medium tracking-[0.14em] uppercase text-[#C2B9AA] mb-2"
                    >
                      Telefone / WhatsApp
                    </label>
                    <input
                      id="res-phone"
                      type="tel"
                      autoComplete="tel"
                      value={form.phone}
                      onChange={(e) => {
                        setForm((prev) => ({...prev, phone: e.target.value}));
                        if (errors.phone) setErrors((prev) => ({...prev, phone: undefined}));
                      }}
                      placeholder="Indique o seu número de contacto"
                      className="w-full min-h-11 border border-white/15 bg-[#0B0B0C] px-4 py-2.5 text-sm text-[#F5F0E6] placeholder:text-[#8E867A]/60 focus:border-[#C9A96E] focus:outline-none tabular-nums"
                    />
                    {errors.phone && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs text-amber-300">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                        <span>{errors.phone}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                  <div>
                    <label
                      htmlFor="res-date"
                      className="block text-xs font-medium tracking-[0.14em] uppercase text-[#C2B9AA] mb-2"
                    >
                      Data pretendida
                    </label>
                    <input
                      id="res-date"
                      type="date"
                      min={minDate}
                      value={form.date}
                      onChange={(e) => {
                        setForm((prev) => ({...prev, date: e.target.value}));
                        if (errors.date) setErrors((prev) => ({...prev, date: undefined}));
                      }}
                      className="w-full min-h-11 border border-white/15 bg-[#0B0B0C] px-4 py-2.5 text-sm text-[#F5F0E6] focus:border-[#C9A96E] focus:outline-none tabular-nums"
                    />
                    {errors.date && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs text-amber-300">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                        <span>{errors.date}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="res-time"
                      className="block text-xs font-medium tracking-[0.14em] uppercase text-[#C2B9AA] mb-2"
                    >
                      Hora pretendida
                    </label>
                    <select
                      id="res-time"
                      value={form.time}
                      onChange={(e) => setForm((prev) => ({...prev, time: e.target.value}))}
                      className="w-full min-h-11 border border-white/15 bg-[#0B0B0C] px-4 py-2.5 text-sm text-[#F5F0E6] focus:border-[#C9A96E] focus:outline-none tabular-nums"
                    >
                      {TIME_SLOTS.map((slot) => (
                        <option key={slot} value={slot}>
                          {slot}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="res-guests"
                      className="block text-xs font-medium tracking-[0.14em] uppercase text-[#C2B9AA] mb-2"
                    >
                      Número de pessoas
                    </label>
                    <select
                      id="res-guests"
                      value={form.guests}
                      onChange={(e) => setForm((prev) => ({...prev, guests: e.target.value}))}
                      className="w-full min-h-11 border border-white/15 bg-[#0B0B0C] px-4 py-2.5 text-sm text-[#F5F0E6] focus:border-[#C9A96E] focus:outline-none tabular-nums"
                    >
                      {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => (
                        <option key={num} value={String(num)}>
                          {num} {num === 1 ? 'pessoa' : 'pessoas'}
                        </option>
                      ))}
                      <option value="12+">Mais de 10 pessoas</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="res-notes"
                    className="block text-xs font-medium tracking-[0.14em] uppercase text-[#C2B9AA] mb-2"
                  >
                    Observações adicionais
                  </label>
                  <textarea
                    id="res-notes"
                    rows={3}
                    value={form.notes}
                    onChange={(e) => setForm((prev) => ({...prev, notes: e.target.value}))}
                    placeholder="Preferência de zona, restrições alimentares ou ocasião especial..."
                    className="w-full border border-white/15 bg-[#0B0B0C] px-4 py-3 text-sm text-[#F5F0E6] placeholder:text-[#8E867A]/60 focus:border-[#C9A96E] focus:outline-none resize-y"
                  />
                </div>

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <p className="text-xs text-[#8E867A]">
                    Sujeito a confirmação de disponibilidade pelo restaurante.
                  </p>
                  <button
                    type="submit"
                    className="inline-flex min-h-12 items-center justify-center gap-2.5 bg-[#C9A96E] px-7 py-3 text-xs font-semibold tracking-[0.16em] uppercase text-[#0B0B0C] hover:bg-[#DFC28C] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5F0E6]"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>Preparar Pedido de Reserva</span>
                  </button>
                </div>
              </form>

              {/* Painel de mensagem WhatsApp preparada */}
              {preparedMessage && (
                <div
                  aria-live="polite"
                  className="mt-8 border border-[#C9A96E]/40 bg-[#0B0B0C] p-6 space-y-5"
                >
                  <div>
                    <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#C9A96E]">
                      Pedido de reserva pronto para envio
                    </p>
                    <p className="mt-1 text-xs text-[#C2B9AA]">
                      A mesa não fica confirmada automaticamente; aguarde a resposta da equipa do{' '}
                      {BUSINESS_CONFIG.businessName}.
                    </p>
                  </div>

                  <pre className="whitespace-pre-wrap font-sans text-sm leading-relaxed text-[#F5F0E6] bg-[#131316] border border-white/10 p-4">
                    {preparedMessage}
                  </pre>

                  <div className="border-t border-white/10 pt-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    {whatsappUrl && (
                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-11 items-center justify-center gap-2 bg-[#C9A96E] px-6 py-2.5 text-xs font-semibold tracking-[0.14em] uppercase text-[#0B0B0C] hover:bg-[#DFC28C] transition-colors whitespace-nowrap shrink-0"
                      >
                        <span>Enviar por WhatsApp ({BUSINESS_CONFIG.whatsapp.display})</span>
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    )}

                    <button
                      type="button"
                      onClick={handleCopy}
                      className="inline-flex min-h-11 items-center justify-center gap-2 border border-[#C9A96E]/60 px-5 py-2.5 text-xs font-medium tracking-[0.14em] uppercase text-[#C9A96E] hover:bg-[#C9A96E]/10 transition-colors whitespace-nowrap shrink-0"
                    >
                      {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                      <span>{copied ? 'Mensagem copiada' : 'Copiar mensagem'}</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
