import { useState } from 'react';
import {
  ArrowRight,
  Building2,
  ClipboardCheck,
  Clock,
  Laptop,
  Maximize2,
  RefreshCw,
  Users,
} from 'lucide-react';
import {
  MODALITY_DIAGRAM_SRC,
  MODALITY_QUADRANTS,
  ModalityChoice,
  ScopeChoice,
} from '../data/consultingData';

interface ModalitySectionProps {
  selectedModalityId: string;
  onSelectModality: (quadrantTitle: string, quadrantId: string) => void;
  onZoomDiagram: (src: string, title: string, caption: string) => void;
}

const QUADRANT_ICONS: Record<string, typeof Clock> = {
  'remoto-puntual': Clock,
  'presencial-puntual': ClipboardCheck,
  'remoto-integral': RefreshCw,
  'presencial-integral': Users,
};

export default function ModalitySection({
  selectedModalityId,
  onSelectModality,
  onZoomDiagram,
}: ModalitySectionProps) {
  const [imgError, setImgError] = useState(false);
  const [filterModality, setFilterModality] = useState<'Todas' | ModalityChoice>('Todas');
  const [filterScope, setFilterScope] = useState<'Todos' | ScopeChoice>('Todos');

  const filteredQuadrants = MODALITY_QUADRANTS.filter((q) => {
    const matchModality = filterModality === 'Todas' || q.modality === filterModality;
    const matchScope = filterScope === 'Todos' || q.scope === filterScope;
    return matchModality && matchScope;
  });

  return (
    <section
      id="modalidad"
      className="blueprint-grid-dense border-b border-slate-200/80 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#0891B2]">
              Modalidad de trabajo
            </p>
            <h2 className="font-display mt-2 text-3xl font-extrabold tracking-tight text-[#0F1E36] sm:text-4xl text-balance">
              Cómo trabajamos juntos
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Modalidad y alcance adaptados al ritmo real de tu empresa. Podés empezar con una intervención puntual para destrabar un cuello de botella o encarar un proyecto integral de transformación operativa.
            </p>
          </div>

          <button
            type="button"
            onClick={() =>
              onZoomDiagram(
                MODALITY_DIAGRAM_SRC,
                'Cómo trabajamos juntos',
                'Matriz de modalidad (Remoto / Presencial) y alcance (Consultas puntuales / Proyectos integrales).'
              )
            }
            className="inline-flex min-h-[44px] items-center gap-2 self-start rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-[#0F1E36] transition-colors hover:border-[#0891B2] hover:text-[#0891B2] whitespace-nowrap shrink-0 cursor-pointer md:self-auto"
          >
            <Maximize2 className="h-4 w-4" />
            <span>Ampliar matriz</span>
          </button>
        </div>

        {/* Central Diagram Image 2 */}
        <div className="mt-10 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          {!imgError ? (
            <button
              type="button"
              onClick={() =>
                onZoomDiagram(
                  MODALITY_DIAGRAM_SRC,
                  'Cómo trabajamos juntos',
                  'Matriz de modalidad (Remoto / Presencial) y alcance (Consultas puntuales / Proyectos integrales).'
                )
              }
              className="group relative block w-full cursor-zoom-in focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0891B2]"
              aria-label="Ampliar matriz de modalidad de trabajo Amplific.AR"
            >
              <img
                src={MODALITY_DIAGRAM_SRC}
                alt="Matriz Cómo trabajamos juntos: cruce entre modalidad Remoto o Presencial y alcance de Consultas puntuales o Proyectos integrales"
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="mx-auto w-full max-w-6xl object-contain transition-transform duration-300 group-hover:scale-[1.006]"
              />
            </button>
          ) : (
            <div className="flex min-h-[280px] flex-col items-center justify-center p-10 text-center">
              <Building2 className="h-10 w-10 text-[#0F1E36]" />
              <h3 className="font-display mt-3 text-xl font-bold text-[#0F1E36]">
                Modalidad flexible: Remoto o Presencial en el NEA
              </h3>
              <p className="mt-2 max-w-md text-sm text-slate-600">
                Elegí debajo la combinación de alcance y modalidad que mejor se adapta a tu empresa.
              </p>
            </div>
          )}
        </div>

        {/* Interactive Matrix Filter & Cards */}
        <div className="mt-12">
          <div className="flex flex-col gap-4 rounded-xl border border-slate-200 bg-white p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
            <div>
              <h3 className="font-display text-base font-bold text-[#0F1E36]">
                Encontrá el formato ideal para tu momento actual
              </h3>
              <p className="text-xs text-slate-500">
                Filtrá por modalidad o alcance y seleccionalo para precargarlo en tu consulta.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {/* Segmented Filter: Modality */}
              <div
                role="group"
                aria-label="Filtrar por modalidad"
                className="inline-flex items-center gap-1 rounded-lg bg-slate-100 p-1"
              >
                {(['Todas', 'Remoto', 'Presencial'] as const).map((option) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setFilterModality(option)}
                    className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      filterModality === option
                        ? 'bg-white text-[#0F1E36] shadow-xs'
                        : 'text-slate-600 hover:text-[#0F1E36]'
                    }`}
                  >
                    {option === 'Todas' ? 'Cualquier modalidad' : option}
                  </button>
                ))}
              </div>

              {/* Segmented Filter: Scope */}
              <div
                role="group"
                aria-label="Filtrar por alcance"
                className="inline-flex items-center gap-1 rounded-lg bg-slate-100 p-1"
              >
                {(['Todos', 'Puntual', 'Integral'] as const).map((option) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setFilterScope(option)}
                    className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      filterScope === option
                        ? 'bg-white text-[#0F1E36] shadow-xs'
                        : 'text-slate-600 hover:text-[#0F1E36]'
                    }`}
                  >
                    {option === 'Todos'
                      ? 'Todo alcance'
                      : option === 'Puntual'
                        ? 'Intervención puntual'
                        : 'Proyecto integral'}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
            {filteredQuadrants.map((quadrant) => {
              const Icon = QUADRANT_ICONS[quadrant.id] ?? Laptop;
              const isSelected = selectedModalityId === quadrant.id;

              return (
                <article
                  key={quadrant.id}
                  className={`flex flex-col justify-between overflow-hidden rounded-xl border bg-white transition-all duration-150 ${
                    isSelected
                      ? 'border-[#0891B2] ring-1 ring-[#0891B2]'
                      : 'border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <div className="flex flex-1 flex-col p-6">
                    {/* Clean unboxed metadata line */}
                    <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
                      <span className="text-[#0E7C7B]">{quadrant.modalityLabel}</span>
                      <span aria-hidden="true">/</span>
                      <span>{quadrant.scopeLabel}</span>
                    </div>

                    <div className="mt-4 flex items-start gap-4">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-[#F8FAFC] text-[#0F1E36]">
                        <Icon className="h-6 w-6" />
                      </div>
                      <div>
                        <h4 className="font-display text-lg font-bold text-[#0F1E36]">
                          {quadrant.title}
                        </h4>
                        <p className="mt-1 text-sm text-slate-600">
                          {quadrant.subtitle}
                        </p>
                      </div>
                    </div>

                    <ul className="mt-5 space-y-2 border-t border-slate-100 pt-4 text-sm text-slate-700">
                      {quadrant.bullets.map((bullet) => (
                        <li key={bullet} className="flex items-start gap-2.5">
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0891B2]"
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>

                    <p className="mt-5 text-xs leading-relaxed text-slate-500">
                      {quadrant.idealFor}
                    </p>
                  </div>

                  {/* Bottom action & chamfer-style accent strip */}
                  <div>
                    <div className="flex items-center justify-between border-t border-slate-100 bg-[#F8FAFC] px-6 py-3.5">
                      <span className="text-xs font-medium text-slate-500">
                        {isSelected ? 'Seleccionado para tu consulta' : 'Disponible para PyMEs del NEA'}
                      </span>
                      <button
                        type="button"
                        onClick={() => onSelectModality(quadrant.title, quadrant.id)}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F1E36] transition-colors hover:text-[#0891B2] whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <span>Elegir esta modalidad</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                    <div className={`${quadrant.accentClass} h-1.5 w-full`} />
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
