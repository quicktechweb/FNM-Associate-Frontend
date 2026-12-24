import { useState, useEffect } from "react";
import { X, ZoomIn } from "lucide-react";
import PageHero from "../components/PageHero";
import { useSiteData } from "../context/SiteDataContext";

export default function Gallery() {
  const { galleryImages } = useSiteData();
  const [selectedImage, setSelectedImage] = useState(null);
  const [filterCategory, setFilterCategory] = useState("all");

  const categories = ["all", "Construction Chemicals", "Pigments & Coatings", "Automobile Engineering", "Projects", "Logistics"];

  const filteredImages = galleryImages.filter(
    (img) => filterCategory === "all" || img.category === filterCategory
  );

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setSelectedImage(null);
    };
    if (selectedImage !== null) {
      document.addEventListener("keydown", handleKeyDown);
    }
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [selectedImage]);

  return (
    <div className="quicktech-gallery-page">
      <PageHero
        eyebrow="Visual Portfolio"
        title="Inside Our Facilities &amp; On-Site Applications."
        description="A photographic record of specialized industrial chemicals, precision engineering assemblies, central warehousing operations, and client project delivery."
        breadcrumbs={[{ name: "Gallery" }]}
      />

      <section className="quicktech-section py-20 sm:py-28 bg-[#FFFFFF]">
        <div className="quicktech-container">
          {/* Category Tabs */}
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
                {cat === "all" ? "All Visuals" : cat}
              </button>
            ))}
          </div>

          {/* Gallery Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredImages.map((item, index) => (
              <div
                key={item.id}
                onClick={() => setSelectedImage(index)}
                className="group relative rounded-3xl overflow-hidden bg-gray-100 cursor-pointer shadow-md hover:shadow-2xl transition-all duration-300 aspect-[4/3] border border-gray-200"
                data-cursor="VIEW"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-108"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#111C2D]/90 via-[#111C2D]/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                  <span className="text-[11px] font-['Manrope'] font-bold text-[#F47721] uppercase tracking-wider mb-1">
                    {item.category}
                  </span>
                  <h3 className="font-['Manrope'] font-bold text-base text-white">
                    {item.title}
                  </h3>
                  <div className="mt-3 flex items-center gap-1.5 text-xs text-white/80 font-medium">
                    <ZoomIn size={14} className="text-[#F47721]" />
                    <span>Click to expand</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {selectedImage !== null && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-[#111C2D]/95 backdrop-blur-xl flex items-center justify-center p-4 sm:p-8"
          onClick={() => setSelectedImage(null)}
        >
          <button
            type="button"
            onClick={() => setSelectedImage(null)}
            className="absolute top-6 right-6 w-12 h-12 rounded-full bg-white/10 hover:bg-[#F47721] text-white flex items-center justify-center transition-colors cursor-pointer border border-white/20"
            aria-label="Close Lightbox"
          >
            <X size={22} />
          </button>

          <div
            className="max-w-5xl w-full flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="max-h-[75vh] overflow-hidden rounded-2xl shadow-2xl mb-4 bg-black/40">
              <img
                src={filteredImages[selectedImage].image}
                alt={filteredImages[selectedImage].title}
                className="max-h-[75vh] w-auto object-contain mx-auto rounded-2xl"
              />
            </div>
            <div className="text-center text-white">
              <span className="text-xs font-bold uppercase tracking-wider text-[#F47721] block mb-1">
                {filteredImages[selectedImage].category}
              </span>
              <p className="font-['Manrope'] text-lg font-semibold">
                {filteredImages[selectedImage].title}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
