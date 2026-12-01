import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { BRAND, RoutePath } from '../data/studioData';
import { EASE_ARCHITECTURAL, MagneticWrap } from './ScrollPrimitives';

interface NavbarProps {
  currentRoute: RoutePath;
  onNavigate: (route: RoutePath) => void;
}

const NAV_LINKS: { label: string; route: RoutePath }[] = [
  { label: 'Home', route: '/' },
  { label: 'Work', route: '/work' },
  { label: 'Services', route: '/services' },
  { label: 'Studio', route: '/studio' },
  { label: 'Contact', route: '/contact' },
];

export default function Navbar({ currentRoute, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
  }, [currentRoute]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleLinkClick = (route: RoutePath) => {
    setMobileOpen(false);
    onNavigate(route);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 md:bg-white/88 md:backdrop-blur-md border-b border-[#D4E5FA]">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-8 h-[68px] sm:h-[76px] flex items-center justify-between gap-4 sm:gap-8">
        {/* Zone 1: Prominent Top-Left Brand Mark */}
        <button
          type="button"
          onClick={() => handleLinkClick('/')}
          className="flex items-center gap-2.5 sm:gap-3.5 text-left whitespace-nowrap shrink-0 group cursor-pointer focus-visible:rounded-xl"
          aria-label="URBAN DESIGNERS Home"
        >
          <motion.span
            whileHover={{ scale: 1.07, rotate: -3 }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 400, damping: 22 }}
            className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl border border-[#FACC15] bg-[#FDE047] overflow-hidden flex items-center justify-center shrink-0 shadow-sm"
          >
            <img
              src={BRAND.logos.yellowBg}
              alt="URBAN DESIGNERS logo"
              className="w-full h-full object-cover scale-105"
              referrerPolicy="no-referrer"
            />
          </motion.span>
          <span className="font-display font-bold text-base sm:text-xl tracking-tight text-[#0F1F45] group-hover:text-[#1D4ED8] transition-colors duration-150 whitespace-nowrap shrink-0">
            URBAN DESIGNERS
          </span>
        </button>

        {/* Zone 2: Clean single-line text navigation links with gliding indicator */}
        <nav className="hidden md:flex items-center gap-8" aria-label="Primary Navigation">
          {NAV_LINKS.map((item) => {
            const isActive = currentRoute === item.route;
            return (
              <button
                key={item.route}
                type="button"
                onClick={() => handleLinkClick(item.route)}
                className={`relative py-2.5 text-sm font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer ${
                  isActive
                    ? 'text-[#1D4ED8]'
                    : 'text-[#4A6085] hover:text-[#0F1F45]'
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-active-underline"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-[1px] h-[2.5px] rounded-full bg-[#1D4ED8]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <MagneticWrap className="hidden sm:inline-block">
            <button
              type="button"
              onClick={() => handleLinkClick('/contact')}
              className="inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-xl shadow-sm shadow-[#1D4ED8]/20 transition-all duration-150 hover:-translate-y-0.5 whitespace-nowrap shrink-0 cursor-pointer"
            >
              Get a Quote
            </button>
          </MagneticWrap>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl border border-[#D4E5FA] bg-[#F2F8FF] text-[#0F1F45] hover:border-[#1D4ED8] hover:text-[#1D4ED8] transition-colors duration-150 cursor-pointer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Animated Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.22, ease: EASE_ARCHITECTURAL }}
            className="md:hidden bg-[#F4F9FF] border-b border-[#D4E5FA] px-4 py-5 space-y-2 shadow-lg shadow-[#1D4ED8]/10 max-h-[calc(100dvh-68px)] overflow-y-auto"
          >
            <nav className="flex flex-col space-y-1" aria-label="Mobile Navigation">
              {NAV_LINKS.map((item, idx) => {
                const isActive = currentRoute === item.route;
                return (
                  <motion.button
                    key={item.route}
                    type="button"
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.2, delay: idx * 0.04, ease: EASE_ARCHITECTURAL }}
                    onClick={() => handleLinkClick(item.route)}
                    className={`w-full text-left px-3.5 py-3 rounded-xl text-base font-semibold transition-colors duration-150 cursor-pointer ${
                      isActive
                        ? 'bg-[#1D4ED8] text-white'
                        : 'text-[#0F1F45] hover:bg-white'
                    }`}
                  >
                    {item.label}
                  </motion.button>
                );
              })}
            </nav>

            <div className="pt-3 border-t border-[#D4E5FA] flex flex-col gap-2.5">
              <button
                type="button"
                onClick={() => handleLinkClick('/contact')}
                className="w-full py-3 px-4 rounded-xl bg-[#FDE047] text-[#0F1F45] font-bold text-sm text-center hover:bg-[#FACC15] transition-colors cursor-pointer"
              >
                Get a Quote
              </button>
              <div className="flex items-center justify-between text-xs text-[#4A6085] px-1 pt-1">
                <a href={`tel:+91${BRAND.phones[0].raw}`} className="hover:text-[#1D4ED8] font-medium">
                  {BRAND.phones[0].display}
                </a>
                <a
                  href={`mailto:${BRAND.email}`}
                  className="hover:text-[#1D4ED8] font-medium truncate max-w-[190px]"
                >
                  {BRAND.email}
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
