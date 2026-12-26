import { useEffect, useState, type FormEvent } from 'react';
import { Check, Trash2, X } from 'lucide-react';

export interface SavedReservation {
  id: string;
  reference: string;
  guests: string;
  date: string;
  seating: string;
  experience: string;
  name: string;
  email: string;
  phone: string;
  notes: string;
  createdAt: string;
}

interface ReservationModalProps {
  isOpen: boolean;
  initialNote?: string;
  reservations: SavedReservation[];
  onClose: () => void;
  onAddReservation: (reservation: SavedReservation) => void;
  onCancelReservation: (id: string) => void;
}

const GUEST_OPTIONS = ['2 Guests', '4 Guests', '6 Guests', 'Private Salon (8–14)'];
const SEATING_OPTIONS = ['6:30 PM', '7:30 PM', '8:30 PM', '9:30 PM'];
const EXPERIENCE_OPTIONS = [
  'À La Carte Dining',
  'Nine-Course Chef’s Tasting',
  'Tasting + Sommelier Wine Flight',
  'Private Dining Salon Inquiry',
];

function getNextOpenDateString(): string {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  // Closed Mondays (day === 1)
  if (d.getDay() === 1) {
    d.setDate(d.getDate() + 1);
  }
  return d.toISOString().split('T')[0];
}

function isMondayDate(dateStr: string): boolean {
  if (!dateStr) return false;
  const [y, m, d] = dateStr.split('-').map(Number);
  if (!y || !m || !d) return false;
  const dt = new Date(y, m - 1, d);
  return dt.getDay() === 1;
}

function generateReference(): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let suffix = '';
  for (let i = 0; i < 4; i++) {
    suffix += chars[Math.floor(Math.random() * chars.length)];
  }
  return `AUR-${suffix}`;
}

