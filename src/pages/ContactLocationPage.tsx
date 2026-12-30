import {useState, type FormEvent} from 'react';
import {
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
} from 'lucide-react';
import {RESTAURANT, getWhatsAppUrl} from '../data/restaurant';
import {SatelliteMapEmbed} from '../components/IconsAndMedia';

interface ReservationForm {
  name: string;
  phone: string;
  date: string;
  time: string;
  guests: string;
  occasion: string;
  notes: string;
}

const INITIAL_FORM: ReservationForm = {
  name: '',
  phone: '',
  date: '',
  time: '19:30',
  guests: '4',
  occasion: 'Family Dinner',
  notes: '',
};

export function ContactLocationPage() {
  const [form, setForm] = useState<ReservationForm>(INITIAL_FORM);
  const [errors, setErrors] = useState<Partial<Record<keyof ReservationForm, string>>>({});
  const [submitted, setSubmitted] = useState<ReservationForm | null>(null);

  const validate = (): boolean => {
    const next: Partial<Record<keyof ReservationForm, string>> = {};
    if (!form.name.trim()) next.name = 'Please enter your name.';
    const digits = form.phone.replace(/\D/g, '');
    if (digits.length < 7) next.phone = 'Please enter a valid contact number.';
    if (!form.date) next.date = 'Please choose a preferred date.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitted({...form});
  };

  const buildWhatsAppInquiry = (data: ReservationForm) => {
    const text = `Hello ${RESTAURANT.name}, I would like to reserve a table:\nName: ${data.name}\nPhone: ${data.phone}\nDate: ${data.date}\nTime: ${data.time}\nGuests: ${data.guests}\nOccasion: ${data.occasion}${data.notes ? `\nNotes: ${data.notes}` : ''}`;
    return getWhatsAppUrl(text);
  };

  return (
    <div className="animate-page-enter">
      {/* Page Header */}
      <section className="border-b border-[#E3D8C8] dark:border-[#2E2724] bg-[#F3ECE1] dark:bg-[#1E1A18]">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold text-[#8C6420] dark:text-[#E0B866]">
            Visit Us in Goa · {RESTAURANT.coordinates.label}
          </p>
          <h1 className="mt-2 font-display text-4xl sm:text-5xl font-bold text-[#1A1716] dark:text-[#F5EFE6]">
            Contact &amp; Location
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#4C443F] dark:text-[#C5BBB3]">
            Reserve a table for your family, call us directly, message on WhatsApp, or use the zoomed-in satellite pin below for accurate directions.
          </p>
        </div>
      </section>

      {/* Contact Details + Form */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Left: Editable Placeholders & Quick Actions */}
          <div className="space-y-8 lg:col-span-5">
            <div>
              <h2 className="font-display text-3xl font-bold text-[#1A1716] dark:text-[#F5EFE6]">
                Reach {RESTAURANT.name}
              </h2>
              <p className="mt-2 text-sm text-[#5C534E] dark:text-[#B8AEA6]">
                Bracketed items below are clearly marked editable placeholders ready for your exact venue details.
              </p>
            </div>

            <div className="space-y-5 border-y border-[#E3D8C8] dark:border-[#2E2724] py-6">
              <div className="flex items-start gap-3">
                <MapPin className="mt-1 h-5 w-5 shrink-0 text-[#6B1D2F] dark:text-[#E0B866]" aria-hidden="true" />
                <div>
                  <h3 className="text-sm font-semibold text-[#1A1716] dark:text-[#F5EFE6]">
                    Street Address
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-[#4C443F] dark:text-[#C5BBB3]">
                    {RESTAURANT.address.line1}
                    <br />
                    {RESTAURANT.address.line2}
                    <br />
                    {RESTAURANT.address.cityStatePin}
                  </p>
                  <p className="mt-1 text-xs text-[#6F655E] dark:text-[#A99F97] tabular-nums">
                    GPS: {RESTAURANT.coordinates.label}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="mt-1 h-5 w-5 shrink-0 text-[#6B1D2F] dark:text-[#E0B866]" aria-hidden="true" />
                <div className="w-full">
                  <h3 className="text-sm font-semibold text-[#1A1716] dark:text-[#F5EFE6]">
                    Opening Hours
                  </h3>
                  <dl className="mt-2 space-y-1.5 text-sm">
                    {RESTAURANT.hours.map((row) => (
                      <div key={row.days} className="flex items-baseline justify-between gap-4">
                        <dt className="text-[#4C443F] dark:text-[#C5BBB3]">{row.days}</dt>
                        <dd className="font-medium text-[#1A1716] dark:text-[#F5EFE6] tabular-nums shrink-0">
                          {row.time}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="mt-1 h-5 w-5 shrink-0 text-[#6B1D2F] dark:text-[#E0B866]" aria-hidden="true" />
                <div>
                  <h3 className="text-sm font-semibold text-[#1A1716] dark:text-[#F5EFE6]">
                    Phone &amp; WhatsApp
                  </h3>
                  <a
                    href={RESTAURANT.phone.telHref}
                    className="mt-1 block text-sm font-medium text-[#6B1D2F] dark:text-[#E0B866] hover:underline tabular-nums"
                  >
                    {RESTAURANT.phone.display}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="mt-1 h-5 w-5 shrink-0 text-[#6B1D2F] dark:text-[#E0B866]" aria-hidden="true" />
                <div>
                  <h3 className="text-sm font-semibold text-[#1A1716] dark:text-[#F5EFE6]">
                    Email
                  </h3>
                  <p className="mt-1 text-sm text-[#4C443F] dark:text-[#C5BBB3]">
                    {RESTAURANT.email}
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a
                href={RESTAURANT.phone.telHref}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-[#6B1D2F] px-5 py-2.5 text-sm font-semibold text-[#FAF6F0] transition-colors hover:bg-[#551524] whitespace-nowrap"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>Call Restaurant</span>
              </a>
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md border border-[#D4C5B2] dark:border-[#3E3531] bg-[#FFFFFF] dark:bg-[#241F1E] px-5 py-2.5 text-sm font-semibold text-[#1A1716] dark:text-[#F5EFE6] transition-colors hover:border-[#6B1D2F] dark:hover:border-[#E0B866] whitespace-nowrap"
              >
                <MessageCircle className="h-4 w-4 text-[#1F7A4C] dark:text-[#5CD093]" aria-hidden="true" />
                <span>WhatsApp Chat</span>
              </a>
              <a
                href={RESTAURANT.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md border border-[#6B1D2F]/35 dark:border-[#E0B866]/45 px-5 py-2.5 text-sm font-semibold text-[#6B1D2F] dark:text-[#E0B866] transition-colors hover:bg-[#6B1D2F]/5 dark:hover:bg-[#E0B866]/10 whitespace-nowrap"
              >
                <Navigation className="h-4 w-4" aria-hidden="true" />
                <span>Get Directions</span>
              </a>
            </div>
          </div>

          {/* Right: Table Reservation & Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="rounded-lg border border-[#E3D8C8] dark:border-[#2E2724] bg-[#FFFFFF] dark:bg-[#201C1A] p-6 sm:p-8">
              <h2 className="font-display text-3xl font-bold text-[#1A1716] dark:text-[#F5EFE6]">
                Table Reservation &amp; Inquiry
              </h2>
              <p className="mt-1.5 text-sm text-[#5C534E] dark:text-[#B8AEA6]">
                Request seating for lunch, dinner, or private family celebrations. You can also send the completed request directly on WhatsApp.
              </p>

              {submitted ? (
                <div className="mt-8 rounded-lg border border-[#2A6F46]/30 dark:border-[#5CD093]/35 bg-[#F2F8F4] dark:bg-[#192620] p-6">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-[#1F7A4C] dark:text-[#5CD093]" aria-hidden="true" />
                    <div>
                      <h3 className="font-display text-2xl font-semibold text-[#1A1716] dark:text-[#F5EFE6]">
                        Reservation Request Prepared
                      </h3>
                      <p className="mt-1.5 text-sm text-[#3A4A40] dark:text-[#CBE3D4]">
                        Thank you, <span className="font-semibold">{submitted.name}</span>. Your table request for{' '}
                        <span className="font-semibold tabular-nums">{submitted.guests} guests</span> on{' '}
                        <span className="font-semibold tabular-nums">{submitted.date}</span> at{' '}
                        <span className="font-semibold tabular-nums">{submitted.time}</span> ({submitted.occasion}) is ready to confirm with our host team.
                      </p>
                      <div className="mt-5 flex flex-wrap items-center gap-3">
                        <a
                          href={buildWhatsAppInquiry(submitted)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[42px] items-center gap-2 rounded-md bg-[#1F7A4C] px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#18633D] whitespace-nowrap"
                        >
                          <MessageCircle className="h-4 w-4" aria-hidden="true" />
                          <span>Send via WhatsApp</span>
                        </a>
                        <a
                          href={RESTAURANT.phone.telHref}
                          className="inline-flex min-h-[42px] items-center gap-2 rounded-md bg-[#6B1D2F] px-5 py-2 text-sm font-semibold text-[#FAF6F0] transition-colors hover:bg-[#551524] whitespace-nowrap"
                        >
                          <Phone className="h-4 w-4" aria-hidden="true" />
                          <span>Call to Confirm</span>
                        </a>
                        <button
                          type="button"
                          onClick={() => {
                            setSubmitted(null);
                            setForm(INITIAL_FORM);
                          }}
                          className="min-h-[42px] px-3 text-sm font-medium text-[#4C443F] dark:text-[#C5BBB3] hover:underline cursor-pointer"
                        >
                          New Request
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="res-name"
                        className="block text-sm font-medium text-[#1A1716] dark:text-[#F5EFE6]"
                      >
                        Full Name *
                      </label>
                      <input
                        id="res-name"
                        type="text"
                        value={form.name}
                        onChange={(e) => setForm({...form, name: e.target.value})}
                        placeholder="Your name"
                        className="mt-1.5 block w-full min-h-[44px] rounded-md border border-[#D4C5B2] dark:border-[#3E3531] bg-[#FAF6F0] dark:bg-[#181413] px-3.5 text-sm text-[#1A1716] dark:text-[#F5EFE6] placeholder:text-[#8E8279] focus:border-[#6B1D2F] dark:focus:border-[#E0B866] focus:outline-none"
                      />
                      {errors.name && (
                        <p className="mt-1 text-xs font-medium text-[#A32032] dark:text-[#F28C9A]">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="res-phone"
                        className="block text-sm font-medium text-[#1A1716] dark:text-[#F5EFE6]"
                      >
                        Phone / WhatsApp Number *
                      </label>
                      <input
                        id="res-phone"
                        type="tel"
                        value={form.phone}
                        onChange={(e) => setForm({...form, phone: e.target.value})}
                        placeholder="+91 XXXXX XXXXX"
                        className="mt-1.5 block w-full min-h-[44px] rounded-md border border-[#D4C5B2] dark:border-[#3E3531] bg-[#FAF6F0] dark:bg-[#181413] px-3.5 text-sm text-[#1A1716] dark:text-[#F5EFE6] placeholder:text-[#8E8279] tabular-nums focus:border-[#6B1D2F] dark:focus:border-[#E0B866] focus:outline-none"
                      />
                      {errors.phone && (
                        <p className="mt-1 text-xs font-medium text-[#A32032] dark:text-[#F28C9A]">
                          {errors.phone}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-3">
                    <div>
                      <label
                        htmlFor="res-date"
                        className="block text-sm font-medium text-[#1A1716] dark:text-[#F5EFE6]"
                      >
                        Date *
                      </label>
                      <input
                        id="res-date"
                        type="date"
                        value={form.date}
                        onChange={(e) => setForm({...form, date: e.target.value})}
                        className="mt-1.5 block w-full min-h-[44px] rounded-md border border-[#D4C5B2] dark:border-[#3E3531] bg-[#FAF6F0] dark:bg-[#181413] px-3.5 text-sm text-[#1A1716] dark:text-[#F5EFE6] tabular-nums focus:border-[#6B1D2F] dark:focus:border-[#E0B866] focus:outline-none"
                      />
                      {errors.date && (
                        <p className="mt-1 text-xs font-medium text-[#A32032] dark:text-[#F28C9A]">
                          {errors.date}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="res-time"
                        className="block text-sm font-medium text-[#1A1716] dark:text-[#F5EFE6]"
                      >
                        Preferred Time
                      </label>
                      <input
                        id="res-time"
                        type="time"
                        value={form.time}
                        onChange={(e) => setForm({...form, time: e.target.value})}
                        className="mt-1.5 block w-full min-h-[44px] rounded-md border border-[#D4C5B2] dark:border-[#3E3531] bg-[#FAF6F0] dark:bg-[#181413] px-3.5 text-sm text-[#1A1716] dark:text-[#F5EFE6] tabular-nums focus:border-[#6B1D2F] dark:focus:border-[#E0B866] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="res-guests"
                        className="block text-sm font-medium text-[#1A1716] dark:text-[#F5EFE6]"
                      >
                        Guests
                      </label>
                      <select
                        id="res-guests"
                        value={form.guests}
                        onChange={(e) => setForm({...form, guests: e.target.value})}
                        className="mt-1.5 block w-full min-h-[44px] rounded-md border border-[#D4C5B2] dark:border-[#3E3531] bg-[#FAF6F0] dark:bg-[#181413] px-3.5 text-sm text-[#1A1716] dark:text-[#F5EFE6] tabular-nums focus:border-[#6B1D2F] dark:focus:border-[#E0B866] focus:outline-none"
                      >
                        {['2', '3', '4', '5', '6', '8', '10', '12+'].map((count) => (
                          <option key={count} value={count}>
                            {count} {count === '1' ? 'Guest' : 'Guests'}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="res-occasion"
                      className="block text-sm font-medium text-[#1A1716] dark:text-[#F5EFE6]"
                    >
                      Occasion
                    </label>
                    <select
                      id="res-occasion"
                      value={form.occasion}
                      onChange={(e) => setForm({...form, occasion: e.target.value})}
                      className="mt-1.5 block w-full min-h-[44px] rounded-md border border-[#D4C5B2] dark:border-[#3E3531] bg-[#FAF6F0] dark:bg-[#181413] px-3.5 text-sm text-[#1A1716] dark:text-[#F5EFE6] focus:border-[#6B1D2F] dark:focus:border-[#E0B866] focus:outline-none"
                    >
                      <option>Family Dinner</option>
                      <option>Lunch Visit</option>
                      <option>Birthday / Anniversary</option>
                      <option>Group Celebration (10+)</option>
                      <option>General Inquiry</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="res-notes"
                      className="block text-sm font-medium text-[#1A1716] dark:text-[#F5EFE6]"
                    >
                      Special Requests (optional)
                    </label>
                    <textarea
                      id="res-notes"
                      rows={3}
                      value={form.notes}
                      onChange={(e) => setForm({...form, notes: e.target.value})}
                      placeholder="Seating preference, high chair, vegetarian dishes, or celebration notes"
                      className="mt-1.5 block w-full rounded-md border border-[#D4C5B2] dark:border-[#3E3531] bg-[#FAF6F0] dark:bg-[#181413] px-3.5 py-2.5 text-sm text-[#1A1716] dark:text-[#F5EFE6] placeholder:text-[#8E8279] focus:border-[#6B1D2F] dark:focus:border-[#E0B866] focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex min-h-[46px] w-full sm:w-auto items-center justify-center rounded-md bg-[#6B1D2F] px-7 py-2.5 text-sm font-semibold text-[#FAF6F0] transition-colors hover:bg-[#551524] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B88A3B]"
                  >
                    Prepare Reservation Request
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Full-Width Zoomed-In Satellite View Google Map */}
      <section className="border-t border-[#E3D8C8] dark:border-[#2E2724] bg-[#F3ECE1] dark:bg-[#1A1615] pt-12">
        <div className="mx-auto max-w-6xl px-4 pb-6 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold text-[#8C6420] dark:text-[#E0B866]">
                Full-Width Satellite View · Zoom Level 20
              </p>
              <h2 className="mt-1 font-display text-3xl sm:text-4xl font-bold text-[#1A1716] dark:text-[#F5EFE6]">
                Exact Location Pin in Goa
              </h2>
              <p className="mt-1 text-sm text-[#5C534E] dark:text-[#C5BBB3] tabular-nums">
                {RESTAURANT.coordinates.label} · {RESTAURANT.address.fullFormatted}
              </p>
            </div>
            <a
              href={RESTAURANT.directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[42px] items-center gap-2 self-start rounded-md bg-[#6B1D2F] px-5 py-2 text-sm font-semibold text-[#FAF6F0] transition-colors hover:bg-[#551524] sm:self-auto whitespace-nowrap"
            >
              <Navigation className="h-4 w-4" aria-hidden="true" />
              <span>Get Directions</span>
            </a>
          </div>
        </div>
        <div className="w-full">
          <SatelliteMapEmbed
            showHeader={false}
            edgeToEdge
            heightClass="h-[420px] sm:h-[480px]"
          />
        </div>
      </section>
    </div>
  );
}
