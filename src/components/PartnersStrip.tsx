import { useState } from 'react';
import { ASSETS } from '../config/site';

export function PartnersStrip() {
  const [failed, setFailed] = useState(false);

  return (
    <section
      aria-label="Curriculum and technology ecosystem logos"
      className="bg-[#020408] border-b border-white/[0.08] py-10 md:py-12"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="text-center md:text-left max-w-sm">
          <p className="text-sm font-semibold text-white">
            Technology Learning Ecosystem
          </p>
          <p className="text-xs text-slate-400 mt-1 leading-relaxed">
            Supporting structured practical training across networking, software, and digital foundations.
          </p>
        </div>

        <div className="flex items-center justify-center w-full md:w-auto">
          {failed ? (
            <div className="flex items-center gap-6 text-slate-300 text-sm font-medium">
              <span>The Open University</span>
              <span aria-hidden="true" className="text-slate-600">·</span>
              <span>Cisco Networking Academy Partner</span>
            </div>
          ) : (
            <div className="bg-black rounded-xl border border-white/[0.08] px-6 py-3 sm:px-8 sm:py-4">
              <img
                src={ASSETS.partnersBanner}
                alt="The Open University and Cisco Networking Academy Partner"
                referrerPolicy="no-referrer"
                onError={() => setFailed(true)}
                className="h-12 sm:h-16 md:h-[72px] w-auto object-contain mx-auto mix-blend-lighten"
              />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
