interface FooterProps {
  onReserveClick: () => void;
}

export function Footer({ onReserveClick }: FooterProps) {
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <footer id="contact" className="bg-[#101010] border-t border-[#362f25]">
      <div className="max-w-7xl mx-auto px-6 lg:px-16 py-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12">
        <div className="lg:col-span-4 flex flex-col gap-3">
          <span className="font-headline text-2xl tracking-[0.2em] text-[#f5f0e8] uppercase">
            AURELIA
          </span>
          <p className="text-xs tracking-[0.14em] uppercase text-[#c6a66b]">
            An Artful Dining Experience.
          </p>
          <p className="text-sm leading-[1.65] text-[#b4aa9b] max-w-xs pt-1">
            Contemporary haute cuisine celebrating seasonal provenance and quiet luxury in Chennai.
          </p>
        </div>

        <div className="lg:col-span-3 flex flex-col gap-2.5">
          <span className="text-[11px] font-medium tracking-[0.2em] uppercase text-[#c6a66b]">
            Location
          </span>
          <p className="text-sm leading-[1.6] text-[#f5f0e8]">
            14 Khader Nawaz Khan Road
            <br />
            Nungambakkam, Chennai 600006
          </p>
          <p className="font-mono text-xs text-[#b4aa9b] tabular-nums pt-0.5">+91 44 2833 4910</p>
          <a
            href="mailto:concierge@aureliachennai.in"
            className="text-xs text-[#b4aa9b] hover:text-[#c6a66b] transition-colors"
          >
            concierge@aureliachennai.in
          </a>
        </div>

        <div className="lg:col-span-3 flex flex-col gap-2.5">
          <span className="text-[11px] font-medium tracking-[0.2em] uppercase text-[#c6a66b]">
            Opening Hours
          </span>
          <p className="text-sm text-[#f5f0e8]">Tuesday – Sunday</p>
          <p className="font-mono text-sm text-[#b4aa9b] tabular-nums">6:30 PM – 11:30 PM</p>
          <p className="text-xs text-[#998f81]">Monday: Closed</p>
        </div>

        <div className="lg:col-span-2 flex flex-col gap-2.5">
          <span className="text-[11px] font-medium tracking-[0.2em] uppercase text-[#c6a66b]">
            Navigate
          </span>
          <button
            type="button"
            onClick={() => scrollToSection('menu')}
            className="text-left text-sm text-[#f5f0e8] hover:text-[#c6a66b] transition-colors cursor-pointer"
          >
            Seasonal Menu
          </button>
          <button
            type="button"
            onClick={onReserveClick}
            className="text-left text-sm text-[#f5f0e8] hover:text-[#c6a66b] transition-colors cursor-pointer"
          >
            Reservations
          </button>
          <span className="text-xs text-[#b4aa9b] pt-1">@aurelia.chennai</span>
        </div>
      </div>

      <div className="border-t border-[#362f25]">
        <div className="max-w-7xl mx-auto px-6 lg:px-16 py-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-center sm:text-left">
          <p className="text-xs text-[#998f81]">© 2026 AURELIA. All rights reserved.</p>
          <p className="text-[11px] tracking-[0.2em] uppercase text-[#998f81]">Chennai, India</p>
        </div>
      </div>
    </footer>
  );
}
