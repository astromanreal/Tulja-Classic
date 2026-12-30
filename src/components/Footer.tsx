import {Clock, MapPin, MessageCircle, Navigation, Phone} from 'lucide-react';
import {type PageRoute, RESTAURANT, getWhatsAppUrl} from '../data/restaurant';
import {SatelliteMapEmbed} from './IconsAndMedia';

interface FooterProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute) => void;
}

const FOOTER_LINKS: {id: PageRoute; label: string}[] = [
  {id: 'home', label: 'Home'},
  {id: 'menu', label: 'Menu'},
  {id: 'gallery', label: 'Gallery & Owner'},
  {id: 'about', label: 'About & Reviews'},
  {id: 'contact', label: 'Contact & Location'},
];

export function Footer({currentPage, onNavigate}: FooterProps) {
  const showFooterMap = currentPage !== 'contact';

  return (
    <footer className="border-t border-[#E3D8C8] dark:border-[#2E2724] bg-[#F3ECE1] dark:bg-[#1E1A18] transition-colors duration-200">
      {/* Dedicated Satellite Map Strip on Home, Menu, Gallery, About (Contact has full-width map above footer) */}
      {showFooterMap && (
        <div className="border-b border-[#E3D8C8] dark:border-[#2E2724]">
          <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
            <SatelliteMapEmbed
              heightClass="h-64 sm:h-72"
              heading="Visit Tulja Classic in Goa"
            />
          </div>
        </div>
      )}

      {/* Main Footer Grid */}
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="lg:col-span-1">
            <p className="font-display text-2xl font-bold text-[#6B1D2F] dark:text-[#E0B866]">
              {RESTAURANT.name}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[#4C443F] dark:text-[#C5BBB3]">
              {RESTAURANT.tagline}
            </p>
            <p className="mt-3 text-xs text-[#6F655E] dark:text-[#9E948C] tabular-nums">
              Coordinates: {RESTAURANT.coordinates.label}
            </p>
          </div>

          {/* Pages */}
          <div>
            <h4 className="font-display text-lg font-semibold text-[#1A1716] dark:text-[#F5EFE6]">
              Explore
            </h4>
            <ul className="mt-3 space-y-2.5">
              {FOOTER_LINKS.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(link.id);
                    }}
                    className="text-sm text-[#4C443F] dark:text-[#C5BBB3] transition-colors hover:text-[#6B1D2F] dark:hover:text-[#E0B866]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Address & Hours */}
          <div>
            <h4 className="font-display text-lg font-semibold text-[#1A1716] dark:text-[#F5EFE6]">
              Address &amp; Hours
            </h4>
            <div className="mt-3 space-y-3 text-sm text-[#4C443F] dark:text-[#C5BBB3]">
              <p className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#6B1D2F] dark:text-[#E0B866]" aria-hidden="true" />
                <span>
                  {RESTAURANT.address.line1}, {RESTAURANT.address.line2},{' '}
                  {RESTAURANT.address.cityStatePin}
                </span>
              </p>
              <p className="flex items-start gap-2 tabular-nums">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#6B1D2F] dark:text-[#E0B866]" aria-hidden="true" />
                <span>{RESTAURANT.hoursSummary}</span>
              </p>
            </div>
          </div>

          {/* Direct Contact Actions */}
          <div>
            <h4 className="font-display text-lg font-semibold text-[#1A1716] dark:text-[#F5EFE6]">
              Reserve or Inquire
            </h4>
            <div className="mt-3 flex flex-col gap-2.5">
              <a
                href={RESTAURANT.phone.telHref}
                className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-md bg-[#6B1D2F] px-4 py-2 text-sm font-medium text-[#FAF6F0] transition-colors hover:bg-[#551524] whitespace-nowrap"
              >
                <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span className="tabular-nums">Call {RESTAURANT.phone.display}</span>
              </a>
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-md border border-[#6B1D2F]/35 dark:border-[#E0B866]/45 bg-[#FAF6F0] dark:bg-[#2A2320] px-4 py-2 text-sm font-medium text-[#1A1716] dark:text-[#F5EFE6] transition-colors hover:border-[#6B1D2F] dark:hover:border-[#E0B866] whitespace-nowrap"
              >
                <MessageCircle className="h-4 w-4 shrink-0 text-[#1F7A4C] dark:text-[#5CD093]" aria-hidden="true" />
                <span>WhatsApp Us</span>
              </a>
              <a
                href={RESTAURANT.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center justify-center gap-1.5 text-sm font-medium text-[#6B1D2F] dark:text-[#E0B866] hover:underline whitespace-nowrap"
              >
                <Navigation className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Get Directions</span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-[#DFD2C0] dark:border-[#322A27] pt-6 text-xs text-[#6F655E] dark:text-[#9E948C] sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {new Date().getFullYear()} {RESTAURANT.name}, Goa. All rights reserved.
          </p>
          <p>
            Bracketed entries denote editable placeholders — update them in{' '}
            <span className="font-medium text-[#4C443F] dark:text-[#CEC5BD]">
              src/data/restaurant.ts
            </span>
          </p>
        </div>
      </div>
    </footer>
  );
}
