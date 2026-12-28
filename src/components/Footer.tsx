import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl, SITE_CONFIG } from '../config/site';
import { MTechLogoMark } from './MTechLogo';

interface FooterProps {
  onOpenAdmin: () => void;
}

export function Footer({ onOpenAdmin }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#020408] text-slate-400 pt-16 pb-10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/[0.08]">
          {/* Brand */}
          <div className="md:col-span-5">
            <a
              href="#top"
              className="inline-flex items-center gap-2.5 text-white font-display font-bold text-lg tracking-tight mb-3 focus-ring rounded"
            >
              <MTechLogoMark className="w-7 h-7" />
              <span>{SITE_CONFIG.brandName}</span>
            </a>
            <p className="text-sm text-[#65E828] font-medium mb-3">
              {SITE_CONFIG.tagline}
            </p>
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              Practical technology education for students, graduating learners, parents, schools, and institutional partners in Lagos, Nigeria.
            </p>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold text-white mb-4">Explore</h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a href="#programs" className="hover:text-white transition-colors">
                  Programs
                </a>
              </li>
              <li>
                <a href="#experience" className="hover:text-white transition-colors">
                  Student Experience
                </a>
              </li>
              <li>
                <a href="#graduation" className="hover:text-white transition-colors">
                  Graduation
                </a>
              </li>
              <li>
                <a href="#partners" className="hover:text-white transition-colors">
                  Partnerships
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-white transition-colors">
                  FAQ
                </a>
              </li>
              <li>
                <a href="#register" className="hover:text-white transition-colors">
                  Register
                </a>
              </li>
            </ul>
          </div>

          {/* Contact & Social */}
          <div className="md:col-span-4">
            <h3 className="text-xs font-semibold text-white mb-4">Contact</h3>
            <address className="not-italic space-y-2 text-sm leading-relaxed">
              <p>{SITE_CONFIG.address}</p>
              <p>
                <a
                  href={SITE_CONFIG.phoneHref}
                  className="hover:text-white transition-colors font-mono tabular-nums"
                >
                  {SITE_CONFIG.phoneDisplay}
                </a>
              </p>
              <p>
                <a
                  href={SITE_CONFIG.emailHref}
                  className="hover:text-white transition-colors"
                >
                  {SITE_CONFIG.email}
                </a>
              </p>
            </address>

            <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[#65E828] hover:text-[#7BF244] transition-colors font-medium"
              >
                <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
              {SITE_CONFIG.socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.ariaLabel}
                  className="hover:text-white transition-colors"
                >
                  {social.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {year} {SITE_CONFIG.brandName}. All rights reserved.</p>
          <button
            type="button"
            onClick={onOpenAdmin}
            className="text-slate-400 hover:text-[#65E828] transition-colors cursor-pointer focus-ring rounded px-2 py-1"
          >
            Admin Portal
          </button>
        </div>
      </div>
    </footer>
  );
}
