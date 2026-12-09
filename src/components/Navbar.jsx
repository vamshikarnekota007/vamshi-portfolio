import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Download, Menu, X } from 'lucide-react';
import { NAV_LINKS, PERSONAL_INFO } from '../data/portfolioData';

export default function Navbar({ activeSection }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleMobileNavClick = (e, id) => {
    e.preventDefault();
    setMobileOpen(false);
    const target = document.getElementById(id);
    if (target) {
      setTimeout(() => {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 60);
    }
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-[#EAE8E2]/14 bg-[#0B0B0D]/92 backdrop-blur-md'
          : 'border-b border-transparent bg-[#0B0B0D]/70 backdrop-blur-sm'
      }`}
    >
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3.5 sm:px-8"
      >
        {/* Editorial Masthead Brand */}
        <a
          href="#hero"
          className="group inline-flex items-center gap-3 rounded py-0.5 pr-2"
        >
          <span className="flex h-9 w-9 items-center justify-center border border-[#F4C940]/60 bg-[#121216] font-display text-xs font-bold tracking-widest text-[#EAE8E2] transition-colors group-hover:bg-[#F4C940] group-hover:text-[#0B0B0D]">
            {PERSONAL_INFO.initials}
          </span>
          <div className="flex flex-col">
            <span className="font-display text-sm font-bold tracking-tight text-[#EAE8E2]">
              {PERSONAL_INFO.displayName}
            </span>
            <span className="font-mono text-[10px] tracking-[0.18em] text-[#9E9B93] uppercase">
              Full Stack · Java
            </span>
          </div>
        </a>

        {/* Desktop Editorial Index Links */}
        <ul className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative block px-3.5 py-2 font-mono text-xs tracking-wider uppercase transition-colors ${
                    isActive
                      ? 'text-[#0B0B0D]'
                      : 'text-[#EAE8E2]/80 hover:text-[#F4C940]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="navActivePill"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 bg-[#F4C940]"
                    />
                  )}
                  <span className="relative z-10 font-medium">{link.label}</span>
                </a>
              </li>
            );
          })}
        </ul>

        {/* Right Resume CTA + Mobile Drawer Trigger */}
        <div className="flex items-center gap-3">
          <motion.a
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.97 }}
            href={PERSONAL_INFO.resumeUrl}
            download={PERSONAL_INFO.resumeFilename}
            className="hidden items-center gap-2 border border-[#EAE8E2]/25 bg-[#121216] px-4 py-2 font-mono text-[11px] font-semibold tracking-wider text-[#EAE8E2] uppercase transition-colors hover:border-[#F4C940] hover:bg-[#F4C940] hover:text-[#0B0B0D] sm:inline-flex"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Resume PDF</span>
          </motion.a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center border border-[#EAE8E2]/20 bg-[#121216] text-[#EAE8E2] transition-colors hover:border-[#F4C940] lg:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-drawer"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-[#EAE8E2]/14 bg-[#0B0B0D]/98 backdrop-blur-lg lg:hidden"
          >
            <div className="mx-auto flex max-w-6xl flex-col gap-1 px-5 py-5 sm:px-8">
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <a
                    key={link.id}
                    href={`#${link.id}`}
                    onClick={(e) => handleMobileNavClick(e, link.id)}
                    className={`flex items-center justify-between border-b border-[#EAE8E2]/10 py-3.5 font-mono text-xs tracking-[0.16em] uppercase transition-colors ${
                      isActive ? 'text-[#F4C940]' : 'text-[#EAE8E2]/85 hover:text-[#F4C940]'
                    }`}
                  >
                    <span>{link.label}</span>
                    {isActive && (
                      <span className="h-2 w-2 bg-[#F4C940]" aria-hidden="true" />
                    )}
                  </a>
                );
              })}

              <a
                href={PERSONAL_INFO.resumeUrl}
                download={PERSONAL_INFO.resumeFilename}
                onClick={() => setMobileOpen(false)}
                className="mt-4 inline-flex items-center justify-center gap-2 bg-[#F4C940] px-4 py-3 font-mono text-xs font-semibold tracking-wider text-[#0B0B0D] uppercase"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download Resume</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
