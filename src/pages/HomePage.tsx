import {ArrowRight, MessageCircle, Phone, Star} from 'lucide-react';
import {
  HIGHLIGHTS,
  MENU_ITEMS,
  type PageRoute,
  RESTAURANT,
  RESTAURANT_IMAGES,
  SAMPLE_REVIEWS,
  getWhatsAppUrl,
} from '../data/restaurant';
import {OwnerPortraitPlaceholder, SafeImage} from '../components/IconsAndMedia';

interface HomePageProps {
  onNavigate: (page: PageRoute) => void;
}

export function HomePage({onNavigate}: HomePageProps) {
  const featuredItems = MENU_ITEMS.filter((item) => item.featured && item.image).slice(0, 6);

  return (
    <div className="animate-page-enter">
      {/* Hero Banner */}
      <section className="relative overflow-hidden bg-[#1A1413]">
        <img
          src={RESTAURANT_IMAGES.heroDining}
          alt="Warm evening dining hall inside Tulja Classic in Goa"
          referrerPolicy="no-referrer"
          className="h-[72vh] min-h-[500px] max-h-[680px] w-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#161010]/90 via-[#161010]/55 to-[#161010]/25"
        />

        <div className="absolute inset-0 flex items-end">
          <div className="mx-auto w-full max-w-6xl px-4 pb-12 sm:px-6 sm:pb-16 lg:px-8">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-[#E8C574]">
                {RESTAURANT.subTagline} · {RESTAURANT.hoursSummary}
              </p>
              <h1 className="mt-3 font-display text-[clamp(2.5rem,5vw,4.25rem)] font-bold leading-[1.06] text-[#FAF6F0] text-balance">
                {RESTAURANT.name}
              </h1>
              <p className="mt-4 max-w-xl text-base sm:text-lg leading-relaxed text-[#EFE6D8]">
                {RESTAURANT.tagline} Gather around coastal seafood curries, clay-oven tandoor favourites, and fragrant handi biryanis made for sharing.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('menu')}
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-md bg-[#6B1D2F] px-6 py-2.5 text-sm font-semibold text-[#FAF6F0] transition-colors hover:bg-[#82253A] cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E0B866]"
                >
                  <span>Explore Menu</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <a
                  href={RESTAURANT.phone.telHref}
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-md border border-[#FAF6F0]/45 bg-[#161010]/45 px-5 py-2.5 text-sm font-medium text-[#FAF6F0] backdrop-blur-xs transition-colors hover:bg-[#FAF6F0]/15 whitespace-nowrap"
                >
                  <Phone className="h-4 w-4 text-[#E8C574]" aria-hidden="true" />
                  <span>Call Now</span>
                </a>
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-md border border-[#FAF6F0]/45 bg-[#161010]/45 px-5 py-2.5 text-sm font-medium text-[#FAF6F0] backdrop-blur-xs transition-colors hover:bg-[#FAF6F0]/15 whitespace-nowrap"
                >
                  <MessageCircle className="h-4 w-4 text-[#6BE0A0]" aria-hidden="true" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Highlights Strip */}
      <section className="border-b border-[#E3D8C8] dark:border-[#2E2724] bg-[#F3ECE1] dark:bg-[#1E1A18]">
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {HIGHLIGHTS.map((item, idx) => (
              <div key={item.title} className="flex flex-col">
                <span className="text-xs font-semibold text-[#8C6420] dark:text-[#E0B866] tabular-nums">
                  0{idx + 1}.
                </span>
                <h2 className="mt-1.5 font-display text-xl font-semibold text-[#1A1716] dark:text-[#F5EFE6]">
                  {item.title}
                </h2>
                <p className="mt-1.5 text-sm leading-relaxed text-[#4C443F] dark:text-[#C5BBB3]">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Menu Grid */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold text-[#8C6420] dark:text-[#E0B866]">
              From the Kitchen
            </p>
            <h2 className="mt-1 font-display text-3xl sm:text-4xl font-bold text-[#1A1716] dark:text-[#F5EFE6] text-balance">
              Signature Favourites
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('menu')}
            className="inline-flex min-h-[40px] items-center gap-1.5 self-start text-sm font-semibold text-[#6B1D2F] dark:text-[#E0B866] underline-offset-4 hover:underline cursor-pointer sm:self-auto whitespace-nowrap"
          >
            <span>View Full Menu</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featuredItems.map((item) => (
            <article
              key={item.id}
              className="group flex flex-col overflow-hidden rounded-lg border border-[#E3D8C8] dark:border-[#2E2724] bg-[#FFFFFF] dark:bg-[#201C1A] transition-transform duration-200 hover:-translate-y-0.5"
            >
              <SafeImage
                src={item.image ?? RESTAURANT_IMAGES.goanSeafood}
                alt={item.name}
                aspectClass="aspect-[4/3]"
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                fallbackLabel={item.name}
              />
              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-center gap-2 text-xs text-[#6F655E] dark:text-[#B5ABA3]">
                  <span>{item.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{item.dietary}</span>
                </div>
                <div className="mt-1.5 flex items-baseline justify-between gap-3">
                  <h3 className="font-display text-xl font-semibold text-[#1A1716] dark:text-[#F5EFE6]">
                    {item.name}
                  </h3>
                  <span className="text-sm font-semibold text-[#6B1D2F] dark:text-[#E0B866] tabular-nums shrink-0">
                    {item.price}
                  </span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-[#4C443F] dark:text-[#C5BBB3]">
                  {item.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Owner Welcome Card */}
      <section className="border-y border-[#E3D8C8] dark:border-[#2E2724] bg-[#F3ECE1] dark:bg-[#1E1A18]">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="mx-auto w-full max-w-xs lg:col-span-4 lg:max-w-none">
              <OwnerPortraitPlaceholder compact />
            </div>
            <div className="lg:col-span-8">
              <p className="text-xs font-semibold text-[#8C6420] dark:text-[#E0B866]">
                A Welcome from Our Table
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-[#1A1716] dark:text-[#F5EFE6] text-balance">
                Hosted with warmth, cooked fresh for every family
              </h2>
              <blockquote className="mt-5 font-display text-xl sm:text-2xl italic leading-relaxed text-[#3A322F] dark:text-[#E5DDD5]">
                &ldquo;{RESTAURANT.owner.shortQuote}&rdquo;
              </blockquote>
              <p className="mt-5 text-sm font-medium text-[#1A1716] dark:text-[#F5EFE6]">
                {RESTAURANT.owner.name}{' '}
                <span className="font-normal text-[#6F655E] dark:text-[#B5ABA3]">
                  · {RESTAURANT.owner.role} · {RESTAURANT.owner.since}
                </span>
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate('gallery')}
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-md bg-[#6B1D2F] px-5 py-2 text-sm font-semibold text-[#FAF6F0] transition-colors hover:bg-[#551524] cursor-pointer whitespace-nowrap"
                >
                  <span>Read Owner Story &amp; Gallery</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="inline-flex min-h-[42px] items-center text-sm font-semibold text-[#6B1D2F] dark:text-[#E0B866] underline-offset-4 hover:underline cursor-pointer whitespace-nowrap"
                >
                  Book a Family Table
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sample Customer Reviews */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold text-[#8C6420] dark:text-[#E0B866]">
              Guest Notes · Rating {RESTAURANT.rating.score}/5 ({RESTAURANT.rating.reviewCount})
            </p>
            <h2 className="mt-1 font-display text-3xl sm:text-4xl font-bold text-[#1A1716] dark:text-[#F5EFE6]">
              Sample Customer Reviews
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('about')}
            className="inline-flex min-h-[40px] items-center gap-1.5 self-start text-sm font-semibold text-[#6B1D2F] dark:text-[#E0B866] underline-offset-4 hover:underline cursor-pointer sm:self-auto whitespace-nowrap"
          >
            <span>More About &amp; Reviews</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {SAMPLE_REVIEWS.slice(0, 3).map((review) => (
            <figure
              key={review.id}
              className="flex flex-col justify-between rounded-lg border border-[#E3D8C8] dark:border-[#2E2724] bg-[#FFFFFF] dark:bg-[#201C1A] p-6"
            >
              <div>
                <div className="flex items-center gap-1 text-[#B88A3B] dark:text-[#E0B866]" aria-label={`${review.rating} out of 5 stars`}>
                  {Array.from({length: 5}).map((_, i) => (
                    <Star
                      key={i}
                      className={`h-4 w-4 ${i < review.rating ? 'fill-current' : 'opacity-30'}`}
                      aria-hidden="true"
                    />
                  ))}
                </div>
                <blockquote className="mt-4 text-sm leading-relaxed text-[#3A322F] dark:text-[#DED5CD]">
                  &ldquo;{review.quote}&rdquo;
                </blockquote>
              </div>
              <figcaption className="mt-6 border-t border-[#EEE5D8] dark:border-[#302926] pt-4 text-xs">
                <p className="font-semibold text-[#1A1716] dark:text-[#F5EFE6]">
                  {review.author}
                </p>
                <p className="mt-0.5 text-[#6F655E] dark:text-[#A99F97]">
                  {review.context} · {review.dateLabel}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>
    </div>
  );
}
