import { Link } from "react-router-dom";
import { ArrowRight, ShieldCheck, CheckCircle2 } from "lucide-react";
import PageHero from "../components/PageHero";
import { useSiteData } from "../context/SiteDataContext";

export default function Divisions() {
  const { companyInfo } = useSiteData();
  return (
    <div className="quicktech-divisions-page">
      <PageHero
        eyebrow="Business Divisions"
        title="Three Specialized Divisions. One High Standard."
        description="F&M Associates operates three distinct industrial import and supply divisions catering to construction projects, coating manufacturers, and precision engineering sectors across Bangladesh."
        breadcrumbs={[{ name: "Business Divisions" }]}
      />

      <section className="quicktech-section py-20 sm:py-28 bg-[#FFFFFF]">
        <div className="quicktech-container">
          <div className="flex flex-col gap-24">
            {companyInfo.divisions.map((division, idx) => (
              <div
                key={division.id}
                className={`grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center ${
                  idx % 2 === 1 ? "lg:flex-row-reverse" : ""
                }`}
              >
                {/* Image (6 cols) */}
                <div className={`lg:col-span-6 ${idx % 2 === 1 ? "lg:order-2" : ""}`} data-reveal>
                  <div className="relative rounded-3xl overflow-hidden shadow-2xl group border border-gray-100">
                    <img
                      src={division.image}
                      alt={division.title}
                      className="w-full aspect-[16/11] object-cover transition-transform duration-700 group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute top-4 left-4 bg-[#111C2D]/85 backdrop-blur-md px-3.5 py-1 rounded-full text-xs font-bold text-white uppercase tracking-wider">
                      {division.eyebrow}
                    </div>
                  </div>
                </div>

                {/* Text Content (6 cols) */}
                <div className={`lg:col-span-6 ${idx % 2 === 1 ? "lg:order-1" : ""}`} data-reveal>
                  <span className="font-['Manrope'] font-bold text-sm text-[#F47721] uppercase tracking-wider mb-2 block">
                    Division {division.number}
                  </span>
                  <h2 className="font-['Manrope'] font-extrabold text-3xl sm:text-4xl text-[#111C2D] tracking-tight mb-4 leading-tight">
                    {division.title}
                  </h2>
                  <p className="font-['Inter'] text-lg font-medium text-[#174F9D] mb-4">
                    &ldquo;{division.tagline}&rdquo;
                  </p>
                  <p className="font-['Inter'] text-base text-[#6D7785] leading-relaxed mb-6">
                    {division.description}
                  </p>

                  <div className="mb-8">
                    <h4 className="font-['Manrope'] font-bold text-sm text-[#111C2D] mb-3 uppercase tracking-wider">
                      Core Offerings &amp; Applications:
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {division.categories.map((cat, i) => (
                        <div key={i} className="flex items-center gap-2 text-sm text-[#20252D]">
                          <CheckCircle2 size={16} className="text-[#F47721] shrink-0" />
                          <span>{cat}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-4">
                    <Link
                      to={`/divisions/${division.slug}`}
                      className="quicktech-btn quicktech-btn-primary group"
                    >
                      <span>Explore Division Products</span>
                      <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
                    </Link>
                    <Link
                      to="/contact"
                      className="quicktech-btn quicktech-btn-outline-navy"
                    >
                      <span>Consult With Specialists</span>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Corporate Assurance Strip */}
      <section className="quicktech-section py-16 bg-[#F5F4F0] border-t border-gray-200">
        <div className="quicktech-container">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex items-start gap-4">
              <ShieldCheck size={28} className="text-[#F47721] shrink-0" />
              <div>
                <h4 className="font-['Manrope'] font-bold text-base text-[#111C2D] mb-1">
                  Authentic International Brands
                </h4>
                <p className="font-['Inter'] text-xs text-[#6D7785] leading-relaxed">
                  Direct import from verified international manufacturers with authentic quality test certificates.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <ShieldCheck size={28} className="text-[#174F9D] shrink-0" />
              <div>
                <h4 className="font-['Manrope'] font-bold text-base text-[#111C2D] mb-1">
                  Custom Specification Sourcing
                </h4>
                <p className="font-['Inter'] text-xs text-[#6D7785] leading-relaxed">
                  Tailored grade selection, pigment hue matching, and gearbox gear ratio calculations.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <ShieldCheck size={28} className="text-[#E63C42] shrink-0" />
              <div>
                <h4 className="font-['Manrope'] font-bold text-base text-[#111C2D] mb-1">
                  Strategic Warehousing
                </h4>
                <p className="font-['Inter'] text-xs text-[#6D7785] leading-relaxed">
                  Climate-controlled storage facilities in Dhaka for moisture-sensitive chemical preservation.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
