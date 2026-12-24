import { useState, useEffect, useRef } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { ChevronDown, MoreVertical, X, Phone, Mail } from "lucide-react";
import logo from "../assets/logo.png";
import { useSiteData } from "../context/SiteDataContext";
import { photo } from "../utils/img";
import GetInTouchButton from "./GetInTouchButton";

export default function Navbar() {
  const { companyInfo, branding } = useSiteData();
  const logoSrc = branding?.frontendLogo ? photo(branding.frontendLogo) : logo;
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [resourcesDropdown, setResourcesDropdown] = useState(false);
  const resourcesTimeoutRef = useRef(null);
  const location = useLocation();

  const isHome = location.pathname === "/";

  // Handle scroll for glass effect
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close menus on route change
  useEffect(() => {
    setMobileMenuOpen(false);
    setResourcesDropdown(false);
  }, [location.pathname]);

  // Clean timeout on unmount
  useEffect(() => {
    return () => {
      if (resourcesTimeoutRef.current) {
        clearTimeout(resourcesTimeoutRef.current);
      }
    };
  }, []);

  // Glitch-free Resources dropdown hover handlers
  const handleResourcesEnter = () => {
    if (resourcesTimeoutRef.current) {
      clearTimeout(resourcesTimeoutRef.current);
    }
    setResourcesDropdown(true);
  };

  const handleResourcesLeave = () => {
    resourcesTimeoutRef.current = setTimeout(() => {
      setResourcesDropdown(false);
    }, 150);
  };

  // Lock body scroll and handle ESC key when mobile menu is active
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
      document.body.style.touchAction = "none";
    } else {
      document.body.style.overflow = "";
      document.body.style.touchAction = "";
    }

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      document.body.style.touchAction = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [mobileMenuOpen]);

  const isGlass = scrolled || !isHome;

  return (
    <>
      <header className="quicktech-navbar fixed top-0 inset-x-0 z-50 pointer-events-none transition-all duration-500 ease-out">
        <div className="quicktech-container max-w-7xl mx-auto px-3 sm:px-6 pointer-events-auto">
          <div
            className={`quicktech-navbar-inner flex items-center justify-between transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
              isGlass
                ? "mt-2 sm:mt-3 py-2 sm:py-2.5 px-4 sm:px-7 rounded-full bg-white/90 backdrop-blur-[24px] border border-white/60 shadow-[0_12px_40px_rgba(17,28,45,0.12)] text-[#111C2D]"
                : "mt-0 py-3.5 sm:py-5 px-1 bg-transparent border-transparent shadow-none text-white"
            }`}
          >
            {/* Brand Logo & Name with 3D Animation (No Background) */}
            <Link
              to="/"
              className="quicktech-navbar-brand flex items-center gap-3 sm:gap-3.5 group focus:outline-none"
              data-cursor="HOME"
            >
              <div className="quicktech-logo-3d-wrapper">
                <div className="quicktech-logo-3d quicktech-logo-sheen-wrap transition-all duration-400 flex items-center justify-center">
                  <img
                    src={logoSrc}
                    alt="F&M Associates"
                    className={`w-auto object-contain transition-all duration-400 ${
                      isGlass ? "h-10 sm:h-12" : "h-11 sm:h-13 lg:h-14"
                    }`}
                  />
                </div>
              </div>
              <div className="flex flex-col">
                <span
                  className={`font-['Manrope'] font-black text-sm sm:text-base lg:text-lg tracking-tight leading-none transition-colors duration-400 ${
                    isGlass
                      ? "text-[#111C2D]"
                      : "text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]"
                  }`}
                >
                  F&amp;M ASSOCIATES
                </span>
              </div>
            </Link>

            {/* Desktop Navigation Links (Contact link removed as requested) */}
            <nav className="quicktech-navbar-links hidden lg:flex items-center gap-6 xl:gap-8">
              <NavLink
                to="/"
                end
                className={({ isActive }) =>
                  `font-['Manrope'] text-sm font-bold tracking-wide transition-colors duration-300 ${
                    isActive
                      ? "text-[#F47721]"
                      : isGlass
                      ? "text-[#111C2D] hover:text-[#F47721]"
                      : "text-white hover:text-[#F47721] drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]"
                  }`
                }
              >
                Home
              </NavLink>

              <NavLink
                to="/about"
                className={({ isActive }) =>
                  `font-['Manrope'] text-sm font-bold tracking-wide transition-colors duration-300 ${
                    isActive
                      ? "text-[#F47721]"
                      : isGlass
                      ? "text-[#111C2D] hover:text-[#F47721]"
                      : "text-white hover:text-[#F47721] drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]"
                  }`
                }
              >
                About Us
              </NavLink>

              <NavLink
                to="/products"
                className={({ isActive }) =>
                  `font-['Manrope'] text-sm font-bold tracking-wide transition-colors duration-300 ${
                    isActive
                      ? "text-[#F47721]"
                      : isGlass
                      ? "text-[#111C2D] hover:text-[#F47721]"
                      : "text-white hover:text-[#F47721] drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]"
                  }`
                }
              >
                Products
              </NavLink>

              <NavLink
                to="/projects"
                className={({ isActive }) =>
                  `font-['Manrope'] text-sm font-bold tracking-wide transition-colors duration-300 ${
                    isActive
                      ? "text-[#F47721]"
                      : isGlass
                      ? "text-[#111C2D] hover:text-[#F47721]"
                      : "text-white hover:text-[#F47721] drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]"
                  }`
                }
              >
                Projects
              </NavLink>

              {/* Resources Dropdown with Glitch-Free Hover Bridge & Debounce */}
              <div
                className="quicktech-dropdown-group relative"
                onMouseEnter={handleResourcesEnter}
                onMouseLeave={handleResourcesLeave}
              >
                <button
                  type="button"
                  className={`font-['Manrope'] text-sm font-bold tracking-wide flex items-center gap-1.5 cursor-pointer bg-transparent border-0 py-2.5 transition-colors duration-300 ${
                    isGlass
                      ? "text-[#111C2D] hover:text-[#F47721]"
                      : "text-white hover:text-[#F47721] drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]"
                  }`}
                  aria-expanded={resourcesDropdown}
                >
                  <span>Resources</span>
                  <ChevronDown
                    size={14}
                    className={`transition-transform duration-200 ${
                      resourcesDropdown ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {/* Dropdown Menu with Seamless Top Bridge Padding */}
                <div
                  className={`quicktech-dropdown absolute top-full left-0 w-64 pt-2 transition-all duration-250 z-50 ${
                    resourcesDropdown
                      ? "opacity-100 visible translate-y-0 pointer-events-auto"
                      : "opacity-0 invisible translate-y-2 pointer-events-none"
                  }`}
                >
                  <div className="p-2 bg-white/95 backdrop-blur-[24px] rounded-2xl shadow-2xl border border-gray-100">
                    <Link
                      to="/services"
                      className="quicktech-dropdown-item flex items-center gap-2.5 px-3.5 py-2.5 text-sm font-bold text-[#20252D] rounded-xl hover:bg-[#F5F4F0] hover:text-[#174F9D] transition-colors"
                    >
                      Services
                    </Link>
                    <Link
                      to="/team"
                      className="quicktech-dropdown-item flex items-center gap-2.5 px-3.5 py-2.5 text-sm font-bold text-[#20252D] rounded-xl hover:bg-[#F5F4F0] hover:text-[#174F9D] transition-colors"
                    >
                      Our Team
                    </Link>
                    <Link
                      to="/partners"
                      className="quicktech-dropdown-item flex items-center gap-2.5 px-3.5 py-2.5 text-sm font-bold text-[#20252D] rounded-xl hover:bg-[#F5F4F0] hover:text-[#174F9D] transition-colors"
                    >
                      Partners &amp; Clients
                    </Link>
                    <Link
                      to="/gallery"
                      className="quicktech-dropdown-item flex items-center gap-2.5 px-3.5 py-2.5 text-sm font-bold text-[#20252D] rounded-xl hover:bg-[#F5F4F0] hover:text-[#174F9D] transition-colors"
                    >
                      Gallery
                    </Link>
                    <Link
                      to="/news-events"
                      className="quicktech-dropdown-item flex items-center gap-2.5 px-3.5 py-2.5 text-sm font-bold text-[#20252D] rounded-xl hover:bg-[#F5F4F0] hover:text-[#174F9D] transition-colors"
                    >
                      News &amp; Blog
                    </Link>
                    <Link
                      to="/sister-concerns"
                      className="quicktech-dropdown-item flex items-center gap-2.5 px-3.5 py-2.5 text-sm font-bold text-[#20252D] rounded-xl hover:bg-[#F5F4F0] hover:text-[#174F9D] transition-colors"
                    >
                      Sister Concerns
                    </Link>
                  </div>
                </div>
              </div>
            </nav>

            {/* Desktop Action CTA & Mobile Three-Dot Menu Trigger */}
            <div className="flex items-center gap-2 sm:gap-3">
              {/* Interactive 3D Poked "Get in Touch" Button (Desktop only) */}
              <div className="hidden md:inline-block">
                <GetInTouchButton to="/contact" size="sm" />
              </div>

              {/* Mobile View: Replaced with stylish Three-Dot Menu Button */}
              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                className={`quicktech-mobile-toggle lg:hidden w-9 h-9 sm:w-10 sm:h-10 rounded-full transition-all duration-300 cursor-pointer flex items-center justify-center pointer-events-auto border active:scale-90 ${
                  isGlass
                    ? "text-[#111C2D] border-gray-300 bg-gray-100/90 hover:bg-gray-200 shadow-sm"
                    : "text-white border-white/30 bg-black/40 hover:bg-black/60 backdrop-blur-md"
                }`}
                aria-label="Open navigation menu"
                aria-expanded={mobileMenuOpen}
                data-cursor="MENU"
              >
                <MoreVertical size={20} className="transition-transform duration-300" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* FULL-SCREEN ACCESSIBLE MOBILE DRAWER (Fixed, Bug-Free, High z-index) */}
      <div
        className={`quicktech-mobile-menu lg:hidden fixed inset-0 z-[99999] transition-all duration-400 ease-in-out ${
          mobileMenuOpen ? "opacity-100 visible pointer-events-auto" : "opacity-0 invisible pointer-events-none"
        }`}
        aria-modal="true"
        role="dialog"
        aria-label="Mobile Navigation Menu"
      >
        {/* Dark Backdrop with tap-to-close */}
        <div
          className="absolute inset-0 bg-[#111C2D]/80 backdrop-blur-xl transition-opacity duration-300"
          onClick={() => setMobileMenuOpen(false)}
        />

        {/* Content Container (Full Height Slide) */}
        <div
          className={`relative w-full h-[100dvh] bg-[#111C2D] text-white flex flex-col justify-between overflow-y-auto z-10 transition-transform duration-400 ease-out p-5 sm:p-7 ${
            mobileMenuOpen ? "translate-y-0" : "-translate-y-full"
          }`}
        >
          {/* Mobile Drawer Header with 3D Logo (No Background) and Close Button */}
          <div className="flex items-center justify-between border-b border-white/10 pb-4 shrink-0">
            <Link
              to="/"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center gap-3"
            >
              <div className="quicktech-logo-3d-wrapper">
                <div className="quicktech-logo-3d quicktech-logo-sheen-wrap flex items-center justify-center">
                  <img src={logoSrc} alt="F&M Associates" className="h-10 sm:h-11 w-auto object-contain" />
                </div>
              </div>
              <div className="flex flex-col">
                <span className="font-['Manrope'] font-black text-base text-white tracking-tight leading-none">
                  F&amp;M ASSOCIATES
                </span>
              </div>
            </Link>

            {/* Dedicated Tap Close Button */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              className="w-10 h-10 rounded-full bg-white/10 hover:bg-[#F47721] text-white flex items-center justify-center transition-all duration-200 border border-white/15 cursor-pointer active:scale-90"
              aria-label="Close menu"
            >
              <X size={20} />
            </button>
          </div>

          {/* Quick CTA inside Mobile Menu */}
          <div className="pt-4 pb-2 shrink-0">
            <GetInTouchButton
              to="/contact"
              size="md"
              className="w-full py-3"
              onClick={() => setMobileMenuOpen(false)}
            />
          </div>

          {/* Nav Links Scrollable Body */}
          <div className="flex-1 py-4 flex flex-col gap-1 overflow-y-auto">
            <NavLink
              to="/"
              end
              onClick={() => setMobileMenuOpen(false)}
              className={({ isActive }) =>
                `font-['Manrope'] text-base font-bold py-2.5 px-3 rounded-xl transition-colors ${
                  isActive ? "text-[#F47721] bg-white/5" : "text-white hover:bg-white/5"
                }`
              }
            >
              Home
            </NavLink>

            <NavLink
              to="/about"
              onClick={() => setMobileMenuOpen(false)}
              className={({ isActive }) =>
                `font-['Manrope'] text-base font-bold py-2.5 px-3 rounded-xl transition-colors ${
                  isActive ? "text-[#F47721] bg-white/5" : "text-white hover:bg-white/5"
                }`
              }
            >
              About Us
            </NavLink>

            <NavLink
              to="/products"
              onClick={() => setMobileMenuOpen(false)}
              className={({ isActive }) =>
                `font-['Manrope'] text-base font-bold py-2.5 px-3 rounded-xl transition-colors ${
                  isActive ? "text-[#F47721] bg-white/5" : "text-white hover:bg-white/5"
                }`
              }
            >
              Products
            </NavLink>

            <NavLink
              to="/projects"
              onClick={() => setMobileMenuOpen(false)}
              className={({ isActive }) =>
                `font-['Manrope'] text-base font-bold py-2.5 px-3 rounded-xl transition-colors ${
                  isActive ? "text-[#F47721] bg-white/5" : "text-white hover:bg-white/5"
                }`
              }
            >
              Projects
            </NavLink>

            <NavLink
              to="/services"
              onClick={() => setMobileMenuOpen(false)}
              className={({ isActive }) =>
                `font-['Manrope'] text-base font-bold py-2.5 px-3 rounded-xl transition-colors ${
                  isActive ? "text-[#F47721] bg-white/5" : "text-white hover:bg-white/5"
                }`
              }
            >
              Services
            </NavLink>

            <NavLink
              to="/team"
              onClick={() => setMobileMenuOpen(false)}
              className={({ isActive }) =>
                `font-['Manrope'] text-base font-bold py-2.5 px-3 rounded-xl transition-colors ${
                  isActive ? "text-[#F47721] bg-white/5" : "text-white hover:bg-white/5"
                }`
              }
            >
              Our Team
            </NavLink>

            <NavLink
              to="/partners"
              onClick={() => setMobileMenuOpen(false)}
              className={({ isActive }) =>
                `font-['Manrope'] text-base font-bold py-2.5 px-3 rounded-xl transition-colors ${
                  isActive ? "text-[#F47721] bg-white/5" : "text-white hover:bg-white/5"
                }`
              }
            >
              Partners &amp; Clients
            </NavLink>

            <NavLink
              to="/gallery"
              onClick={() => setMobileMenuOpen(false)}
              className={({ isActive }) =>
                `font-['Manrope'] text-base font-bold py-2.5 px-3 rounded-xl transition-colors ${
                  isActive ? "text-[#F47721] bg-white/5" : "text-white hover:bg-white/5"
                }`
              }
            >
              Gallery
            </NavLink>

            <NavLink
              to="/news-events"
              onClick={() => setMobileMenuOpen(false)}
              className={({ isActive }) =>
                `font-['Manrope'] text-base font-bold py-2.5 px-3 rounded-xl transition-colors ${
                  isActive ? "text-[#F47721] bg-white/5" : "text-white hover:bg-white/5"
                }`
              }
            >
              News &amp; Blog
            </NavLink>

            <NavLink
              to="/sister-concerns"
              onClick={() => setMobileMenuOpen(false)}
              className={({ isActive }) =>
                `font-['Manrope'] text-base font-bold py-2.5 px-3 rounded-xl transition-colors ${
                  isActive ? "text-[#F47721] bg-white/5" : "text-white hover:bg-white/5"
                }`
              }
            >
              Sister Concerns
            </NavLink>

            <NavLink
              to="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className={({ isActive }) =>
                `font-['Manrope'] text-base font-bold py-2.5 px-3 rounded-xl transition-colors ${
                  isActive ? "text-[#F47721] bg-white/5" : "text-[#F47721] hover:bg-white/5"
                }`
              }
            >
              Contact Us
            </NavLink>
          </div>

          {/* Quick Contact Desk Footer */}
          <div className="pt-4 border-t border-white/10 flex flex-col gap-2.5 shrink-0 text-xs text-white/80">
            <a
              href={`tel:${companyInfo.phones[0].replace(/[^\d+]/g, "")}`}
              className="flex items-center gap-2 hover:text-[#F47721] transition-colors py-1"
            >
              <Phone size={14} className="text-[#F47721]" />
              <span>{companyInfo.phones[0]}</span>
            </a>
            <a
              href={`mailto:${companyInfo.email}`}
              className="flex items-center gap-2 hover:text-[#F47721] transition-colors py-1 break-all"
            >
              <Mail size={14} className="text-[#F47721]" />
              <span>{companyInfo.email}</span>
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
