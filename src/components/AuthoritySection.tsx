import { Award, Cpu, Layers, MapPin, Quote } from 'lucide-react';

const PILLARS = [
  {
    icon: Award,
    title: 'Green Belt Lean Six Sigma',
    description:
      'Metodología probada para eliminar desperdicios, reducir variabilidad y estabilizar procesos críticos en planta, depósito y administración.',
  },
  {
    icon: Cpu,
    title: 'Automatización e IA aplicada',
    description:
      'Tecnología aterrizada al tamaño real de tu empresa: flujos automáticos, tableros vivos y herramientas prácticas sin proyectos eternos.',
  },
  {
    icon: Layers,
    title: 'Procesos y modelos de negocio',
    description:
      'Conectamos la estrategia comercial con la ejecución diaria para que cada venta defendida en la calle se traduzca en margen neto.',
  },
  {
    icon: MapPin,
    title: 'Terreno real en el NEA',
    description:
      'Conocimiento directo de la dinámica productiva, logística y asimetrías de Misiones, Corrientes, Chaco y Formosa.',
  },
];

export default function AuthoritySection() {
  return (
    <section
      id="quien-soy"
      className="blueprint-grid border-b border-slate-200/80 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Narrative & Closing Anchor Quote */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <p className="text-sm font-semibold text-[#0891B2]">
                Quién está detrás de Amplific.AR
              </p>
              <h2 className="font-display mt-2 text-3xl font-extrabold tracking-tight text-[#0F1E36] sm:text-4xl text-balance">
                Un socio operativo en tu mesa, no un manual teórico en PDF.
              </h2>
              <p className="mt-5 text-base leading-relaxed text-slate-600">
                Detrás de Amplific.AR hay experiencia directa en el terreno empresarial del NEA combinando disciplina de procesos (Green Belt Lean Six Sigma), diseño de modelos de negocio y automatización pragmática con Inteligencia Artificial.
              </p>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                Trabajo directamente junto a dueños, directores y mandos medios para traducir decisiones de directorio en rutinas claras que el equipo adopta y sostiene.
              </p>
            </div>

            {/* Closing Signature Quote (Hairline card, no border-l-4) */}
            <figure className="mt-8 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
              <div className="crecer-gradient h-1.5 w-full" />
              <div className="p-6 sm:p-7">
                <Quote className="h-6 w-6 text-[#0891B2]" aria-hidden="true" />
                <blockquote className="font-display mt-3 text-lg font-bold leading-snug text-[#0F1E36] sm:text-xl">
                  “No te vendo manuales teóricos; me siento a la mesa con vos para que las cosas pasen.”
                </blockquote>
                <figcaption className="mt-4 flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500">
                  <span className="font-semibold text-[#0F1E36]">Dirección · Amplific.AR</span>
                  <span aria-hidden="true">·</span>
                  <span>Posadas, Misiones</span>
                  <span aria-hidden="true">·</span>
                  <span>Cobertura en todo el NEA</span>
                </figcaption>
              </div>
            </figure>
          </div>

          {/* Right: 2x2 Pragmatic Credentials Grid */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-7">
            {PILLARS.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-xs"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-[#F8FAFC] text-[#0F1E36]">
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="font-display text-xs font-bold text-slate-400 tabular-nums">
                        0{idx + 1}
                      </span>
                    </div>

                    <h3 className="font-display mt-5 text-lg font-bold text-[#0F1E36]">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {pillar.description}
                    </p>
                  </div>

                  <div className="mt-6 border-t border-slate-100 pt-3 text-xs font-semibold text-[#0E7C7B]">
                    Enfoque práctico orientado a margen
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
