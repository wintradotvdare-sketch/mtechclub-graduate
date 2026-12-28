import { ASSETS, EXPERIENCE_ITEMS } from '../config/site';
import { LabPhoto } from './LabPhoto';

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="bg-[#03060C] py-20 md:py-28 border-b border-white/[0.08]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-14 md:mb-16">
          <div className="lg:col-span-7">
            <p className="text-sm font-medium text-[#65E828] mb-3">
              The Student Experience
            </p>
            <h2 className="font-display font-bold text-white text-[clamp(2rem,3.6vw,3rem)] leading-[1.1] tracking-tight">
              Learn by building, testing, and solving together.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-slate-300 text-base leading-relaxed">
              Inside our labs, students work with dedicated mentors across interactive lessons, team engineering tables, and live technology demonstrations.
            </p>
          </div>
        </div>

        {/* Alternating Editorial Showcase */}
        <div className="space-y-12 md:space-y-16">
          {EXPERIENCE_ITEMS.map((item, idx) => {
            const isReversed = idx % 2 === 1;
            return (
              <div
                key={item.id}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
              >
                <div
                  className={`lg:col-span-7 ${
                    isReversed ? 'lg:order-2' : 'lg:order-1'
                  }`}
                >
                  <div className="rounded-2xl overflow-hidden border border-white/10 bg-[#0A1224]">
                    <LabPhoto
                      src={item.image}
                      alt={item.imageAlt}
                      aspectClass="aspect-[16/10]"
                      cropBottomBanner={item.cropBottomBanner ?? true}
                      imageHeightPercent={126}
                    />
                  </div>
                </div>

                <div
                  className={`lg:col-span-5 ${
                    isReversed ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  <div className="flex items-center gap-2 text-xs text-slate-400 mb-3">
                    <span className="font-mono text-[#65E828] tabular-nums">
                      0{idx + 1}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{item.label}</span>
                  </div>
                  <h3 className="font-display font-bold text-white text-2xl sm:text-3xl leading-tight mb-4">
                    {item.title}
                  </h3>
                  <p className="text-slate-300 text-base leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Official High-Resolution Brand Identity & Kit Showcase (replaces small blurry logo thumbnail) */}
        <div className="mt-20 pt-14 border-t border-white/[0.08]">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-sm font-medium text-[#65E828] mb-2">
                Official Club Identity
              </p>
              <h3 className="font-display font-bold text-white text-2xl sm:text-3xl leading-tight">
                Same Vision. Same Team. MTech Club Lagos.
              </h3>
            </div>
            <p className="text-slate-400 text-sm max-w-md leading-relaxed">
              Every cohort wears the official black, white, and lime-green MTech Club Lagos identity—representing excellence, progress, and innovation.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <figure className="rounded-2xl overflow-hidden border border-white/10 bg-[#0B1220]">
              <LabPhoto
                src={ASSETS.kitBlack}
                alt="MTech Club Lagos official black and lime-green jersey and cap brand identity"
                aspectClass="aspect-[3/2]"
                cropBottomBanner={false}
                fit="contain"
                backdropClass="bg-[#0B1220]"
              />
              <figcaption className="px-5 py-3.5 border-t border-white/[0.07] text-xs text-slate-300 flex items-center justify-between gap-3">
                <span className="font-medium text-white">Black &amp; Lime Club Kit</span>
                <span className="text-slate-400">Excellence · Progress</span>
              </figcaption>
            </figure>

            <figure className="rounded-2xl overflow-hidden border border-white/10 bg-[#0B1220]">
              <LabPhoto
                src={ASSETS.kitWhite}
                alt="MTech Club Lagos official white and lime-green jersey and cap brand identity"
                aspectClass="aspect-[3/2]"
                cropBottomBanner={false}
                fit="contain"
                backdropClass="bg-[#D8DDE3]"
              />
              <figcaption className="px-5 py-3.5 border-t border-white/[0.07] text-xs text-slate-300 flex items-center justify-between gap-3 bg-[#0A1224]">
                <span className="font-medium text-white">White &amp; Lime Club Kit</span>
                <span className="text-slate-400">Focus · Future</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
