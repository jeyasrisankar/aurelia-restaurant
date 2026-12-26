import { useState } from 'react';
import { ArrowRight, X } from 'lucide-react';
import { EXPERIENCE_PILLARS, type ExperiencePillar } from '../data/aureliaData';
import { EditorialImage } from './EditorialImage';

interface ExperienceSectionProps {
  onDiscoverStory: () => void;
  onReserveClick: () => void;
}

export function ExperienceSection({
  onDiscoverStory,
  onReserveClick,
}: ExperienceSectionProps) {
  const [selectedPillar, setSelectedPillar] = useState<ExperiencePillar | null>(null);

  return (
    <>
      {/* 2. Introduction / Philosophy Section */}
      <section
        id="introduction"
        className="py-20 lg:py-28 bg-[#101010] border-t border-[#362f25]"
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-end">
            <div className="lg:col-span-7 flex flex-col gap-5">
              <span className="text-[11px] font-medium tracking-[0.22em] uppercase text-[#c6a66b]">
                The Philosophy
              </span>
              <h2 className="font-headline text-[clamp(2rem,3.6vw,2.75rem)] leading-[1.16] tracking-[-0.01em] text-[#f5f0e8] text-balance font-normal">
                A Celebration of Culinary Art.
              </h2>
              <p className="text-base lg:text-[17px] leading-[1.7] text-[#b4aa9b] max-w-2xl">
                At AURELIA, every course begins with rare seasonal harvests, coastal provenance,
                and patient classical technique. Our kitchen pairs quiet restraint with bold
                sensory depth, served in an atmosphere of unhurried, memorable hospitality.
              </p>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={onDiscoverStory}
                  className="inline-flex items-center gap-2.5 text-[#c6a66b] hover:text-[#f5f0e8] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c6a66b] rounded-sm py-1 cursor-pointer"
                >
                  <span className="text-[11px] font-semibold tracking-[0.22em] uppercase">
                    Discover Our Story
                  </span>
                  <ArrowRight className="w-4 h-4 stroke-[1.5]" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-5 grid grid-cols-3 gap-6 pt-8 lg:pt-0 border-t lg:border-t-0 lg:border-l border-[#362f25] lg:pl-12">
              <div className="flex flex-col gap-1.5">
                <span className="font-headline text-3xl lg:text-4xl text-[#f5f0e8] tabular-nums">
                  32
                </span>
                <span className="text-[11px] tracking-[0.16em] uppercase text-[#b4aa9b]">
                  Intimate Seats
                </span>
              </div>
              <div className="flex flex-col gap-1.5">
                <span className="font-headline text-3xl lg:text-4xl text-[#f5f0e8] tabular-nums">
                  09
                </span>
                <span className="text-[11px] tracking-[0.16em] uppercase text-[#b4aa9b]">
                  Tasting Courses
                </span>
              </div>
              <div className="flex flex-col gap-1.5">
                <span className="font-headline text-3xl lg:text-4xl text-[#f5f0e8] whitespace-nowrap">
                  Tue–Sun
                </span>
                <span className="text-[11px] tracking-[0.16em] uppercase text-[#b4aa9b]">
                  Dinner Service
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Signature Experience */}
      <section className="py-20 lg:py-28 bg-[#1c1b1b] border-t border-[#362f25]">
        <div className="max-w-7xl mx-auto px-6 lg:px-16 flex flex-col gap-12 lg:gap-16">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#362f25] pb-8">
            <div className="flex flex-col gap-2.5 max-w-xl">
              <span className="text-[11px] font-medium tracking-[0.22em] uppercase text-[#c6a66b]">
                The Aurelia Standard
              </span>
              <h2 className="font-headline text-[clamp(2rem,3.6vw,2.75rem)] leading-[1.16] tracking-[-0.01em] text-[#f5f0e8] text-balance font-normal">
                Signature Experience
              </h2>
            </div>
            <p className="text-sm lg:text-[15px] leading-[1.65] text-[#b4aa9b] max-w-sm">
              Three pillars guide every evening—from morning market sourcing to the final pour at
              candlelight.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
            {EXPERIENCE_PILLARS.map((pillar) => (
              <button
                key={pillar.id}
                type="button"
                onClick={() => setSelectedPillar(pillar)}
                className="group text-left bg-[#101010] border border-[#362f25] hover:border-[#c6a66b]/60 rounded-sm overflow-hidden flex flex-col h-full transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c6a66b] cursor-pointer"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#292929]">
                  <EditorialImage
                    src={pillar.image}
                    alt={pillar.alt}
                    className="w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                  />
                </div>
                <div className="p-7 flex flex-col gap-3 flex-1">
                  <div className="flex items-center gap-2 text-[11px] font-medium tracking-[0.2em] uppercase text-[#c6a66b]">
                    <span className="font-mono tabular-nums">{pillar.index}</span>
                    <span aria-hidden="true">·</span>
                    <span>{pillar.kicker}</span>
                  </div>
                  <h3 className="font-headline text-2xl leading-[1.25] text-[#f5f0e8] font-normal">
                    {pillar.title}
                  </h3>
                  <p className="text-sm lg:text-[15px] leading-[1.65] text-[#b4aa9b] flex-1">
                    {pillar.description}
                  </p>
                  <span className="pt-2 inline-flex items-center gap-1.5 text-[11px] font-medium tracking-[0.18em] uppercase text-[#c6a66b]/90 group-hover:text-[#f5f0e8] transition-colors">
                    Read Note
                    <ArrowRight className="w-3.5 h-3.5 stroke-[1.5]" aria-hidden="true" />
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Pillar Detail Modal */}
      {selectedPillar && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#101010]/85 backdrop-blur-sm p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="pillar-modal-title"
          onClick={() => setSelectedPillar(null)}
        >
          <div
            className="bg-[#1c1b1b] border border-[#362f25] rounded-sm max-w-xl w-full overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="aspect-[16/9] w-full overflow-hidden bg-[#101010] relative">
              <EditorialImage
                src={selectedPillar.image}
                alt={selectedPillar.alt}
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                aria-label="Close detail dialog"
                onClick={() => setSelectedPillar(null)}
                className="absolute top-4 right-4 w-9 h-9 inline-flex items-center justify-center rounded-sm bg-[#101010]/80 text-[#f5f0e8] hover:text-[#c6a66b] transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-8 flex flex-col gap-4">
              <div className="flex items-center gap-2 text-[11px] tracking-[0.2em] uppercase text-[#c6a66b]">
                <span className="font-mono tabular-nums">{selectedPillar.index}</span>
                <span aria-hidden="true">·</span>
                <span>{selectedPillar.kicker}</span>
              </div>
              <h3
                id="pillar-modal-title"
                className="font-headline text-3xl text-[#f5f0e8] font-normal"
              >
                {selectedPillar.title}
              </h3>
              <p className="text-[15px] leading-[1.7] text-[#f5f0e8]/90">
                {selectedPillar.description}
              </p>
              <p className="text-sm leading-[1.7] text-[#b4aa9b] border-t border-[#362f25] pt-4">
                {selectedPillar.detail}
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setSelectedPillar(null);
                    onReserveClick();
                  }}
                  className="px-6 py-2.5 bg-[#c6a66b] text-[#101010] hover:bg-[#aa8c54] rounded-sm text-[11px] font-semibold tracking-[0.2em] uppercase transition-colors cursor-pointer"
                >
                  Reserve a Table
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedPillar(null)}
                  className="px-6 py-2.5 border border-[#362f25] text-[#f5f0e8] hover:border-[#c6a66b] hover:text-[#c6a66b] rounded-sm text-[11px] font-medium tracking-[0.2em] uppercase transition-colors cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
