import { useEffect, useState } from 'react';
import { ExperienceSection } from './components/ExperienceSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { MenuSection } from './components/MenuSection';
import { Navbar } from './components/Navbar';
import { ReservationModal, type SavedReservation } from './components/ReservationModal';
import { StoryAndGallery } from './components/StoryAndGallery';

const STORAGE_KEY = 'aurelia_reservations_v1';
const SECTION_IDS = ['home', 'our-story', 'menu', 'gallery', 'contact'];

function loadReservations(): SavedReservation[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [reservationOpen, setReservationOpen] = useState(false);
  const [reservationNote, setReservationNote] = useState('');
  const [reservations, setReservations] = useState<SavedReservation[]>(loadReservations);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(reservations));
    } catch {
      // Ignore storage quota errors
    }
  }, [reservations]);

  useEffect(() => {
    const handleScroll = () => {
      const marker = window.scrollY + 180;
      let current = 'home';
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= marker) {
          current = id;
        }
      }
      setActiveSection(current);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const openReservation = (note = '') => {
    setReservationNote(note);
    setReservationOpen(true);
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleAddReservation = (record: SavedReservation) => {
    setReservations((prev) => [record, ...prev]);
  };

  const handleCancelReservation = (id: string) => {
    setReservations((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#101010] text-[#f5f0e8]">
      <Navbar
        activeSection={activeSection}
        reservationCount={reservations.length}
        onReserveClick={() => openReservation()}
      />

      <main className="flex-1">
        <HeroSection
          onExploreMenu={() => scrollToSection('menu')}
          onReserveClick={() => openReservation()}
        />

        <ExperienceSection
          onDiscoverStory={() => scrollToSection('our-story')}
          onReserveClick={() => openReservation()}
        />

        <MenuSection onReserveWithNote={(dishName) => openReservation(dishName)} />

        <StoryAndGallery />

        {/* 7. Reservation Call-to-Action Band */}
        <section className="py-20 lg:py-28 bg-[#292929] border-t border-[#362f25]">
          <div className="max-w-3xl mx-auto px-6 lg:px-16 text-center flex flex-col items-center gap-6">
            <span className="text-[11px] font-medium tracking-[0.22em] uppercase text-[#c6a66b]">
              Evening Reservations
            </span>
            <h2 className="font-headline text-[clamp(2rem,3.6vw,2.75rem)] leading-[1.16] tracking-[-0.01em] text-[#f5f0e8] text-balance font-normal">
              Your Table Awaits.
            </h2>
            <p className="text-base lg:text-[17px] leading-[1.7] text-[#b4aa9b] max-w-xl">
              We welcome guests for dinner service Tuesday through Sunday. Private dining salon
              inquiries are accommodated by prior arrangement.
            </p>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => openReservation()}
                className="inline-flex items-center justify-center px-9 py-3.5 bg-[#c6a66b] text-[#101010] hover:bg-[#aa8c54] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c6a66b] focus-visible:ring-offset-2 focus-visible:ring-offset-[#292929] rounded-sm text-[11px] font-semibold tracking-[0.2em] uppercase whitespace-nowrap transition-colors duration-200 cursor-pointer"
              >
                Reserve Your Experience
              </button>
            </div>
          </div>
        </section>
      </main>

      <Footer onReserveClick={() => openReservation()} />

      <ReservationModal
        isOpen={reservationOpen}
        initialNote={reservationNote}
        reservations={reservations}
        onClose={() => setReservationOpen(false)}
        onAddReservation={handleAddReservation}
        onCancelReservation={handleCancelReservation}
      />
    </div>
  );
}
