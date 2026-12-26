import { IMAGES } from '../data/aureliaData';
import { EditorialImage } from './EditorialImage';

interface HeroSectionProps {
  onExploreMenu: () => void;
  onReserveClick: () => void;
}

export function HeroSection({ onExploreMenu, onReserveClick }: HeroSectionProps) {
  const scrollToIntro = () => {
    const el = document.getElementById('introduction');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-[100svh] flex items-center bg-[#101010] overflow-hidden"
    >
      <EditorialImage
        src={IMAGES.heroDish}
        alt="Seared langoustine with saffron emulsion plated on matte charcoal stoneware at AURELIA"
        className="absolute inset-0 w-full h-full object-cover object-center"
      />
      {/* Layered directional scrims for crisp contrast across viewports */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#101010]/95 via-[#101010]/70 to-[#101010]/20"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#101010] via-transparent to-[#101010]/45"
      />

      <div className="relative z-10 max-w-7xl mx-auto w-full px-6 lg:px-16 pt-28 pb-24">
        <div className="max-w-2xl flex flex-col items-start gap-6">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] font-medium tracking-[0.22em] uppercase text-[#c6a66b]">
            <span>Chennai</span>
            <span aria-hidden="true" className="text-[#c6a66b]/50">
              ·
            </span>
            <span>Haute Cuisine</span>
            <span aria-hidden="true" className="text-[#c6a66b]/50">
              ·
            </span>
            <span>An Artful Dining Experience</span>
          </div>

          <h1 className="font-headline text-[clamp(2.5rem,5vw,4.25rem)] leading-[1.08] tracking-[-0.015em] text-[#f5f0e8] text-balance font-normal">
            Where Every Moment Becomes a Masterpiece.
          </h1>

          <p className="text-base lg:text-[17px] leading-[1.65] tracking-[0.01em] text-[#f5f0e8]/85 max-w-prose">
            An artful expression of flavour, crafted with passion.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-3">
            <button
              type="button"
              onClick={onExploreMenu}
              className="inline-flex items-center justify-center px-7 py-3.5 bg-[#101010]/65 backdrop-blur-sm text-[#f5f0e8] border border-[#f5f0e8]/80 hover:bg-[#292929] hover:border-[#c6a66b] hover:text-[#c6a66b] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c6a66b] rounded-sm text-[11px] font-semibold tracking-[0.2em] uppercase whitespace-nowrap transition-colors duration-200 cursor-pointer"
            >
              Explore Our Menu
            </button>

            <button
              type="button"
              onClick={onReserveClick}
              className="inline-flex items-center justify-center px-7 py-3.5 bg-[#c6a66b] text-[#101010] hover:bg-[#aa8c54] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c6a66b] focus-visible:ring-offset-2 focus-visible:ring-offset-[#101010] rounded-sm text-[11px] font-semibold tracking-[0.2em] uppercase whitespace-nowrap transition-colors duration-200 cursor-pointer"
            >
              Reserve a Table
            </button>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <button
        type="button"
        onClick={scrollToIntro}
        aria-label="Scroll to philosophy section"
        className="hidden sm:flex absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex-col items-center gap-2.5 text-[#b4aa9b] hover:text-[#c6a66b] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c6a66b] rounded-sm cursor-pointer"
      >
        <span className="text-[10px] font-medium tracking-[0.26em] uppercase">Scroll</span>
        <span aria-hidden="true" className="w-px h-9 bg-[#c6a66b]/70" />
      </button>
    </section>
  );
}
