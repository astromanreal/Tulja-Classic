import {useEffect, useState} from 'react';
import {ChevronLeft, ChevronRight, Expand, MessageCircle, Phone, X} from 'lucide-react';
import {
  GALLERY_CATEGORIES,
  GALLERY_ITEMS,
  type GalleryCategory,
  RESTAURANT,
  getWhatsAppUrl,
} from '../data/restaurant';
import {OwnerPortraitPlaceholder, SafeImage} from '../components/IconsAndMedia';

export function GalleryOwnerPage() {
  const [activeCategory, setActiveCategory] = useState<'All' | GalleryCategory>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const visibleItems =
    activeCategory === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeCategory);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % visibleItems.length,
        );
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + visibleItems.length) % visibleItems.length,
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex, visibleItems.length]);

  const activePhoto = lightboxIndex !== null ? visibleItems[lightboxIndex] : null;

  return (
    <div className="animate-page-enter">
      {/* Page Header */}
      <section className="border-b border-[#E3D8C8] dark:border-[#2E2724] bg-[#F3ECE1] dark:bg-[#1E1A18]">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold text-[#8C6420] dark:text-[#E0B866]">
            Hospitality &amp; Spaces
          </p>
          <h1 className="mt-2 font-display text-4xl sm:text-5xl font-bold text-[#1A1716] dark:text-[#F5EFE6]">
            Gallery &amp; Owner Story
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#4C443F] dark:text-[#C5BBB3]">
            Step inside {RESTAURANT.name} — meet the family behind the kitchen and browse moments from our dining hall, coastal plates, arched exterior, and celebrations.
          </p>
        </div>
      </section>

      {/* Owner Story Section */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="mx-auto w-full max-w-sm lg:col-span-4 lg:max-w-none">
            <OwnerPortraitPlaceholder />
            <p className="mt-3 text-center text-xs text-[#6F655E] dark:text-[#A99F97]">
              {RESTAURANT.owner.photoNote}
            </p>
          </div>

          <div className="lg:col-span-8">
            <p className="text-xs font-semibold text-[#8C6420] dark:text-[#E0B866]">
              From the Founder · {RESTAURANT.owner.since}
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-[#1A1716] dark:text-[#F5EFE6] text-balance">
              {RESTAURANT.owner.name}
            </h2>
            <p className="mt-1 text-sm font-medium text-[#6B1D2F] dark:text-[#E0B866]">
              {RESTAURANT.owner.role}
            </p>

            <blockquote className="mt-6 border-y border-[#E3D8C8] dark:border-[#2E2724] py-5 font-display text-xl sm:text-2xl italic leading-relaxed text-[#2D2724] dark:text-[#ECE4DC]">
              &ldquo;{RESTAURANT.owner.shortQuote}&rdquo;
            </blockquote>

            <div className="mt-6 space-y-4 text-base leading-relaxed text-[#4C443F] dark:text-[#C5BBB3]">
              {RESTAURANT.owner.fullStory.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={RESTAURANT.phone.telHref}
                className="inline-flex min-h-[42px] items-center gap-2 rounded-md bg-[#6B1D2F] px-5 py-2 text-sm font-medium text-[#FAF6F0] transition-colors hover:bg-[#551524] whitespace-nowrap"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>Speak with Us</span>
              </a>
              <a
                href={getWhatsAppUrl('Hello Tulja Classic, I would like to inquire about hosting a family gathering or celebration.')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center gap-2 rounded-md border border-[#D4C5B2] dark:border-[#3E3531] bg-[#FFFFFF] dark:bg-[#241F1E] px-5 py-2 text-sm font-medium text-[#1A1716] dark:text-[#F5EFE6] transition-colors hover:border-[#6B1D2F] dark:hover:border-[#E0B866] whitespace-nowrap"
              >
                <MessageCircle className="h-4 w-4 text-[#1F7A4C] dark:text-[#5CD093]" aria-hidden="true" />
                <span>Inquire for Events</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Lightbox Photo Grid */}
      <section className="border-t border-[#E3D8C8] dark:border-[#2E2724] bg-[#F6F1E9] dark:bg-[#1B1716]">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold text-[#8C6420] dark:text-[#E0B866]">
                Photo Gallery · Click any image to expand
              </p>
              <h2 className="mt-1 font-display text-3xl sm:text-4xl font-bold text-[#1A1716] dark:text-[#F5EFE6]">
                Dining, Dishes, Exterior &amp; Events
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="Gallery categories"
              className="flex flex-wrap items-center gap-2"
            >
              {GALLERY_CATEGORIES.map((cat) => {
                const selected = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => {
                      setActiveCategory(cat);
                      setLightboxIndex(null);
                    }}
                    className={`min-h-[38px] rounded-md px-3.5 py-1.5 text-xs sm:text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ${
                      selected
                        ? 'bg-[#6B1D2F] text-[#FAF6F0] dark:bg-[#E0B866] dark:text-[#1A1716]'
                        : 'border border-[#DDD1C0] dark:border-[#352E2A] bg-[#FFFFFF] dark:bg-[#231E1C] text-[#3E3733] dark:text-[#D1C8C0] hover:border-[#6B1D2F]/60 dark:hover:border-[#E0B866]/60'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {visibleItems.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setLightboxIndex(idx)}
                className="group flex flex-col overflow-hidden rounded-lg border border-[#E3D8C8] dark:border-[#2E2724] bg-[#FFFFFF] dark:bg-[#201C1A] text-left transition-transform duration-200 hover:-translate-y-0.5 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B88A3B]"
              >
                <div className="relative w-full">
                  <SafeImage
                    src={item.src}
                    alt={item.title}
                    aspectClass="aspect-[4/3]"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute right-3 bottom-3 inline-flex h-8 w-8 items-center justify-center rounded-md bg-[#161010]/70 text-[#FAF6F0] opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                  >
                    <Expand className="h-4 w-4" />
                  </span>
                </div>
                <div className="p-4">
                  <p className="text-xs font-medium text-[#8C6420] dark:text-[#E0B866]">
                    {item.category}
                  </p>
                  <h3 className="mt-1 font-display text-xl font-semibold text-[#1A1716] dark:text-[#F5EFE6]">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#5C534E] dark:text-[#B8AEA6]">
                    {item.caption}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Fullscreen Lightbox Modal */}
      {activePhoto && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          onClick={() => setLightboxIndex(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F0C0B]/92 p-4 backdrop-blur-xs"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="animate-lightbox-in relative w-full max-w-4xl overflow-hidden rounded-lg border border-[#3E3531] bg-[#1A1615] text-[#FAF6F0]"
          >
            <div className="relative bg-[#0F0C0B]">
              <img
                src={activePhoto.src}
                alt={activePhoto.title}
                referrerPolicy="no-referrer"
                className="max-h-[70vh] w-full object-contain"
              />
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close lightbox"
                className="absolute top-3 right-3 inline-flex h-10 w-10 items-center justify-center rounded-md bg-[#161010]/80 text-[#FAF6F0] hover:bg-[#6B1D2F] cursor-pointer focus-visible:outline-2 focus-visible:outline-[#E0B866]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
              {visibleItems.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex(
                        (lightboxIndex - 1 + visibleItems.length) % visibleItems.length,
                      )
                    }
                    aria-label="Previous photograph"
                    className="absolute top-1/2 left-3 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-md bg-[#161010]/80 text-[#FAF6F0] hover:bg-[#6B1D2F] cursor-pointer focus-visible:outline-2 focus-visible:outline-[#E0B866]"
                  >
                    <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex((lightboxIndex + 1) % visibleItems.length)
                    }
                    aria-label="Next photograph"
                    className="absolute top-1/2 right-3 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-md bg-[#161010]/80 text-[#FAF6F0] hover:bg-[#6B1D2F] cursor-pointer focus-visible:outline-2 focus-visible:outline-[#E0B866]"
                  >
                    <ChevronRight className="h-5 w-5" aria-hidden="true" />
                  </button>
                </>
              )}
            </div>

            <div className="flex flex-col gap-2 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-xs text-[#E0B866]">
                  {activePhoto.category} · {lightboxIndex + 1} / {visibleItems.length}
                </p>
                <h3 className="mt-0.5 font-display text-2xl font-semibold text-[#FAF6F0]">
                  {activePhoto.title}
                </h3>
                <p className="mt-0.5 text-sm text-[#CEC5BD]">{activePhoto.caption}</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
