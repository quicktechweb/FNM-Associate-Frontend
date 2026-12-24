import { useState, useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

export default function GetInTouchButton({
  to = "/contact",
  className = "",
  size = "md",
  onClick
}) {
  const buttonRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);
  const [transformStyle, setTransformStyle] = useState({
    rotateX: 0,
    rotateY: 0,
    translateZ: 0,
    scale: 1
  });

  // Calculate 3D tilt reaction as if "poked" by the user's cursor
  const handleMouseMove = (e) => {
    if (!buttonRef.current) return;
    const rect = buttonRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    const mouseX = e.clientX - centerX;
    const mouseY = e.clientY - centerY;

    // Tilts away from the cursor (like a physical poke inwards)
    const tiltX = (mouseY / (rect.height / 2)) * 14;
    const tiltY = -(mouseX / (rect.width / 2)) * 18;

    setTransformStyle({
      rotateX: tiltX,
      rotateY: tiltY,
      translateZ: -8,
      scale: 0.94
    });
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    // Smooth recoil back to rest
    setTransformStyle({
      rotateX: 0,
      rotateY: 0,
      translateZ: 0,
      scale: 1
    });
  };

  // Size variations
  const sizeClasses = {
    sm: "px-3.5 py-1.5 text-[11px] gap-1.5",
    md: "px-4 py-2 text-xs gap-2",
    lg: "px-6 py-3 text-sm gap-2.5"
  }[size] || "px-4 py-2 text-xs gap-2";

  return (
    <div style={{ perspective: "600px" }} className="inline-block">
      <Link
        ref={buttonRef}
        to={to}
        onClick={onClick}
        onMouseEnter={handleMouseEnter}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          transform: `perspective(600px) rotateX(${transformStyle.rotateX}deg) rotateY(${transformStyle.rotateY}deg) translateZ(${transformStyle.translateZ}px) scale(${transformStyle.scale})`,
          transformStyle: "preserve-3d"
        }}
        className={`quicktech-btn-poked relative inline-flex items-center justify-center rounded-full font-['Manrope'] font-bold uppercase tracking-wider overflow-hidden cursor-pointer transition-all duration-300 ease-out select-none border border-transparent shadow-sm hover:shadow-lg ${sizeClasses} ${className} ${
          isHovered
            ? "bg-gradient-to-r from-[#F47721] via-[#E63C42] to-[#F47721] text-white shadow-[0_8px_25px_rgba(244,119,33,0.45)]"
            : "bg-[#F47721] text-white hover:bg-[#E63C42]"
        }`}
        data-cursor="TOUCH"
        aria-label={isHovered ? "Don't be shy" : "Get in Touch"}
      >
        {/* Animated Background Color Fill Wave */}
        <span
          className={`absolute inset-0 bg-gradient-to-r from-[#E63C42] via-[#F47721] to-[#E63C42] bg-[length:200%_auto] transition-opacity duration-300 pointer-events-none ${
            isHovered ? "opacity-100 animate-pulse" : "opacity-0"
          }`}
        />

        {/* Dynamic Text & Arrow Content */}
        <span className="relative z-10 flex items-center gap-1.5 transition-transform duration-200">
          {isHovered ? (
            <span className="inline-flex items-center gap-1.5 animate-fadeIn">
              <span className="text-[#FFFFFF] tracking-normal capitalize font-extrabold text-[12px] sm:text-[13px]">
                Don&apos;t be shy
              </span>
              <ArrowRight
                size={size === "sm" ? 13 : 15}
                className="transition-transform duration-300 translate-x-1"
              />
            </span>
          ) : (
            <span className="inline-flex items-center gap-1.5">
              <span>Get in Touch</span>
              <ArrowRight size={size === "sm" ? 12 : 14} />
            </span>
          )}
        </span>
      </Link>
    </div>
  );
}
