import { useState } from 'react';
import {
  Crosshair,
  Lightbulb,
  Maximize2,
  Rocket,
  Settings2,
  TrendingUp,
} from 'lucide-react';
import {
  METHODOLOGY_PHASES,
  PhaseId,
  SYSTEM_DIAGRAM_SRC,
} from '../data/consultingData';

interface SystemSectionProps {
  selectedPhase: PhaseId;
  onSelectPhase: (phaseId: PhaseId) => void;
  onZoomDiagram: (src: string, title: string, caption: string) => void;
}

const PHASE_ICONS: Record<PhaseId, typeof Crosshair> = {
  enfocar: Crosshair,
  corregir: Settings2,
  innovar: Lightbulb,
  ejecutar: Rocket,
};

export default function SystemSection({
  selectedPhase,
  onSelectPhase,
  onZoomDiagram,
}: SystemSectionProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="sistema"
      className="border-b border-slate-200/80 bg-white py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#0E7C7B]">
              El Sistema Amplific.AR
            </p>
            <h2 className="font-display mt-2 text-3xl font-extrabold tracking-tight text-[#0F1E36] sm:text-4xl text-balance">
              Una metodología integral para resultados reales.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Cada intervención sigue un ciclo lógico: primero ordenamos el foco del negocio, luego corregimos fugas internas, innovamos con automatización pragmática y ejecutamos junto a tu equipo hasta consolidar márgenes sanos.
            </p>
          </div>

          <button
            type="button"
            onClick={() =>
              onZoomDiagram(
                SYSTEM_DIAGRAM_SRC,
                'El Sistema Amplific.AR',
                'Metodología concéntrica de consultoría: Enfocar, Corregir, Innovar y Ejecutar hacia el crecimiento rentable.'
              )
            }
            className="inline-flex min-h-[44px] items-center gap-2 self-start rounded-lg border border-slate-200 bg-[#F8FAFC] px-4 py-2 text-xs font-semibold text-[#0F1E36] transition-colors hover:border-[#0891B2] hover:text-[#0891B2] whitespace-nowrap shrink-0 cursor-pointer md:self-auto"
          >
            <Maximize2 className="h-4 w-4" />
            <span>Ampliar diagrama</span>
          </button>
        </div>

        {/* Central Diagram Showcase */}
        <div className="mt-10 overflow-hidden rounded-2xl border border-slate-200 bg-[#F8FAFC] shadow-sm">
          {!imgError ? (
            <button
              type="button"
              onClick={() =>
                onZoomDiagram(
                  SYSTEM_DIAGRAM_SRC,
                  'El Sistema Amplific.AR',
                  'Metodología concéntrica de consultoría: Enfocar, Corregir, Innovar y Ejecutar hacia el crecimiento rentable.'
                )
              }
              className="group relative block w-full cursor-zoom-in focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0891B2]"
              aria-label="Ampliar diagrama del Sistema Amplific.AR"
            >
              <img
                src={SYSTEM_DIAGRAM_SRC}
                alt="Diagrama concéntrico del Sistema Amplific.AR: 1. Enfocar, 2. Corregir, 3. Innovar, 4. Ejecutar alrededor del núcleo Crecer (Rentabilidad, Expansión, Márgenes sanos)"
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="mx-auto w-full max-w-6xl object-contain transition-transform duration-300 group-hover:scale-[1.006]"
              />
            </button>
          ) : (
            <div className="blueprint-grid flex min-h-[320px] flex-col items-center justify-center p-10 text-center">
              <div className="crecer-gradient flex h-16 w-16 items-center justify-center rounded-full text-white">
                <TrendingUp className="h-7 w-7" />
              </div>
              <h3 className="font-display mt-4 text-xl font-bold text-[#0F1E36]">
                Ciclo Amplific.AR: Enfocar · Corregir · Innovar · Ejecutar
              </h3>
              <p className="mt-2 max-w-md text-sm text-slate-600">
                Consultá el desglose completo de las 4 etapas operativas en las tarjetas inferiores.
              </p>
            </div>
          )}
        </div>

        {/* Legible Interactive Breakdown (Crucial for mobile & deep inspection) */}
        <div className="mt-12">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <h3 className="font-display text-lg font-bold text-[#0F1E36]">
              Desglose operativo de las 4 etapas
            </h3>
            <p className="text-sm text-slate-500">
              Seleccioná una etapa para ver qué herramientas aplicamos y qué resuelve en tu empresa.
            </p>
          </div>

          {/* 4-column interactive phase cards */}
          <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
            {METHODOLOGY_PHASES.map((phase) => {
              const Icon = PHASE_ICONS[phase.id];
              const isActive = selectedPhase === phase.id;

              return (
                <button
                  key={phase.id}
                  type="button"
                  onClick={() => onSelectPhase(phase.id)}
                  className={`flex h-full flex-col justify-between overflow-hidden rounded-xl border text-left transition-all duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0891B2] ${
                    isActive
                      ? 'border-[#0F1E36] bg-[#F8FAFC] shadow-sm'
                      : 'border-slate-200 bg-white hover:border-slate-300'
                  }`}
                >
                  <div className={`${phase.accentClass} h-1.5 w-full`} />
                  <div className="flex flex-1 flex-col p-5">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <span className="font-display text-xs font-bold text-slate-400 tabular-nums">
                          Etapa {phase.number}
                        </span>
                        <h4 className="font-display mt-0.5 text-lg font-bold text-[#0F1E36]">
                          {phase.title}
                        </h4>
                        <p className="text-xs font-semibold text-[#0E7C7B]">
                          {phase.subtitle}
                        </p>
                      </div>
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white text-[#0F1E36]">
                        <Icon className="h-5 w-5" />
                      </span>
                    </div>

                    <ul className="mt-4 space-y-2 border-t border-slate-100 pt-4 text-sm text-slate-600">
                      {phase.bullets.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0891B2]"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-5 border-t border-slate-100 pt-3">
                      <p className="text-xs font-medium leading-relaxed text-[#0F1E36]">
                        {phase.neaOutcome}
                      </p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Center Core Anchor: CRECER */}
          <div className="mt-6 overflow-hidden rounded-xl border border-slate-200 bg-[#0F1E36] text-white">
            <div className="grid grid-cols-1 items-center gap-6 p-6 sm:p-8 lg:grid-cols-12">
              <div className="flex items-center gap-4 lg:col-span-4">
                <div className="crecer-gradient flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-white">
                  <TrendingUp className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-cyan-300">
                    Objetivo central del sistema
                  </p>
                  <h4 className="font-display text-2xl font-extrabold tracking-tight">
                    Crecer con respaldo
                  </h4>
                </div>
              </div>
              <div className="grid grid-cols-1 gap-4 border-t border-white/10 pt-4 text-sm text-slate-200 sm:grid-cols-3 lg:col-span-8 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
                <div>
                  <span className="font-display block font-bold text-white">
                    Rentabilidad real
                  </span>
                  <span className="text-slate-300">
                    Márgenes defendidos frente a la inflación y costos logísticos.
                  </span>
                </div>
                <div>
                  <span className="font-display block font-bold text-white">
                    Expansión ordenada
                  </span>
                  <span className="text-slate-300">
                    Escalar ventas sin multiplicar el caos administrativo.
                  </span>
                </div>
                <div>
                  <span className="font-display block font-bold text-white">
                    Márgenes sanos
                  </span>
                  <span className="text-slate-300">
                    Menos capital inmovilizado y mayor previsibilidad de caja.
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
