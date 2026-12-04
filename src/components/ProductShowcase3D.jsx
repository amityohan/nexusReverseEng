import { useEffect, useRef, useState } from 'react';
import { CATEGORIES } from '../data/categories';

const PARTICLES = [
  { id: 1, x: '12%', y: '18%', size: 4, delay: '0s', duration: '6.5s' },
  { id: 2, x: '86%', y: '14%', size: 3, delay: '1.2s', duration: '7.4s' },
  { id: 3, x: '22%', y: '76%', size: 3, delay: '2.1s', duration: '5.8s' },
  { id: 4, x: '78%', y: '72%', size: 4, delay: '0.6s', duration: '6.8s' },
  { id: 5, x: '50%', y: '10%', size: 3, delay: '1.8s', duration: '7.1s' },
  { id: 6, x: '8%', y: '48%', size: 2.5, delay: '2.7s', duration: '6.2s' },
  { id: 7, x: '92%', y: '44%', size: 3.5, delay: '0.9s', duration: '7.8s' },
  { id: 8, x: '34%', y: '86%', size: 2.5, delay: '3.2s', duration: '6.4s' },
  { id: 9, x: '67%', y: '84%', size: 3, delay: '1.5s', duration: '5.9s' },
  { id: 10, x: '16%', y: '32%', size: 2, delay: '2.4s', duration: '6.9s' },
  { id: 11, x: '84%', y: '60%', size: 2.5, delay: '0.3s', duration: '7.2s' },
  { id: 12, x: '44%', y: '24%', size: 2, delay: '3.6s', duration: '6.6s' },
];

const STEP_ANGLE = 360 / CATEGORIES.length; // 60deg

export default function ProductShowcase3D({
  rotationStep,
  activeCategoryIndex,
  isPaused,
  onAdvanceStep,
  onSelectCategory,
}) {
  const [isHovered, setIsHovered] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffsetDeg, setDragOffsetDeg] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  const dragStartXRef = useRef(0);
  const dragDeltaDegRef = useRef(0);
  const didDragRef = useRef(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReducedMotion(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  // Auto-rotate with pause on front-facing card, hover, drag, or manual pause
  useEffect(() => {
    if (isHovered || isDragging || isPaused || reducedMotion) return;
    const timer = window.setInterval(() => {
      onAdvanceStep(1);
    }, 4200);
    return () => window.clearInterval(timer);
  }, [isHovered, isDragging, isPaused, reducedMotion, onAdvanceStep]);

  const activeCategory = CATEGORIES[activeCategoryIndex];
  const ringRotationDeg = -(rotationStep * STEP_ANGLE) + dragOffsetDeg;

  const handlePointerDown = (e) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    setIsDragging(true);
    dragStartXRef.current = e.clientX;
    dragDeltaDegRef.current = 0;
    didDragRef.current = false;
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };

  const handlePointerMove = (e) => {
    if (!isDragging) return;
    const dx = e.clientX - dragStartXRef.current;
    if (Math.abs(dx) > 6) {
      didDragRef.current = true;
    }
    const deg = dx * 0.28;
    dragDeltaDegRef.current = deg;
    setDragOffsetDeg(deg);
  };

  const finishDrag = () => {
    if (!isDragging) return;
    const movedSteps = Math.round(-dragDeltaDegRef.current / STEP_ANGLE);
    setIsDragging(false);
    setDragOffsetDeg(0);
    if (movedSteps !== 0) {
      onAdvanceStep(movedSteps);
    }
  };

  const handleCardClick = (idx) => {
    if (didDragRef.current) return;
    if (idx !== activeCategoryIndex) {
      onSelectCategory(idx);
    }
  };

  return (
    <div
      className="showcase-root"
      style={{
        '--theme-primary': activeCategory.theme.primary,
        '--theme-glow': activeCategory.theme.glow,
        '--theme-soft': activeCategory.theme.soft,
      }}
      onPointerEnter={() => setIsHovered(true)}
      onPointerLeave={() => {
        setIsHovered(false);
        if (isDragging) finishDrag();
      }}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={finishDrag}
      onPointerCancel={finishDrag}
      data-cursor="drag"
      role="region"
      aria-label="3D interactive product showcase"
    >
      {/* Ambient background glow synced with category */}
      <div className="showcase-ambient-glow" aria-hidden="true" />

      {/* Floating ambient particles */}
      <div className="showcase-particles" aria-hidden="true">
        {PARTICLES.map((p) => (
          <span
            key={p.id}
            className="showcase-particle"
            style={{
              left: p.x,
              top: p.y,
              width: `${p.size}px`,
              height: `${p.size}px`,
              animationDelay: p.delay,
              animationDuration: p.duration,
            }}
          />
        ))}
      </div>

      {/* 3D Carousel Stage */}
      <div className="showcase-perspective">
        <div
          className={`showcase-ring ${isDragging ? 'is-dragging' : ''}`}
          style={{
            transform: `rotateY(${ringRotationDeg}deg)`,
          }}
        >
          {CATEGORIES.map((cat, idx) => {
            const cardAngle = idx * STEP_ANGLE;
            // Relative distance from active front slot (-2..3)
            let rel = (idx - activeCategoryIndex + CATEGORIES.length) % CATEGORIES.length;
            if (rel > 3) rel -= CATEGORIES.length;
            const absRel = Math.abs(rel);
            const isFront = rel === 0;
            const isFlank = absRel === 1;

            return (
              <div
                key={cat.id}
                className={`holo-card-slot ${isFront ? 'is-front' : ''} ${isFlank ? 'is-flank' : ''} ${absRel >= 2 ? 'is-back' : ''}`}
                style={{
                  '--card-angle': `${cardAngle}deg`,
                  '--card-accent': cat.theme.primary,
                  '--card-glow': cat.theme.glow,
                }}
              >
                <button
                  type="button"
                  className="holo-card"
                  onClick={() => handleCardClick(idx)}
                  aria-label={`${cat.number} ${cat.name} — ${cat.productName}`}
                  aria-current={isFront ? 'true' : undefined}
                >
                  <div className="holo-card-media">
                    <img
                      src={cat.image}
                      alt={`Nexora ${cat.name} — ${cat.productName}`}
                      draggable="false"
                    />
                    <div className="holo-card-vignette" aria-hidden="true" />
                  </div>

                  {/* Holographic iridescent sheen */}
                  <div className="holo-card-sheen" aria-hidden="true" />

                  {/* Subtle top/bottom holographic HUD labels */}
                  <div className="holo-card-top">
                    <span className="holo-card-index">{cat.number}/06</span>
                    <span className="holo-card-dot" aria-hidden="true" />
                  </div>

                  <div className="holo-card-bottom">
                    <span className="holo-card-cat">{cat.name}</span>
                    <span className="holo-card-model">{cat.productName}</span>
                  </div>
                </button>
              </div>
            );
          })}
        </div>

        {/* Circular Futuristic 3D Platform */}
        <div className="showcase-platform" aria-hidden="true">
          <div className="platform-disc" />
          <div className="platform-ring-outer" />
          <div className="platform-ring-inner" />
          <div className="platform-arc-front" />
        </div>
      </div>
    </div>
  );
}
