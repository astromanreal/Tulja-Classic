import {useEffect, useState} from 'react';
import {Footer} from './components/Footer';
import {Navbar} from './components/Navbar';
import {type PageRoute, RESTAURANT} from './data/restaurant';
import {AboutReviewsPage} from './pages/AboutReviewsPage';
import {ContactLocationPage} from './pages/ContactLocationPage';
import {GalleryOwnerPage} from './pages/GalleryOwnerPage';
import {HomePage} from './pages/HomePage';
import {MenuPage} from './pages/MenuPage';

const PAGE_TITLES: Record<PageRoute, string> = {
  home: `${RESTAURANT.name} – Family Dining & Goan Cuisine in Goa`,
  menu: `Menu – ${RESTAURANT.name}, Goa`,
  gallery: `Gallery & Owner Story – ${RESTAURANT.name}, Goa`,
  about: `About & Reviews – ${RESTAURANT.name}, Goa`,
  contact: `Contact & Location – ${RESTAURANT.name}, Goa`,
};

const VALID_PAGES: PageRoute[] = ['home', 'menu', 'gallery', 'about', 'contact'];

function getInitialPage(): PageRoute {
  const hash = window.location.hash.replace('#', '').toLowerCase() as PageRoute;
  return VALID_PAGES.includes(hash) ? hash : 'home';
}

function getInitialTheme(): boolean {
  try {
    return localStorage.getItem('tulja-theme') === 'dark';
  } catch {
    return false;
  }
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageRoute>(getInitialPage);
  const [isDark, setIsDark] = useState<boolean>(getInitialTheme);

  // Sync Tailwind dark class and persist preference in localStorage
  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('tulja-theme', isDark ? 'dark' : 'light');
    } catch {
      // Ignore storage errors in restricted contexts
    }
  }, [isDark]);

  // Update SEO document title on route change
  useEffect(() => {
    document.title = PAGE_TITLES[currentPage];
  }, [currentPage]);

  // Handle browser back / forward navigation
  useEffect(() => {
    const onHashChange = () => {
      setCurrentPage(getInitialPage());
      window.scrollTo({top: 0, behavior: 'smooth'});
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleNavigate = (page: PageRoute) => {
    setCurrentPage(page);
    window.location.hash = page;
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#FAF6F0] text-[#1A1716] dark:bg-[#161312] dark:text-[#F5EFE6] transition-colors duration-200">
      <Navbar
        currentPage={currentPage}
        onNavigate={handleNavigate}
        isDark={isDark}
        onToggleTheme={() => setIsDark((prev) => !prev)}
      />

      <main className="flex-1">
        {currentPage === 'home' && <HomePage onNavigate={handleNavigate} />}
        {currentPage === 'menu' && <MenuPage />}
        {currentPage === 'gallery' && <GalleryOwnerPage />}
        {currentPage === 'about' && <AboutReviewsPage onNavigate={handleNavigate} />}
        {currentPage === 'contact' && <ContactLocationPage />}
      </main>

      <Footer currentPage={currentPage} onNavigate={handleNavigate} />
    </div>
  );
}
