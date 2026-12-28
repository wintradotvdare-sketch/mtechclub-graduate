import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { PROGRAMS, type ProgramOption } from '../config/site';
import { LabPhoto } from './LabPhoto';

interface ProgramsSectionProps {
  onSelectProgram: (program: ProgramOption) => void;
}

type FilterKey = 'all' | 'software' | 'infrastructure' | 'hardware';

const FILTERS: { key: FilterKey; label: string; ids: string[] }[] = [
  { key: 'all', label: 'All Programs', ids: PROGRAMS.map((p) => p.id) },
  { key: 'software', label: 'AI & Coding', ids: ['ai-ml', 'coding-software'] },
  { key: 'infrastructure', label: 'Security & Networks', ids: ['cybersecurity', 'networking-ccna'] },
  { key: 'hardware', label: 'Robotics & Hardware', ids: ['robotics-automation', 'computer-hardware'] },
];

export function ProgramsSection({ onSelectProgram }: ProgramsSectionProps) {
  const [activeFilter, setActiveFilter] = useState<FilterKey>('all');

  const visiblePrograms =
    activeFilter === 'all'
      ? PROGRAMS
      : PROGRAMS.filter((p) =>
          FILTERS.find((f) => f.key === activeFilter)?.ids.includes(p.id)
        );

  return (
    <section
      id="programs"
      className="relative bg-[#050A14] py-20 md:py-28 border-b border-white/[0.08]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12 md:mb-14">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#65E828] mb-3">
              Six Practical Technology Tracks
            </p>
            <h2 className="font-display font-bold text-white text-[clamp(2rem,3.6vw,3rem)] leading-[1.1] tracking-tight">
              Built for hands-on skill, not passive slides.
            </h2>
            <p className="text-slate-300 text-base leading-relaxed mt-4 max-w-xl">
              Every MTech Club Lagos program pairs clear instructor guidance with dedicated lab exercises, physical equipment, and collaborative student builds.
            </p>
          </div>

          {/* Interactive Filter Controls */}
          <div
            role="tablist"
            aria-label="Filter technology programs"
            className="flex flex-wrap items-center gap-1.5 p-1.5 bg-[#0D172B] border border-white/10 rounded-xl self-start lg:self-auto"
          >
            {FILTERS.map((filter) => {
              const isActive = activeFilter === filter.key;
              return (
                <button
                  key={filter.key}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(filter.key)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg transition-all duration-150 whitespace-nowrap cursor-pointer focus-ring min-h-[38px] ${
                    isActive
                      ? 'bg-[#65E828] text-[#040B06] font-semibold'
                      : 'text-slate-300 hover:text-white hover:bg-white/[0.06]'
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Programs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {visiblePrograms.map((program) => (
            <article
              key={program.id}
              id={`program-${program.id}`}
              className="group flex flex-col bg-[#0A1224] border border-white/10 rounded-2xl overflow-hidden hover:border-[#65E828]/45 transition-colors duration-200 scroll-mt-24"
            >
              <div className="overflow-hidden border-b border-white/[0.06]">
                <LabPhoto
                  src={program.image}
                  alt={program.imageAlt}
                  aspectClass="aspect-[16/10]"
                  imageHeightPercent={127}
                  className="group-hover:[&_img]:scale-[1.03]"
                />
              </div>

              <div className="p-6 flex flex-col flex-1">
                <div className="flex items-center gap-2 text-xs text-slate-400 mb-3">
                  <span className="font-mono text-[#65E828] tabular-nums">
                    {program.number}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{program.category}</span>
                </div>

                <h3 className="font-display font-bold text-white text-xl leading-snug mb-3">
                  {program.title}
                </h3>

                <p className="text-sm text-slate-300 leading-relaxed mb-5">
                  {program.summary}
                </p>

                <ul className="space-y-2 mb-6 text-xs text-slate-300 border-t border-white/[0.07] pt-4">
                  {program.skills.map((skill) => (
                    <li key={skill} className="flex items-start gap-2.5">
                      <span className="text-[#65E828] font-bold leading-4" aria-hidden="true">
                        –
                      </span>
                      <span>{skill}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-4 border-t border-white/[0.07] flex items-center justify-between gap-4">
                  <span className="text-xs text-slate-400 leading-snug">
                    {program.outcome}
                  </span>
                  <button
                    type="button"
                    onClick={() => onSelectProgram(program.title)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#65E828] hover:text-[#7BF244] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-ring py-1"
                  >
                    <span>Enquire</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
