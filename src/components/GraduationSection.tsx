import { ArrowRight } from 'lucide-react';
import { ASSETS, GRADUATION_PILLARS } from '../config/site';
import { LabPhoto } from './LabPhoto';

interface GraduationSectionProps {
  onRegisterGraduate: () => void;
}

export function GraduationSection({ onRegisterGraduate }: GraduationSectionProps) {
  return (
    <section
      id="graduation"
      className="relative bg-[#050A14] py-20 md:py-28 border-b border-white/[0.08] overflow-hidden"
    >
      <div
        className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full bg-[#65E828]/[0.04] blur-[140px] pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mb-12 md:mb-14">
          <p className="text-sm font-medium text-[#65E828] mb-3">
            Graduating Students Spotlight
          </p>
          <h2 className="font-display font-bold text-white text-[clamp(2rem,3.6vw,3rem)] leading-[1.1] tracking-tight">
            Graduate with proof of what you can build.
          </h2>
          <p className="text-slate-300 text-base leading-relaxed mt-4">
            Completing learners move from lab practice to public showcases—demonstrating live projects, competing in innovation challenges, and receiving certificates of completion.
          </p>
        </div>

        {/* Side-by-Side Graduation Photography */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-14">
          <figure className="rounded-2xl overflow-hidden border border-white/10 bg-[#0A1224]">
            <LabPhoto
              src={ASSETS.competitionStage}
              alt="Students presenting a robotics project during the MTech Club Lagos Innovation Competition"
              aspectClass="aspect-[16/10]"
              imageHeightPercent={126}
            />
            <figcaption className="px-6 py-4 border-t border-white/[0.07] flex items-center justify-between gap-4">
              <div>
                <div className="text-sm font-semibold text-white">
                  Innovation Competition &amp; Live Demos
                </div>
                <div className="text-xs text-slate-400 mt-0.5">
                  Teams presenting working prototypes to judges and guests
                </div>
              </div>
            </figcaption>
          </figure>

          <figure className="rounded-2xl overflow-hidden border border-white/10 bg-[#0A1224]">
            <LabPhoto
              src={ASSETS.graduationCert}
              alt="Graduating student receiving an MTech Club Lagos certificate of completion"
              aspectClass="aspect-[16/10]"
              imageHeightPercent={126}
            />
            <figcaption className="px-6 py-4 border-t border-white/[0.07] flex items-center justify-between gap-4">
              <div>
                <div className="text-sm font-semibold text-white">
                  Graduation &amp; Certificate Presentation
                </div>
                <div className="text-xs text-slate-400 mt-0.5">
                  Celebrating completion with families, mentors, and peers
                </div>
              </div>
            </figcaption>
          </figure>
        </div>

        {/* Six Graduation Highlights */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10 pt-2 border-t border-white/[0.08]">
          {GRADUATION_PILLARS.map((pillar) => (
            <div key={pillar.number} className="pt-6">
              <div className="font-mono text-xs text-[#65E828] tabular-nums mb-2">
                {pillar.number}
              </div>
              <h3 className="font-display font-semibold text-white text-lg mb-2">
                {pillar.title}
              </h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-12 pt-8 border-t border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <p className="text-sm text-slate-300 max-w-xl">
            Preparing for graduation from secondary school or university? Register your interest to join our next practical cohort and project showcase.
          </p>
          <button
            type="button"
            onClick={onRegisterGraduate}
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-[#65E828] text-[#040B06] font-semibold text-sm hover:bg-[#7BF244] transition-colors whitespace-nowrap self-start sm:self-auto cursor-pointer focus-ring min-h-[46px]"
          >
            <span>Apply as Graduating Student</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
