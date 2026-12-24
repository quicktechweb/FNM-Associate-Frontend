import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import { useSiteData } from "../context/SiteDataContext";

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 32 32" className="w-7 h-7" fill="none" aria-hidden="true">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        fill="#FFFFFF"
        d="M16 3.5C9.1 3.5 3.5 9.1 3.5 16c0 2.34.65 4.53 1.78 6.4L3.6 28.5l6.26-1.64A12.44 12.44 0 0 0 16 28.5c6.9 0 12.5-5.6 12.5-12.5S22.9 3.5 16 3.5Zm0 22.8c-2 0-3.95-.54-5.64-1.56l-.4-.24-3.72.98.99-3.62-.26-.42A10.27 10.27 0 0 1 5.7 16c0-5.68 4.62-10.3 10.3-10.3 5.68 0 10.3 4.62 10.3 10.3 0 5.68-4.62 10.3-10.3 10.3Z"
      />
      <path
        fill="#FFFFFF"
        d="M21.65 18.82c-.31-.16-1.83-.9-2.11-1-.28-.1-.49-.16-.7.15-.2.31-.8 1-.98 1.21-.18.21-.36.23-.67.08-.31-.16-1.31-.48-2.5-1.54-.92-.82-1.55-1.84-1.73-2.15-.18-.31-.02-.48.14-.63.14-.14.31-.36.46-.54.16-.18.21-.31.31-.52.1-.2.05-.39-.03-.54-.08-.16-.7-1.68-.96-2.3-.25-.61-.51-.52-.7-.53h-.6c-.2 0-.54.08-.82.39-.28.31-1.08 1.06-1.08 2.58 0 1.52 1.11 2.99 1.26 3.2.16.2 2.18 3.33 5.28 4.67.74.32 1.31.51 1.76.65.74.24 1.41.2 1.94.12.59-.09 1.83-.75 2.09-1.47.26-.72.26-1.34.18-1.47-.08-.13-.28-.21-.59-.36Z"
      />
    </svg>
  );
}

function MessengerIcon() {
  return (
    <svg viewBox="0 0 32 32" className="w-7 h-7" fill="none" aria-hidden="true">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        fill="#FFFFFF"
        d="M16 3.5C8.96 3.5 3.25 8.78 3.25 15.3c0 3.71 1.86 7.02 4.76 9.18v4.52l4.35-2.39c1.16.32 2.38.5 3.64.5 7.04 0 12.75-5.28 12.75-11.8S23.04 3.5 16 3.5Zm1.27 15.88-3.25-3.47-6.34 3.47 6.97-7.4 3.33 3.47 6.26-3.47-6.97 7.4Z"
      />
    </svg>
  );
}

export default function FloatingActions() {
  const { contactDetails } = useSiteData();
  const [showBackToTop, setShowBackToTop] = useState(false);

  const whatsappRaw = (contactDetails?.whatsappNumber || "8801733448996").replace(/[^\d]/g, "");
  const whatsappText = encodeURIComponent(
    contactDetails?.whatsappMessage || "Hello F&M Associates, I would like to inquire about your products."
  );
  const messengerUser = (contactDetails?.messengerUsername || "fnmassociates").replace(/^@/, "");
  const showWhatsapp = contactDetails?.enableWhatsapp !== false && Boolean(whatsappRaw);
  const showMessenger = contactDetails?.enableMessenger !== false && Boolean(messengerUser);

  useEffect(() => {
    const handleScroll = () => setShowBackToTop(window.scrollY > 360);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => window.scrollTo({ top: 0, left: 0, behavior: "smooth" });

  return (
    <div className="quicktech-floating-actions fixed bottom-6 right-6 z-40 flex flex-col items-end gap-3.5 pointer-events-auto">
      {/* Messenger Glowing Floating Button */}
      {showMessenger && (
        <a
          href={`https://m.me/${messengerUser}`}
          target="_blank"
          rel="noreferrer"
          aria-label="Chat with F&M Associates on Messenger"
          data-cursor="CHAT"
          className="group relative flex items-center justify-center w-13 h-13 rounded-full bg-gradient-to-tr from-[#006AFF] via-[#0099FF] to-[#A033FF] text-white shadow-[0_0_24px_rgba(0,132,255,0.65)] hover:shadow-[0_0_34px_rgba(0,132,255,0.95)] transition-all duration-300 hover:scale-110"
        >
          <span className="absolute inset-0 rounded-full bg-[#0084FF]/40 animate-ping opacity-40 pointer-events-none" />
          <span className="relative z-10 flex items-center justify-center">
            <MessengerIcon />
          </span>
          <span className="pointer-events-none absolute right-16 whitespace-nowrap rounded-full bg-[#111C2D]/95 px-3.5 py-1.5 text-xs font-semibold text-white opacity-0 translate-x-2 shadow-lg backdrop-blur transition-all duration-200 group-hover:opacity-100 group-hover:translate-x-0 border border-white/15">
            Chat with Messenger
          </span>
        </a>
      )}

      {/* WhatsApp Glowing Floating Button */}
      {showWhatsapp && (
        <a
          href={`https://wa.me/${whatsappRaw}?text=${whatsappText}`}
          target="_blank"
          rel="noreferrer"
          aria-label="Chat with F&M Associates on WhatsApp"
          data-cursor="CHAT"
          className="group relative flex items-center justify-center w-13 h-13 rounded-full bg-gradient-to-tr from-[#128C7E] via-[#25D366] to-[#4ADE80] text-white shadow-[0_0_24px_rgba(37,211,102,0.65)] hover:shadow-[0_0_34px_rgba(37,211,102,0.95)] transition-all duration-300 hover:scale-110"
        >
          <span className="absolute inset-0 rounded-full bg-[#25D366]/45 animate-ping opacity-40 pointer-events-none" />
          <span className="relative z-10 flex items-center justify-center">
            <WhatsAppIcon />
          </span>
          <span className="pointer-events-none absolute right-16 whitespace-nowrap rounded-full bg-[#111C2D]/95 px-3.5 py-1.5 text-xs font-semibold text-white opacity-0 translate-x-2 shadow-lg backdrop-blur transition-all duration-200 group-hover:opacity-100 group-hover:translate-x-0 border border-white/15">
            Chat with WhatsApp
          </span>
        </a>
      )}

      {/* Back to top */}
      {showBackToTop && (
        <button
          type="button"
          className="quicktech-floating-top w-12 h-12 rounded-full bg-[#111C2D] hover:bg-[#F47721] text-white flex items-center justify-center shadow-[0_8px_24px_rgba(17,28,45,0.28)] transition-all duration-300 hover:scale-110 cursor-pointer border border-white/20"
          onClick={scrollToTop}
          aria-label="Back to top"
          title="Back to top"
          data-cursor="TOP"
        >
          <ArrowUp size={20} />
        </button>
      )}
    </div>
  );
}
