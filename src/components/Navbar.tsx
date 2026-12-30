import {useState} from 'react';
import {Menu, Moon, Sun, X} from 'lucide-react';
import {type PageRoute, RESTAURANT} from '../data/restaurant';

interface NavbarProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute) => void;
  isDark: boolean;
  onToggleTheme: () => void;
}

const NAV_ITEMS: {id: PageRoute; label: string}[] = [
  {id: 'home', label: 'Home'},
  {id: 'menu', label: 'Menu'},
  {id: 'gallery', label: 'Gallery'},
  {id: 'about', label: 'About'},
  {id: 'contact', label: 'Contact'},
];

export function Navbar({currentPage, onNavigate, isDark, onToggleTheme}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleSelect = (page: PageRoute) => {
    setMobileOpen(false);
    onNavigate(page);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#E3D8C8] dark:border-[#2E2724] bg-[#FAF6F0]/95 dark:bg-[#161312]/95 backdrop-blur-sm transition-colors duration-200">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single-line brand wordmark */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleSelect('home');
          }}
          className="font-display text-2xl font-bold tracking-tight text-[#6B1D2F] dark:text-[#E0B866] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B88A3B]"
        >
          {RESTAURANT.name}
        </a>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-7">
          {NAV_ITEMS.map((item) => {
            const active = currentPage === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleSelect(item.id);
                }}
                aria-current={active ? 'page' : undefined}
                className={`relative py-1 text-sm font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B88A3B] ${
                  active
                    ? 'text-[#6B1D2F] dark:text-[#E0B866]'
                    : 'text-[#443C38] dark:text-[#CEC5BD] hover:text-[#6B1D2F] dark:hover:text-[#F5EFE6]'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 -bottom-0.5 h-[1.5px] bg-[#6B1D2F] dark:bg-[#E0B866] transition-opacity duration-200 ${
                    active ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Prominent Dark / Light Mode toggle + mobile menu trigger */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            aria-pressed={isDark}
            className="inline-flex min-h-[40px] items-center gap-2 rounded-md border border-[#D4C5B2] dark:border-[#3E3531] bg-[#F3ECE1] dark:bg-[#241F1E] px-3.5 py-2 text-xs font-semibold text-[#1A1716] dark:text-[#F5EFE6] transition-colors hover:border-[#6B1D2F] dark:hover:border-[#E0B866] hover:bg-[#EAE0D2] dark:hover:bg-[#2E2724] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B88A3B]"
          >
            {isDark ? (
              <>
                <Sun className="h-4 w-4 text-[#E0B866]" aria-hidden="true" />
                <span>Light</span>
              </>
            ) : (
              <>
                <Moon className="h-4 w-4 text-[#6B1D2F]" aria-hidden="true" />
                <span>Dark</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex md:hidden min-h-[40px] min-w-[40px] items-center justify-center rounded-md border border-[#D4C5B2] dark:border-[#3E3531] bg-[#F3ECE1] dark:bg-[#241F1E] text-[#1A1716] dark:text-[#F5EFE6] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B88A3B]"
          >
            {mobileOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Mobile slide-down menu */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-[#E3D8C8] dark:border-[#2E2724] bg-[#FAF6F0] dark:bg-[#161312] px-4 py-3 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const active = currentPage === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleSelect(item.id);
                  }}
                  aria-current={active ? 'page' : undefined}
                  className={`flex min-h-[44px] items-center justify-between rounded-md px-3 text-sm font-medium transition-colors ${
                    active
                      ? 'bg-[#6B1D2F] text-[#FAF6F0] dark:bg-[#E0B866] dark:text-[#1A1716]'
                      : 'text-[#2D2724] dark:text-[#E5DDD5] hover:bg-[#EFE6D8] dark:hover:bg-[#241F1E]'
                  }`}
                >
                  <span>{item.label}</span>
                </a>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
}
