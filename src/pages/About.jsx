import { Link } from "react-router-dom";
import { Target, Eye, ArrowRight, CheckCircle2 } from "lucide-react";
import PageHero from "../components/PageHero";
import { useSiteData } from "../context/SiteDataContext";
import logo from "../assets/logo.png";
import { photo } from "../utils/img";

export default function About() {
  const { achievements, branding, companyInfo, aboutPage } = useSiteData();
  const logoSrc = branding?.frontendLogo ? photo(branding.frontendLogo) : logo;
  return (
    <div className="quicktech-about-page">
      <PageHero
        eyebrow="Corporate Profile"
        title="Connecting International Standards with Bangladesh Industries."
        description="F&M Associates is a specialized importer and distributor of Construction Chemicals, Pigments & Coatings, and Automobile Engineering solutions."
        breadcrumbs={[{ name: "About Us" }]}
      />

      {/* Section 1: Editorial Introduction */}
      <section className="quicktech-section py-20 sm:py-28 bg-[#FFFFFF]">
        <div className="quicktech-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Logo Presentation Frame (5 cols) */}
            <div className="lg:col-span-5" data-reveal>
              <div className="p-10 rounded-3xl bg-[#F5F4F0] border border-gray-200 flex flex-col items-center justify-center text-center shadow-lg relative">
                <div className="quicktech-logo-3d-wrapper mb-6">
                  <div className="quicktech-logo-3d quicktech-logo-sheen-wrap">
                    <img
                      src={logoSrc}
                      alt="F&M Associates"
                      className="max-h-32 w-auto object-contain filter drop-shadow-sm"
                    />
                  </div>
                </div>
                <h3 className="font-['Manrope'] font-extrabold text-xl text-[#111C2D] mb-1">
                  {companyInfo?.name || "F&M ASSOCIATES"}
                </h3>
                <p className="font-['Inter'] text-xs font-semibold text-[#F47721] uppercase tracking-wider mb-4">
                  {companyInfo?.businessCategory || "Importer & Supplier of Industrial Solutions"}
                </p>
                <div className="w-12 h-1 bg-[#174F9D] rounded-full mb-4" />
                <p className="font-['Inter'] text-xs text-[#6D7785] leading-relaxed max-w-xs">
                  {companyInfo?.address || "Paramount Concord Tower, 9, Shahid Nazrul Islam Sarak, Hatkhola, Tikatoli, Dhaka, Bangladesh."}
                </p>
              </div>
            </div>

            {/* Narrative Column (7 cols) */}
            <div className="lg:col-span-7" data-reveal>
              <span className="quicktech-eyebrow mb-2">Our Company</span>
              <h2 className="font-['Manrope'] font-extrabold text-3xl sm:text-4xl text-[#111C2D] tracking-tight mb-6 leading-tight">
                {aboutPage?.headline || "Founded on Sourcing Integrity & Supply Reliability."}
              </h2>
              <p className="font-['Inter'] text-base sm:text-lg text-[#20252D] font-medium leading-relaxed mb-4">
                {companyInfo?.aboutShort}
              </p>
              <div
                className="font-['Inter'] text-base text-[#6D7785] leading-relaxed mb-6 [&_p]:mb-3 [&_ul]:list-disc [&_ul]:pl-5"
                dangerouslySetInnerHTML={{ __html: companyInfo?.aboutFull || "" }}
              />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                {(aboutPage?.highlights || []).map((item, idx) => (
                  <div key={idx} className="flex items-center gap-2.5 text-sm font-semibold text-[#111C2D]">
                    <CheckCircle2 size={18} className="text-[#F47721] shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Vision & Mission */}
      <section className="quicktech-section py-20 bg-[#F5F4F0] border-y border-gray-200">
        <div className="quicktech-container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Vision */}
            <div className="p-8 sm:p-10 rounded-3xl bg-white border border-gray-200 shadow-sm" data-reveal>
              <div className="w-12 h-12 rounded-2xl bg-[#174F9D]/10 text-[#174F9D] flex items-center justify-center mb-6">
                <Eye size={26} />
              </div>
              <h3 className="font-['Manrope'] font-bold text-2xl text-[#111C2D] mb-3">
                Our Vision
              </h3>
              <div
                className="font-['Inter'] text-sm sm:text-base text-[#6D7785] leading-relaxed [&_p]:mb-2 [&_ul]:list-disc [&_ul]:pl-5 [&_ol]:list-decimal [&_ol]:pl-5"
                dangerouslySetInnerHTML={{ __html: aboutPage?.vision || "" }}
              />
            </div>

            {/* Mission */}
            <div className="p-8 sm:p-10 rounded-3xl bg-white border border-gray-200 shadow-sm" data-reveal>
              <div className="w-12 h-12 rounded-2xl bg-[#F47721]/10 text-[#F47721] flex items-center justify-center mb-6">
                <Target size={26} />
              </div>
              <h3 className="font-['Manrope'] font-bold text-2xl text-[#111C2D] mb-3">
                Our Mission
              </h3>
              <div
                className="font-['Inter'] text-sm sm:text-base text-[#6D7785] leading-relaxed [&_p]:mb-2 [&_ul]:list-disc [&_ul]:pl-5 [&_ol]:list-decimal [&_ol]:pl-5"
                dangerouslySetInnerHTML={{ __html: aboutPage?.mission || "" }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Company Milestones Timeline */}
      <section className="quicktech-section py-20 sm:py-28 bg-[#FFFFFF]">
        <div className="quicktech-container">
          <div className="max-w-2xl mb-16" data-reveal>
            <span className="quicktech-eyebrow">Milestones</span>
            <h2 className="font-['Manrope'] font-extrabold text-3xl sm:text-4xl text-[#111C2D] mt-2 mb-4">
              Our Journey of Growth &amp; Industrial Partnership.
            </h2>
            <p className="font-['Inter'] text-base text-[#6D7785] leading-relaxed">
              From our founding in Dhaka to nationwide supply agreements with premier engineering consortiums.
            </p>
          </div>

          <div className="relative border-l-2 border-[#E5E7EB] ml-4 sm:ml-8 pl-6 sm:pl-10 flex flex-col gap-12">
            {achievements.map((item) => (
              <div key={item.year} className="relative group" data-reveal>
                {/* Timeline Node */}
                <div className="absolute -left-[31px] sm:-left-[47px] top-1.5 w-4 h-4 rounded-full bg-[#111C2D] border-4 border-white shadow-md group-hover:bg-[#F47721] transition-colors" />

                <span className="font-['Manrope'] font-extrabold text-xl text-[#F47721] block mb-1">
                  {item.year}
                </span>
                <h3 className="font-['Manrope'] font-bold text-lg text-[#111C2D] mb-2">
                  {item.title}
                </h3>
                <p className="font-['Inter'] text-sm text-[#6D7785] leading-relaxed max-w-2xl">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 4: Leadership Preview CTA */}
      <section className="quicktech-section py-16 bg-[#111C2D] text-white">
        <div className="quicktech-container flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="font-['Manrope'] font-bold text-2xl text-white mb-2">
              Meet Our Management &amp; Sourcing Team
            </h3>
            <p className="font-['Inter'] text-sm text-white/70">
              Discover the trade directors, chemical specification leads, and logistics managers steering F&amp;M Associates.
            </p>
          </div>
          <Link to="/team" className="quicktech-btn quicktech-btn-primary shrink-0">
            <span>View Team Profiles</span>
            <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </div>
  );
}
