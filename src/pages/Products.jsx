import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ChevronRight,
  ArrowRight,
  ArrowLeft,
  ShieldCheck,
  Sparkles,
  Package,
  Factory,
  Palette,
  Wrench
} from "lucide-react";
import PageHero from "../components/PageHero";
import { useSiteData } from "../context/SiteDataContext";

const divisionsList = [
  {
    id: "construction-chemicals",
    title: "Construction Chemicals",
    number: "01",
    tagline: "Admixtures, Grouts, Waterproofing & Surface Hardeners",
    summary:
      "Reliable construction chemical sourcing supporting modern industrial, commercial, and high-load infrastructure projects across Bangladesh.",
    icon: Factory,
    accentColor: "#F47721",
    gradientFrom: "from-[#F47721]/8",
    borderHover: "hover:border-[#F47721]/40",
    image: "/assets/hero/hero-construction-chemicals.png",
    fallback: "/Asset/hero/Construction Chemicals at Work.png",
  },
  {
    id: "pigments-coatings",
    title: "Pigments & Coatings",
    number: "02",
    tagline: "Synthetic Iron Oxides & Protective Anti-Corrosive Coatings",
    summary:
      "High-purity industrial pigments and zinc-rich epoxy protective finishes engineered for plastic, paint, building material, and steel manufacturing.",
    icon: Palette,
    accentColor: "#E63C42",
    gradientFrom: "from-[#E63C42]/8",
    borderHover: "hover:border-[#E63C42]/40",
    image: "/assets/hero/hero-pigments-coatings.png",
    fallback: "/Asset/hero/Vibrant Paints and Pigments Studio Banner.png",
  },
  {
    id: "automobile-engineering",
    title: "Automobile Engineering",
    number: "03",
    tagline: "Helical Gearboxes, IE3 Electric Motors & High-Load Bearings",
    summary:
      "Heavy-duty mechanical drive solutions, high-torque industrial gearboxes, and precision bearings for cement plants, textile mills, and rolling factories.",
    icon: Wrench,
    accentColor: "#174F9D",
    gradientFrom: "from-[#174F9D]/8",
    borderHover: "hover:border-[#174F9D]/40",
    image: "/assets/hero/hero-automobile-engineering.png",
    fallback: "/Asset/hero/Automotive Engineering in Blue and Steel.png",
  }
];

