import { Link } from "react-router-dom";
import { ShieldCheck, ArrowRight } from "lucide-react";
import PageHero from "../components/PageHero";
import Team3DSlider from "../components/Team3DSlider";
import GetInTouchButton from "../components/GetInTouchButton";
import { useSiteData } from "../context/SiteDataContext";

export default function Team() {
  const { teamMembers } = useSiteData();
  return (
    <div className="quicktech-team-page">
      <PageHero
        eyebrow="Leadership &amp; Professionals"
        title="Our Dedicated Management &amp; Sourcing Team."
        description="Experienced trade specialists, specification managers, and supply chain coordinators steering F&M Associates toward international standards."
        breadcrumbs={[{ name: "Our Team" }]}
      />

      {/* SECTION 01: 3D INTERACTIVE TEAM SLIDER (Center in Colour, Drag, Scroll, Auto) */}
      <section className="quicktech-section py-20 sm:py-28 bg-[#FFFFFF] border-b border-gray-100 overflow-hidden">
        <div className="quicktech-container">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="quicktech-eyebrow justify-center">Interactive 3D Leadership Gallery</span>
            <h2 className="font-['Manrope'] font-extrabold text-3xl sm:text-4xl text-[#111C2D] mt-2 mb-3">
              Explore Our Sourcing Leadership.
            </h2>
            <p className="font-['Inter'] text-sm sm:text-base text-[#6D7785] leading-relaxed">
              Drag, scroll with trackpad/wheel, swipe, or use arrows to navigate through the executive board. Only the person in the middle is showcased in full vivid color.
            </p>
          </div>

          <Team3DSlider />
        </div>
      </section>

      {/* SECTION 02: COMPLETE DIRECTORY ROSTER GRID */}
      <section className="quicktech-section py-20 sm:py-28 bg-[#F5F4F0]">
        <div className="quicktech-container">
          <div className="max-w-2xl mb-14">
            <span className="quicktech-eyebrow">Executive Directory</span>
            <h2 className="font-['Manrope'] font-extrabold text-3xl sm:text-4xl text-[#111C2D] mt-2 mb-4">
              Experienced Minds Behind Every Supply Chain.
            </h2>
            <p className="font-['Inter'] text-base text-[#6D7785] leading-relaxed">
              Our team bridges technical understanding with commercial discipline, ensuring seamless international imports and dependable client communication.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {teamMembers.map((member) => (
              <div
                key={member.name}
                className="group rounded-3xl overflow-hidden bg-white border border-gray-200 shadow-md hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="aspect-[4/3.8] overflow-hidden bg-gray-100 relative">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute top-3 left-3 bg-[#111C2D]/85 backdrop-blur-md px-3 py-1 rounded-full text-[11px] font-semibold text-white">
                      {member.division}
                    </div>
                  </div>

                  <div className="p-6">
                    <h3 className="font-['Manrope'] font-bold text-xl text-[#111C2D] mb-1 group-hover:text-[#174F9D] transition-colors">
                      {member.name}
                    </h3>
                    <p className="font-['Inter'] text-xs font-semibold text-[#F47721] uppercase tracking-wider mb-3">
                      {member.role}
                    </p>
                    <p className="font-['Inter'] text-xs sm:text-sm text-[#6D7785] leading-relaxed">
                      {member.bio}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-3 border-t border-gray-100 flex items-center justify-between text-xs text-[#6D7785]">
                  <span className="flex items-center gap-1.5 text-[#111C2D] font-medium">
                    <ShieldCheck size={14} className="text-[#F47721]" />
                    Verified Leadership
                  </span>
                  <Link to="/contact" className="text-[#174F9D] hover:text-[#F47721] font-semibold flex items-center gap-1">
                    <span>Contact</span>
                    <ArrowRight size={12} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Professional Values Banner with Interactive Button */}
      <section className="quicktech-section py-20 bg-[#111C2D] text-white border-t border-white/10">
        <div className="quicktech-container text-center max-w-3xl mx-auto">
          <h3 className="font-['Manrope'] font-extrabold text-2xl sm:text-3xl text-white mb-4">
            Committed to Honest Commercial Standards
          </h3>
          <p className="font-['Inter'] text-sm sm:text-base text-white/75 leading-relaxed mb-8">
            We value long-term partnerships built on verified product authenticity, precise delivery timelines, and genuine customer care.
          </p>

          <GetInTouchButton to="/contact" size="lg" />
        </div>
      </section>
    </div>
  );
}
