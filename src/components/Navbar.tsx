import { useEffect, useState } from 'react';
import { Menu, MessageCircle, X } from 'lucide-react';
import { BUSINESS } from '../data/projects';
import { buildWhatsAppUrl } from '../utils/ori';

export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'about', label: 'About', href: '#about' },
  { id: 'services', label: 'Services', href: '#services' },
  { id: 'work', label: 'Our work', href: '#work' },
  { id: 'process', label: 'Process', href: '#process' },
  { id: 'pricing', label: 'Pricing', href: '#pricing' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

interface NavbarProps {
  activeSection: string;
}

export default function Navbar({ activeSection }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileOpen]);

  const waUrl = buildWhatsAppUrl();

  return (
    <>
      <header
        className={`sticky top-0 z-40 h-16 md:h-[72px] w-full bg-[#FAF8F3]/95 backdrop-blur-sm transition-colors duration-150 ${
          scrolled ? 'border-b border-[#DDD8CC]' : 'border-b border-transparent'
        }`}
      >
        <div className="mx-auto flex h-full max-w-[1280px] items-center justify-between gap-8 px-6 md:px-10 lg:px-16">
          {/* Zone 1: Brand lockup (switches to symbol only on narrow phones per brand.md §15) */}
          <a
            href="#top"
            className="flex items-center shrink-0 focus-visible:outline-2 focus-visible:outline-[#2347C8] rounded-[4px]"
            aria-label="ORI DEV — Web Architecture, back to top"
          >
            <img
              src="/assets/ori/logo-lockup-dark.png"
              alt="ORI DEV — Web Architecture"
              className="hidden sm:block h-9 w-auto object-contain"
              referrerPolicy="no-referrer"
            />
            <img
              src="/assets/ori/logo-symbol-dark.png"
              alt="ORI DEV"
              className="block sm:hidden h-9 w-9 object-contain"
              referrerPolicy="no-referrer"
            />
          </a>

          {/* Zone 2: Concise single-line navigation links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-5 lg:gap-8"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  className={`relative py-2 text-[14px] lg:text-[15px] font-medium tracking-[0.01em] whitespace-nowrap shrink-0 transition-colors duration-150 ${
                    isActive
                      ? 'text-[#161616]'
                      : 'text-[#5F5C55] hover:text-[#161616]'
                  }`}
                >
                  {item.label}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 bottom-0 h-[2px] bg-[#2347C8] transition-transform duration-200 origin-left ${
                      isActive ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Single primary action (desktop) + mobile menu toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href="#contact"
              className="hidden md:inline-flex h-11 items-center justify-center rounded-[6px] bg-[#161616] px-5 text-[15px] font-semibold tracking-[0.01em] text-[#FAF8F3] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#2B2B2B] active:scale-[0.99]"
            >
              Get in touch
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              className="inline-flex md:hidden h-11 w-11 items-center justify-center rounded-[6px] border border-[#DDD8CC] bg-[#FFFFFF] text-[#161616] transition-colors hover:bg-[#F0EDE6]"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Full-height Paper mobile navigation drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
          className="fixed inset-0 z-50 flex flex-col bg-[#FAF8F3] px-6 py-4 md:hidden"
        >
          <div className="flex h-12 items-center justify-between border-b border-[#DDD8CC] pb-4">
            <a
              href="#top"
              onClick={() => setMobileOpen(false)}
              className="flex items-center gap-2.5"
            >
              <img
                src="/assets/ori/logo-lockup-dark.png"
                alt="ORI DEV — Web Architecture"
                className="h-8 w-auto object-contain"
                referrerPolicy="no-referrer"
              />
            </a>
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label="Close navigation menu"
              className="inline-flex h-11 w-11 items-center justify-center rounded-[6px] border border-[#DDD8CC] bg-[#FFFFFF] text-[#161616]"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <nav aria-label="Mobile navigation" className="mt-8 flex flex-col">
            {NAV_ITEMS.map((item, idx) => (
              <a
                key={item.id}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="flex items-baseline justify-between border-b border-[#DDD8CC] py-5 font-display text-[28px] font-semibold tracking-[-0.015em] text-[#161616] transition-colors hover:text-[#2347C8]"
              >
                <span>{item.label}</span>
                <span className="font-mono text-[12px] font-medium text-[#2347C8] tabular-nums">
                  0{idx + 1}
                </span>
              </a>
            ))}
          </nav>

          <div className="mt-auto space-y-3 pb-6 pt-8">
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="flex h-12 w-full items-center justify-center gap-2 rounded-[6px] bg-[#161616] px-6 text-[16px] font-semibold text-[#FAF8F3] transition-colors hover:bg-[#2B2B2B]"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Chat on WhatsApp</span>
            </a>
            <p className="text-center text-[14px] text-[#5F5C55]">
              WhatsApp: {BUSINESS.whatsappDisplay} · {BUSINESS.location}
            </p>
          </div>
        </div>
      )}
    </>
  );
}
