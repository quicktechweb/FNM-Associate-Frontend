import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Calendar, X, ArrowRight } from "lucide-react";
import PageHero from "../components/PageHero";
import { useSiteData } from "../context/SiteDataContext";
import { photo } from "../utils/img";

export default function NewsEventDetail() {
  const { newsEvents } = useSiteData();
  const { slug } = useParams();
  const article = newsEvents.find((item) => item.slug === slug);
  const [selectedGalleryImg, setSelectedGalleryImg] = useState(null);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setSelectedGalleryImg(null);
    };
    if (selectedGalleryImg !== null) {
      document.addEventListener("keydown", handleKeyDown);
    }
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [selectedGalleryImg]);

  if (!article) {
    return (
      <div className="py-24 text-center">
        <h2 className="text-2xl font-bold mb-4">Article Not Found</h2>
        <Link to="/news-events" className="quicktech-btn quicktech-btn-primary">
          Back to News &amp; Events
        </Link>
      </div>
    );
  }

  return (
    <div className="quicktech-news-detail">
      <PageHero
        eyebrow={article.type}
        title={article.title}
        description={article.summary}
        breadcrumbs={[
          { name: "News & Events", link: "/news-events" },
          { name: article.title }
        ]}
      />

      <section className="quicktech-section py-20 sm:py-28 bg-[#FFFFFF]">
        <div className="quicktech-container max-w-4xl">
          <div className="flex items-center justify-between gap-4 mb-8 pb-4 border-b border-gray-200">
            <Link
              to="/news-events"
              className="inline-flex items-center gap-2 font-['Manrope'] text-xs font-bold text-[#111C2D] hover:text-[#F47721] transition-colors"
            >
              <ArrowLeft size={16} />
              <span>Back to All Articles</span>
            </Link>
            <div className="flex items-center gap-2 text-xs font-semibold text-[#6D7785]">
              <Calendar size={14} className="text-[#F47721]" />
              <time dateTime={article.dateTime}>{article.date}</time>
            </div>
          </div>

          {/* Main Article Banner */}
          <div className="rounded-3xl overflow-hidden aspect-[16/9] mb-10 shadow-lg border border-gray-100">
            <img
              src={photo(article.image, 1000, 600)}
              alt={article.title}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Article Prose */}
          <div className="font-['Inter'] text-base text-[#20252D] leading-relaxed flex flex-col gap-6 mb-16">
            <p className="text-lg font-medium text-[#111C2D] leading-relaxed">
              {article.summary}
            </p>
            <p className="text-[#6D7785]">
              {article.description}
            </p>
          </div>

          {/* Gallery If Available */}
          {article.gallery && article.gallery.length > 0 && (
            <div className="mb-16">
              <h3 className="font-['Manrope'] font-bold text-2xl text-[#111C2D] mb-6">
                Event &amp; Project Visuals
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {article.gallery.map((item, idx) => (
                  <div
                    key={idx}
                    onClick={() => setSelectedGalleryImg(idx)}
                    className="group relative rounded-2xl overflow-hidden aspect-[4/3] bg-gray-100 cursor-pointer shadow-sm hover:shadow-lg transition-all"
                  >
                    <img
                      src={photo(item.image, 700, 500)}
                      alt={item.caption}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-4 text-xs font-medium text-white">
                      {item.caption}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Consultation CTA */}
          <div className="p-8 rounded-3xl bg-[#F5F4F0] border border-gray-200 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div>
              <h4 className="font-['Manrope'] font-bold text-xl text-[#111C2D] mb-1">
                Have Inquiries Related to This Update?
              </h4>
              <p className="font-['Inter'] text-xs text-[#6D7785]">
                Speak directly with our technical and commercial liaisons in Dhaka.
              </p>
            </div>
            <Link to="/contact" className="quicktech-btn quicktech-btn-primary shrink-0">
              <span>Contact Us</span>
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {selectedGalleryImg !== null && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-[#111C2D]/95 backdrop-blur-xl flex items-center justify-center p-4 sm:p-8"
          onClick={() => setSelectedGalleryImg(null)}
        >
          <button
            type="button"
            onClick={() => setSelectedGalleryImg(null)}
            className="absolute top-6 right-6 w-12 h-12 rounded-full bg-white/10 hover:bg-[#F47721] text-white flex items-center justify-center transition-colors cursor-pointer border border-white/20"
            aria-label="Close"
          >
            <X size={22} />
          </button>
          <div
            className="max-w-4xl w-full"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={photo(article.gallery[selectedGalleryImg].image, 1200, 800)}
              alt=""
              className="max-h-[75vh] w-auto mx-auto rounded-2xl shadow-2xl"
            />
            <p className="text-center text-white mt-4 font-['Manrope'] text-sm">
              {article.gallery[selectedGalleryImg].caption}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
