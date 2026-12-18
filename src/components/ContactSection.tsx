import { FormEvent, useEffect, useState } from 'react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Coffee,
  Copy,
  ExternalLink,
  MapPin,
  MessageCircle,
  RotateCcw,
} from 'lucide-react';
import { PainOption } from '../data/consultingData';

interface ContactSectionProps {
  preselectedPain: PainOption;
  preselectedModalityTitle: string;
}

const PAIN_OPTIONS: PainOption[] = [
  'Márgenes bajos',
  'Procesos lentos',
  'Desorden operativo',
  'Otro',
];

interface SubmittedLead {
  nombre: string;
  empresa: string;
  ciudad: string;
  contacto: string;
  dolor: PainOption;
  modalidad: string;
  detalle: string;
  submittedAt: string;
}

const STORAGE_KEY = 'amplificar_last_lead_v1';
const WHATSAPP_NUMBER = '543756415808';

function buildSummaryText(lead: Omit<SubmittedLead, 'submittedAt'>): string {
  return [
    'Hola! Quiero solicitar un Café Estratégico en Amplific.AR.',
    '',
    `• Nombre: ${lead.nombre}`,
    `• Empresa / Rubro: ${lead.empresa}`,
    `• Ubicación: ${lead.ciudad}`,
    `• Contacto: ${lead.contacto}`,
    `• Principal dolor actual: ${lead.dolor}`,
    `• Modalidad de interés: ${lead.modalidad}`,
    lead.detalle ? `• Contexto: ${lead.detalle}` : '',
  ]
    .filter(Boolean)
    .join('\n');
}

