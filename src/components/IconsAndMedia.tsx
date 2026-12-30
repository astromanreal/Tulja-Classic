import {useState} from 'react';
import {Camera, ExternalLink, MapPin, Navigation, User, UtensilsCrossed} from 'lucide-react';
import {RESTAURANT} from '../data/restaurant';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  aspectClass?: string;
  fallbackLabel?: string;
}

/**
 * Image component with graceful styled fallback container so zero broken images ever appear.
 */
export function SafeImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  aspectClass = 'aspect-[4/3]',
  fallbackLabel,
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`${aspectClass} flex flex-col items-center justify-center gap-2 bg-[#EFE6D8] dark:bg-[#26201E] text-[#6B1D2F] dark:text-[#E0B866] px-4 text-center`}
      >
        <UtensilsCrossed className="h-6 w-6 opacity-70" aria-hidden="true" />
        <span className="text-xs font-medium opacity-85">{fallbackLabel ?? alt}</span>
      </div>
    );
  }

  return (
    <div className={`${aspectClass} overflow-hidden bg-[#EFE6D8] dark:bg-[#241F1E]`}>
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        loading="lazy"
        onError={() => setFailed(true)}
        className={className}
      />
    </div>
  );
}

/**
 * Editorial placeholder card for the Owner portrait, designed to be clearly replaced with a real photo.
 */
export function OwnerPortraitPlaceholder({compact = false}: {compact?: boolean}) {
  return (
    <div
      className={`relative flex flex-col items-center justify-center overflow-hidden rounded-lg border border-[#D9CBB8] dark:border-[#3D322E] bg-[#F1E8DB] dark:bg-[#241E1C] text-center ${
        compact ? 'aspect-[4/5] p-6' : 'aspect-[4/5] sm:aspect-[3/4] p-8'
      }`}
    >
      <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-full border border-[#6B1D2F]/25 dark:border-[#E0B866]/30 bg-[#FAF6F0] dark:bg-[#1A1615] text-[#6B1D2F] dark:text-[#E0B866]">
        <User className="h-9 w-9 stroke-[1.5]" aria-hidden="true" />
      </div>
      <p className="font-display text-xl font-semibold text-[#1A1716] dark:text-[#F5EFE6]">
        {RESTAURANT.owner.name}
      </p>
      <p className="mt-1 text-xs text-[#6B1D2F] dark:text-[#E0B866]">
        {RESTAURANT.owner.role}
      </p>
      <div className="mt-5 flex items-center gap-1.5 text-[11px] text-[#5C534E] dark:text-[#B8AEA6]">
        <Camera className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        <span>Editable owner photo placeholder</span>
      </div>
    </div>
  );
}

interface SatelliteMapEmbedProps {
  heightClass?: string;
  showHeader?: boolean;
  heading?: string;
  edgeToEdge?: boolean;
}

/**
 * Zoomed-in Satellite View Google Map centered exactly on 15.3772543, 73.9071234.
 */
export function SatelliteMapEmbed({
  heightClass = 'h-72 sm:h-80',
  showHeader = true,
  heading = 'Find Tulja Classic from Above',
  edgeToEdge = false,
}: SatelliteMapEmbedProps) {
  return (
    <div className="w-full">
      {showHeader && (
        <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-medium text-[#8C6420] dark:text-[#E0B866]">
              Satellite View · Exact Location Pin
            </p>
            <h3 className="mt-1 font-display text-2xl sm:text-3xl font-semibold text-[#1A1716] dark:text-[#F5EFE6]">
              {heading}
            </h3>
            <p className="mt-1 flex items-center gap-1.5 text-sm text-[#5C534E] dark:text-[#C5BBB3] tabular-nums">
              <MapPin className="h-4 w-4 shrink-0 text-[#6B1D2F] dark:text-[#E0B866]" aria-hidden="true" />
              <span>
                {RESTAURANT.coordinates.label} · Goa, India
              </span>
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={RESTAURANT.directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[40px] items-center gap-2 rounded-md bg-[#6B1D2F] px-4 py-2 text-sm font-medium text-[#FAF6F0] transition-colors hover:bg-[#551524] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B88A3B] whitespace-nowrap shrink-0"
            >
              <Navigation className="h-4 w-4" aria-hidden="true" />
              <span>Get Directions</span>
            </a>
            <a
              href={RESTAURANT.openMapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-medium text-[#6B1D2F] dark:text-[#E0B866] underline-offset-4 hover:underline whitespace-nowrap shrink-0"
            >
              <span>Open in Google Maps</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      )}

      <div
        className={`overflow-hidden bg-[#EAE1D3] dark:bg-[#231E1C] ${
          edgeToEdge
            ? 'border-t border-[#D9CBB8] dark:border-[#3A302C]'
            : 'rounded-lg border border-[#D9CBB8] dark:border-[#3A302C]'
        }`}
      >
        <iframe
          title="Tulja Classic Goa — Zoomed-In Satellite View Map"
          src={RESTAURANT.mapEmbedUrl}
          className={`block w-full border-0 ${heightClass}`}
          loading="lazy"
          allowFullScreen
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
    </div>
  );
}
