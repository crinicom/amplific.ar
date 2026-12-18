import { useState } from 'react';
import AuthoritySection from './components/AuthoritySection';
import ContactSection from './components/ContactSection';
import DiagnosticSection from './components/DiagnosticSection';
import DiagramLightbox from './components/DiagramLightbox';
import Footer from './components/Footer';
import HeroSection from './components/HeroSection';
import ModalitySection from './components/ModalitySection';
import Navbar from './components/Navbar';
import SystemSection from './components/SystemSection';
import { PainOption, PhaseId } from './data/consultingData';

interface LightboxState {
  src: string;
  title: string;
  caption: string;
}

export default function App() {
  const [selectedPhase, setSelectedPhase] = useState<PhaseId>('enfocar');
  const [selectedPain, setSelectedPain] = useState<PainOption>('Márgenes bajos');
  const [selectedModalityId, setSelectedModalityId] = useState<string>('');
  const [selectedModalityTitle, setSelectedModalityTitle] = useState<string>('');
  const [lightbox, setLightbox] = useState<LightboxState | null>(null);

  const navigateTo = (sectionId: string) => {
    const id = sectionId.replace(/^#/, '');
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectPhaseExplore = (phaseId: PhaseId) => {
    setSelectedPhase(phaseId);
    navigateTo('#sistema');
  };

  const handleSelectModality = (quadrantTitle: string, quadrantId: string) => {
    setSelectedModalityId(quadrantId);
    setSelectedModalityTitle(quadrantTitle);
    navigateTo('#contacto');
  };

  const handleSelectPainForContact = (pain: PainOption) => {
    setSelectedPain(pain);
    navigateTo('#contacto');
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F1E36]">
      <Navbar onNavigate={navigateTo} />

      <main>
        <HeroSection
          onNavigate={navigateTo}
          onSelectPhaseExplore={handleSelectPhaseExplore}
        />

        <SystemSection
          selectedPhase={selectedPhase}
          onSelectPhase={setSelectedPhase}
          onZoomDiagram={(src, title, caption) =>
            setLightbox({ src, title, caption })
          }
        />

        <ModalitySection
          selectedModalityId={selectedModalityId}
          onSelectModality={handleSelectModality}
          onZoomDiagram={(src, title, caption) =>
            setLightbox({ src, title, caption })
          }
        />

        <DiagnosticSection
          onSelectPainForContact={handleSelectPainForContact}
        />

        <AuthoritySection />

        <ContactSection
          preselectedPain={selectedPain}
          preselectedModalityTitle={selectedModalityTitle}
        />
      </main>

      <Footer onNavigate={navigateTo} />

      {lightbox && (
        <DiagramLightbox
          src={lightbox.src}
          title={lightbox.title}
          caption={lightbox.caption}
          onClose={() => setLightbox(null)}
        />
      )}
    </div>
  );
}
