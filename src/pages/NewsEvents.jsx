import { Link } from "react-router-dom";
import { ArrowUpRight, Calendar } from "lucide-react";
import PageHero from "../components/PageHero";
import { useSiteData } from "../context/SiteDataContext";
import { photo } from "../utils/img";

export default function NewsEvents() {
  const { newsEvents } = useSiteData();
  return (
    <div className="quicktech-news-page">
      <PageHero
        eyebrow="Updates &amp; Insights"
        title="News, Technical Articles &amp; Industry Events."
        description="Stay informed on our project supplies, technical application guidelines, chemical import updates, and trade exhibitions across Bangladesh."
        breadcrumbs={[{ name: "News & Events" }]}
      />

      <section className="quicktech-section py-20 sm:py-28 bg-[#FFFFFF]">
        <div className="quicktech-container">
          <div className="max-w-2xl mb-12">
            <span className="quicktech-eyebrow">Corporate News</span>
            <h2 className="font-['Manrope'] font-extrabold text-3xl sm:text-4xl text-[#111C2D] mt-2 mb-4">
              Latest Insights &amp; Operational Updates.
            </h2>
            <p className="font-['Inter'] text-base text-[#6D7785] leading-relaxed">
              Read about our technical consultations, infrastructure supply developments, and industry participation.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {newsEvents.map((article) => (
              <article
                key={article.slug}
                className="group rounded-3xl overflow-hidden bg-white border border-gray-200 shadow-md hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
                data-reveal
              >
                <div>
                  <div className="aspect-[16/11] overflow-hidden bg-gray-100 relative">
                    <img
                      src={photo(article.image, 640, 420)}
                      alt={article.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute top-3 left-3 bg-[#111C2D]/85 backdrop-blur-md px-3 py-1 rounded-full text-[11px] font-semibold text-white">
                      {article.type}
                    </div>
                  </div>

                  <div className="p-6">
                    <div className="flex items-center gap-2 text-xs font-semibold text-[#6D7785] mb-2">
                      <Calendar size={13} className="text-[#F47721]" />
                      <time dateTime={article.dateTime}>{article.date}</time>
                    </div>

                    <h3 className="font-['Manrope'] font-bold text-lg text-[#111C2D] mb-3 group-hover:text-[#174F9D] transition-colors leading-snug">
                      {article.title}
                    </h3>
                    <p className="font-['Inter'] text-xs sm:text-sm text-[#6D7785] leading-relaxed line-clamp-3 mb-4">
                      {article.summary}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-0">
                  <Link
                    to={`/news-events/${article.slug}`}
                    className="inline-flex items-center gap-2 font-['Manrope'] text-xs font-bold text-[#111C2D] group-hover:text-[#F47721] transition-colors"
                  >
                    <span>Read Full Update</span>
                    <ArrowUpRight size={14} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
