import { useState, useEffect, useRef, useCallback } from "react";
import { Link } from "react-router-dom";
import { ChevronLeft, ChevronRight, ArrowRight, ShieldCheck } from "lucide-react";
import { useSiteData } from "../context/SiteDataContext";

export default function Team3DSlider() {
  const { teamMembers } = useSiteData();
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [dragStart, setDragStart] = useState(null);
  const [dragOffset, setDragOffset] = useState(0);
  const sliderRef = useRef(null);
  const wheelLockRef = useRef(false);

  const totalMembers = teamMembers.length;

  const nextMember = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % totalMembers);
  }, [totalMembers]);

  const prevMember = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + totalMembers) % totalMembers);
  }, [totalMembers]);

  const goToMember = (index) => {
    setActiveIndex(index);
  };

  // Autoplay Loop: moves on by itself every 4 seconds unless hovered/dragged
  useEffect(() => {
    if (isPaused) return;

    const timer = setInterval(() => {
      nextMember();
    }, 4000);

    return () => clearInterval(timer);
  }, [isPaused, nextMember]);

  // Mouse Wheel / Trackpad Scroll interaction
  const handleWheel = (e) => {
    if (wheelLockRef.current) return;

    // Detect horizontal or vertical wheel movement
    const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
    if (Math.abs(delta) < 25) return;

    wheelLockRef.current = true;
    if (delta > 0) {
      nextMember();
    } else {
      prevMember();
    }

    // Debounce wheel scroll
    setTimeout(() => {
      wheelLockRef.current = false;
    }, 380);
  };

  // Mouse Drag / Touch Swipe Handlers
  const handleMouseDown = (e) => {
    setIsPaused(true);
    setDragStart(e.clientX);
    setDragOffset(0);
  };

  const handleMouseMove = (e) => {
    if (dragStart === null) return;
    const currentX = e.clientX;
    setDragOffset(currentX - dragStart);
  };

  const handleMouseUp = () => {
    if (dragStart === null) return;
    if (dragOffset > 50) {
      prevMember();
    } else if (dragOffset < -50) {
      nextMember();
    }
    setDragStart(null);
    setDragOffset(0);
    setIsPaused(false);
  };

  const handleTouchStart = (e) => {
    setIsPaused(true);
    setDragStart(e.touches[0].clientX);
    setDragOffset(0);
  };

  const handleTouchMove = (e) => {
    if (dragStart === null) return;
    const currentX = e.touches[0].clientX;
    setDragOffset(currentX - dragStart);
  };

  const handleTouchEnd = () => {
    if (dragStart === null) return;
    if (dragOffset > 45) {
      prevMember();
    } else if (dragOffset < -45) {
      nextMember();
    }
    setDragStart(null);
    setDragOffset(0);
    setIsPaused(false);
  };

  return (
    <div
      ref={sliderRef}
      onWheel={handleWheel}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => {
        setIsPaused(false);
        handleMouseUp();
      }}
      className="quicktech-team-3d-slider relative w-full overflow-hidden select-none py-10"
      aria-label="3D Interactive Team Carousel"
    >
      {/* 3D Stage Container */}
      <div
        className="relative mx-auto h-[540px] sm:h-[580px] flex items-center justify-center cursor-grab active:cursor-grabbing"
        style={{ perspective: "1300px" }}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        {teamMembers.map((member, index) => {
          // Calculate relative position distance from the active center card
          let diff = (index - activeIndex) % totalMembers;
          if (diff > totalMembers / 2) diff -= totalMembers;
          if (diff < -totalMembers / 2) diff += totalMembers;

          const isCenter = diff === 0;
          const isLeft = diff === -1;
          const isRight = diff === 1;

          // 3D positioning styles
          let transform = "";
          let zIndex = 10;
          let opacity = 0;
          let filter = "grayscale(100%) contrast(1.1) brightness(0.85)";

          if (isCenter) {
            transform = "translateX(0) translateZ(80px) rotateY(0deg) scale(1)";
            zIndex = 30;
            opacity = 1;
            // CENTER IS FULL VIBRANT COLOR
            filter = "grayscale(0%) contrast(1.05) saturate(1.15)";
          } else if (isLeft) {
            transform = "translateX(-68%) translateZ(-70px) rotateY(22deg) scale(0.85)";
            zIndex = 20;
            opacity = 0.55;
            filter = "grayscale(100%) contrast(1.1) brightness(0.75)";
          } else if (isRight) {
            transform = "translateX(68%) translateZ(-70px) rotateY(-22deg) scale(0.85)";
            zIndex = 20;
            opacity = 0.55;
            filter = "grayscale(100%) contrast(1.1) brightness(0.75)";
          } else {
            transform = diff < 0
              ? "translateX(-130%) translateZ(-160px) rotateY(35deg) scale(0.7)"
              : "translateX(130%) translateZ(-160px) rotateY(-35deg) scale(0.7)";
            zIndex = 5;
            opacity = 0;
          }

          return (
            <div
              key={member.name}
              onClick={() => {
                if (!isCenter) goToMember(index);
              }}
              style={{
                transform,
                zIndex,
                opacity,
                filter,
                transition: "all 650ms cubic-bezier(0.16, 1, 0.3, 1)"
              }}
              className={`absolute top-0 bottom-0 w-[290px] sm:w-[350px] lg:w-[380px] rounded-3xl overflow-hidden bg-white border transition-all ${
                isCenter
                  ? "border-[#F47721]/50 shadow-[0_24px_60px_rgba(17,28,45,0.22)] cursor-default ring-1 ring-[#F47721]/30"
                  : "border-gray-200/80 shadow-md cursor-pointer hover:opacity-80"
              }`}
            >
              {/* Card Image Area */}
              <div className="relative h-[310px] sm:h-[340px] w-full overflow-hidden bg-gray-100">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-cover object-top transition-transform duration-700"
                  draggable={false}
                />

                {/* Division Badge */}
                <div className="absolute top-4 left-4 z-10">
                  <span
                    className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider backdrop-blur-md transition-colors ${
                      isCenter
                        ? "bg-[#111C2D]/90 text-white border border-[#F47721]/40"
                        : "bg-black/60 text-white/80"
                    }`}
                  >
                    {member.division}
                  </span>
                </div>

                {/* Subtitle Glow on Center Active Person */}
                {isCenter && (
                  <div className="absolute inset-0 bg-gradient-to-t from-[#111C2D]/85 via-transparent to-transparent pointer-events-none" />
                )}
              </div>

              {/* Card Meta Content Area */}
              <div className="p-6 flex flex-col justify-between h-[230px] sm:h-[240px]">
                <div>
                  <h3
                    className={`font-['Manrope'] font-extrabold text-xl sm:text-2xl mb-1 transition-colors ${
                      isCenter ? "text-[#111C2D]" : "text-gray-700"
                    }`}
                  >
                    {member.name}
                  </h3>

                  <p className="font-['Manrope'] text-xs sm:text-sm font-bold text-[#F47721] uppercase tracking-wider mb-3">
                    {member.role}
                  </p>

                  <p className="font-['Inter'] text-xs sm:text-sm text-[#6D7785] leading-relaxed line-clamp-3">
                    {member.bio}
                  </p>
                </div>

                {/* Bottom Verification & Contact CTA */}
                <div className="pt-3 border-t border-gray-100 flex items-center justify-between">
                  <span className="flex items-center gap-1.5 text-xs font-semibold text-[#111C2D]">
                    <ShieldCheck size={15} className="text-[#F47721]" />
                    <span>Verified Executive</span>
                  </span>

                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-1 text-xs font-['Manrope'] font-bold text-[#174F9D] hover:text-[#F47721] transition-colors"
                  >
                    <span>Connect</span>
                    <ArrowRight size={13} />
                  </Link>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Navigation Controls & Indicators Bar */}
      <div className="max-w-xl mx-auto mt-8 px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
        {/* Slide Counter */}
        <div className="flex items-center gap-2 text-xs font-['Manrope'] font-bold text-[#111C2D] bg-[#F5F4F0] px-4 py-2 rounded-full border border-gray-200">
          <span className="text-[#F47721]">{String(activeIndex + 1).padStart(2, "0")}</span>
          <span className="text-gray-400">/</span>
          <span>{String(totalMembers).padStart(2, "0")}</span>
          <span className="text-gray-300">|</span>
          <span className="text-[#6D7785] truncate max-w-[130px] sm:max-w-xs">
            {teamMembers[activeIndex].name}
          </span>
        </div>

        {/* Minimalist Dot/Pill Progress Jumpers */}
        <div className="flex items-center gap-2">
          {teamMembers.map((m, idx) => (
            <button
              key={m.name}
              type="button"
              onClick={() => goToMember(idx)}
              className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                idx === activeIndex
                  ? "w-8 bg-[#F47721]"
                  : "w-2 bg-gray-300 hover:bg-gray-400"
              }`}
              aria-label={`Jump to ${m.name}`}
            />
          ))}
        </div>

        {/* Previous & Next Arrow Buttons */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={prevMember}
            className="w-10 h-10 rounded-full bg-white hover:bg-[#F47721] text-[#111C2D] hover:text-white border border-gray-200 shadow-sm hover:shadow-md flex items-center justify-center transition-all duration-200 active:scale-95 cursor-pointer"
            aria-label="Previous member"
          >
            <ChevronLeft size={18} />
          </button>
          <button
            type="button"
            onClick={nextMember}
            className="w-10 h-10 rounded-full bg-white hover:bg-[#F47721] text-[#111C2D] hover:text-white border border-gray-200 shadow-sm hover:shadow-md flex items-center justify-center transition-all duration-200 active:scale-95 cursor-pointer"
            aria-label="Next member"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>

      {/* Helpful Interactive Hint */}
      <p className="text-center font-['Inter'] text-[11px] text-[#6D7785] mt-4 flex items-center justify-center gap-2">
        <span>← Drag, scroll, swipe or use arrows to navigate team members →</span>
      </p>
    </div>
  );
}
