import { useParams, Link, Navigate } from "react-router-dom";
import { ArrowRight, CheckCircle2, ChevronRight, Mail, PhoneCall } from "lucide-react";
import PageHero from "../components/PageHero";
import { useSiteData } from "../context/SiteDataContext";

export default function DivisionDetail() {
  const { companyInfo, products } = useSiteData();
  const { divisionSlug } = useParams();

  const division = companyInfo.divisions.find((d) => d.slug === divisionSlug);

  if (!division) {
    return <Navigate to="/divisions" replace />;
  }

  const divisionProducts = products.filter((p) => p.division === division.id);

  return (
    <div className="quicktech-division-detail">
      <PageHero
        eyebrow={`Division ${division.number}`}
        title={division.title}
        description={division.description}
        breadcrumbs={[
          { name: "Business Divisions", link: "/divisions" },
          { name: division.title }
        ]}
        image={division.image}
      />

      {/* Main Details Section */}
      <section className="quicktech-section py-20 sm:py-28 bg-[#FFFFFF]">
        <div className="quicktech-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left Content (8 cols) */}
            <div className="lg:col-span-8">
              <div className="mb-10">
                <span className="quicktech-eyebrow mb-2">Division Scope &amp; Expertise</span>
                <h2 className="font-['Manrope'] font-extrabold text-2xl sm:text-3xl text-[#111C2D] mb-4">
                  {division.tagline}
                </h2>
                <p className="font-['Inter'] text-base text-[#6D7785] leading-relaxed mb-6">
                  F&amp;M Associates has structured the {division.title} division to meet demanding commercial standards in Bangladesh. We manage international procurement channels, technical data sheet (TDS) verification, manufacturer material safety compliance (MSDS), and nationwide site supply.
                </p>

                <div className="p-6 rounded-2xl bg-[#F5F4F0] border border-gray-200 mb-8">
                  <h3 className="font-['Manrope'] font-bold text-base text-[#111C2D] mb-3">
                    Target Applications &amp; Industries:
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {division.categories.map((cat, i) => (
                      <div key={i} className="flex items-center gap-2.5 text-sm text-[#20252D]">
                        <CheckCircle2 size={16} className="text-[#F47721] shrink-0" />
                        <span>{cat}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Related Products Showcase */}
              <div>
                <div className="flex items-center justify-between mb-8 border-b border-gray-200 pb-4">
                  <div>
                    <h3 className="font-['Manrope'] font-bold text-2xl text-[#111C2D]">
                      Division Products
                    </h3>
                    <p className="font-['Inter'] text-xs text-[#6D7785] mt-1">
                      Available for B2B commercial order and wholesale import supply
                    </p>
                  </div>
                  <Link
                    to="/products"
                    className="text-xs font-bold text-[#174F9D] hover:text-[#F47721] flex items-center gap-1"
                  >
                    <span>Full Catalog</span>
                    <ChevronRight size={14} />
                  </Link>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {divisionProducts.map((prod) => (
                    <div
                      key={prod.slug}
                      className="group rounded-2xl overflow-hidden bg-white border border-gray-200 shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
                    >
                      <div>
                        <div className="aspect-[16/10] overflow-hidden bg-gray-100 relative">
                          <img
                            src={prod.images[0]}
                            alt={prod.name}
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                            loading="lazy"
                          />
                          <span className="absolute top-3 left-3 bg-[#111C2D]/85 backdrop-blur-md px-2.5 py-0.5 rounded-full text-[11px] font-semibold text-white">
                            {prod.type}
                          </span>
                        </div>
                        <div className="p-5">
                          <span className="text-[11px] font-bold text-[#F47721] block mb-1">
                            {prod.grade}
                          </span>
                          <h4 className="font-['Manrope'] font-bold text-base text-[#111C2D] mb-2 group-hover:text-[#174F9D] transition-colors">
                            {prod.name}
                          </h4>
                          <p className="font-['Inter'] text-xs text-[#6D7785] leading-relaxed line-clamp-2">
                            {prod.summary}
                          </p>
                        </div>
                      </div>

                      <div className="p-5 pt-0">
                        <Link
                          to={`/products/${prod.category}/${prod.slug}`}
                          className="w-full py-2.5 rounded-xl border border-gray-200 hover:border-[#174F9D] hover:bg-[#F5F4F0] text-xs font-['Manrope'] font-bold text-[#111C2D] flex items-center justify-center gap-1.5 transition-colors"
                        >
                          <span>View Product Specs</span>
                          <ArrowRight size={14} />
                        </Link>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Sidebar: Inquiry & Direct Contact (4 cols) */}
            <div className="lg:col-span-4 flex flex-col gap-8">
              {/* Inquiry Card */}
              <div className="p-8 rounded-3xl bg-[#111C2D] text-white shadow-xl border border-white/10">
                <span className="quicktech-eyebrow text-[#F47721] mb-2">B2B Procurement</span>
                <h3 className="font-['Manrope'] font-bold text-xl text-white mb-3">
                  Need a Consignment Quotation?
                </h3>
                <p className="font-['Inter'] text-xs sm:text-sm text-white/80 leading-relaxed mb-6">
                  Our commercial team coordinates directly with factory purchasing leads, contractors, and project engineers for bulk supply rates and delivery timelines.
                </p>

                <div className="flex flex-col gap-3 mb-6 text-xs text-white/85">
                  <div className="flex items-center gap-2.5">
                    <PhoneCall size={16} className="text-[#F47721]" />
                    <span>+88 01733448996</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Mail size={16} className="text-[#F47721]" />
                    <span>associatesfm3@gmail.com</span>
                  </div>
                </div>

                <Link
                  to="/contact"
                  className="w-full quicktech-btn quicktech-btn-primary justify-center text-xs"
                >
                  <span>Submit Division Inquiry</span>
                  <ArrowRight size={14} />
                </Link>
              </div>

              {/* Other Divisions Navigation */}
              <div className="p-6 rounded-3xl bg-[#F5F4F0] border border-gray-200">
                <h4 className="font-['Manrope'] font-bold text-sm text-[#111C2D] mb-4 uppercase tracking-wider">
                  Other Business Divisions
                </h4>
                <div className="flex flex-col gap-3">
                  {companyInfo.divisions
                    .filter((d) => d.id !== division.id)
                    .map((other) => (
                      <Link
                        key={other.id}
                        to={`/divisions/${other.slug}`}
                        className="p-3.5 rounded-2xl bg-white border border-gray-200 hover:border-[#174F9D] transition-colors flex items-center justify-between group"
                      >
                        <div>
                          <span className="text-[11px] font-bold text-[#F47721] block">
                            Division {other.number}
                          </span>
                          <span className="font-['Manrope'] font-bold text-sm text-[#111C2D] group-hover:text-[#174F9D] transition-colors">
                            {other.title}
                          </span>
                        </div>
                        <ArrowRight size={16} className="text-[#6D7785] group-hover:text-[#174F9D] transition-colors" />
                      </Link>
                    ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
