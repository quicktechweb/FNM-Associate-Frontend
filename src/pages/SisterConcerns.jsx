import { Link } from "react-router-dom";
import { ArrowRight, Building2, ShieldCheck } from "lucide-react";
import PageHero from "../components/PageHero";
import { useSiteData } from "../context/SiteDataContext";

export default function SisterConcerns() {
  const { sisterConcerns } = useSiteData();
  return (
    <div className="quicktech-sister-concerns-page">
      <PageHero
        eyebrow="Corporate Group"
        title="Our Sister Concerns."
        description="F&M Associates collaborates with distinguished sister concerns and affiliated corporate organizations operating across construction, steel, and industrial logistics in Bangladesh."
        breadcrumbs={[{ name: "Sister Concerns" }]}
      />

      <section className="quicktech-section py-20 sm:py-28 bg-[#FFFFFF]">
        <div className="quicktech-container">
          <div className="max-w-2xl mb-14">
            <span className="quicktech-eyebrow">Distinct Corporate Entities</span>
            <h2 className="font-['Manrope'] font-extrabold text-3xl sm:text-4xl text-[#111C2D] mt-2 mb-4">
              Strength Through Strategic Association.
            </h2>
            <p className="font-['Inter'] text-base text-[#6D7785] leading-relaxed">
              While maintaining distinct commercial operations, independent management structures, and specialized customer bases, these companies share a legacy of industrial enterprise.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {sisterConcerns.map((company) => (
              <div
                key={company.name}
                className="group rounded-3xl overflow-hidden bg-[#F5F4F0] border border-gray-200 p-8 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="h-28 w-full bg-white rounded-2xl p-4 flex items-center justify-center mb-6 shadow-xs border border-gray-100">
                    <img
                      src={company.logoUrl}
                      alt={`${company.name} logo`}
                      className="max-h-full max-w-full object-contain filter grayscale contrast-125 group-hover:filter-none transition-all duration-300"
                    />
                  </div>

                  <span className="text-[11px] font-['Manrope'] font-bold text-[#F47721] uppercase tracking-wider block mb-1">
                    {company.sector}
                  </span>
                  <h3 className="font-['Manrope'] font-bold text-2xl text-[#111C2D] mb-3">
                    {company.name}
                  </h3>
                  <p className="font-['Inter'] text-xs sm:text-sm text-[#6D7785] leading-relaxed mb-6">
                    {company.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-gray-200/80 flex items-center justify-between text-xs font-semibold text-[#111C2D]">
                  <span className="flex items-center gap-1.5">
                    <ShieldCheck size={16} className="text-[#F47721]" />
                    Affiliated Entity
                  </span>
                  <Link
                    to="/contact"
                    className="text-[#174F9D] hover:text-[#F47721] flex items-center gap-1 transition-colors"
                  >
                    <span>Inquire</span>
                    <ArrowRight size={13} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Corporate Governance Clarification */}
      <section className="quicktech-section py-16 bg-[#111C2D] text-white border-t border-white/10">
        <div className="quicktech-container text-center max-w-2xl mx-auto">
          <Building2 size={32} className="text-[#F47721] mx-auto mb-4" />
          <h3 className="font-['Manrope'] font-bold text-xl sm:text-2xl text-white mb-3">
            Governance &amp; Corporate Separation
          </h3>
          <p className="font-['Inter'] text-xs sm:text-sm text-white/70 leading-relaxed">
            Each sister concern maintains its own corporate governance, certifications, operational facilities, and commercial contracts. F&amp;M Associates operates independently as a dedicated importer and supplier of specialized industrial and construction solutions.
          </p>
        </div>
      </section>
    </div>
  );
}
