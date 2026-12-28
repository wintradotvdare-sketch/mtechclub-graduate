import { ArrowUpRight } from 'lucide-react';
import {
  PARTNERSHIP_TRACKS,
  type InquiryType,
  type ProgramOption,
} from '../config/site';

interface PartnershipsSectionProps {
  onSelectPartnership: (inquiryType: InquiryType, program: ProgramOption) => void;
}

export function PartnershipsSection({
  onSelectPartnership,
}: PartnershipsSectionProps) {
  return (
    <section
      id="partners"
      className="bg-[#03060C] py-20 md:py-28 border-b border-white/[0.08]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mb-14">
          <p className="text-sm font-medium text-[#65E828] mb-3">
            Partnerships &amp; Institutions
          </p>
          <h2 className="font-display font-bold text-white text-[clamp(2rem,3.6vw,3rem)] leading-[1.1] tracking-tight">
            Built with schools, parents, and forward-thinking organisations.
          </h2>
          <p className="text-slate-300 text-base leading-relaxed mt-4">
            Whether you lead a secondary school, guide a young learner at home, or sponsor youth technology programs in Lagos, MTech Club Lagos provides structured, hands-on collaboration.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">
          {PARTNERSHIP_TRACKS.map((track) => (
            <article
              key={track.audience}
              className="flex flex-col bg-[#0A1224] border border-white/10 rounded-2xl p-7 hover:border-[#65E828]/40 transition-colors duration-200"
            >
              <div className="text-xs font-medium text-[#65E828] mb-3">
                {track.audience}
              </div>
              <h3 className="font-display font-bold text-white text-xl leading-snug mb-3">
                {track.title}
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed mb-6">
                {track.description}
              </p>

              <ul className="space-y-2.5 text-sm text-slate-300 mb-8 pt-5 border-t border-white/[0.07]">
                {track.points.map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <span className="text-[#65E828] font-bold" aria-hidden="true">
                      –
                    </span>
                    <span className="leading-snug">{point}</span>
                  </li>
                ))}
              </ul>

              <button
                type="button"
                onClick={() =>
                  onSelectPartnership(track.presetInquiry, track.presetProgram)
                }
                className="mt-auto inline-flex items-center justify-between gap-3 w-full px-5 py-3 rounded-lg border border-white/15 text-white text-sm font-medium hover:bg-white/[0.06] hover:border-[#65E828]/60 transition-all cursor-pointer focus-ring min-h-[46px]"
              >
                <span>{track.ctaLabel}</span>
                <ArrowUpRight className="w-4 h-4 text-[#65E828]" aria-hidden="true" />
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
