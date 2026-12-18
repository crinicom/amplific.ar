import { useState } from 'react';
import {
  ArrowDownRight,
  ArrowRight,
  Crosshair,
  Lightbulb,
  Rocket,
  Settings2,
  TrendingUp,
} from 'lucide-react';
import { METHODOLOGY_PHASES, PhaseId } from '../data/consultingData';

interface HeroSectionProps {
  onNavigate: (sectionId: string) => void;
  onSelectPhaseExplore: (phaseId: PhaseId) => void;
}

const PHASE_ICONS: Record<PhaseId, typeof Crosshair> = {
  enfocar: Crosshair,
  corregir: Settings2,
  innovar: Lightbulb,
  ejecutar: Rocket,
};

export default function HeroSection({
  onNavigate,
  onSelectPhaseExplore,
}: HeroSectionProps) {
  const [activePhaseId, setActivePhaseId] = useState<PhaseId>('enfocar');
  const activePhase =
    METHODOLOGY_PHASES.find((p) => p.id === activePhaseId) ?? METHODOLOGY_PHASES[0];

  return (
    <section
      id="inicio"
      className="blueprint-grid relative overflow-hidden border-b border-slate-200/80 pt-12 pb-16 sm:pt-16 sm:pb-24 lg:pt-20 lg:pb-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Core Proposition */}
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <p className="text-sm font-semibold tracking-wide text-[#0E7C7B]">
                Consultoría y Transformación Estratégica · NEA
              </p>

              <h1 className="font-display mt-4 max-w-2xl text-[clamp(2.25rem,4vw,3.65rem)] font-extrabold leading-[1.08] tracking-tight text-[#0F1E36] text-balance">
                Innovar no es inventar la rueda. Es dejar de perder plata en lo que ya debería funcionar.
              </h1>

              <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
                Ayudo a directores de empresas a levantar su piso operativo, ordenar procesos y blindar sus márgenes frente a la realidad económica regional.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate('#contacto')}
                  className="inline-flex min-h-[48px] items-center gap-2.5 rounded-lg bg-[#0F1E36] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all duration-150 hover:bg-[#162B4D] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0891B2]"
                >
                  <span>Diagnosticar mis márgenes ocultos</span>
                  <ArrowRight className="h-4 w-4" />
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('#sistema')}
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-[#0F1E36] transition-colors duration-150 hover:border-[#0891B2] hover:text-[#0891B2] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0891B2]"
                >
                  <span>Ver el Sistema Amplific.AR</span>
                  <ArrowDownRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Clean Typographic Context Strip (no pills, no fake telemetry) */}
            <div className="mt-10 border-t border-slate-200/90 pt-6">
              <div className="grid grid-cols-1 gap-4 text-sm text-slate-600 sm:grid-cols-3">
                <div>
                  <span className="font-display block text-base font-bold text-[#0F1E36] tabular-nums">
                    4 Etapas
                  </span>
                  <span>Ciclo continuo de mejora operativa</span>
                </div>
                <div>
                  <span className="font-display block text-base font-bold text-[#0F1E36]">
                    Lean Six Sigma & IA
                  </span>
                  <span>Herramientas pragmáticas sin humo</span>
                </div>
                <div>
                  <span className="font-display block text-base font-bold text-[#0F1E36]">
                    Posadas · Región NEA
                  </span>
                  <span>Acompañamiento remoto o in situ</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Blueprint Compass matching the 2 visual diagrams */}
          <div className="lg:col-span-5">
            <div className="flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
              {/* Top gradient rule echoing Diagram 2 card framing */}
              <div className="crecer-gradient h-1.5 w-full" />

              <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
                <div>
                  <div className="flex items-center justify-between gap-4 border-b border-slate-100 pb-4">
                    <div>
                      <p className="text-xs font-semibold tracking-wide text-[#0891B2]">
                        Arquitectura del método
                      </p>
                      <h2 className="font-display mt-0.5 text-lg font-bold text-[#0F1E36]">
                        El ciclo hacia márgenes sanos
                      </h2>
                    </div>
                    <div className="crecer-gradient flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-white shadow-sm">
                      <TrendingUp className="h-5 w-5" />
                    </div>
                  </div>

                  {/* Interactive 2x2 Selector for the 4 phases */}
                  <div className="mt-5 grid grid-cols-2 gap-2.5">
                    {METHODOLOGY_PHASES.map((phase) => {
                      const Icon = PHASE_ICONS[phase.id];
                      const isSelected = phase.id === activePhaseId;
                      return (
                        <button
                          key={phase.id}
                          type="button"
                          onClick={() => setActivePhaseId(phase.id)}
                          className={`group flex items-center gap-2.5 rounded-xl border p-3 text-left transition-all duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0891B2] ${
                            isSelected
                              ? 'border-[#0F1E36] bg-[#F8FAFC] shadow-xs'
                              : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/70'
                          }`}
                        >
                          <span
                            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border transition-colors ${
                              isSelected
                                ? 'border-[#0F1E36] bg-[#0F1E36] text-white'
                                : 'border-slate-200 bg-slate-50 text-[#0F1E36]'
                            }`}
                          >
                            <Icon className="h-4 w-4" />
                          </span>
                          <span className="min-w-0">
                            <span className="block font-display text-xs font-bold text-slate-400 tabular-nums">
                              {phase.number}
                            </span>
                            <span className="block truncate font-display text-sm font-bold text-[#0F1E36]">
                              {phase.title}
                            </span>
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Active Phase Detail Panel */}
                  <div className="mt-5 rounded-xl border border-slate-200/80 bg-[#F8FAFC] p-5">
                    <div className="flex items-baseline justify-between gap-2">
                      <h3 className="font-display text-base font-bold text-[#0F1E36]">
                        {activePhase.number}. {activePhase.title}
                      </h3>
                      <span className="text-xs font-semibold text-[#0E7C7B]">
                        {activePhase.subtitle}
                      </span>
                    </div>

                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {activePhase.summary}
                    </p>

                    <ul className="mt-3.5 space-y-1.5 border-t border-slate-200/80 pt-3">
                      {activePhase.bullets.map((bullet) => (
                        <li
                          key={bullet}
                          className="flex items-start gap-2 text-xs leading-relaxed text-slate-700"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0891B2]"
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-5 flex items-center justify-between gap-4 border-t border-slate-100 pt-4">
                  <p className="text-xs text-slate-500">
                    Centro del sistema: <strong className="text-[#0F1E36]">Crecer</strong> (Rentabilidad · Expansión · Márgenes sanos)
                  </p>
                  <button
                    type="button"
                    onClick={() => onSelectPhaseExplore(activePhase.id)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#0891B2] hover:text-[#0F1E36] whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>Profundizar</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
