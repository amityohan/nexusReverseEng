import { useCallback, useEffect, useState } from 'react';
import { CATEGORIES, INITIAL_CATEGORY_INDEX } from './data/categories';
import CustomCursor from './components/CustomCursor';
import AnnouncementBar from './components/AnnouncementBar';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import ScrollRevealSection from './components/ScrollRevealSection';

export default function App() {
  const [showAnnouncement, setShowAnnouncement] = useState(true);
  const [isScrolled, setIsScrolled] = useState(false);
  const [shopOpen, setShopOpen] = useState(false);
  const [rotationStep, setRotationStep] = useState(INITIAL_CATEGORY_INDEX);
  const [isPaused, setIsPaused] = useState(false);

  const total = CATEGORIES.length;
  const activeCategoryIndex = ((rotationStep % total) + total) % total;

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

  return (
    <>
      <CustomCursor />

      <AnnouncementBar
        visible={showAnnouncement}
        onClose={() => setShowAnnouncement(false)}
      />

      <Navbar
        isScrolled={isScrolled}
        shopOpen={shopOpen}
        onSetShopOpen={setShopOpen}
        activeCategoryIndex={activeCategoryIndex}
        onSelectCategory={handleSelectCategory}
      />

      <main>
        <HeroSection
          rotationStep={rotationStep}
          activeCategoryIndex={activeCategoryIndex}
          isPaused={isPaused}
          onAdvanceStep={handleAdvanceStep}
          onSelectCategory={handleSelectCategory}
          onTogglePause={() => setIsPaused((prev) => !prev)}
          onOpenShop={() => setShopOpen(true)}
        />

        <ScrollRevealSection />
      </main>
    </>
  );
}
