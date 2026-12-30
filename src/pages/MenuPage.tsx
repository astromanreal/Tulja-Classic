import {useState} from 'react';
import {MessageCircle, Phone} from 'lucide-react';
import {
  MENU_CATEGORIES,
  MENU_ITEMS,
  type MenuCategory,
  RESTAURANT,
  RESTAURANT_IMAGES,
  getWhatsAppUrl,
} from '../data/restaurant';
import {SafeImage} from '../components/IconsAndMedia';

const CATEGORY_PREVIEW_IMAGE: Record<MenuCategory, string> = {
  Starters: RESTAURANT_IMAGES.startersFeast,
  'Goan & Indian Mains': RESTAURANT_IMAGES.goanSeafood,
  'Tandoor & Breads': RESTAURANT_IMAGES.tandoorBiryani,
  'Rice & Biryanis': RESTAURANT_IMAGES.tandoorBiryani,
  Seafood: RESTAURANT_IMAGES.goanSeafood,
  Snacks: RESTAURANT_IMAGES.startersFeast,
  Beverages: RESTAURANT_IMAGES.familyBanquet,
};

export function MenuPage() {
  const [activeCategory, setActiveCategory] = useState<'All' | MenuCategory>('All');
  const [dietFilter, setDietFilter] = useState<'All' | 'Veg' | 'Non-Veg' | 'Seafood'>('All');

  const filteredItems = MENU_ITEMS.filter((item) => {
    const matchesCat = activeCategory === 'All' || item.category === activeCategory;
    const matchesDiet = dietFilter === 'All' || item.dietary === dietFilter;
    return matchesCat && matchesDiet;
  });

  const categoriesToDisplay =
    activeCategory === 'All' ? MENU_CATEGORIES : [activeCategory];

  return (
    <div className="animate-page-enter">
      {/* Page Header */}
      <section className="border-b border-[#E3D8C8] dark:border-[#2E2724] bg-[#F3ECE1] dark:bg-[#1E1A18]">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold text-[#8C6420] dark:text-[#E0B866]">
                Tulja Classic Kitchen · Goa
              </p>
              <h1 className="mt-2 font-display text-4xl sm:text-5xl font-bold text-[#1A1716] dark:text-[#F5EFE6]">
                Our Menu
              </h1>
              <p className="mt-3 text-base leading-relaxed text-[#4C443F] dark:text-[#C5BBB3]">
                Coastal Goan classics, clay-oven tandoor breads, hearty family mains, and cooling beverages. All prices are shown in ₹ as editable placeholders so you can update them anytime.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={RESTAURANT.phone.telHref}
                className="inline-flex min-h-[42px] items-center gap-2 rounded-md bg-[#6B1D2F] px-4 py-2 text-sm font-medium text-[#FAF6F0] transition-colors hover:bg-[#551524] whitespace-nowrap"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>Order / Reserve</span>
              </a>
              <a
                href={getWhatsAppUrl('Hello Tulja Classic, could you share today’s specials and menu prices?')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center gap-2 rounded-md border border-[#D4C5B2] dark:border-[#3E3531] bg-[#FAF6F0] dark:bg-[#26201E] px-4 py-2 text-sm font-medium text-[#1A1716] dark:text-[#F5EFE6] transition-colors hover:border-[#6B1D2F] dark:hover:border-[#E0B866] whitespace-nowrap"
              >
                <MessageCircle className="h-4 w-4 text-[#1F7A4C] dark:text-[#5CD093]" aria-hidden="true" />
                <span>Ask Specials</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Filter Controls */}
      <section className="mx-auto max-w-6xl px-4 pt-8 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-5 border-b border-[#E3D8C8] dark:border-[#2E2724] pb-6">
          {/* Category Tabs */}
          <div
            role="tablist"
            aria-label="Menu categories"
            className="flex flex-wrap items-center gap-2"
          >
            {(['All', ...MENU_CATEGORIES] as const).map((cat) => {
              const selected = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveCategory(cat)}
                  className={`min-h-[40px] rounded-md px-3.5 py-2 text-xs sm:text-sm font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B88A3B] ${
                    selected
                      ? 'bg-[#6B1D2F] text-[#FAF6F0] dark:bg-[#E0B866] dark:text-[#1A1716]'
                      : 'border border-[#DDD1C0] dark:border-[#352E2A] bg-[#FFFFFF] dark:bg-[#201C1A] text-[#3E3733] dark:text-[#D1C8C0] hover:border-[#6B1D2F]/60 dark:hover:border-[#E0B866]/60'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {/* Secondary Preference Toggle */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-1 rounded-md bg-[#EFE6D8] dark:bg-[#241F1E] p-1">
              {(['All', 'Veg', 'Non-Veg', 'Seafood'] as const).map((diet) => {
                const selected = dietFilter === diet;
                return (
                  <button
                    key={diet}
                    type="button"
                    onClick={() => setDietFilter(diet)}
                    className={`min-h-[34px] rounded px-3 py-1 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                      selected
                        ? 'bg-[#FFFFFF] dark:bg-[#352D2A] text-[#6B1D2F] dark:text-[#E0B866] shadow-xs'
                        : 'text-[#5A504A] dark:text-[#B8AEA6] hover:text-[#1A1716] dark:hover:text-[#F5EFE6]'
                    }`}
                  >
                    {diet}
                  </button>
                );
              })}
            </div>
            <p className="text-xs text-[#6F655E] dark:text-[#A99F97] tabular-nums">
              Showing {filteredItems.length} dishes · Taxes as applicable
            </p>
          </div>
        </div>
      </section>

      {/* Menu Grid by Category */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        {filteredItems.length === 0 ? (
          <div className="rounded-lg border border-[#E3D8C8] dark:border-[#2E2724] bg-[#FFFFFF] dark:bg-[#201C1A] p-12 text-center">
            <p className="font-display text-2xl font-semibold text-[#1A1716] dark:text-[#F5EFE6]">
              No dishes match this filter
            </p>
            <p className="mt-2 text-sm text-[#5C534E] dark:text-[#B8AEA6]">
              Choose &ldquo;All&rdquo; to view every category and dietary preference.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveCategory('All');
                setDietFilter('All');
              }}
              className="mt-5 inline-flex min-h-[40px] items-center rounded-md bg-[#6B1D2F] px-4 py-2 text-sm font-medium text-[#FAF6F0] cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="space-y-14">
            {categoriesToDisplay.map((category) => {
              const items = filteredItems.filter((i) => i.category === category);
              if (items.length === 0) return null;

              return (
                <div key={category}>
                  <div className="mb-6 grid items-center gap-6 border-b border-[#E3D8C8] dark:border-[#2E2724] pb-5 sm:grid-cols-12">
                    <div className="sm:col-span-9">
                      <h2 className="font-display text-3xl font-bold text-[#1A1716] dark:text-[#F5EFE6]">
                        {category}
                      </h2>
                      <p className="mt-1 text-sm text-[#6F655E] dark:text-[#A99F97] tabular-nums">
                        {items.length} {items.length === 1 ? 'selection' : 'selections'} · Editable prices in ₹
                      </p>
                    </div>
                    <div className="hidden sm:block sm:col-span-3">
                      <SafeImage
                        src={CATEGORY_PREVIEW_IMAGE[category]}
                        alt={`${category} showcase at Tulja Classic`}
                        aspectClass="aspect-[16/9]"
                        className="h-full w-full rounded-md object-cover"
                      />
                    </div>
                  </div>

                  <div className="grid gap-5 md:grid-cols-2">
                    {items.map((item) => (
                      <article
                        key={item.id}
                        className="flex flex-col justify-between rounded-lg border border-[#E3D8C8] dark:border-[#2E2724] bg-[#FFFFFF] dark:bg-[#201C1A] p-5 transition-colors hover:border-[#C5B29A] dark:hover:border-[#493D37]"
                      >
                        <div className="flex items-start justify-between gap-4">
                          <div>
                            <div className="flex items-center gap-2 text-xs text-[#6F655E] dark:text-[#B5ABA3]">
                              <span
                                className={
                                  item.dietary === 'Veg'
                                    ? 'font-medium text-[#2A6F46] dark:text-[#6AD194]'
                                    : item.dietary === 'Seafood'
                                    ? 'font-medium text-[#8C6420] dark:text-[#E0B866]'
                                    : 'font-medium text-[#6B1D2F] dark:text-[#E592A3]'
                                }
                              >
                                {item.dietary}
                              </span>
                              {item.chefPick && (
                                <>
                                  <span aria-hidden="true">·</span>
                                  <span>House Pick</span>
                                </>
                              )}
                            </div>
                            <h3 className="mt-1 font-display text-xl font-semibold text-[#1A1716] dark:text-[#F5EFE6]">
                              {item.name}
                            </h3>
                          </div>
                          <p className="text-base font-semibold text-[#6B1D2F] dark:text-[#E0B866] tabular-nums shrink-0">
                            {item.price}
                          </p>
                        </div>
                        <p className="mt-2.5 text-sm leading-relaxed text-[#4C443F] dark:text-[#C5BBB3]">
                          {item.description}
                        </p>
                      </article>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
