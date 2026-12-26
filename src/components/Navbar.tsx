import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  activeSection: string;
  reservationCount: number;
  onReserveClick: () => void;
}

const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'our-story', label: 'Our Story' },
  { id: 'menu', label: 'Menu' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'contact', label: 'Contact' },
];

export function Navbar({ activeSection, reservationCount, onReserveClick }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavSelect = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-colors duration-300 ${
        scrolled || mobileMenuOpen
          ? 'bg-[#101010]/95 backdrop-blur-md border-b border-[#362f25]'
          : 'bg-gradient-to-b from-[#101010]/90 via-[#101010]/45 to-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-16 h-20 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line brand wordmark */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavSelect('home');
          }}
          className="font-headline text-2xl tracking-[0.22em] text-[#f5f0e8] uppercase whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c6a66b] rounded-sm"
        >
          AURELIA
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-7 lg:gap-9">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavSelect(link.id);
                }}
                className={`relative text-[11px] font-medium tracking-[0.2em] uppercase whitespace-nowrap shrink-0 py-1 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c6a66b] rounded-sm ${
                  isActive ? 'text-[#c6a66b]' : 'text-[#f5f0e8]/90 hover:text-[#c6a66b]'
                }`}
              >
                {link.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 -bottom-0.5 h-px bg-[#c6a66b] transition-transform duration-200 origin-left ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onReserveClick}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 bg-[#c6a66b] text-[#101010] hover:bg-[#aa8c54] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c6a66b] focus-visible:ring-offset-2 focus-visible:ring-offset-[#101010] rounded-sm text-[11px] font-semibold tracking-[0.2em] uppercase whitespace-nowrap shrink-0 transition-colors duration-200 cursor-pointer"
          >
            Reserve a Table{reservationCount > 0 ? ` (${reservationCount})` : ''}
          </button>

          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 text-[#f5f0e8] hover:text-[#c6a66b] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c6a66b] rounded-sm transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-[#362f25] bg-[#101010]">
          <nav aria-label="Mobile Navigation" className="px-6 py-6 flex flex-col gap-5">
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavSelect(link.id);
                }}
                className={`text-xs font-medium tracking-[0.22em] uppercase transition-colors ${
                  activeSection === link.id ? 'text-[#c6a66b]' : 'text-[#f5f0e8]'
                }`}
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onReserveClick();
              }}
              className="mt-2 w-full py-3 bg-[#c6a66b] text-[#101010] hover:bg-[#aa8c54] rounded-sm text-xs font-semibold tracking-[0.2em] uppercase transition-colors cursor-pointer"
            >
              Reserve a Table{reservationCount > 0 ? ` (${reservationCount})` : ''}
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
