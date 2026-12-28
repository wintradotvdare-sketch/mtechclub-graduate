import { useEffect, useState } from 'react';
import { ArrowRight, ChevronDown, ChevronLeft, ChevronRight } from 'lucide-react';
import { HERO_SLIDES, PROGRAMS, SITE_CONFIG } from '../config/site';
import { LabPhoto } from './LabPhoto';

interface HeroSectionProps {
  onRegisterClick: () => void;
}

export function HeroSection({ onRegisterClick }: HeroSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const slideCount = HERO_SLIDES.length;

  useEffect(() => {
    if (isPaused) return;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slideCount);
    }, 5500);

    return () => window.clearInterval(timer);
  }, [isPaused, slideCount]);

  const goPrev = () => {
    setActiveIndex((prev) => (prev - 1 + slideCount) % slideCount);
  };

  const goNext = () => {
    setActiveIndex((prev) => (prev + 1) % slideCount);
  };

  const activeSlide = HERO_SLIDES[activeIndex];

  return (
    <section
      id="top"
      className="relative bg-[#03060C] pt-20 md:pt-24 overflow-hidden border-b border-white/[0.08]"
    >
      {/* Subtle architectural lab grid + deep navy radial light */}
      <div className="absolute inset-0 lab-grid-bg opacity-60 pointer-events-none" aria-hidden="true" />
      <div
        className="absolute -top-40 right-[-10%] w-[640px] h-[640px] rounded-full bg-[#65E828]/[0.07] blur-[140px] pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-0 left-[-10%] w-[520px] h-[520px] rounded-full bg-[#133273]/[0.35] blur-[130px] pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 pt-10 pb-14 lg:pt-16 lg:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Copy Column */}
          <div className="lg:col-span-5 flex flex-col justify-center">
            <p className="text-sm font-medium text-[#65E828] tracking-wide mb-4">
              {SITE_CONFIG.tagline}
            </p>

            <h1 className="font-display font-bold text-white text-[clamp(2.5rem,5vw,4rem)] leading-[1.06] tracking-tight mb-5">
              Shape Tomorrow&apos;s Innovators.
            </h1>

            <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-xl mb-8">
              {SITE_CONFIG.heroSubheadline} Hands-on training in AI, coding, cybersecurity, CCNA networking, robotics, and computer hardware at Ajao Estate, Lagos.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onRegisterClick}
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-lg bg-[#65E828] text-[#040B06] font-semibold text-sm sm:text-base hover:bg-[#7BF244] active:scale-[0.98] transition-all duration-150 whitespace-nowrap cursor-pointer focus-ring min-h-[48px]"
              >
                <span>Register Now</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <a
                href="#programs"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg border border-white/15 text-white font-medium text-sm sm:text-base hover:bg-white/[0.06] hover:border-white/30 transition-all duration-150 whitespace-nowrap focus-ring min-h-[48px]"
              >
                <span>Explore Programs</span>
                <ChevronDown className="w-4 h-4 text-slate-400" aria-hidden="true" />
              </a>
            </div>

            <div className="mt-10 pt-6 border-t border-white/10 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-slate-400">
              <span>Ajao Estate, Lagos</span>
              <span aria-hidden="true" className="text-slate-600">·</span>
              <span>6 Practical Tracks</span>
              <span aria-hidden="true" className="text-slate-600">·</span>
              <span>Students, Parents &amp; Schools</span>
            </div>
          </div>

          {/* Right Hero Photography Slideshow */}
          <div
            className="lg:col-span-7 flex flex-col"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            onFocus={() => setIsPaused(true)}
            onBlur={() => setIsPaused(false)}
          >
            <div
              role="region"
              aria-roledescription="carousel"
              aria-label="MTech Club Lagos showcase slides"
              className="relative flex-1 rounded-2xl overflow-hidden border border-white/10 bg-[#081020] shadow-[0_32px_80px_-24px_rgba(0,0,0,0.85)] aspect-[16/10] lg:aspect-auto lg:min-h-[440px]"
            >
              {HERO_SLIDES.map((slide, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <div
                    key={slide.id}
                    aria-hidden={!isActive}
                    className={`absolute inset-0 transition-opacity duration-500 ease-out ${
                      isActive ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
                    }`}
                  >
                    <LabPhoto
                      src={slide.src}
                      alt={slide.alt}
                      aspectClass="w-full h-full"
                      cropBottomBanner={slide.cropBottomBanner}
                      imageHeightPercent={slide.imageHeightPercent}
                      fit={slide.fit}
                      backdropClass={slide.backdropClass}
                      priority={idx === 0}
                    />
                  </div>
                );
              })}

              {/* Prev / Next Navigation Controls */}
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous slide"
                className="absolute left-3 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-[#03060C]/75 hover:bg-[#03060C]/95 border border-white/20 text-white flex items-center justify-center transition-colors cursor-pointer focus-ring"
              >
                <ChevronLeft className="w-5 h-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label="Next slide"
                className="absolute right-3 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-[#03060C]/75 hover:bg-[#03060C]/95 border border-white/20 text-white flex items-center justify-center transition-colors cursor-pointer focus-ring"
              >
                <ChevronRight className="w-5 h-5" aria-hidden="true" />
              </button>

              {/* Measured bottom scrim + caption & slide selector */}
              <div
                className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#03060C]/92 via-[#03060C]/55 to-transparent z-20"
                aria-hidden="true"
              />
              <div className="absolute bottom-3.5 left-4 right-4 sm:bottom-4 sm:left-5 sm:right-5 z-30 flex flex-wrap items-end justify-between gap-3">
                <div className="min-w-0">
                  <div className="text-xs sm:text-sm font-semibold text-white truncate">
                    {activeSlide.captionTitle}
                  </div>
                  <div className="text-[11px] sm:text-xs text-slate-300 truncate">
                    {activeSlide.captionMeta}
                  </div>
                </div>

                <div
                  role="tablist"
                  aria-label="Select slide"
                  className="flex items-center gap-1.5 shrink-0"
                >
                  {HERO_SLIDES.map((slide, idx) => {
                    const selected = idx === activeIndex;
                    return (
                      <button
                        key={slide.id}
                        type="button"
                        role="tab"
                        aria-selected={selected}
                        aria-label={`Show slide ${idx + 1}: ${slide.captionTitle}`}
                        onClick={() => setActiveIndex(idx)}
                        className={`h-2 rounded-full transition-all duration-200 cursor-pointer focus-ring ${
                          selected
                            ? 'w-7 bg-[#65E828]'
                            : 'w-2.5 bg-white/40 hover:bg-white/75'
                        }`}
                      />
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Full-width bottom program track strip */}
        <div className="mt-12 pt-8 border-t border-white/[0.08] grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-x-6 gap-y-5">
          {PROGRAMS.map((program) => (
            <a
              key={program.id}
              href={`#program-${program.id}`}
              className="group block focus-ring rounded-md"
            >
              <div className="font-mono text-xs text-[#65E828] tabular-nums mb-1">
                {program.number}
              </div>
              <div className="text-sm font-medium text-slate-200 group-hover:text-white transition-colors leading-snug">
                {program.shortTitle}
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