export default function Products() {
  const { products } = useSiteData();
  const [selectedDivision, setSelectedDivision] = useState(null);

  const hydratedDivisions = divisionsList.map((d) => ({
    ...d,
    products: products.filter((p) => p.division === d.id),
  }));

  const activeDivision = hydratedDivisions.find((d) => d.id === selectedDivision);

  return (
    <div className="quicktech-products-page">
      <PageHero
        eyebrow="Products &amp; Supplies"
        title="Industrial Products &amp; Equipment Catalog."
        description="Comprehensive commercial catalog spanning our three core industrial divisions: Construction Chemicals, Pigments &amp; Coatings, and Automobile Engineering."
        breadcrumbs={[{ name: "Products" }]}
      />

      <section className="quicktech-section py-16 sm:py-24 bg-[#FFFFFF]">
        <div className="quicktech-container">
          {/* SECTION HEADER */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 pb-6 border-b border-gray-100">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold font-['Manrope'] tracking-wider bg-[#F47721]/10 text-[#F47721] border border-[#F47721]/20 mb-3">
                <Sparkles size={13} />
                <span>CERTIFIED COMMERCIAL PORTFOLIO</span>
              </div>
              <h2 className="font-['Manrope'] font-extrabold text-3xl sm:text-4xl text-[#111C2D] tracking-tight">
                {selectedDivision
                  ? activeDivision.title
                  : "Our Core Business Divisions"}
              </h2>
              <p className="font-['Inter'] text-sm sm:text-base text-[#6D7785] mt-1.5 max-w-xl">
                {selectedDivision
                  ? activeDivision.summary
                  : "Direct sourcing partnerships connecting global chemical and engineering manufacturers to high-priority infrastructure and factories in Bangladesh."}
              </p>
            </div>

            {/* Quality Assurance Badge or Back Button */}
            {selectedDivision ? (
              <button
                onClick={() => setSelectedDivision(null)}
                className="inline-flex items-center gap-2.5 px-5 py-3 rounded-xl bg-[#F5F4F0] hover:bg-[#111C2D] text-[#111C2D] hover:text-white font-['Manrope'] text-sm font-bold transition-all duration-300 border border-gray-200/90 shadow-xs hover:shadow-md self-start md:self-auto shrink-0 cursor-pointer"
              >
                <ArrowLeft size={16} />
                <span>All Divisions</span>
              </button>
            ) : (
              <div className="hidden lg:flex items-center gap-3 px-4 py-2.5 rounded-2xl bg-[#F5F4F0] border border-gray-200/80 shadow-xs">
                <ShieldCheck size={20} className="text-[#174F9D] shrink-0" />
                <div className="flex flex-col">
                  <span className="font-['Manrope'] text-xs font-extrabold text-[#111C2D] leading-tight">
                    ASTM &amp; ISO Verified
                  </span>
                  <span className="font-['Inter'] text-[11px] text-[#6D7785]">
                    Full Batch Lab Analysis Reports
                  </span>
                </div>
              </div>
            )}
          </div>

          {/* ═══════════════ STATE 1: DIVISION CARDS ═══════════════ */}
          {!selectedDivision && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
              {hydratedDivisions.map((div) => {
                return (
                  <button
                    key={div.id}
                    onClick={() => setSelectedDivision(div.id)}
                    className={`group relative rounded-3xl overflow-hidden bg-white border border-gray-200/90 ${div.borderHover} shadow-sm hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 text-left cursor-pointer flex flex-col`}
                  >
                    {/* Card Image */}
                    <div className="aspect-[16/10] overflow-hidden relative">
                      <img
                        src={div.image}
                        alt={div.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                        loading="lazy"
                        onError={(e) => {
                          if (div.fallback && e.currentTarget.src !== div.fallback) {
                            e.currentTarget.src = div.fallback;
                          }
                        }}
                      />
                      {/* Gradient overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />

                      {/* Division number badge */}
                      <div className="absolute top-4 left-4 w-10 h-10 rounded-xl bg-white/15 backdrop-blur-md border border-white/25 flex items-center justify-center">
                        <span className="font-['Manrope'] text-sm font-extrabold text-white">
                          {div.number}
                        </span>
                      </div>

                      {/* Product count badge */}
                      <div className="absolute top-4 right-4 px-3 py-1.5 rounded-full bg-white/15 backdrop-blur-md border border-white/25 flex items-center gap-1.5">
                        <Package size={12} className="text-white/90" />
                        <span className="font-['Manrope'] text-[11px] font-bold text-white">
                          {div.products.length} Products
                        </span>
                      </div>

                      {/* Title on image */}
                      <div className="absolute bottom-4 left-4 right-4">
                        <h3 className="font-['Manrope'] font-extrabold text-xl sm:text-2xl text-white tracking-tight leading-tight">
                          {div.title}
                        </h3>
                      </div>
                    </div>

                    {/* Card Content */}
                    <div className="p-5 sm:p-6 flex flex-col flex-1">
                      <p className="font-['Inter'] text-xs text-[#6D7785] leading-relaxed mb-5 flex-1">
                        {div.tagline}
                      </p>

                      {/* CTA */}
                      <div
                        className="flex items-center justify-between py-3 px-4 rounded-xl bg-[#F5F4F0] group-hover:bg-[#111C2D] transition-all duration-300"
                      >
                        <span className="font-['Manrope'] text-xs font-bold text-[#111C2D] group-hover:text-white uppercase tracking-wider transition-colors duration-300">
                          View Products
                        </span>
                        <ArrowRight
                          size={16}
                          className="text-[#111C2D] group-hover:text-white group-hover:translate-x-1 transition-all duration-300"
                        />
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          )}

          {/* ═══════════════ STATE 2: PRODUCTS GRID ═══════════════ */}
          {selectedDivision && activeDivision && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {activeDivision.products.map((prod) => (
                <div
                  key={prod.slug}
                  className="group rounded-2xl sm:rounded-3xl overflow-hidden bg-white border border-gray-200/90 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between hover:-translate-y-1"
                >
                  <div>
                    {/* Product Image */}
                    <div className="aspect-[16/11] overflow-hidden bg-gray-100 relative">
                      <img
                        src={prod.images[0]}
                        alt={prod.name}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-106"
                        loading="lazy"
                      />
                      <div className="absolute top-3 left-3 bg-[#111C2D]/85 backdrop-blur-md px-3 py-1 rounded-full text-[11px] font-semibold text-white border border-white/10 shadow-sm">
                        {prod.type}
                      </div>
                    </div>

                    {/* Product Meta */}
                    <div className="p-5 sm:p-6">
                      <span className="text-[11px] font-['Manrope'] font-bold uppercase tracking-wider text-[#F47721] block mb-1">
                        {prod.grade}
                      </span>
                      <h4 className="font-['Manrope'] font-bold text-lg text-[#111C2D] mb-2 group-hover:text-[#174F9D] transition-colors leading-snug">
                        {prod.name}
                      </h4>
                      <p className="font-['Inter'] text-xs sm:text-sm text-[#6D7785] leading-relaxed line-clamp-3 mb-4">
                        {prod.summary}
                      </p>
                    </div>
                  </div>

                  {/* Product CTA */}
                  <div className="p-5 sm:p-6 pt-0">
                    <Link
                      to={`/products/${prod.category}/${prod.slug}`}
                      className="w-full py-3 rounded-xl bg-[#F5F4F0] hover:bg-[#111C2D] text-[#111C2D] hover:text-white font-['Manrope'] text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-all duration-200"
                    >
                      <span>View Specifications</span>
                      <ChevronRight size={15} />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Catalog Download / Inquire Banner */}
      <section className="quicktech-section py-16 bg-[#111C2D] text-white">
        <div className="quicktech-container flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="font-['Manrope'] font-bold text-2xl text-white mb-2">
              Looking for Wholesale Volume Pricing or Technical Data Sheets?
            </h3>
            <p className="font-['Inter'] text-sm text-white/70">
              Contact our sales specialists for official quotation sheets,
              certified lab samples, and import lead times.
            </p>
          </div>
          <Link to="/contact" className="quicktech-btn quicktech-btn-primary shrink-0">
            <span>Inquire for Quotation</span>
            <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </div>
  );
}