function buildWhatsAppUrl(lead: Omit<SubmittedLead, 'submittedAt'>): string {
  const message = encodeURIComponent(buildSummaryText(lead));
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`;
}

export default function ContactSection({
  preselectedPain,
  preselectedModalityTitle,
}: ContactSectionProps) {
  const [nombre, setNombre] = useState('');
  const [empresa, setEmpresa] = useState('');
  const [ciudad, setCiudad] = useState('');
  const [contacto, setContacto] = useState('');
  const [dolor, setDolor] = useState<PainOption>(preselectedPain);
  const [modalidad, setModalidad] = useState<string>(
    preselectedModalityTitle || 'Café Estratégico Inicial (30 min)'
  );
  const [detalle, setDetalle] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submittedLead, setSubmittedLead] = useState<SubmittedLead | null>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? (JSON.parse(raw) as SubmittedLead) : null;
    } catch {
      return null;
    }
  });
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setDolor(preselectedPain);
  }, [preselectedPain]);

  useEffect(() => {
    if (preselectedModalityTitle) {
      setModalidad(preselectedModalityTitle);
    }
  }, [preselectedModalityTitle]);

  const validateContact = (value: string): boolean => {
    const trimmed = value.trim();
    const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);
    const digits = trimmed.replace(/\D/g, '');
    const isPhone = digits.length >= 8;
    return isEmail || isPhone;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (nombre.trim().length < 2) {
      setErrorMsg('Por favor ingresá tu nombre y apellido.');
      return;
    }
    if (empresa.trim().length < 2) {
      setErrorMsg('Indicá el nombre de tu empresa o rubro para contextualizar la charla.');
      return;
    }
    if (!validateContact(contacto)) {
      setErrorMsg('Ingresá un correo electrónico o número de WhatsApp válido para responderte.');
      return;
    }

    const payload: SubmittedLead = {
      nombre: nombre.trim(),
      empresa: empresa.trim(),
      ciudad: ciudad.trim() || 'NEA',
      contacto: contacto.trim(),
      dolor,
      modalidad,
      detalle: detalle.trim(),
      submittedAt: new Date().toLocaleDateString('es-AR', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      }),
    };

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage quota errors
    }

    setSubmittedLead(payload);

    const waUrl = buildWhatsAppUrl(payload);
    const link = document.createElement('a');
    link.href = waUrl;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleReset = () => {
    setSubmittedLead(null);
    setErrorMsg(null);
    setCopied(false);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  };

  const handleCopySummary = async () => {
    if (!submittedLead) return;
    const summaryText = buildSummaryText(submittedLead);

    try {
      await navigator.clipboard.writeText(summaryText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="contacto" className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left Column: Invitation & Expectations */}
          <div className="lg:col-span-5">
            <p className="text-sm font-semibold text-[#0E7C7B]">
              El Café Estratégico
            </p>
            <h2 className="font-display mt-2 text-3xl font-extrabold tracking-tight text-[#0F1E36] sm:text-4xl text-balance">
              Hablemos sin compromiso.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Charlémoslo como un café de negocios: contame qué te preocupa hoy y veamos por dónde se está escapando el margen en tu empresa.
            </p>

            <div className="mt-8 space-y-5 border-t border-slate-200 pt-6">
              <div className="flex items-start gap-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-[#F8FAFC] text-[#0F1E36]">
                  <Coffee className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-display text-sm font-bold text-[#0F1E36]">
                    30 minutos directos al punto
                  </h3>
                  <p className="mt-1 text-sm text-slate-600">
                    Sin presentaciones comerciales interminables. Analizamos tu escenario actual y definimos si hay espacio concreto de mejora.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-[#F8FAFC] text-[#0F1E36]">
                  <MapPin className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-display text-sm font-bold text-[#0F1E36]">
                    Presencial en Posadas / NEA o por Meet
                  </h3>
                  <p className="mt-1 text-sm text-slate-600">
                    Podemos coordinar un encuentro presencial en Misiones y región NEA o una videollamada ágil con tu directorio.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Lead Form or Confirmation Card */}
          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-[#F8FAFC] shadow-sm">
              <div className="crecer-gradient h-1.5 w-full" />

              {!submittedLead ? (
                <form onSubmit={handleSubmit} noValidate className="p-6 sm:p-8">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="lead-nombre"
                        className="block text-xs font-semibold text-[#0F1E36]"
                      >
                        Nombre y apellido
                      </label>
                      <input
                        id="lead-nombre"
                        type="text"
                        required
                        value={nombre}
                        onChange={(e) => setNombre(e.target.value)}
                        placeholder="Ej. Martín Gómez"
                        className="mt-1.5 block min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0F1E36] placeholder:text-slate-400 focus:border-[#0891B2] focus:outline-none focus:ring-2 focus:ring-[#0891B2]/20"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="lead-empresa"
                        className="block text-xs font-semibold text-[#0F1E36]"
                      >
                        Empresa / Rubro
                      </label>
                      <input
                        id="lead-empresa"
                        type="text"
                        required
                        value={empresa}
                        onChange={(e) => setEmpresa(e.target.value)}
                        placeholder="Ej. Distribuidora Norte · Logística"
                        className="mt-1.5 block min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0F1E36] placeholder:text-slate-400 focus:border-[#0891B2] focus:outline-none focus:ring-2 focus:ring-[#0891B2]/20"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="lead-contacto"
                        className="block text-xs font-semibold text-[#0F1E36]"
                      >
                        WhatsApp o correo electrónico
                      </label>
                      <input
                        id="lead-contacto"
                        type="text"
                        required
                        value={contacto}
                        onChange={(e) => setContacto(e.target.value)}
                        placeholder="Ej. +54 376 412-3456 o nombre@empresa.com"
                        className="mt-1.5 block min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0F1E36] placeholder:text-slate-400 focus:border-[#0891B2] focus:outline-none focus:ring-2 focus:ring-[#0891B2]/20"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="lead-ciudad"
                        className="block text-xs font-semibold text-[#0F1E36]"
                      >
                        Ciudad / Provincia
                      </label>
                      <input
                        id="lead-ciudad"
                        type="text"
                        value={ciudad}
                        onChange={(e) => setCiudad(e.target.value)}
                        placeholder="Ej. Posadas, Misiones"
                        className="mt-1.5 block min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0F1E36] placeholder:text-slate-400 focus:border-[#0891B2] focus:outline-none focus:ring-2 focus:ring-[#0891B2]/20"
                      />
                    </div>
                  </div>

                  {/* Principal dolor actual */}
                  <div className="mt-5">
                    <label
                      htmlFor="lead-dolor"
                      className="block text-xs font-semibold text-[#0F1E36]"
                    >
                      Principal dolor actual
                    </label>
                    <div
                      id="lead-dolor"
                      role="radiogroup"
                      aria-label="Principal dolor actual"
                      className="mt-2 grid grid-cols-2 gap-2.5 sm:grid-cols-4"
                    >
                      {PAIN_OPTIONS.map((option) => {
                        const active = dolor === option;
                        return (
                          <button
                            key={option}
                            type="button"
                            role="radio"
                            aria-checked={active}
                            onClick={() => setDolor(option)}
                            className={`min-h-[44px] rounded-lg border px-3 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                              active
                                ? 'border-[#0F1E36] bg-[#0F1E36] text-white'
                                : 'border-slate-300 bg-white text-slate-700 hover:border-[#0891B2]'
                            }`}
                          >
                            {option}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Modalidad de interés */}
                  <div className="mt-5">
                    <label
                      htmlFor="lead-modalidad"
                      className="block text-xs font-semibold text-[#0F1E36]"
                    >
                      Modalidad de interés
                    </label>
                    <select
                      id="lead-modalidad"
                      value={modalidad}
                      onChange={(e) => setModalidad(e.target.value)}
                      className="mt-1.5 block min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0F1E36] focus:border-[#0891B2] focus:outline-none focus:ring-2 focus:ring-[#0891B2]/20"
                    >
                      <option value="Café Estratégico Inicial (30 min)">
                        Café Estratégico Inicial (30 min sin cargo)
                      </option>
                      <option value="Asesoría exprés y revisión de tableros">
                        Remoto · Asesoría exprés y revisión de tableros
                      </option>
                      <option value="Inspección de procesos y auditoría in situ">
                        Presencial · Inspección de procesos y auditoría in situ
                      </option>
                      <option value="Seguimiento de mejora continua y gestión a distancia">
                        Remoto · Seguimiento de mejora continua y gestión a distancia
                      </option>
                      <option value="Liderazgo de transformación operativa codo a codo">
                        Presencial · Liderazgo de transformación operativa codo a codo
                      </option>
                    </select>
                  </div>

                  {/* Contexto breve */}
                  <div className="mt-5">
                    <label
                      htmlFor="lead-detalle"
                      className="block text-xs font-semibold text-[#0F1E36]"
                    >
                      Contame brevemente qué te gustaría destrabar (opcional)
                    </label>
                    <textarea
                      id="lead-detalle"
                      rows={3}
                      value={detalle}
                      onChange={(e) => setDetalle(e.target.value)}
                      placeholder="Ej. Queremos ordenar compras y stock antes de abrir una segunda sucursal..."
                      className="mt-1.5 block w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0F1E36] placeholder:text-slate-400 focus:border-[#0891B2] focus:outline-none focus:ring-2 focus:ring-[#0891B2]/20"
                    />
                  </div>

                  {errorMsg && (
                    <div
                      role="alert"
                      className="mt-4 flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-800"
                    >
                      <AlertCircle className="h-4 w-4 shrink-0 text-red-600" />
                      <span>{errorMsg}</span>
                    </div>
                  )}

                  <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-xs text-slate-500">
                      Confidencialidad absoluta sobre tus datos y métricas.
                    </p>
                    <button
                      type="submit"
                      className="inline-flex min-h-[48px] items-center justify-center rounded-lg bg-[#0F1E36] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#162B4D] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0891B2]"
                    >
                      Solicitar charla estratégica
                    </button>
                  </div>
                </form>
              ) : (
                <div className="p-6 sm:p-8">
                  <div className="flex items-start gap-3.5">
                    <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-[#0E7C7B]" />
                    <div>
                      <p className="text-xs font-semibold text-[#0E7C7B]">
                        Solicitud registrada · {submittedLead.submittedAt}
                      </p>
                      <h3 className="font-display mt-1 text-xl font-bold text-[#0F1E36]">
                        ¡Gracias, {submittedLead.nombre}! Preparamos tu Café Estratégico.
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-600">
                        Ya quedó asentado el foco principal de{' '}
                        <strong className="text-[#0F1E36]">{submittedLead.empresa}</strong>. Nos pondremos en contacto a través de{' '}
                        <strong className="text-[#0F1E36]">{submittedLead.contacto}</strong> para coordinar día y horario.
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 rounded-xl border border-slate-200 bg-white p-5">
                    <dl className="grid grid-cols-1 gap-3 text-sm sm:grid-cols-2">
                      <div>
                        <dt className="text-xs text-slate-500">Foco prioritario</dt>
                        <dd className="font-semibold text-[#0F1E36]">{submittedLead.dolor}</dd>
                      </div>
                      <div>
                        <dt className="text-xs text-slate-500">Modalidad sugerida</dt>
                        <dd className="font-semibold text-[#0F1E36]">{submittedLead.modalidad}</dd>
                      </div>
                      <div>
                        <dt className="text-xs text-slate-500">Ubicación</dt>
                        <dd className="font-semibold text-[#0F1E36]">{submittedLead.ciudad}</dd>
                      </div>
                      <div>
                        <dt className="text-xs text-slate-500">Primer paso del método</dt>
                        <dd className="font-semibold text-[#0E7C7B]">
                          Etapa 01 (Enfocar) + Diagnóstico de fugas
                        </dd>
                      </div>
                    </dl>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <a
                      href={buildWhatsAppUrl(submittedLead)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#0F1E36] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#162B4D] whitespace-nowrap shrink-0"
                    >
                      <MessageCircle className="h-4 w-4 text-[#06B6D4]" />
                      <span>Abrir resumen en WhatsApp</span>
                      <ExternalLink className="h-3.5 w-3.5 opacity-80" />
                    </a>

                    <button
                      type="button"
                      onClick={handleCopySummary}
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-[#0F1E36] transition-colors hover:border-[#0891B2] whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      {copied ? (
                        <>
                          <Check className="h-4 w-4 text-[#0E7C7B]" />
                          <span>Resumen copiado</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-4 w-4" />
                          <span>Copiar resumen</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={handleReset}
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold text-slate-600 transition-colors hover:bg-slate-200/60 hover:text-[#0F1E36] whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <RotateCcw className="h-4 w-4" />
                      <span>Enviar otra consulta</span>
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
