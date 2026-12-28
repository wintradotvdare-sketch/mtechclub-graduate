import { useCallback, useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { AdminPortalModal } from './components/AdminPortalModal';
import { ErrorBoundary } from './components/ErrorBoundary';
import { ExperienceSection } from './components/ExperienceSection';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { GraduationSection } from './components/GraduationSection';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { PartnershipsSection } from './components/PartnershipsSection';
import { PartnersStrip } from './components/PartnersStrip';
import { ProgramsSection } from './components/ProgramsSection';
import { RegistrationSection } from './components/RegistrationSection';
import {
  buildWhatsAppUrl,
  type InquiryType,
  type ProgramOption,
  type StudentLevel,
} from './config/site';

export default function App() {
  const [presetProgram, setPresetProgram] = useState<ProgramOption | null>(null);
  const [presetInquiryType, setPresetInquiryType] = useState<InquiryType | null>(null);
  const [presetLevel, setPresetLevel] = useState<StudentLevel | null>(null);
  const [presetCounter, setPresetCounter] = useState(0);
  const [adminOpen, setAdminOpen] = useState(false);

  const scrollToRegister = useCallback(() => {
    const el = document.getElementById('register');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleSelectProgram = useCallback(
    (program: ProgramOption) => {
      setPresetProgram(program);
      setPresetInquiryType('Student Registration');
      setPresetLevel(null);
      setPresetCounter((c) => c + 1);
      scrollToRegister();
    },
    [scrollToRegister]
  );

  const handleRegisterGraduate = useCallback(() => {
    setPresetProgram('Coding and Software Development');
    setPresetInquiryType('Student Registration');
    setPresetLevel('Graduating Student');
    setPresetCounter((c) => c + 1);
    scrollToRegister();
  }, [scrollToRegister]);

  const handleSelectPartnership = useCallback(
    (inquiryType: InquiryType, program: ProgramOption) => {
      setPresetInquiryType(inquiryType);
      setPresetProgram(program);
      setPresetLevel(
        inquiryType === 'Parent Enquiry'
          ? 'Parent / Guardian'
          : 'School Administrator / Partner'
      );
      setPresetCounter((c) => c + 1);
      scrollToRegister();
    },
    [scrollToRegister]
  );

  return (
    <ErrorBoundary>
      <div className="min-h-screen bg-[#050A14] text-slate-100">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-[#65E828] focus:text-[#040B06] focus:font-semibold"
        >
          Skip to main content
        </a>

        <Navbar onNavigateRegister={scrollToRegister} />

        <main id="main-content">
          <HeroSection onRegisterClick={scrollToRegister} />
          <PartnersStrip />
          <ProgramsSection onSelectProgram={handleSelectProgram} />
          <ExperienceSection />
          <GraduationSection onRegisterGraduate={handleRegisterGraduate} />
          <PartnershipsSection onSelectPartnership={handleSelectPartnership} />
          <RegistrationSection
            presetProgram={presetProgram}
            presetInquiryType={presetInquiryType}
            presetLevel={presetLevel}
            presetCounter={presetCounter}
          />
          <FaqSection />
        </main>

        <Footer onOpenAdmin={() => setAdminOpen(true)} />

        {/* Subtle WhatsApp quick-contact control */}
        <a
          href={buildWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with MTech Club Lagos on WhatsApp"
          className="fixed bottom-5 right-5 z-40 w-12 h-12 rounded-full bg-[#65E828] text-[#040B06] shadow-[0_12px_32px_rgba(101,232,40,0.35)] hover:bg-[#7BF244] active:scale-95 transition-all flex items-center justify-center focus-ring"
        >
          <MessageCircle className="w-6 h-6" aria-hidden="true" />
        </a>

        <AdminPortalModal open={adminOpen} onClose={() => setAdminOpen(false)} />
      </div>
    </ErrorBoundary>
  );
}
