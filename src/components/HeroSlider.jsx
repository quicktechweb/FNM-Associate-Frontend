import { useState, useEffect, useCallback, useRef } from "react";
import { Link } from "react-router-dom";
import { ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";
import { useSiteData } from "../context/SiteDataContext";

const SLIDE_DURATION = 5500; // 5.5 seconds per slide

export default function HeroSlider() {
  const { heroSlides: slides } = useSiteData();
  const extendedSlides = slides.length
    ? [
        { ...slides[slides.length - 1], _uid: "clone-last" },
        ...slides.map((s, idx) => ({ ...s, _uid: `slide-${s.id || idx}` })),
        { ...slides[0], _uid: "clone-first" },
      ]
    : [];
  // displayIndex: 1 is the first real slide (index 0 is clone of last slide)
  const [displayIndex, setDisplayIndex] = useState(1);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [progress, setProgress] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [dragStartX, setDragStartX] = useState(null);
  const [dragOffset, setDragOffset] = useState(0);
  const totalSlides = slides.length;
  const isInteracting = useRef(false);

  // Active slide index in real terms: 0, 1, or 2
  const activeRealIndex = (displayIndex - 1 + totalSlides) % totalSlides;

  const nextSlide = useCallback(() => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setDisplayIndex((prev) => prev + 1);
    setProgress(0);
  }, [isTransitioning]);

  const prevSlide = useCallback(() => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setDisplayIndex((prev) => prev - 1);
    setProgress(0);
  }, [isTransitioning]);

  const goToSlide = (targetIndex) => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setDisplayIndex(targetIndex + 1);
    setProgress(0);
  };

  // Seamless jump when reaching clones at boundary
  const handleTransitionEnd = () => {
    if (displayIndex >= totalSlides + 1) {
      // Reached clone-first (position 4) -> silently snap to real slide 1 (position 1)
      setIsTransitioning(false);
      setDisplayIndex(1);
    } else if (displayIndex <= 0) {
      // Reached clone-last (position 0) -> silently snap to real slide 3 (position 3)
      setIsTransitioning(false);
      setDisplayIndex(totalSlides);
    } else {
      setIsTransitioning(false);
    }
  };

  // Preload images
  useEffect(() => {
    slides.forEach((slide) => {
      const img = new Image();
      img.src = slide.image;
    });
  }, []);

  // Continuous Infinite Automatic Sliding
  useEffect(() => {
    if (isDragging) return;

    const timer = setInterval(() => {
      nextSlide();
    }, SLIDE_DURATION);

    return () => clearInterval(timer);
  }, [nextSlide, isDragging]);

  // Visual progress bar tied to active slide
  useEffect(() => {
    setProgress(0);
    const intervalTime = 50;
    const increment = (intervalTime / SLIDE_DURATION) * 100;

    const progressTimer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) return 100;
        return prev + increment;
      });
    }, intervalTime);

    return () => clearInterval(progressTimer);
  }, [displayIndex]);

  // Mouse Drag Handlers
  const handleMouseDown = (e) => {
    setIsDragging(true);
    setDragStartX(e.clientX);
    setDragOffset(0);
    isInteracting.current = true;
  };

  const handleMouseMove = (e) => {
    if (!isDragging || dragStartX === null) return;
    const currentX = e.clientX;
    setDragOffset(currentX - dragStartX);
  };

  const handleMouseUp = () => {
    if (!isDragging) return;
    if (dragOffset < -50) {
      nextSlide();
    } else if (dragOffset > 50) {
      prevSlide();
    }
    setIsDragging(false);
    setDragStartX(null);
    setDragOffset(0);
    setTimeout(() => {
      isInteracting.current = false;
    }, 100);
  };

  // Touch Swipe Handlers for mobile
  const handleTouchStart = (e) => {
    setIsDragging(true);
    setDragStartX(e.touches[0].clientX);
    setDragOffset(0);
  };

  const handleTouchMove = (e) => {
    if (!isDragging || dragStartX === null) return;
    const currentX = e.touches[0].clientX;
    setDragOffset(currentX - dragStartX);
  };

  const handleTouchEnd = () => {
    if (!isDragging) return;
    if (dragOffset < -45) {
      nextSlide();
    } else if (dragOffset > 45) {
      prevSlide();
    }
    setIsDragging(false);
    setDragStartX(null);
    setDragOffset(0);
  };

  return (
    <section
      className="quicktech-hero-section relative w-full overflow-hidden bg-[#111C2D] min-h-[104vh] lg:min-h-[107vh] h-[107vh] max-h-[1280px]"
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      aria-label="F&M Associates Hero Slider"
    >
      {/* HORIZONTAL SLIDING TRACK (Infinitely loops without rewind glitch) */}
      <div
        className="quicktech-hero-track flex w-full h-full"
        style={{
          transform: `translate3d(calc(-${displayIndex * 100}% + ${dragOffset}px), 0, 0)`,
          transition: isDragging
            ? "none"
            : isTransitioning
            ? "transform 750ms cubic-bezier(0.25, 1, 0.5, 1)"
            : "none"
        }}
        onTransitionEnd={handleTransitionEnd}
      >
        {extendedSlides.map((slide, index) => {
          const isActive = index === displayIndex;

          return (
            <div
              key={`${slide._uid}-${index}`}
              className="quicktech-hero-slide min-w-full w-full h-full relative flex-shrink-0 flex flex-col justify-between select-none"
            >
              {/* Background Banner Image */}
              <div className="absolute inset-0 z-0 overflow-hidden">
                <div
                  className={`quicktech-hero-img-wrap absolute inset-0 transition-transform duration-[7000ms] ease-out ${
                    isActive ? "scale-100" : "scale-106"
                  }`}
                >
                  <img
                    src={slide.image}
                    alt={slide.headline}
                    className="w-full h-full object-cover object-center pointer-events-none"
                    fetchPriority={index === 1 ? "high" : "auto"}
                    onError={(e) => {
                      e.currentTarget.src = slide.fallback;
                    }}
                  />
                </div>

                {/* Multilayer Dark Navy Gradients for Flawless Text Readability */}
                <div className="absolute inset-0 bg-gradient-to-r from-[#111C2D]/95 via-[#111C2D]/80 to-transparent z-10" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#111C2D] via-transparent to-[#111C2D]/60 z-10" />
              </div>

              {/* Main Content Area (Aligned perfectly with navbar container) */}
              <div className="relative z-20 w-full flex-1 flex flex-col justify-center pt-28 sm:pt-32 lg:pt-36 pb-44 sm:pb-52 lg:pb-56">
                <div className="quicktech-container max-w-7xl mx-auto px-4 sm:px-6 w-full">
                  <div className="max-w-2xl lg:max-w-3xl">
                    {/* Eyebrow & Stats Badge */}
                    <div className="flex flex-wrap items-center gap-3 mb-4 sm:mb-5">
                      <span className="quicktech-eyebrow text-[#F47721] font-bold text-xs sm:text-sm tracking-[0.2em] drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
                        {slide.eyebrow}
                      </span>
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-white/15 text-white backdrop-blur-md border border-white/25">
                        <span className="w-2 h-2 rounded-full bg-[#F47721] animate-pulse" />
                        {slide.stats}
                      </span>
                    </div>

                    {/* Headline */}
                    <h1 className="font-['Manrope'] font-extrabold text-3xl sm:text-5xl lg:text-6xl text-white leading-[1.14] tracking-tight mb-4 sm:mb-6 drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)]">
                      {slide.headline}
                    </h1>

                    {/* Description */}
                    <p className="font-['Inter'] text-sm sm:text-base lg:text-lg text-white/90 leading-relaxed max-w-2xl mb-6 sm:mb-8 drop-shadow-[0_1px_4px_rgba(0,0,0,0.8)]">
                      {slide.description}
                    </p>

                    {/* Action CTAs */}
                    <div className="flex flex-wrap items-center gap-3.5 sm:gap-4 pointer-events-auto">
                      <Link
                        to={slide.primaryCtaLink}
                        className="quicktech-btn quicktech-btn-primary group w-full sm:w-auto"
                        data-cursor="EXPLORE"
                      >
                        <span>{slide.primaryCtaText}</span>
                        <ArrowRight
                          size={16}
                          className="transition-transform duration-300 group-hover:translate-x-1"
                        />
                      </Link>

                      <Link
                        to={slide.secondaryCtaLink}
                        className="quicktech-btn quicktech-btn-outline-white w-full sm:w-auto"
                        data-cursor="CONTACT"
                      >
                        <span>{slide.secondaryCtaText}</span>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* DOCKED BOTTOM CONTROLS BAR (Pinned at bottom with perfect navbar alignment) */}
      <div className="absolute bottom-0 inset-x-0 z-30 pointer-events-auto bg-gradient-to-t from-[#111C2D]/95 via-[#111C2D]/60 to-transparent pt-10 pb-12 sm:pb-16">
        <div className="quicktech-container max-w-7xl mx-auto px-4 sm:px-6 w-full">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-white/15 pt-6 sm:pt-7">
            {/* Minimalist Slide Navigation Lines with Active Progress */}
            <div className="flex items-center gap-3">
              {slides.map((slide, i) => {
                const isActive = i === activeRealIndex;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => goToSlide(i)}
                    className="group flex items-center gap-2.5 py-2 cursor-pointer transition-all duration-300"
                    aria-label={`Go to slide ${slide.number}: ${slide.divisionTitle}`}
                    data-cursor={`SLIDE ${slide.number}`}
                  >
                    <div
                      className={`h-1.5 rounded-full transition-all duration-500 overflow-hidden ${
                        isActive
                          ? "w-16 sm:w-24 bg-white/25"
                          : "w-6 sm:w-8 bg-white/20 group-hover:bg-white/40 group-hover:w-10"
                      }`}
                    >
                      {isActive && (
                        <div
                          className="h-full bg-gradient-to-r from-[#F47721] to-[#E63C42] rounded-full transition-all duration-75"
                          style={{ width: `${progress}%` }}
                        />
                      )}
                    </div>
                    <span
                      className={`font-['Manrope'] text-xs font-bold transition-colors duration-300 hidden sm:inline-block ${
                        isActive ? "text-[#F47721]" : "text-white/40 group-hover:text-white/70"
                      }`}
                    >
                      {slide.number}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Slide Counter and Glass Prev / Next Chevrons */}
            <div className="flex items-center gap-4">
              {/* Counter Display */}
              <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white font-['Manrope'] text-xs font-bold tracking-wider shadow-sm">
                <span className="text-[#F47721]">{String(activeRealIndex + 1).padStart(2, "0")}</span>
                <span className="text-white/40">/</span>
                <span>{String(totalSlides).padStart(2, "0")}</span>
              </div>

              {/* Prev / Next Buttons */}
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={prevSlide}
                  className="w-10 h-10 rounded-full bg-white/10 hover:bg-[#F47721] text-white flex items-center justify-center transition-all duration-300 hover:scale-105 cursor-pointer border border-white/20 shadow-md backdrop-blur-md active:scale-95"
                  aria-label="Previous Slide"
                  data-cursor="PREV"
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  type="button"
                  onClick={nextSlide}
                  className="w-10 h-10 rounded-full bg-white/10 hover:bg-[#F47721] text-white flex items-center justify-center transition-all duration-300 hover:scale-105 cursor-pointer border border-white/20 shadow-md backdrop-blur-md active:scale-95"
                  aria-label="Next Slide"
                  data-cursor="NEXT"
                >
                  <ChevronRight size={18} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
