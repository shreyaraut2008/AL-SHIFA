import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { clinicConfig } from '../config/clinicConfig';
import { CalendarIcon, MenuIcon, CloseIcon } from './Icons';

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [menuOrigin, setMenuOrigin] = useState('calc(100% - 36px) -8px');
  const menuButtonRef = useRef(null);
  const menuPanelRef = useRef(null);
  const { pathname } = useLocation();
  const { brand, navigation, booking } = clinicConfig;

  const isActive = (to) => (to === '/' ? pathname === '/' : pathname.startsWith(to));
  const closeMobileMenu = useCallback(() => {
    setMobileOpen(false);
    menuButtonRef.current?.focus();
  }, []);

  // Close mobile menu automatically on route change
  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useLayoutEffect(() => {
    if (!mobileOpen || !menuButtonRef.current || !menuPanelRef.current) return;

    const updateOrigin = () => {
      const trigger = menuButtonRef.current.getBoundingClientRect();
      const header = menuPanelRef.current.parentElement;
      const headerBounds = header.getBoundingClientRect();
      setMenuOrigin(
        `${trigger.left + trigger.width / 2 - headerBounds.left}px ${
          trigger.top + trigger.height / 2 - headerBounds.bottom
        }px`,
      );
    };

    updateOrigin();
    window.addEventListener('resize', updateOrigin);
    return () => window.removeEventListener('resize', updateOrigin);
  }, [mobileOpen]);

  // Prevent background scroll when mobile menu is open
  useEffect(() => {
    if (!mobileOpen) {
      document.body.style.overflow = '';
      return;
    }
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  useEffect(() => {
    if (!mobileOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        closeMobileMenu();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [closeMobileMenu, mobileOpen]);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#E2E5DF]/60 bg-[#F8F7F2]/95 backdrop-blur-md transition-colors">
      <div className="mx-auto flex max-w-[1440px] items-center justify-between px-4 py-4 sm:px-6 md:py-3.5 lg:px-8 lg:py-4">
        {/* Left: Brand Logo & Wordmark */}
        <Link
          to="/"
          className="group flex shrink-0 items-center gap-2.5 focus:outline-none sm:gap-3"
          aria-label={`${brand.name} ${brand.subtitle} Home`}
        >
          <div className="h-11 w-11 shrink-0 sm:h-12 sm:w-12">
            <img
              src={brand.logoSrc}
              alt={brand.logoAlt}
              className="h-full w-full object-contain"
            />
          </div>
          <div className="flex flex-col leading-none">
            <span className="text-[18px] font-extrabold tracking-tight text-[#123F26] sm:text-[22px]">
              {brand.name}
            </span>
            <div className="mt-0.5 flex items-center gap-1.5 sm:gap-2">
              <span className="h-px w-4 bg-[#4A564D]/40 sm:w-5" />
              <span className="text-[10px] font-semibold tracking-[0.2em] text-[#2F3A32] sm:text-[11px]">
                {brand.subtitle}
              </span>
              <span className="h-px w-4 bg-[#4A564D]/40 sm:w-5" />
            </div>
            <span className="mt-1 hidden text-[10.5px] font-medium text-[#4A564D] sm:block">
              {brand.tagline}
            </span>
          </div>
        </Link>

        <span
          className="mx-4 hidden h-12 w-px shrink-0 bg-[#194426]/20 xl:block"
          aria-hidden="true"
        />

        {/* Center: Desktop Navigation Links */}
        <nav className="hidden flex-1 items-center justify-center gap-1 xl:flex" aria-label="Primary Navigation">
          {navigation.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              aria-current={isActive(item.to) ? 'page' : undefined}
              className={`whitespace-nowrap rounded-full px-4 py-1.5 text-[14px] font-medium transition-colors duration-200 ${
                isActive(item.to)
                  ? 'bg-[#E4EBD9] text-[#123F26]'
                  : 'text-[#2F3A32] hover:bg-[#E4EBD9]/50 hover:text-[#194426]'
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Right: Primary CTA + Mobile Toggle */}
        <div className="flex shrink-0 items-center gap-2.5 sm:gap-3">
          <Link
            to={booking.to}
            data-magnetic
            className="hidden items-center gap-2 whitespace-nowrap rounded-full bg-[#0C3B1A] px-5 py-2.5 text-[14px] font-medium text-white shadow-xs transition-all duration-200 hover:bg-[#194426] sm:inline-flex"
          >
            <CalendarIcon className="h-4 w-4 shrink-0 text-white/90" />
            <span data-magnetic-label>{booking.navLabel}</span>
          </Link>

          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl text-[#123F26] transition-colors hover:bg-[#E4EBD9]/60 xl:hidden"
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-panel"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {mobileOpen ? <CloseIcon className="h-6 w-6" /> : <MenuIcon className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <div
        id="mobile-navigation-panel"
        ref={menuPanelRef}
        className="mobile-nav-panel xl:hidden"
        data-open={mobileOpen}
        aria-hidden={!mobileOpen}
        style={{ transformOrigin: menuOrigin }}
      >
        <nav className="flex flex-col space-y-1" aria-label="Mobile Navigation">
          {navigation.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              onClick={closeMobileMenu}
              aria-current={isActive(item.to) ? 'page' : undefined}
              tabIndex={mobileOpen ? 0 : -1}
              className={`flex min-h-[44px] items-center rounded-xl px-4 py-2.5 text-[15px] font-medium transition-colors ${
                isActive(item.to)
                  ? 'bg-[#E4EBD9] text-[#123F26]'
                  : 'text-[#2F3A32] hover:bg-[#E4EBD9]/50 hover:text-[#194426]'
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="mt-4 border-t border-[#E2E5DF] pt-4">
          <Link
            to={booking.to}
            onClick={closeMobileMenu}
            data-magnetic
            tabIndex={mobileOpen ? 0 : -1}
            className="flex min-h-[48px] w-full items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#0C3B1A] px-5 py-3 text-[15px] font-medium text-white transition-colors hover:bg-[#194426]"
          >
            <CalendarIcon className="h-4 w-4 shrink-0 text-white/90" />
            <span data-magnetic-label>{booking.navLabel}</span>
          </Link>
        </div>
      </div>
    </header>
  );
}
