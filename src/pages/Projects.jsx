import { useState } from "react";
import { Link } from "react-router-dom";
import { MapPin, Calendar, ArrowRight, CheckCircle2 } from "lucide-react";
import PageHero from "../components/PageHero";
import { useSiteData } from "../context/SiteDataContext";

export default function Projects() {
  const { projects } = useSiteData();
  const [filterCategory, setFilterCategory] = useState("all");

  const categories = ["all", "Infrastructure", "Industrial Plant", "Engineering", "Commercial", "Healthcare & Pharma"];

  const filteredProjects = projects.filter(
    (p) => filterCategory === "all" || p.category === filterCategory
  );

  return (
    <div className="quicktech-projects-page">
      <PageHero
        eyebrow="Portfolio &amp; Track Record"
        title="Supporting Industry and Infrastructure."
        description="A verified record of specialized chemical sourcing, industrial resin supply, and heavy power transmission components delivered across Bangladesh."
        breadcrumbs={[{ name: "Projects" }]}
      />

      <section className="quicktech-section py-20 sm:py-28 bg-[#FFFFFF]">
        <div className="quicktech-container">
          {/* Category Filter Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-12 no-scrollbar">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setFilterCategory(cat)}
                className={`px-5 py-2.5 rounded-full font-['Manrope'] text-xs font-bold tracking-wide whitespace-nowrap transition-all duration-300 cursor-pointer ${
                  filterCategory === cat
                    ? "bg-[#111C2D] text-white shadow-md"
                    : "bg-[#F5F4F0] text-[#6D7785] hover:bg-gray-200"
                }`}
              >
                {cat === "all" ? "All Projects" : cat}
              </button>
            ))}
          </div>

          {/* Projects Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((proj) => (
              <article
                key={proj.id}
                className="group rounded-3xl overflow-hidden bg-white border border-gray-200 shadow-md hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="relative aspect-[16/11] overflow-hidden bg-gray-100">
                    <img
                      src={proj.image}
                      alt={proj.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute top-3 left-3 bg-[#111C2D]/85 backdrop-blur-md px-3 py-1 rounded-full text-[11px] font-semibold text-white">
                      {proj.category}
                    </div>
                  </div>

                  <div className="p-6">
                    <span className="text-[11px] font-['Manrope'] font-bold uppercase tracking-wider text-[#F47721] block mb-1">
                      {proj.division}
                    </span>
                    <h3 className="font-['Manrope'] font-bold text-lg text-[#111C2D] mb-3 group-hover:text-[#174F9D] transition-colors leading-snug">
                      {proj.title}
                    </h3>
                    <p className="font-['Inter'] text-xs sm:text-sm text-[#6D7785] leading-relaxed mb-5">
                      {proj.description}
                    </p>

                    <div className="border-t border-gray-100 pt-4 mb-4">
                      <h4 className="font-['Manrope'] text-xs font-bold text-[#111C2D] uppercase tracking-wider mb-2">
                        Supply Scope:
                      </h4>
                      <ul className="flex flex-col gap-1.5 font-['Inter'] text-xs text-[#20252D]">
                        {proj.scope.map((s, idx) => (
                          <li key={idx} className="flex items-center gap-2">
                            <CheckCircle2 size={13} className="text-[#F47721] shrink-0" />
                            <span>{s}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-3 border-t border-gray-100 flex items-center justify-between font-['Inter'] text-xs text-[#6D7785]">
                  <div className="flex items-center gap-1.5">
                    <MapPin size={14} className="text-[#F47721]" />
                    <span>{proj.location}</span>
                  </div>
                  <div className="flex items-center gap-1.5 font-semibold text-[#111C2D]">
                    <Calendar size={14} className="text-[#174F9D]" />
                    <span>{proj.year}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Project Consultation CTA */}
      <section className="quicktech-section py-16 bg-[#111C2D] text-white border-t border-white/10">
        <div className="quicktech-container flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="font-['Manrope'] font-bold text-2xl text-white mb-2">
              Have an Upcoming Project Requiring Sourced Materials?
            </h3>
            <p className="font-['Inter'] text-sm text-white/70">
              Submit your engineering specifications or bill of quantities for direct import evaluation.
            </p>
          </div>
          <Link to="/contact" className="quicktech-btn quicktech-btn-primary shrink-0">
            <span>Inquire for Project Supply</span>
            <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </div>
  );
}