export function ReservationModal({
  isOpen,
  initialNote = '',
  reservations,
  onClose,
  onAddReservation,
  onCancelReservation,
}: ReservationModalProps) {
  const [view, setView] = useState<'form' | 'confirmed' | 'list'>('form');
  const [guests, setGuests] = useState(GUEST_OPTIONS[0]);
  const [date, setDate] = useState(getNextOpenDateString);
  const [seating, setSeating] = useState(SEATING_OPTIONS[1]);
  const [experience, setExperience] = useState(EXPERIENCE_OPTIONS[0]);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [latest, setLatest] = useState<SavedReservation | null>(null);

  useEffect(() => {
    if (isOpen) {
      setView('form');
      setError('');
      setNotes(initialNote ? `Interested in: ${initialNote}` : '');
    }
  }, [isOpen, initialNote]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError('');

    if (!name.trim()) {
      setError('Please enter your full name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address for confirmation.');
      return;
    }
    if (isMondayDate(date)) {
      setError('AURELIA is closed on Mondays. Please select Tuesday through Sunday.');
      return;
    }

    const record: SavedReservation = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      reference: generateReference(),
      guests,
      date,
      seating,
      experience,
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      notes: notes.trim(),
      createdAt: new Date().toISOString(),
    };

    onAddReservation(record);
    setLatest(record);
    setView('confirmed');
    setName('');
    setEmail('');
    setPhone('');
    setNotes('');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#101010]/85 backdrop-blur-sm p-4 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="reservation-modal-title"
      onClick={onClose}
    >
      <div
        className="bg-[#1c1b1b] border border-[#362f25] rounded-sm max-w-xl w-full p-6 sm:p-9 my-auto flex flex-col gap-6"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-[#362f25] pb-4">
          <div>
            <span className="text-[11px] font-medium tracking-[0.22em] uppercase text-[#c6a66b]">
              Concierge
            </span>
            <h3
              id="reservation-modal-title"
              className="font-headline text-2xl sm:text-3xl text-[#f5f0e8] font-normal mt-1"
            >
              {view === 'list' ? 'Your Reservations' : 'Reserve Your Table'}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close reservation dialog"
            className="text-[#b4aa9b] hover:text-[#f5f0e8] p-1.5 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Sub-view Switcher when user has saved bookings */}
        {reservations.length > 0 && view !== 'confirmed' && (
          <div className="flex items-center gap-2 border-b border-[#362f25] pb-4">
            <button
              type="button"
              onClick={() => setView('form')}
              className={`px-4 py-2 text-[11px] font-medium tracking-[0.18em] uppercase rounded-sm transition-colors cursor-pointer ${
                view === 'form'
                  ? 'bg-[#c6a66b] text-[#101010]'
                  : 'text-[#b4aa9b] border border-[#362f25] hover:text-[#f5f0e8]'
              }`}
            >
              New Request
            </button>
            <button
              type="button"
              onClick={() => setView('list')}
              className={`px-4 py-2 text-[11px] font-medium tracking-[0.18em] uppercase rounded-sm transition-colors cursor-pointer ${
                view === 'list'
                  ? 'bg-[#c6a66b] text-[#101010]'
                  : 'text-[#b4aa9b] border border-[#362f25] hover:text-[#f5f0e8]'
              }`}
            >
              Saved Bookings ({reservations.length})
            </button>
          </div>
        )}

        {/* Form View */}
        {view === 'form' && (
          <form onSubmit={handleSubmit} className="flex flex-col gap-4" noValidate>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="flex flex-col gap-1.5">
                <span className="text-[10px] font-medium tracking-[0.2em] uppercase text-[#b4aa9b]">
                  Guests
                </span>
                <select
                  value={guests}
                  onChange={(e) => setGuests(e.target.value)}
                  className="bg-[#101010] border border-[#362f25] text-[#f5f0e8] text-sm rounded-sm px-3.5 py-2.5 focus:outline-none focus:border-[#c6a66b]"
                >
                  {GUEST_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="text-[10px] font-medium tracking-[0.2em] uppercase text-[#b4aa9b]">
                  Evening Date
                </span>
                <input
                  type="date"
                  value={date}
                  min={new Date().toISOString().split('T')[0]}
                  onChange={(e) => {
                    setDate(e.target.value);
                    if (isMondayDate(e.target.value)) {
                      setError('AURELIA is closed on Mondays. Please pick Tuesday – Sunday.');
                    } else if (error.includes('Monday')) {
                      setError('');
                    }
                  }}
                  className="bg-[#101010] border border-[#362f25] text-[#f5f0e8] text-sm font-mono rounded-sm px-3.5 py-2.5 focus:outline-none focus:border-[#c6a66b]"
                />
              </label>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="flex flex-col gap-1.5">
                <span className="text-[10px] font-medium tracking-[0.2em] uppercase text-[#b4aa9b]">
                  Seating Time
                </span>
                <select
                  value={seating}
                  onChange={(e) => setSeating(e.target.value)}
                  className="bg-[#101010] border border-[#362f25] text-[#f5f0e8] text-sm font-mono rounded-sm px-3.5 py-2.5 focus:outline-none focus:border-[#c6a66b]"
                >
                  {SEATING_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="text-[10px] font-medium tracking-[0.2em] uppercase text-[#b4aa9b]">
                  Experience
                </span>
                <select
                  value={experience}
                  onChange={(e) => setExperience(e.target.value)}
                  className="bg-[#101010] border border-[#362f25] text-[#f5f0e8] text-sm rounded-sm px-3.5 py-2.5 focus:outline-none focus:border-[#c6a66b]"
                >
                  {EXPERIENCE_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <label className="flex flex-col gap-1.5">
              <span className="text-[10px] font-medium tracking-[0.2em] uppercase text-[#b4aa9b]">
                Full Name
              </span>
              <input
                type="text"
                required
                placeholder="Ananya Krishnan"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="bg-[#101010] border border-[#362f25] text-[#f5f0e8] placeholder:text-[#998f81]/60 text-sm rounded-sm px-3.5 py-2.5 focus:outline-none focus:border-[#c6a66b]"
              />
            </label>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="flex flex-col gap-1.5">
                <span className="text-[10px] font-medium tracking-[0.2em] uppercase text-[#b4aa9b]">
                  Email Address
                </span>
                <input
                  type="email"
                  required
                  placeholder="ananya@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="bg-[#101010] border border-[#362f25] text-[#f5f0e8] placeholder:text-[#998f81]/60 text-sm rounded-sm px-3.5 py-2.5 focus:outline-none focus:border-[#c6a66b]"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="text-[10px] font-medium tracking-[0.2em] uppercase text-[#b4aa9b]">
                  Phone (Optional)
                </span>
                <input
                  type="tel"
                  placeholder="+91 98400 12345"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="bg-[#101010] border border-[#362f25] text-[#f5f0e8] placeholder:text-[#998f81]/60 text-sm font-mono rounded-sm px-3.5 py-2.5 focus:outline-none focus:border-[#c6a66b]"
                />
              </label>
            </div>

            <label className="flex flex-col gap-1.5">
              <span className="text-[10px] font-medium tracking-[0.2em] uppercase text-[#b4aa9b]">
                Dietary or Occasion Notes
              </span>
              <textarea
                rows={2}
                placeholder="Allergies, celebration, or wine pairing preferences"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="bg-[#101010] border border-[#362f25] text-[#f5f0e8] placeholder:text-[#998f81]/60 text-sm rounded-sm px-3.5 py-2.5 focus:outline-none focus:border-[#c6a66b] resize-none"
              />
            </label>

            {error && (
              <p role="alert" className="text-xs text-[#ff897d] border border-[#de3730]/50 bg-[#de3730]/10 px-3.5 py-2.5 rounded-sm">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="mt-2 w-full py-3.5 bg-[#c6a66b] text-[#101010] hover:bg-[#aa8c54] rounded-sm text-[11px] font-semibold tracking-[0.2em] uppercase transition-colors duration-200 cursor-pointer"
            >
              Confirm Request
            </button>
          </form>
        )}

        {/* Confirmation View */}
        {view === 'confirmed' && latest && (
          <div className="flex flex-col gap-5 py-2">
            <div className="flex items-center gap-3 text-[#c6a66b]">
              <span className="w-8 h-8 rounded-full border border-[#c6a66b] inline-flex items-center justify-center shrink-0">
                <Check className="w-4 h-4" />
              </span>
              <span className="font-mono text-xs tracking-[0.2em] uppercase">
                Reference {latest.reference}
              </span>
            </div>
            <p className="text-base leading-[1.7] text-[#f5f0e8]">
              Thank you, {latest.name}. Your evening request has been saved and our maître d’ will
              confirm your table shortly.
            </p>
            <dl className="grid grid-cols-2 gap-4 border-t border-b border-[#362f25] py-4 text-sm">
              <div>
                <dt className="text-[10px] tracking-[0.2em] uppercase text-[#998f81]">Date</dt>
                <dd className="font-mono text-[#f5f0e8] mt-1 tabular-nums">{latest.date}</dd>
              </div>
              <div>
                <dt className="text-[10px] tracking-[0.2em] uppercase text-[#998f81]">Seating</dt>
                <dd className="font-mono text-[#f5f0e8] mt-1 tabular-nums">{latest.seating}</dd>
              </div>
              <div>
                <dt className="text-[10px] tracking-[0.2em] uppercase text-[#998f81]">Party</dt>
                <dd className="text-[#f5f0e8] mt-1">{latest.guests}</dd>
              </div>
              <div>
                <dt className="text-[10px] tracking-[0.2em] uppercase text-[#998f81]">
                  Experience
                </dt>
                <dd className="text-[#f5f0e8] mt-1">{latest.experience}</dd>
              </div>
            </dl>
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onClose}
                className="px-6 py-2.5 bg-[#c6a66b] text-[#101010] hover:bg-[#aa8c54] rounded-sm text-[11px] font-semibold tracking-[0.2em] uppercase transition-colors cursor-pointer"
              >
                Done
              </button>
              <button
                type="button"
                onClick={() => setView('list')}
                className="px-6 py-2.5 border border-[#362f25] text-[#f5f0e8] hover:border-[#c6a66b] hover:text-[#c6a66b] rounded-sm text-[11px] font-medium tracking-[0.2em] uppercase transition-colors cursor-pointer"
              >
                View Saved Bookings
              </button>
            </div>
          </div>
        )}

        {/* Saved Bookings View */}
        {view === 'list' && (
          <div className="flex flex-col gap-4 max-h-[55vh] overflow-y-auto pr-1">
            {reservations.length === 0 ? (
              <p className="text-sm text-[#b4aa9b] py-6 text-center">
                No reservation requests saved yet.
              </p>
            ) : (
              reservations.map((booking) => (
                <div
                  key={booking.id}
                  className="bg-[#101010] border border-[#362f25] rounded-sm p-4 flex flex-col gap-2"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className="font-mono text-xs text-[#c6a66b] tracking-[0.14em]">
                        {booking.reference}
                      </span>
                      <p className="font-headline text-lg text-[#f5f0e8] mt-0.5">{booking.name}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onCancelReservation(booking.id)}
                      aria-label={`Cancel reservation ${booking.reference}`}
                      className="text-[#998f81] hover:text-[#ff897d] p-1 transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#b4aa9b] font-mono tabular-nums">
                    <span>{booking.date}</span>
                    <span aria-hidden="true">·</span>
                    <span>{booking.seating}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-body">{booking.guests}</span>
                  </div>
                  <p className="text-xs text-[#998f81]">{booking.experience}</p>
                  {booking.notes && (
                    <p className="text-xs text-[#b4aa9b] border-t border-[#362f25] pt-2 mt-1">
                      {booking.notes}
                    </p>
                  )}
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
}
