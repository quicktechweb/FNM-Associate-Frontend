import { useEffect, useRef, useState } from "react";

export default function CursorFollower() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);
  const [cursorLabel, setCursorLabel] = useState("");
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Only enable on desktop pointer devices, respect reduced motion
    const pointerQuery = window.matchMedia("(pointer: fine)");
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    if (!pointerQuery.matches || motionQuery.matches) return;

    let frameId;
    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;

    const handlePointerMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      setIsVisible(true);

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
      }

      // Check contextual hover target
      const target = e.target.closest("a, button, [data-cursor], input, select, textarea");
      if (target) {
        setIsHovered(true);
        const label = target.getAttribute("data-cursor") || "";
        setCursorLabel(label);
      } else {
        setIsHovered(false);
        setCursorLabel("");
      }
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
    };

    const render = () => {
      // Smooth trailing ring with lerp
      ringX += (mouseX - ringX) * 0.16;
      ringY += (mouseY - ringY) * 0.16;

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;
      }
      frameId = requestAnimationFrame(render);
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    document.documentElement.addEventListener("mouseleave", handleMouseLeave);
    frameId = requestAnimationFrame(render);

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      document.documentElement.removeEventListener("mouseleave", handleMouseLeave);
      cancelAnimationFrame(frameId);
    };
  }, []);

  return (
    <>
      <div
        ref={dotRef}
        aria-hidden="true"
        className={`quicktech-cursor-dot ${isVisible ? "opacity-100" : "opacity-0"}`}
      />
      <div
        ref={ringRef}
        aria-hidden="true"
        className={`quicktech-cursor-ring ${isVisible ? "opacity-100" : "opacity-0"} ${
          isHovered ? "is-hovered" : ""
        }`}
      >
        {cursorLabel && <span className="quicktech-cursor-label">{cursorLabel}</span>}
      </div>
    </>
  );
}
