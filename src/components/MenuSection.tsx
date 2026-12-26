import { useMemo, useState } from 'react';
import { Utensils, X } from 'lucide-react';
import {
  MENU_CATEGORIES,
  MENU_ITEMS,
  type MenuCategory,
  type MenuItem,
} from '../data/aureliaData';

interface MenuSectionProps {
  onReserveWithNote: (dishName: string) => void;
}

export function MenuSection({ onReserveWithNote }: MenuSectionProps) {
  const [activeCategory, setActiveCategory] = useState<MenuCategory>('all');
  const [showFullMenu, setShowFullMenu] = useState(false);
  const [selectedDish, setSelectedDish] = useState<MenuItem | null>(null);

  const visibleItems = useMemo(() => {
    if (activeCategory === 'all') {
      return showFullMenu ? MENU_ITEMS : MENU_ITEMS.filter((item) => item.featured);
    }
    return MENU_ITEMS.filter((item) => item.category === activeCategory);
  }, [activeCategory, showFullMenu]);

  return (
    <>
      <section id="menu" className="py-20 lg:py-28 bg-[#101010] border-t border-[#362f25]">
        <div className="max-w-7xl mx-auto px-6 lg:px-16 flex flex-col gap-12">
          <div className="flex flex-col items-center text-center gap-3.5 max-w-2xl mx-auto">
            <span className="text-[11px] font-medium tracking-[0.22em] uppercase text-[#c6a66b]">
              Autumn / Winter Tasting
            </span>
            <h2 className="font-headline text-[clamp(2rem,3.6vw,2.75rem)] leading-[1.16] tracking-[-0.01em] text-[#f5f0e8] text-balance font-normal">
              Signature Menu
            </h2>
            <p className="text-sm lg:text-[15px] leading-[1.65] text-[#b4aa9b]">
              A curated selection from our seasonal tasting and à la carte repertoire. Select any
              course for provenance and cellar pairing notes.
            </p>
          </div>

          {/* Interactive Course Filter Bar */}
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
            {MENU_CATEGORIES.map((category) => {
              const isActive = activeCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => {
                    setActiveCategory(category.id);
                    if (category.id !== 'all') {
                      setShowFullMenu(true);
                    }
                  }}
                  className={`px-4 py-2 rounded-sm text-[11px] font-medium tracking-[0.18em] uppercase whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c6a66b] cursor-pointer ${
                    isActive
                      ? 'bg-[#c6a66b] text-[#101010]'
                      : 'bg-transparent text-[#b4aa9b] border border-[#362f25] hover:border-[#c6a66b]/60 hover:text-[#f5f0e8]'
                  }`}
                >
                  {category.label}
                </button>
              );
            })}
          </div>

          {/* Menu Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-14 gap-y-10 border-t border-b border-[#362f25] py-12">
            {visibleItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedDish(item)}
                className="group text-left flex flex-col gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c6a66b] rounded-sm p-2 -m-2 transition-colors hover:bg-[#1c1b1b]/60 cursor-pointer"
              >
                <div className="flex items-baseline justify-between gap-4 border-b border-[#362f25] pb-2.5">
                  <h3 className="font-headline text-[22px] lg:text-2xl leading-[1.25] text-[#f5f0e8] group-hover:text-[#c6a66b] transition-colors font-normal">
                    {item.name}
                  </h3>
                  <span className="font-mono text-sm text-[#c6a66b] tabular-nums shrink-0">
                    {item.price}
                  </span>
                </div>
                <p className="text-sm leading-[1.65] text-[#b4aa9b] pt-0.5">{item.description}</p>
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#998f81] pt-1">
                  <span>{item.dietary}</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-[#c6a66b]/85 group-hover:text-[#c6a66b] transition-colors">
                    View Pairing
                  </span>
                </div>
              </button>
            ))}
          </div>

          {/* Toggle full menu */}
          <div className="flex justify-center">
            <button
              type="button"
              onClick={() => {
                if (activeCategory !== 'all') {
                  setActiveCategory('all');
                  setShowFullMenu(true);
                } else {
                  setShowFullMenu((prev) => !prev);
                }
              }}
              className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-transparent text-[#c6a66b] border border-[#c6a66b] hover:bg-[#c6a66b] hover:text-[#101010] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c6a66b] rounded-sm text-[11px] font-semibold tracking-[0.2em] uppercase transition-colors duration-200 cursor-pointer"
            >
              <Utensils className="w-4 h-4 stroke-[1.5]" aria-hidden="true" />
              <span>
                {activeCategory === 'all' && showFullMenu
                  ? 'Show Featured Selection'
                  : 'View Full Menu'}
              </span>
            </button>
          </div>
        </div>
      </section>

      {/* Course Detail & Pairing Modal */}
      {selectedDish && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#101010]/85 backdrop-blur-sm p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="dish-modal-title"
          onClick={() => setSelectedDish(null)}
        >
          <div
            className="bg-[#1c1b1b] border border-[#362f25] rounded-sm max-w-lg w-full p-8 flex flex-col gap-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#362f25] pb-4">
              <div>
                <span className="text-[11px] font-medium tracking-[0.2em] uppercase text-[#c6a66b]">
                  {selectedDish.dietary}
                </span>
                <h3
                  id="dish-modal-title"
                  className="font-headline text-3xl text-[#f5f0e8] font-normal mt-1.5"
                >
                  {selectedDish.name}
                </h3>
              </div>
              <button
                type="button"
                aria-label="Close course details"
                onClick={() => setSelectedDish(null)}
                className="text-[#b4aa9b] hover:text-[#f5f0e8] p-1 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex items-baseline justify-between">
              <span className="text-xs uppercase tracking-[0.18em] text-[#998f81]">
                À La Carte
              </span>
              <span className="font-mono text-base text-[#c6a66b] tabular-nums">
                {selectedDish.price}
              </span>
            </div>

            <p className="text-[15px] leading-[1.7] text-[#f5f0e8]/90">{selectedDish.description}</p>
            <p className="text-sm leading-[1.65] text-[#b4aa9b]">{selectedDish.courseNote}</p>

            <dl className="grid grid-cols-1 gap-3 border-t border-[#362f25] pt-4 text-sm">
              <div className="flex flex-col gap-0.5">
                <dt className="text-[10px] uppercase tracking-[0.2em] text-[#998f81]">
                  Provenance
                </dt>
                <dd className="text-[#f5f0e8]">{selectedDish.provenance}</dd>
              </div>
              <div className="flex flex-col gap-0.5">
                <dt className="text-[10px] uppercase tracking-[0.2em] text-[#998f81]">
                  Sommelier Pairing
                </dt>
                <dd className="text-[#c6a66b]">{selectedDish.pairing}</dd>
              </div>
              <div className="flex flex-col gap-0.5">
                <dt className="text-[10px] uppercase tracking-[0.2em] text-[#998f81]">Allergens</dt>
                <dd className="text-[#b4aa9b]">{selectedDish.allergens}</dd>
              </div>
            </dl>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  const name = selectedDish.name;
                  setSelectedDish(null);
                  onReserveWithNote(name);
                }}
                className="flex-1 py-3 px-5 bg-[#c6a66b] text-[#101010] hover:bg-[#aa8c54] rounded-sm text-[11px] font-semibold tracking-[0.2em] uppercase transition-colors cursor-pointer whitespace-nowrap"
              >
                Reserve &amp; Request Course
              </button>
              <button
                type="button"
                onClick={() => setSelectedDish(null)}
                className="py-3 px-5 border border-[#362f25] text-[#f5f0e8] hover:border-[#c6a66b] hover:text-[#c6a66b] rounded-sm text-[11px] font-medium tracking-[0.2em] uppercase transition-colors cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
