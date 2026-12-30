import {ExternalLink, Star} from 'lucide-react';
import {
  type PageRoute,
  RESTAURANT,
  RESTAURANT_IMAGES,
  SAMPLE_REVIEWS,
} from '../data/restaurant';
import {SafeImage} from '../components/IconsAndMedia';

interface AboutReviewsPageProps {
  onNavigate: (page: PageRoute) => void;
}

const PILLARS = [
  {
    title: 'Fresh Daily Sourcing',
    body: 'Seafood, seasonal vegetables, and whole spices are prepared daily so every curry and fry arrives aromatic and balanced.',
  },
  {
    title: 'Multi-Generation Comfort',
    body: 'From mild creamy gravies and crisp fries for children to fiery Balchão and clay-oven tikkas, every diner finds a favourite.',
  },
  {
    title: 'Unhurried Goan Pace',
    body: 'No rushed table turns — enjoy long family lunches, birthday dinners, and warm conversation over sol kadhi and chai.',
  },
];

export function AboutReviewsPage({onNavigate}: AboutReviewsPageProps) {
  return (
    <div className="animate-page-enter">
      {/* Page Header */}
      <section className="border-b border-[#E3D8C8] dark:border-[#2E2724] bg-[#F3ECE1] dark:bg-[#1E1A18]">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold text-[#8C6420] dark:text-[#E0B866]">
            Our Heritage &amp; Guest Impressions
          </p>
          <h1 className="mt-2 font-display text-4xl sm:text-5xl font-bold text-[#1A1716] dark:text-[#F5EFE6]">
            About &amp; Reviews
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#4C443F] dark:text-[#C5BBB3]">
            The story behind {RESTAURANT.name} in Goa, our approach to family hospitality, and what guests highlight when they dine with us.
          </p>
        </div>
      </section>

      {/* Venue Story Split */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-xs font-semibold text-[#8C6420] dark:text-[#E0B866]">
              Tulja Classic · Goa · {RESTAURANT.owner.since}
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-[#1A1716] dark:text-[#F5EFE6] text-balance">
              Rooted in coastal tradition and family warmth
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[#4C443F] dark:text-[#C5BBB3]">
              Tulja Classic was built around a simple belief: great family dining feels effortless from the moment you step through the arched veranda. Our kitchen brings together Goan coastal staples — rich coconut fish curries, rava-fried kingfish, and chilled sol kadhi — alongside beloved North Indian gravies, fragrant biryanis, and smoky tandoor breads.
            </p>
            <p className="mt-4 text-base leading-relaxed text-[#4C443F] dark:text-[#C5BBB3]">
              [Add any additional milestone here, such as seating capacity, private event availability, parking details, or takeaway service hours.]
            </p>

            <div className="mt-8 grid gap-6 border-t border-[#E3D8C8] dark:border-[#2E2724] pt-7 sm:grid-cols-3">
              {PILLARS.map((pillar) => (
                <div key={pillar.title}>
                  <h3 className="font-display text-lg font-semibold text-[#1A1716] dark:text-[#F5EFE6]">
                    {pillar.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#5C534E] dark:text-[#B8AEA6]">
                    {pillar.body}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col gap-5">
            <SafeImage
              src={RESTAURANT_IMAGES.exteriorDusk}
              alt="Evening exterior view of Tulja Classic in Goa"
              aspectClass="aspect-[16/10]"
              className="h-full w-full rounded-lg object-cover"
            />
            <SafeImage
              src={RESTAURANT_IMAGES.familyBanquet}
              alt="Families sharing a celebratory dinner at Tulja Classic"
              aspectClass="aspect-[16/10]"
              className="h-full w-full rounded-lg object-cover"
            />
          </div>
        </div>
      </section>

      {/* Google Rating Highlight Band */}
      <section className="border-y border-[#E3D8C8] dark:border-[#2E2724] bg-[#6B1D2F] text-[#FAF6F0]">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-12 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
          <div>
            <p className="text-xs font-medium text-[#E8C574]">
              {RESTAURANT.rating.sourceLabel}
            </p>
            <div className="mt-2 flex flex-wrap items-baseline gap-4">
              <span className="font-display text-5xl font-bold tabular-nums">
                {RESTAURANT.rating.score}
              </span>
              <div>
                <div className="flex items-center gap-1 text-[#E8C574]" aria-label="Sample star rating display">
                  {Array.from({length: 5}).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current" aria-hidden="true" />
                  ))}
                </div>
                <p className="mt-1 text-sm text-[#EFE6D8] tabular-nums">
                  Based on {RESTAURANT.rating.reviewCount} guest reviews (editable placeholder)
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={RESTAURANT.writeReviewUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[46px] items-center gap-2 rounded-md bg-[#E0B866] px-6 py-2.5 text-sm font-semibold text-[#1A1716] transition-colors hover:bg-[#ECC97D] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FAF6F0]"
            >
              <span>Write a Review on Google Maps</span>
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* Review Highlights Grid */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold text-[#8C6420] dark:text-[#E0B866]">
              Replace with Verified Customer Feedback
            </p>
            <h2 className="mt-1 font-display text-3xl sm:text-4xl font-bold text-[#1A1716] dark:text-[#F5EFE6]">
              Review Highlights
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className="inline-flex min-h-[40px] items-center text-sm font-semibold text-[#6B1D2F] dark:text-[#E0B866] underline-offset-4 hover:underline cursor-pointer self-start sm:self-auto whitespace-nowrap"
          >
            Plan Your Visit
          </button>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {SAMPLE_REVIEWS.map((review) => (
            <figure
              key={review.id}
              className="flex flex-col justify-between rounded-lg border border-[#E3D8C8] dark:border-[#2E2724] bg-[#FFFFFF] dark:bg-[#201C1A] p-7"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <div
                    className="flex items-center gap-1 text-[#B88A3B] dark:text-[#E0B866]"
                    aria-label={`${review.rating} out of 5 stars`}
                  >
                    {Array.from({length: 5}).map((_, i) => (
                      <Star
                        key={i}
                        className={`h-4 w-4 ${i < review.rating ? 'fill-current' : 'opacity-30'}`}
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <span className="text-xs text-[#6F655E] dark:text-[#A99F97]">
                    {review.dateLabel}
                  </span>
                </div>
                <blockquote className="mt-4 text-base leading-relaxed text-[#3A322F] dark:text-[#DED5CD]">
                  &ldquo;{review.quote}&rdquo;
                </blockquote>
              </div>
              <figcaption className="mt-6 border-t border-[#EEE5D8] dark:border-[#302926] pt-4 text-sm">
                <p className="font-semibold text-[#1A1716] dark:text-[#F5EFE6]">
                  {review.author}
                </p>
                <p className="mt-0.5 text-xs text-[#6F655E] dark:text-[#A99F97]">
                  {review.context}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>
    </div>
  );
}
