import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";

export default function PageHero({
  eyebrow = "F&M Associates",
  title,
  description,
  breadcrumbs = [],
  image
}) {
  return (
    <section className="quicktech-pagehero relative bg-[#111C2D] pt-36 sm:pt-40 pb-16 sm:pb-20 overflow-hidden text-white">
      {/* Background Subtle Texture / Image */}
      {image && (
        <div className="absolute inset-0 z-0 opacity-20">
          <img src={image} alt="" className="w-full h-full object-cover" />
        </div>
      )}

      {/* Gradient Mask */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#111C2D] via-[#111C2D]/90 to-[#111C2D]/70 z-[1]" />

      {/* Architectural Angled Accent Bars */}
      <div className="quicktech-pagehero-bars absolute right-6 sm:right-16 top-0 bottom-0 hidden md:flex items-center gap-3 opacity-40 z-[2] pointer-events-none">
        <span className="block h-[140%] w-3 -translate-y-8 skew-x-[-20deg] bg-[#F47721]" />
        <span className="block h-[140%] w-3 -translate-y-4 skew-x-[-20deg] bg-[#174F9D]" />
        <span className="block h-[140%] w-3 skew-x-[-20deg] bg-[#E63C42]" />
      </div>

      <div className="quicktech-container relative z-10">
        {/* Breadcrumbs */}
        <nav
          aria-label="Breadcrumbs"
          className="flex items-center gap-2 font-['Inter'] text-xs font-medium text-white/60 mb-5"
        >
          <Link to="/" className="hover:text-white transition-colors">
            Home
          </Link>
          {breadcrumbs.map((crumb, idx) => (
            <span key={idx} className="flex items-center gap-2">
              <ChevronRight size={12} className="text-white/40" />
              {crumb.link ? (
                <Link to={crumb.link} className="hover:text-white transition-colors">
                  {crumb.name}
                </Link>
              ) : (
                <span className="text-[#F47721]">{crumb.name}</span>
              )}
            </span>
          ))}
        </nav>

        {/* Eyebrow */}
        {eyebrow && (
          <p className="quicktech-eyebrow text-[#F47721] mb-3">
            {eyebrow}
          </p>
        )}

        {/* Heading */}
        <h1 className="font-['Manrope'] font-extrabold text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight max-w-4xl leading-[1.15] mb-5">
          {title}
        </h1>

        {/* Description */}
        {description && (
          <p className="font-['Inter'] text-base sm:text-lg text-white/80 max-w-2xl leading-relaxed">
            {description}
          </p>
        )}
      </div>
    </section>
  );
}
