import { useEffect, useRef, useState } from 'react';
import { CATEGORIES } from '../data/categories';

// 38 lightweight ambient particles with varied sizes, tones, opacities, and organic motion
const PARTICLES = [
  { id: 1, x: '6%', y: '14%', size: 3.5, tone: 'accent', motion: 'rise', delay: '0s', duration: '7.2s', opacity: 0.65 },
  { id: 2, x: '13%', y: '28%', size: 2.5, tone: 'purple', motion: 'drift', delay: '1.1s', duration: '6.4s', opacity: 0.5 },
  { id: 3, x: '19%', y: '78%', size: 4, tone: 'lavender', motion: 'rise', delay: '2.3s', duration: '8.1s', opacity: 0.6 },
  { id: 4, x: '27%', y: '18%', size: 2, tone: 'accent', motion: 'drift', delay: '0.7s', duration: '5.9s', opacity: 0.45 },
  { id: 5, x: '34%', y: '86%', size: 3, tone: 'purple', motion: 'rise', delay: '3.1s', duration: '7.6s', opacity: 0.55 },
  { id: 6, x: '42%', y: '10%', size: 3.5, tone: 'lavender', motion: 'drift', delay: '1.8s', duration: '6.8s', opacity: 0.6 },
  { id: 7, x: '51%', y: '8%', size: 2.5, tone: 'accent', motion: 'rise', delay: '0.4s', duration: '8.4s', opacity: 0.5 },
  { id: 8, x: '60%', y: '15%', size: 4, tone: 'purple', motion: 'drift', delay: '2.6s', duration: '7.1s', opacity: 0.55 },
  { id: 9, x: '69%', y: '82%', size: 3, tone: 'accent', motion: 'rise', delay: '1.4s', duration: '6.9s', opacity: 0.65 },
  { id: 10, x: '77%', y: '20%', size: 2.5, tone: 'lavender', motion: 'drift', delay: '3.5s', duration: '7.8s', opacity: 0.48 },
  { id: 11, x: '84%', y: '68%', size: 4.5, tone: 'accent', motion: 'rise', delay: '0.9s', duration: '8.6s', opacity: 0.62 },
  { id: 12, x: '91%', y: '34%', size: 3, tone: 'purple', motion: 'drift', delay: '2.1s', duration: '6.5s', opacity: 0.52 },
  { id: 13, x: '8%', y: '52%', size: 2.5, tone: 'lavender', motion: 'rise', delay: '4.2s', duration: '9.2s', opacity: 0.45 },
  { id: 14, x: '15%', y: '64%', size: 3.5, tone: 'accent', motion: 'drift', delay: '1.6s', duration: '6.2s', opacity: 0.58 },
  { id: 15, x: '23%', y: '40%', size: 2, tone: 'purple', motion: 'rise', delay: '3.8s', duration: '8.8s', opacity: 0.42 },
  { id: 16, x: '31%', y: '62%', size: 3, tone: 'lavender', motion: 'drift', delay: '0.5s', duration: '7.4s', opacity: 0.5 },
  { id: 17, x: '39%', y: '26%', size: 2.5, tone: 'accent', motion: 'rise', delay: '2.9s', duration: '7.9s', opacity: 0.46 },
  { id: 18, x: '47%', y: '90%', size: 4, tone: 'purple', motion: 'rise', delay: '1.2s', duration: '8.2s', opacity: 0.58 },
  { id: 19, x: '56%', y: '88%', size: 3, tone: 'lavender', motion: 'drift', delay: '3.4s', duration: '6.7s', opacity: 0.52 },
  { id: 20, x: '64%', y: '28%', size: 2, tone: 'accent', motion: 'drift', delay: '0.2s', duration: '5.6s', opacity: 0.44 },
  { id: 21, x: '73%', y: '58%', size: 3.5, tone: 'purple', motion: 'rise', delay: '2.4s', duration: '7.5s', opacity: 0.56 },
  { id: 22, x: '81%', y: '42%', size: 2.5, tone: 'lavender', motion: 'drift', delay: '4.0s', duration: '6.9s', opacity: 0.48 },
  { id: 23, x: '89%', y: '16%', size: 3.5, tone: 'accent', motion: 'rise', delay: '1.9s', duration: '8.0s', opacity: 0.6 },
  { id: 24, x: '94%', y: '58%', size: 2.5, tone: 'purple', motion: 'rise', delay: '0.8s', duration: '7.3s', opacity: 0.46 },
  { id: 25, x: '11%', y: '84%', size: 3, tone: 'accent', motion: 'drift', delay: '2.7s', duration: '7.0s', opacity: 0.55 },
  { id: 26, x: '21%', y: '12%', size: 4, tone: 'lavender', motion: 'rise', delay: '3.9s', duration: '9.0s', opacity: 0.52 },
  { id: 27, x: '29%', y: '74%', size: 2.5, tone: 'purple', motion: 'drift', delay: '1.3s', duration: '6.1s', opacity: 0.45 },
  { id: 28, x: '37%', y: '48%', size: 2, tone: 'accent', motion: 'rise', delay: '4.5s', duration: '8.7s', opacity: 0.38 },
  { id: 29, x: '45%', y: '20%', size: 3, tone: 'lavender', motion: 'drift', delay: '0.6s', duration: '6.6s', opacity: 0.5 },
  { id: 30, x: '54%', y: '76%', size: 3.5, tone: 'accent', motion: 'rise', delay: '2.0s', duration: '7.7s', opacity: 0.6 },
  { id: 31, x: '62%', y: '66%', size: 2.5, tone: 'purple', motion: 'drift', delay: '3.2s', duration: '6.3s', opacity: 0.46 },
  { id: 32, x: '71%', y: '12%', size: 3, tone: 'lavender', motion: 'rise', delay: '1.5s', duration: '8.3s', opacity: 0.54 },
  { id: 33, x: '79%', y: '86%', size: 3.5, tone: 'accent', motion: 'rise', delay: '0.3s', duration: '7.4s', opacity: 0.62 },
  { id: 34, x: '87%', y: '50%', size: 2, tone: 'purple', motion: 'drift', delay: '2.8s', duration: '5.8s', opacity: 0.42 },
  { id: 35, x: '93%', y: '78%', size: 3, tone: 'lavender', motion: 'rise', delay: '4.1s', duration: '8.9s', opacity: 0.5 },
  { id: 36, x: '4%', y: '38%', size: 3, tone: 'purple', motion: 'drift', delay: '1.7s', duration: '7.2s', opacity: 0.48 },
  { id: 37, x: '48%', y: '34%', size: 2.5, tone: 'accent', motion: 'drift', delay: '3.6s', duration: '6.5s', opacity: 0.44 },
  { id: 38, x: '66%', y: '44%', size: 2, tone: 'lavender', motion: 'rise', delay: '2.2s', duration: '8.5s', opacity: 0.4 },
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
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [reducedMotion, setReducedMotion] = useState(false);

  const stageRef = useRef(null);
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

  // Auto-rotate around the circular 3D carousel, pausing on front-facing card, hover, drag, or manual pause
  useEffect(() => {
    if (isHovered || isDragging || isPaused || reducedMotion) return;
    const timer = window.setInterval(() => {
      onAdvanceStep(1);
    }, 2400);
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
    if (isDragging) {
      const dx = e.clientX - dragStartXRef.current;
      if (Math.abs(dx) > 6) {
        didDragRef.current = true;
      }
      const deg = dx * 0.28;
      dragDeltaDegRef.current = deg;
      setDragOffsetDeg(deg);
      return;
    }

    if (reducedMotion || !stageRef.current || e.pointerType === 'touch') return;
    const rect = stageRef.current.getBoundingClientRect();
    const normX = (e.clientX - rect.left) / rect.width - 0.5;
    const normY = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      x: Number((-normY * 7).toFixed(2)),
      y: Number((normX * 9).toFixed(2)),
    });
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
      ref={stageRef}
      className="showcase-root"
      style={{
        '--theme-primary': activeCategory.theme.primary,
        '--theme-glow': activeCategory.theme.glow,
        '--theme-soft': activeCategory.theme.soft,
        '--tilt-x': `${tilt.x}deg`,
        '--tilt-y': `${tilt.y}deg`,
      }}
      onPointerEnter={() => setIsHovered(true)}
      onPointerLeave={() => {
        setIsHovered(false);
        setTilt({ x: 0, y: 0 });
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

      {/* Dense, organic floating ambient particles */}
      <div className="showcase-particles" aria-hidden="true">
        {PARTICLES.map((p) => (
          <span
            key={p.id}
            className={`showcase-particle tone-${p.tone} motion-${p.motion}`}
            style={{
              left: p.x,
              top: p.y,
              width: `${p.size}px`,
              height: `${p.size}px`,
              '--p-opacity': p.opacity,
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
                      src={cat.heroImage || cat.image}
                      alt={`Nexora ${cat.name}`}
                      className="holo-product-img"
                      draggable="false"
                    />
                  </div>

                  {/* Subtle holographic sheen */}
                  <div className="holo-card-sheen" aria-hidden="true" />
                </button>

                {/* Soft platform reflection & ambient shadow beneath the floating product */}
                {isFront && (
                  <div className="holo-card-reflection-wrap" aria-hidden="true">
                    <img
                      src={cat.heroImage || cat.image}
                      alt=""
                      className="holo-card-reflection-img"
                      draggable="false"
                    />
                    <div className="holo-card-shadow" />
                  </div>
                )}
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
