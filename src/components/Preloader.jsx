import { useState, useEffect } from "react";
import logo from "../assets/logo.png";

export default function Preloader() {
  const [loading, setLoading] = useState(false);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    // Only show once per session so user isn't delayed on page navigation
    const hasLoaded = sessionStorage.getItem("quicktech_preloaded");
    if (hasLoaded) {
      setLoading(false);
      return;
    }

    setLoading(true);
    sessionStorage.setItem("quicktech_preloaded", "true");

    const timer = setTimeout(() => {
      setFading(true);
      const exitTimer = setTimeout(() => {
        setLoading(false);
      }, 400);
      return () => clearTimeout(exitTimer);
    }, 450);

    return () => clearTimeout(timer);
  }, []);

  if (!loading) return null;

  return (
    <aside
      aria-label="Loading F&M Associates"
      aria-live="polite"
      className={`quicktech-preloader fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#111C2D] transition-opacity duration-500 ${
        fading ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      <div className="quicktech-preloader-content flex flex-col items-center">
        <div className="quicktech-preloader-logo mb-6 relative">
          <img
            src={logo}
            alt="F&M Associates"
            className="h-20 w-auto object-contain filter drop-shadow-[0_4px_16px_rgba(0,0,0,0.4)] animate-pulse"
          />
        </div>

        <div className="quicktech-preloader-text text-center mb-6">
          <p className="font-['Manrope'] text-xs uppercase tracking-[0.2em] font-semibold text-[#F47721]">
            Building Connections. Delivering Quality.
          </p>
        </div>

        <div className="quicktech-preloader-track w-48 h-[2px] bg-white/10 rounded-full overflow-hidden relative">
          <div className="quicktech-preloader-bar absolute top-0 left-0 bottom-0 bg-gradient-to-r from-[#F47721] via-[#E63C42] to-[#174F9D] rounded-full" />
        </div>
      </div>
    </aside>
  );
}
