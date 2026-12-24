import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  ShieldCheck,
  Globe,
  Sparkles,
  CheckCircle2,
  PhoneCall,
  Mail,
  ChevronRight
} from "lucide-react";
import HeroSlider from "../components/HeroSlider";
import ShimmerImage from "../components/ShimmerImage";
import { useSiteData } from "../context/SiteDataContext";
import { photo } from "../utils/img";

export default function Home() {
  const { companyInfo, commitments, processStages, categories, products, projects, partners: customers } = useSiteData();
  const [activeCategorySlug, setActiveCategorySlug] = useState(categories[0]?.slug || "");

  const selectedCategory = categories.find((c) => c.slug === activeCategorySlug) || categories[0];
  const categoryProducts = products.filter((p) => p.category === activeCategorySlug).slice(0, 3);

  return (
    <div className="quicktech-homepage">
      {/* SECTION 01: CINEMATIC THREE-IMAGE HERO SLIDER */}
      <HeroSlider />

      {/* SECTION 02: ABOUT F&M ASSOCIATES — ASYMMETRIC TWO-COLUMN EDITORIAL */}
      <section className="quicktech-section py-20 sm:py-28 bg-[#FFFFFF] overflow-hidden">
        <div className="quicktech-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Left Column: Editorial Text (7 cols) */}
            <div className="lg:col-span-7" data-reveal>
              <div className="flex items-center gap-2 mb-4">
                <span className="quicktech-eyebrow">About F&amp;M Associates</span>
              </div>
              <h2 className="font-['Manrope'] font-extrabold text-3xl sm:text-4xl lg:text-5xl text-[#111C2D] leading-[1.18] tracking-tight mb-6">
                {companyInfo?.tagline || "Building Connections Across Industries."}
              </h2>
              <p className="font-['Inter'] text-lg sm:text-xl text-[#20252D] font-medium leading-relaxed mb-6">
                {companyInfo?.aboutShort}
              </p>
              <div
                className="font-['Inter'] text-base text-[#6D7785] leading-relaxed mb-8 [&_p]:mb-3 [&_ul]:list-disc [&_ul]:pl-5"
                dangerouslySetInnerHTML={{ __html: companyInfo?.aboutFull || "" }}
              />

              {/* Key Highlights */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                <div className="flex items-start gap-3 p-4 rounded-2xl bg-[#F5F4F0] border border-[#E5E7EB]">
                  <ShieldCheck size={24} className="text-[#F47721] shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-['Manrope'] font-bold text-sm text-[#111C2D] mb-1">
                      Verified Sourcing
                    </h4>
                    <p className="font-['Inter'] text-xs text-[#6D7785] leading-relaxed">
                      ASTM &amp; EN compliant chemical grades from certified global producers.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-4 rounded-2xl bg-[#F5F4F0] border border-[#E5E7EB]">
                  <Globe size={24} className="text-[#174F9D] shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-['Manrope'] font-bold text-sm text-[#111C2D] mb-1">
                      Direct Import Logistics
                    </h4>
                    <p className="font-['Inter'] text-xs text-[#6D7785] leading-relaxed">
                      Customs clearance, port transit, and strategic local distribution.
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <Link
                  to="/about"
                  className="quicktech-btn quicktech-btn-blue group"
                  data-cursor="LEARN"
                >
                  <span>Learn More About Us</span>
                  <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
                <Link
                  to="/services"
                  className="quicktech-btn quicktech-btn-outline-navy"
                  data-cursor="SERVICES"
                >
                  <span>Our Sourcing Services</span>
                </Link>
              </div>
            </div>

            {/* Right Column: Architectural Photography & Floating Card (5 cols) */}
            <div className="lg:col-span-5 relative" data-reveal>
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-gray-100">
                <ShimmerImage
                  src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=900&h=1100&q=85"
                  alt="Industrial Infrastructure Concreting"
                  aspectRatio="aspect-[4/5]"
                  objectFit="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#111C2D]/80 via-transparent to-transparent" />
              </div>

              {/* Floating Information Element */}
              <div className="relative sm:absolute -bottom-4 sm:-bottom-6 left-0 sm:-left-6 bg-white/95 backdrop-blur-xl p-5 sm:p-6 rounded-2xl shadow-[0_20px_50px_rgba(17,28,45,0.15)] border border-gray-100 max-w-xs mt-4 sm:mt-0">
                <div className="flex items-center gap-3 mb-2">
                  <span className="w-3 h-3 rounded-full bg-[#F47721] animate-ping" />
                  <span className="font-['Manrope'] font-extrabold text-2xl text-[#111C2D]">
                    {Math.max(1, new Date().getFullYear() - (companyInfo?.establishedYear || 2013))}+ Years
                  </span>
                </div>
                <p className="font-['Inter'] text-xs font-semibold text-[#111C2D] uppercase tracking-wider mb-1">
                  Trusted B2B Importer
                </p>
                <p className="font-['Inter'] text-xs text-[#6D7785] leading-relaxed">
                  Supporting Bangladesh&apos;s leading builders, manufacturers, and transport sectors since {companyInfo?.establishedYear || 2013}.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 03: BUSINESS DIVISIONS — LARGE ASYMMETRIC IMAGE-LED PANELS */}
      <section className="quicktech-section py-20 sm:py-28 bg-[#F5F4F0] border-y border-gray-200">
        <div className="quicktech-container">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14" data-reveal>
            <div>
              <span className="quicktech-eyebrow">Our Specialization</span>
              <h2 className="font-['Manrope'] font-extrabold text-3xl sm:text-4xl lg:text-5xl text-[#111C2D] leading-tight tracking-tight mt-2">
                Specialized Solutions. Diverse Industries.
              </h2>
            </div>
            <p className="font-['Inter'] text-base text-[#6D7785] max-w-md leading-relaxed">
              Operating across three core divisions to deliver targeted chemical formulations, coatings, and heavy precision components.
            </p>
          </div>

          {/* Asymmetric Panels Grid (Dynamic from companyInfo.divisions) */}
          {(() => {
            const divs = companyInfo?.divisions || [];
            const div1 = divs[0];
            const divRest = divs.slice(1);
            return (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
                {div1 && (
                  <div
                    className="lg:col-span-7 group relative rounded-3xl overflow-hidden shadow-xl bg-[#111C2D] min-h-[480px] flex flex-col justify-end p-8 sm:p-12 transition-all duration-500 hover:shadow-2xl"
                    data-reveal
                  >
                    <div className="absolute inset-0 z-0">
                      <img
                        src={photo(div1.image)}
                        alt={div1.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#111C2D] via-[#111C2D]/75 to-transparent z-10" />
                    </div>

                    <div className="relative z-20">
                      <div className="flex items-center gap-3 mb-3">
                        <span className="text-[#F47721] font-['Manrope'] font-extrabold text-lg tracking-wider">
                          {div1.number || "01"}
                        </span>
                        <span className="px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-white/15 text-white backdrop-blur-sm border border-white/20">
                          {div1.tagline || div1.eyebrow}
                        </span>
                      </div>
                      <h3 className="font-['Manrope'] font-extrabold text-2xl sm:text-4xl text-white mb-3">
                        {div1.title}
                      </h3>
                      <p className="font-['Inter'] text-sm sm:text-base text-white/80 max-w-xl mb-6 leading-relaxed">
                        {div1.description}
                      </p>
                      <Link
                        to={`/divisions/${div1.slug}`}
                        className="quicktech-btn quicktech-btn-primary group/btn"
                        data-cursor="EXPLORE"
                      >
                        <span>Explore Division</span>
                        <ArrowRight size={16} className="transition-transform duration-300 group-hover/btn:translate-x-1" />
                      </Link>
                    </div>
                  </div>
                )}

                <div className="lg:col-span-5 flex flex-col gap-8 justify-between">
                  {divRest.map((div, idx) => (
                    <div
                      key={div.id || div.slug}
                      className="group relative rounded-3xl overflow-hidden shadow-xl bg-[#111C2D] min-h-[230px] flex-1 flex flex-col justify-end p-8 transition-all duration-500 hover:shadow-2xl"
                      data-reveal
                    >
                      <div className="absolute inset-0 z-0">
                        <img
                          src={photo(div.image)}
                          alt={div.title}
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                          loading="lazy"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#111C2D] via-[#111C2D]/80 to-transparent z-10" />
                      </div>
                      <div className="relative z-20">
                        <div className="flex items-center gap-2 mb-2">
                          <span
                            className={`font-['Manrope'] font-extrabold text-base tracking-wider ${
                              idx === 0 ? "text-[#E63C42]" : "text-[#174F9D]"
                            }`}
                          >
                            {div.number || `0${idx + 2}`}
                          </span>
                          <span className="text-xs uppercase tracking-wider text-white/70 font-semibold">
                            {div.tagline || div.eyebrow}
                          </span>
                        </div>
                        <h3 className="font-['Manrope'] font-bold text-xl sm:text-2xl text-white mb-2">
                          {div.title}
                        </h3>
                        <p className="font-['Inter'] text-xs sm:text-sm text-white/75 mb-4 line-clamp-2">
                          {div.description}
                        </p>
                        <Link
                          to={`/divisions/${div.slug}`}
                          className="inline-flex items-center gap-2 text-xs font-['Manrope'] font-bold text-[#F47721] hover:text-white transition-colors"
                        >
                          <span>View {div.title}</span>
                          <ArrowUpRight size={14} />
                        </Link>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })()}
        </div>
      </section>

      {/* SECTION 04: PRODUCT PORTFOLIO — EDITORIAL PRODUCT SHOWCASE */}
      <section className="quicktech-section py-20 sm:py-28 bg-[#FFFFFF]">
        <div className="quicktech-container">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12" data-reveal>
            <div>
              <span className="quicktech-eyebrow">Product Portfolio</span>
              <h2 className="font-['Manrope'] font-extrabold text-3xl sm:text-4xl lg:text-5xl text-[#111C2D] leading-tight tracking-tight mt-2">
                Products That Support Industry.
              </h2>
            </div>
            <Link
              to="/products"
              className="quicktech-btn quicktech-btn-outline-navy self-start md:self-auto"
            >
              <span>View Full Catalog</span>
              <ArrowRight size={16} />
            </Link>
          </div>

          {/* Category Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-10 no-scrollbar" data-reveal>
            {categories.slice(0, 6).map((cat) => {
              const isActive = cat.slug === activeCategorySlug;
              return (
                <button
                  key={cat.slug}
                  type="button"
                  onClick={() => setActiveCategorySlug(cat.slug)}
                  className={`px-5 py-2.5 rounded-full font-['Manrope'] text-xs font-bold tracking-wide whitespace-nowrap transition-all duration-300 cursor-pointer ${
                    isActive
                      ? "bg-[#111C2D] text-white shadow-md"
                      : "bg-[#F5F4F0] text-[#6D7785] hover:bg-gray-200"
                  }`}
                >
                  {cat.name}
                </button>
              );
            })}
          </div>

          {/* Active Category Display Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {categoryProducts.map((prod) => (
              <div
                key={prod.slug}
                className="group rounded-3xl overflow-hidden bg-white border border-gray-100 shadow-md hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
                data-reveal
              >
                <div>
                  <div className="relative aspect-[16/11] overflow-hidden bg-gray-100">
                    <img
                      src={photo(prod.images?.[0])}
                      alt={prod.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute top-3 left-3 bg-[#111C2D]/85 backdrop-blur-md px-3 py-1 rounded-full text-[11px] font-semibold text-white tracking-wide">
                      {prod.type}
                    </div>
                  </div>
                  <div className="p-6">
                    <span className="text-[11px] font-['Manrope'] font-bold uppercase tracking-wider text-[#F47721] block mb-1">
                      {prod.grade}
                    </span>
                    <h3 className="font-['Manrope'] font-bold text-lg text-[#111C2D] mb-2 group-hover:text-[#174F9D] transition-colors">
                      {prod.name}
                    </h3>
                    <p className="font-['Inter'] text-sm text-[#6D7785] leading-relaxed mb-4 line-clamp-2">
                      {prod.summary}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-2 border-t border-gray-100 flex items-center justify-between">
                  <span className="text-xs font-semibold text-[#6D7785]">
                    {selectedCategory.divisionName}
                  </span>
                  <Link
                    to={`/products/${prod.category}/${prod.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#111C2D] group-hover:text-[#F47721] transition-colors"
                  >
                    <span>Specifications</span>
                    <ChevronRight size={14} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 05: WHY CHOOSE F&M — PREMIUM DARK NAVY FEATURE SECTION */}
      <section className="quicktech-section py-20 sm:py-28 bg-[#111C2D] text-white relative overflow-hidden">
        {/* Subtle Background Architectural Grid */}
        <div className="absolute inset-0 opacity-5 bg-[radial-gradient(#FFFFFF_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />

        <div className="quicktech-container relative z-10">
          <div className="max-w-3xl mb-16" data-reveal>
            <span className="quicktech-eyebrow text-[#F47721]">Our Core Standard</span>
            <h2 className="font-['Manrope'] font-extrabold text-3xl sm:text-4xl lg:text-5xl text-white leading-tight tracking-tight mt-2 mb-4">
              More Than a Supplier. A Reliable Business Partner.
            </h2>
            <p className="font-['Inter'] text-base sm:text-lg text-[#F5F4F0]/75 leading-relaxed">
              F&amp;M Associates is built on trust, transparency, and technical precision. We adhere to {commitments.length} fundamental commitments across every import and distribution cycle.
            </p>
          </div>

          {/* 5 Commitments Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {commitments.map((comm) => (
              <div
                key={comm.number}
                className="p-8 rounded-3xl bg-white/5 border border-white/10 hover:border-[#F47721]/50 transition-all duration-300 hover:bg-white/[0.08] flex flex-col justify-between"
                data-reveal
              >
                <div>
                  <span className="font-['Manrope'] font-extrabold text-3xl sm:text-4xl text-[#F47721] block mb-4">
                    {comm.number}
                  </span>
                  <h3 className="font-['Manrope'] font-bold text-xl text-white mb-3">
                    {comm.title}
                  </h3>
                  <p className="font-['Inter'] text-sm text-[#F5F4F0]/70 leading-relaxed">
                    {comm.description}
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-white/10 flex items-center gap-2 text-xs font-semibold text-white/50">
                  <CheckCircle2 size={15} className="text-[#F47721]" />
                  <span>Verified Operational Standard</span>
                </div>
              </div>
            ))}

            {/* Sixth Promotional Box */}
            <div
              className="p-8 rounded-3xl bg-gradient-to-br from-[#174F9D] to-[#111C2D] border border-blue-400/30 flex flex-col justify-between text-white"
              data-reveal
            >
              <div>
                <Sparkles size={32} className="text-[#F47721] mb-4" />
                <h3 className="font-['Manrope'] font-bold text-xl text-white mb-3">
                  Tailored Procurement Consultations
                </h3>
                <p className="font-['Inter'] text-sm text-white/80 leading-relaxed">
                  Discuss bulk import consignments, custom pigment batches, or engineering drive specifications with our commercial team.
                </p>
              </div>
              <Link
                to="/contact"
                className="mt-6 quicktech-btn quicktech-btn-primary self-start"
              >
                <span>Initiate Consultation</span>
                <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 06: BUSINESS ACTIVITIES — 5-STAGE PROCESS */}
      <section className="quicktech-section py-20 sm:py-28 bg-[#FFFFFF] border-b border-gray-200">
        <div className="quicktech-container">
          <div className="text-center max-w-2xl mx-auto mb-16" data-reveal>
            <span className="quicktech-eyebrow justify-center">How We Operate</span>
            <h2 className="font-['Manrope'] font-extrabold text-3xl sm:text-4xl text-[#111C2D] leading-tight tracking-tight mt-2 mb-4">
              From Global Sourcing to Local Supply.
            </h2>
            <p className="font-['Inter'] text-sm sm:text-base text-[#6D7785] leading-relaxed">
              Our structured {processStages.length}-stage coordination process guarantees material authenticity, customs compliance, and punctual job site delivery.
            </p>
          </div>

          {/* Process Timeline */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 relative">
            {processStages.map((stage) => (
              <div
                key={stage.step}
                className="flex flex-col p-6 rounded-2xl bg-[#F5F4F0] border border-gray-100 relative group hover:border-[#174F9D] transition-colors"
                data-reveal
              >
                <div className="w-10 h-10 rounded-full bg-[#111C2D] text-white flex items-center justify-center font-['Manrope'] font-extrabold text-sm mb-4 group-hover:bg-[#F47721] transition-colors">
                  {stage.step}
                </div>
                <h3 className="font-['Manrope'] font-bold text-base text-[#111C2D] mb-2">
                  {stage.title}
                </h3>
                <p className="font-['Inter'] text-xs text-[#6D7785] leading-relaxed">
                  {stage.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 07: PROJECTS — INFRASTRUCTURE & INDUSTRIAL SHOWCASE */}
      <section className="quicktech-section py-20 sm:py-28 bg-[#F5F4F0]">
        <div className="quicktech-container">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12" data-reveal>
            <div>
              <span className="quicktech-eyebrow">Track Record</span>
              <h2 className="font-['Manrope'] font-extrabold text-3xl sm:text-4xl lg:text-5xl text-[#111C2D] leading-tight tracking-tight mt-2">
                Supporting Industry and Infrastructure.
              </h2>
            </div>
            <Link to="/projects" className="quicktech-btn quicktech-btn-outline-navy self-start md:self-auto">
              <span>View All Projects</span>
              <ArrowRight size={16} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {projects.slice(0, 3).map((proj) => (
              <article
                key={proj._id || proj.slug || proj.id}
                className="group rounded-3xl overflow-hidden bg-white border border-gray-200/80 shadow-md hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
                data-reveal
              >
                <div>
                  <div className="relative aspect-[16/11] overflow-hidden bg-gray-100">
                    <img
                      src={photo(proj.image)}
                      alt={proj.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute top-3 left-3 bg-[#111C2D]/85 backdrop-blur-md px-3 py-1 rounded-full text-[11px] font-semibold text-white">
                      {proj.category}
                    </div>
                  </div>
                  <div className="p-6">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-[#F47721] block mb-1">
                      {proj.division}
                    </span>
                    <h3 className="font-['Manrope'] font-bold text-lg text-[#111C2D] mb-2 group-hover:text-[#174F9D] transition-colors">
                      {proj.title}
                    </h3>
                    <p className="font-['Inter'] text-xs sm:text-sm text-[#6D7785] leading-relaxed line-clamp-3">
                      {proj.summary}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-3 border-t border-gray-100 flex items-center justify-between font-['Inter'] text-xs text-[#6D7785]">
                  <span>{proj.location}</span>
                  <span className="font-semibold text-[#111C2D]">{proj.year}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 08: PARTNERS & CLIENTS — MONOCHROME LOGOS WITH HOVER COLOR */}
      <section className="quicktech-section py-20 bg-white border-y border-gray-200">
        <div className="quicktech-container">
          <div className="text-center max-w-xl mx-auto mb-12" data-reveal>
            <span className="quicktech-eyebrow justify-center">Corporate Relationships</span>
            <h2 className="font-['Manrope'] font-extrabold text-2xl sm:text-3xl text-[#111C2D] mt-2 mb-2">
              Trusted by Premier Industrial Groups
            </h2>
            <p className="font-['Inter'] text-xs sm:text-sm text-[#6D7785]">
              Established supply associations and sister concern partnerships across Bangladesh.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 items-center" data-reveal>
            {customers.map((client) => (
              <div
                key={client._id || client.id || client.name}
                className="group p-8 rounded-2xl bg-[#F5F4F0] border border-gray-200 flex flex-col items-center justify-center text-center transition-all duration-300 hover:border-[#174F9D] hover:shadow-lg"
              >
                <div className="h-16 w-36 flex items-center justify-center mb-4 p-2 bg-white rounded-xl shadow-xs">
                  <img
                    src={photo(client.logo)}
                    alt={client.alt || client.name}
                    className="max-h-full max-w-full object-contain filter grayscale contrast-125 opacity-70 group-hover:filter-none group-hover:opacity-100 transition-all duration-300"
                  />
                </div>
                <h4 className="font-['Manrope'] font-bold text-base text-[#111C2D] mb-1">
                  {client.name}
                </h4>
                <p className="font-['Inter'] text-xs text-[#6D7785]">
                  {client.category}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 09: FINAL BUSINESS CTA */}
      <section className="quicktech-section py-20 sm:py-24 bg-[#111C2D] relative overflow-hidden text-white">
        <div className="quicktech-container relative z-10">
          <div className="bg-gradient-to-r from-[#174F9D] to-[#111C2D] rounded-3xl p-8 sm:p-14 border border-white/15 shadow-2xl flex flex-col lg:flex-row items-center justify-between gap-10">
            <div className="max-w-xl" data-reveal>
              <span className="quicktech-eyebrow text-[#F47721] mb-2">Partner With Us</span>
              <h2 className="font-['Manrope'] font-extrabold text-2xl sm:text-4xl text-white tracking-tight mb-4 leading-tight">
                Let&apos;s Build a Stronger Business Partnership.
              </h2>
              <p className="font-['Inter'] text-sm sm:text-base text-white/80 leading-relaxed mb-6">
                Whether you need bulk construction chemicals, specialized industrial pigments, or high-torque power transmission assemblies, F&amp;M Associates provides reliable supply continuity.
              </p>
              <div className="flex flex-wrap items-center gap-6 text-xs text-white/70">
                <div className="flex items-center gap-2">
                  <PhoneCall size={16} className="text-[#F47721]" />
                  <span>{companyInfo?.phones?.[0] || "+88 01733448996"}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Mail size={16} className="text-[#F47721]" />
                  <span>{companyInfo?.email || "associatesfm3@gmail.com"}</span>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 shrink-0" data-reveal>
              <Link
                to="/contact"
                className="quicktech-btn quicktech-btn-primary"
                data-cursor="INQUIRE"
              >
                <span>Request a Quotation</span>
                <ArrowRight size={16} />
              </Link>
              <Link
                to="/products"
                className="quicktech-btn quicktech-btn-outline-white"
                data-cursor="CATALOG"
              >
                <span>Browse Products</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
