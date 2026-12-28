import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { MTechLogoMark } from './MTechLogo';
import { SITE_CONFIG } from '../config/site';

interface NavbarProps {
  onNavigateRegister: () => void;
}

const NAV_LINKS = [
  { label: 'Programs', href: '#programs' },
  { label: 'Experience', href: '#experience' },
  { label: 'Graduation', href: '#graduation' },
  { label: 'Partners', href: '#partners' },
  { label: 'Contact', href: '#contact' },
] as const;

export function Navbar({ onNavigateRegister }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleLinkClick = () => setMobileOpen(false);

  const handleRegisterClick = () => {
    setMobileOpen(false);
    onNavigateRegister();
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-200 ${
        scrolled || mobileOpen
          ? 'bg-[#050A14]/95 backdrop-blur-md border-b border-white/10'
          : 'bg-[#050A14]/70 backdrop-blur-sm border-b border-white/[0.05]'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 md:h-20 flex items-center justify-between gap-8">
        {/* Zone 1: Brand Wordmark */}
        <a
          href="#top"
          className="flex items-center gap-2.5 text-white font-display font-bold text-lg tracking-tight whitespace-nowrap shrink-0 focus-ring rounded-md"
        >
          <MTechLogoMark className="w-7 h-7 shrink-0" />
          <span>{SITE_CONFIG.brandName}</span>
        </a>

        {/* Zone 2: Single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-300"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-white transition-colors duration-150 whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-[#65E828] focus-ring"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary action + mobile menu trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={handleRegisterClick}
            className="hidden md:inline-flex items-center justify-center px-5 py-2.5 rounded-lg bg-[#65E828] text-[#040B06] font-semibold text-sm hover:bg-[#7BF244] active:scale-[0.98] transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-ring"
          >
            Register Now
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-slate-200 hover:text-white hover:bg-white/10 transition-colors cursor-pointer focus-ring"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden bg-[#050A14] border-b border-white/10 px-5 pt-3 pb-6"
        >
          <div className="flex flex-col divide-y divide-white/[0.06]">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleLinkClick}
                className="py-3.5 text-base font-medium text-slate-200 hover:text-[#65E828] transition-colors flex items-center justify-between min-h-[44px]"
              >
                {link.label}
              </a>
            ))}
          </div>
          <div className="mt-5">
            <button
              type="button"
              onClick={handleRegisterClick}
              className="w-full min-h-[48px] rounded-lg bg-[#65E828] text-[#040B06] font-semibold text-base hover:bg-[#7BF244] transition-colors cursor-pointer"
            >
              Register Now
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
