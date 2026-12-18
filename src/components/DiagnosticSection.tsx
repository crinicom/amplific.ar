import { useState } from 'react';
import { ArrowRight, CheckSquare, Square } from 'lucide-react';
import { NEA_PAIN_POINTS, PainOption } from '../data/consultingData';

interface DiagnosticSectionProps {
  onSelectPainForContact: (pain: PainOption) => void;
}

export default function DiagnosticSection({
  onSelectPainForContact,
}: DiagnosticSectionProps) {
  const [checkedIds, setCheckedIds] = useState<string[]>(['fugas']);

  const toggleSymptom = (id: string) => {
    setCheckedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const primaryMatchedPain: PainOption =
    checkedIds.length > 0
      ? NEA_PAIN_POINTS.find((p) => p.id === checkedIds[0])?.painValue ??
        'Márgenes bajos'
      : 'Márgenes bajos';

  return (
    <section
      id="diagnostico"
      className="border-b border-slate-200/80 bg-white py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Asymmetric Header & Empathy Statement */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="text-sm font-semibold text-[#0E7C7B]">
              Realidad operativa del NEA
            </p>
            <h2 className="font-display mt-2 text-3xl font-extrabold tracking-tight text-[#0F1E36] sm:text-4xl text-balance">
              ¿Sentís que la facturación se mueve pero la rentabilidad no aparece?
            </h2>
          </div>

          <div className="lg:col-span-5">
            <p className="text-base leading-relaxed text-slate-600">
              Las asimetrías y los costos operativos no perdonan ineficiencias invisibles. Si tu infraestructura da para más pero el margen final no acompaña, el problema no es el mercado: es la ejecución puertas adentro.
            </p>
          </div>
        </div>

        {/* Asymmetric Bento Grid: 1 Featured Wide Card + 2 Complementary Cards */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {NEA_PAIN_POINTS.map((pain, index) => {
            const isChecked = checkedIds.includes(pain.id);
            const colSpan = index === 0 ? 'lg:col-span-12' : 'lg:col-span-6';
            const topStrip =
              index === 0
                ? 'card-accent-navy'
                : index === 1
                  ? 'card-accent-teal'
                  : 'card-accent-cyan';

            return (
              <div
                key={pain.id}
                className={`${colSpan} overflow-hidden rounded-xl border border-slate-200 bg-[#F8FAFC] transition-colors ${
                  isChecked ? 'border-[#0F1E36] bg-white shadow-xs' : ''
                }`}
              >
                <div className={`${topStrip} h-1 w-full`} />
                <div
                  className={`p-6 sm:p-8 ${
                    index === 0
                      ? 'grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center'
                      : 'flex h-full flex-col justify-between'
                  }`}
                >
                  <div className={index === 0 ? 'lg:col-span-7' : ''}>
                    <div className="flex items-center justify-between gap-4">
                      <span className="font-display text-xs font-bold text-[#0891B2] tabular-nums">
                        Foco {pain.index} · {pain.painValue}
                      </span>

                      <button
                        type="button"
                        onClick={() => toggleSymptom(pain.id)}
                        className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-[#0F1E36] transition-colors hover:border-[#0891B2] whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        {isChecked ? (
                          <CheckSquare className="h-4 w-4 text-[#0E7C7B]" />
                        ) : (
                          <Square className="h-4 w-4 text-slate-400" />
                        )}
                        <span>{isChecked ? 'Me pasa hoy' : 'Marcar síntoma'}</span>
                      </button>
                    </div>

                    <h3 className="font-display mt-3 text-xl font-bold text-[#0F1E36] sm:text-2xl">
                      {pain.index}. {pain.title}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                      {pain.description}
                    </p>
                  </div>

                  <div
                    className={`${
                      index === 0
                        ? 'rounded-xl border border-slate-200 bg-white p-5 lg:col-span-5'
                        : 'mt-6 rounded-xl border border-slate-200 bg-white p-5'
                    }`}
                  >
                    <p className="text-xs font-semibold text-slate-500">
                      Señal de alerta en el día a día
                    </p>
                    <p className="mt-1.5 text-sm font-medium text-[#0F1E36]">
                      “{pain.symptom}”
                    </p>
                    <p className="mt-3 border-t border-slate-100 pt-3 text-xs leading-relaxed text-[#0E7C7B]">
                      Cómo lo atacamos: {pain.impact}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Interactive Summary Bar bridging Diagnostic -> Café Estratégico */}
        <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-xl border border-slate-200 bg-[#F8FAFC] p-6 sm:flex-row sm:items-center">
          <div>
            <p className="font-display text-base font-bold text-[#0F1E36]">
              {checkedIds.length === 0
                ? '¿Identificaste alguno de estos frentes en tu operación?'
                : `Marcaste ${checkedIds.length} ${
                    checkedIds.length === 1 ? 'síntoma activo' : 'síntomas activos'
                  } en tu empresa`}
            </p>
            <p className="mt-1 text-sm text-slate-600">
              {checkedIds.length === 0
                ? 'Podés marcar los que aplican arriba o pasar directo a coordinar un diagnóstico inicial.'
                : `Podemos priorizar "${primaryMatchedPain}" en un primer café estratégico de 30 minutos.`}
            </p>
          </div>

          <button
            type="button"
            onClick={() => onSelectPainForContact(primaryMatchedPain)}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#0F1E36] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#162B4D] whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Llevar este diagnóstico a la charla</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
