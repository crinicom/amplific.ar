import { Linkedin, Mail, MapPin } from 'lucide-react';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="border-t border-slate-200 bg-[#0F1E36] text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:items-start">
          {/* Brand & Region */}
          <div className="md:col-span-5">
            <a
              href="#inicio"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('#inicio');
              }}
              className="font-display text-xl font-extrabold tracking-tight text-white"
            >
              Amplific.<span className="text-[#06B6D4]">AR</span>
            </a>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-slate-400">
              Consultoría y Transformación Estratégica para empresas del Noreste Argentino. Orden operativo, Lean Six Sigma y automatización pragmática.
            </p>
            <div className="mt-4 flex items-center gap-2 text-xs text-slate-400">
              <MapPin className="h-4 w-4 text-[#06B6D4]" aria-hidden="true" />
              <span>Posadas, Misiones · Región NEA (Misiones, Corrientes, Chaco, Formosa)</span>
            </div>
          </div>

          {/* Navigation Mirror */}
          <div className="md:col-span-4">
            <h3 className="font-display text-xs font-bold text-white">
              Secciones
            </h3>
            <ul className="mt-3 grid grid-cols-2 gap-2 text-sm">
              {[
                { label: 'El Sistema', href: '#sistema' },
                { label: 'Modalidad', href: '#modalidad' },
                { label: 'Diagnóstico', href: '#diagnostico' },
                { label: 'Quién soy', href: '#quien-soy' },
                { label: 'Café Estratégico', href: '#contacto' },
              ].map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(link.href);
                    }}
                    className="text-slate-400 transition-colors hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Links */}
          <div className="md:col-span-3">
            <h3 className="font-display text-xs font-bold text-white">
              Canales directos
            </h3>
            <div className="mt-3 flex flex-col gap-2.5 text-sm">
              <a
                href="https://www.linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-slate-400 transition-colors hover:text-white"
              >
                <Linkedin className="h-4 w-4 text-[#06B6D4]" aria-hidden="true" />
                <span>LinkedIn</span>
              </a>
              <a
                href="#contacto"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('#contacto');
                }}
                className="inline-flex items-center gap-2 text-slate-400 transition-colors hover:text-white"
              >
                <Mail className="h-4 w-4 text-[#06B6D4]" aria-hidden="true" />
                <span>Coordinar Café Estratégico</span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Amplific.AR. Todos los derechos reservados.</p>
          <p>Metodología Enfocar · Corregir · Innovar · Ejecutar</p>
        </div>
      </div>
    </footer>
  );
}
