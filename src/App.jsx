import { useCallback, useEffect, useState } from 'react';
import { CATEGORIES, INITIAL_CATEGORY_INDEX } from './data/categories';
import CustomCursor from './components/CustomCursor';
import AnnouncementBar from './components/AnnouncementBar';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import PromoMarquee from './components/PromoMarquee';
import ScrollRevealSection from './components/ScrollRevealSection';
import DepartmentsSection from './components/DepartmentsSection';
import WhatPeopleBuyingSection from './components/WhatPeopleBuyingSection';
import SpotlightSection from './components/SpotlightSection';
import LaunchOfferBanner from './components/LaunchOfferBanner';
import TrustGridSection from './components/TrustGridSection';
import AuthorizedPartners from './components/AuthorizedPartners';
import ReviewsSection from './components/ReviewsSection';
import Footer from './components/Footer';
import CataloguePage from './components/catalogue/CataloguePage';
import ProductDetailPage from './components/catalogue/ProductDetailPage';
import CartPage from './components/catalogue/CartPage';
import AuthPage from './components/AuthPage';
import PCBuilderPage from './components/pcbuilder/PCBuilderPage';
import CartDrawer from './components/catalogue/CartDrawer';
import WishlistDrawer from './components/catalogue/WishlistDrawer';
import ToastNotification from './components/catalogue/ToastNotification';

function parseShopCategory(pathname) {
  const match = pathname.match(/^\/shop\/([a-z-]+)\/?$/i);
  if (!match) return null;
  const slug = match[1].toLowerCase();
  if (slug === 'all') return 'all';
  return CATEGORIES.some((c) => c.id === slug) ? slug : null;
}

function parseProductId(pathname) {
  const match = pathname.match(/^\/product\/([a-z0-9-]+)\/?$/i);
  return match ? match[1] : null;
}

export default function App() {
  const [pathname, setPathname] = useState(() => window.location.pathname);
  const [searchValue, setSearchValue] = useState('');
  const [showAnnouncement, setShowAnnouncement] = useState(true);
  const [isScrolled, setIsScrolled] = useState(false);
  const [shopOpen, setShopOpen] = useState(false);
  const [rotationStep, setRotationStep] = useState(INITIAL_CATEGORY_INDEX);
  const [isPaused, setIsPaused] = useState(false);

  const activeCatalogueId = parseShopCategory(pathname);
  const activeProductId = parseProductId(pathname);
  const isCartPage = /^\/cart\/?$/i.test(pathname);
  const isLoginPage = /^\/login\/?$/i.test(pathname);
  const isSignupPage = /^\/signup\/?$/i.test(pathname);
  const isAuthPage = isLoginPage || isSignupPage;
  const isPCBuilderPage = /^\/pc-builder\/?$/i.test(pathname);
  const total = CATEGORIES.length;
  const activeCategoryIndex = ((rotationStep % total) + total) % total;

  // Sync browser back/forward navigation
  useEffect(() => {
    const onPopState = () => {
      setPathname(window.location.pathname);
      setShopOpen(false);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = useCallback((nextPath) => {
    if (window.location.pathname !== nextPath) {
      window.history.pushState({}, '', nextPath);
    }
    setPathname(nextPath);
    setShopOpen(false);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 36);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Keep CSS variable accurate when announcement bar is dismissed
  useEffect(() => {
    document.documentElement.style.setProperty(
      '--announcement-height',
      showAnnouncement ? '36px' : '0px'
    );
  }, [showAnnouncement]);

  const handleAdvanceStep = useCallback((delta) => {
    setRotationStep((prev) => prev + delta);
  }, []);

  // Rotate via shortest angular path around the 6-card circular ring
  const handleSelectCategory = useCallback(
    (targetIndex) => {
      setRotationStep((prev) => {
        const current = ((prev % total) + total) % total;
        let delta = targetIndex - current;
        if (delta > total / 2) delta -= total;
        if (delta < -total / 2) delta += total;
        return prev + delta;
      });
    },
    [total]
  );

  const highlightedCategoryIndex = activeCatalogueId
    ? CATEGORIES.findIndex((c) => c.id === activeCatalogueId)
    : activeCategoryIndex;

  return (
    <>
      <CustomCursor />

      <AnnouncementBar
        visible={showAnnouncement}
        onClose={() => setShowAnnouncement(false)}
      />

      <Navbar
        isScrolled={
          isScrolled ||
          Boolean(activeCatalogueId) ||
          Boolean(activeProductId) ||
          isCartPage ||
          isAuthPage ||
          isPCBuilderPage
        }
        shopOpen={shopOpen}
        onSetShopOpen={setShopOpen}
        activeCategoryIndex={
          highlightedCategoryIndex >= 0 ? highlightedCategoryIndex : activeCategoryIndex
        }
        onSelectCategory={handleSelectCategory}
        onNavigate={navigate}
        searchValue={searchValue}
        onSearchChange={setSearchValue}
      />

      <main>
        {isPCBuilderPage ? (
          <PCBuilderPage onNavigate={navigate} />
        ) : isAuthPage ? (
          <AuthPage initialMode={isSignupPage ? 'signup' : 'signin'} />
        ) : activeProductId ? (
          <ProductDetailPage
            productId={activeProductId}
            onNavigate={navigate}
          />
        ) : isCartPage ? (
          <CartPage onNavigate={navigate} />
        ) : activeCatalogueId ? (
          <CataloguePage
            categoryId={activeCatalogueId}
            searchQuery={searchValue}
            onClearSearch={() => setSearchValue('')}
            onNavigate={navigate}
          />
        ) : (
          <>
            <HeroSection
              rotationStep={rotationStep}
              activeCategoryIndex={activeCategoryIndex}
              isPaused={isPaused}
              onAdvanceStep={handleAdvanceStep}
              onSelectCategory={handleSelectCategory}
              onTogglePause={() => setIsPaused((prev) => !prev)}
              onOpenShop={() => setShopOpen(true)}
              onNavigate={navigate}
            />

            <PromoMarquee />

            <ScrollRevealSection />

            <DepartmentsSection
              onSelectCategory={handleSelectCategory}
              onNavigate={navigate}
            />

            <WhatPeopleBuyingSection onNavigate={navigate} />

            <SpotlightSection onNavigate={navigate} />

            <LaunchOfferBanner onNavigate={navigate} />

            <TrustGridSection />

            <AuthorizedPartners />

            <ReviewsSection />
          </>
        )}
      </main>

      <Footer onNavigate={navigate} />

      <CartDrawer onNavigate={navigate} />
      <WishlistDrawer onNavigate={navigate} />
      <ToastNotification />
    </>
  );
}
