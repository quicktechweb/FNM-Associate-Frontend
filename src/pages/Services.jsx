import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import PageHero from "../components/PageHero";
import { useSiteData } from "../context/SiteDataContext";

export default function Services() {
  const { services } = useSiteData();
  return (
    <div className="quicktech-services-page">
      <PageHero
        eyebrow="Our Capabilities"
        title="Strategic Sourcing, Import Logistics &amp; Industrial Supply."
        description="F&M Associates provides comprehensive B2B import coordination and product distribution for Bangladesh's industrial, chemical, and engineering sectors."
        breadcrumbs={[{ name: "Services" }]}
      />

      {/* Services List */}
      <section className="quicktech-section py-20 sm:py-28 bg-[#FFFFFF]">
        <div className="quicktech-container">
          <div className="flex flex-col gap-24">
            {services.map((srv, idx) => (
              <div
                key={srv.slug}
                className={`grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center ${
                  idx % 2 === 1 ? "lg:flex-row-reverse" : ""
                }`}
              >
                {/* Image (6 cols) */}
                <div className={`lg:col-span-6 ${idx % 2 === 1 ? "lg:order-2" : ""}`} data-reveal>
                  <div className="relative rounded-3xl overflow-hidden shadow-xl border border-gray-100 group">
                    <img
                      src={srv.image}
                      alt={srv.name}
                      className="w-full aspect-[16/11] object-cover transition-transform duration-700 group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute top-4 left-4 bg-[#111C2D]/85 backdrop-blur-md px-3.5 py-1 rounded-full text-xs font-bold text-white uppercase tracking-wider">
                      {srv.eyebrow}
                    </div>
                  </div>
                </div>

                {/* Body (6 cols) */}
                <div className={`lg:col-span-6 ${idx % 2 === 1 ? "lg:order-1" : ""}`} data-reveal>
                  <span className="font-['Manrope'] font-bold text-xs text-[#F47721] uppercase tracking-wider mb-2 block">
                    Core Capability
                  </span>
                  <h2 className="font-['Manrope'] font-extrabold text-2xl sm:text-3xl text-[#111C2D] tracking-tight mb-4 leading-tight">
                    {srv.name}
                  </h2>
                  <p className="font-['Inter'] text-base font-medium text-[#174F9D] mb-4">
                    {srv.summary}
                  </p>
                  <p className="font-['Inter'] text-sm sm:text-base text-[#6D7785] leading-relaxed mb-6">
                    {srv.description}
                  </p>

                  <div className="mb-8">
                    <h4 className="font-['Manrope'] font-bold text-xs uppercase tracking-wider text-[#111C2D] mb-3">
                      Service Deliverables:
                    </h4>
                    <div className="grid grid-cols-1 gap-2.5">
                      {srv.capabilities.map((cap, i) => (
                        <div key={i} className="flex items-center gap-2.5 text-xs sm:text-sm text-[#20252D]">
                          <CheckCircle2 size={16} className="text-[#F47721] shrink-0" />
                          <span>{cap}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <Link
                    to="/contact"
                    className="quicktech-btn quicktech-btn-blue group"
                  >
                    <span>Request Service Consultation</span>
                    <ArrowRight size={15} className="transition-transform duration-300 group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Assurance CTA Section */}
      <section className="quicktech-section py-20 bg-[#F5F4F0] border-t border-gray-200">
        <div className="quicktech-container text-center max-w-2xl mx-auto">
          <span className="quicktech-eyebrow justify-center">Custom Sourcing Needs</span>
          <h3 className="font-['Manrope'] font-extrabold text-2xl sm:text-3xl text-[#111C2D] mt-2 mb-4">
            Need a Specialized Product Not Listed in Our Catalog?
          </h3>
          <p className="font-['Inter'] text-sm sm:text-base text-[#6D7785] leading-relaxed mb-8">
            Our international trade desk can source custom chemical blends, specialty industrial pigments, and precision gear assemblies through our global supplier network.
          </p>
          <Link to="/contact" className="quicktech-btn quicktech-btn-primary">
            <span>Inquire for Custom Sourcing</span>
            <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </div>
  );
}
