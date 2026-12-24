import { Link } from "react-router-dom";
import { ArrowRight, ShieldCheck } from "lucide-react";
import PageHero from "../components/PageHero";
import { useSiteData } from "../context/SiteDataContext";

export default function Partners() {
  const { partners: customers, sisterConcerns } = useSiteData();
  return (
    <div className="quicktech-partners-page">
      <PageHero
        eyebrow="Alliances &amp; Trust"
        title="Partners &amp; Corporate Clients."
        description="F&M Associates takes immense pride in supplying Bangladesh's foremost engineering consortiums, industrial plants, and sister concerns."
        breadcrumbs={[{ name: "Partners & Clients" }]}
      />

      {/* Main Partners Section */}
      <section className="quicktech-section py-20 sm:py-28 bg-[#FFFFFF]">
        <div className="quicktech-container">
          <div className="max-w-2xl mb-14">
            <span className="quicktech-eyebrow">Verified Alliances</span>
            <h2 className="font-['Manrope'] font-extrabold text-3xl sm:text-4xl text-[#111C2D] mt-2 mb-4">
              Collaborating with Bangladesh&apos;s Industrial Pioneers.
            </h2>
            <p className="font-['Inter'] text-base text-[#6D7785] leading-relaxed">
              We maintain long-term commercial relationships with tier-one construction builders, steel manufacturers, and industrial leaders across the country.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
            {customers.map((partner) => (
              <div
                key={partner.id}
                className="group p-8 rounded-3xl bg-[#F5F4F0] border border-gray-200/80 hover:border-[#174F9D] transition-all duration-300 hover:shadow-xl flex flex-col justify-between"
              >
                <div>
                  <div className="h-24 w-full bg-white rounded-2xl p-4 flex items-center justify-center mb-6 shadow-xs border border-gray-100">
                    <img
                      src={partner.logo}
                      alt={partner.alt}
                      className="max-h-full max-w-full object-contain filter grayscale contrast-125 group-hover:filter-none transition-all duration-300"
                    />
                  </div>
                  <span className="text-[11px] font-bold text-[#F47721] uppercase tracking-wider block mb-1">
                    {partner.category}
                  </span>
                  <h3 className="font-['Manrope'] font-bold text-xl text-[#111C2D] mb-3">
                    {partner.name}
                  </h3>
                  <p className="font-['Inter'] text-xs sm:text-sm text-[#6D7785] leading-relaxed">
                    {partner.description}
                  </p>
                </div>

                <div className="mt-8 pt-4 border-t border-gray-200/80 flex items-center gap-2 text-xs font-semibold text-[#111C2D]">
                  <ShieldCheck size={16} className="text-[#F47721]" />
                  <span>Verified Supply Collaboration</span>
                </div>
              </div>
            ))}
          </div>

          {/* Sister Concerns Showcase */}
          <div className="p-8 sm:p-12 rounded-3xl bg-[#111C2D] text-white">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
              <div>
                <span className="quicktech-eyebrow text-[#F47721]">Group Network</span>
                <h3 className="font-['Manrope'] font-bold text-2xl sm:text-3xl text-white mt-1">
                  Our Sister Concerns
                </h3>
              </div>
              <Link to="/sister-concerns" className="quicktech-btn quicktech-btn-primary">
                <span>View Sister Concerns Page</span>
                <ArrowRight size={14} />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {sisterConcerns.map((sister) => (
                <div
                  key={sister.name}
                  className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-white/30 transition-all"
                >
                  <div className="h-16 w-32 bg-white rounded-xl p-2.5 flex items-center justify-center mb-4">
                    <img
                      src={sister.logoUrl}
                      alt={sister.name}
                      className="max-h-full max-w-full object-contain"
                    />
                  </div>
                  <h4 className="font-['Manrope'] font-bold text-lg text-white mb-1">
                    {sister.name}
                  </h4>
                  <p className="font-['Inter'] text-xs text-white/70 leading-relaxed mb-3">
                    {sister.sector}
                  </p>
                  <span className="text-[11px] font-semibold text-[#F47721]">
                    Distinct Corporate Entity
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
