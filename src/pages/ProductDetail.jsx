import { useState } from "react";
import { Link, useParams, Navigate } from "react-router-dom";
import { Mail, CheckCircle2, ArrowLeft, ShieldCheck } from "lucide-react";
import PageHero from "../components/PageHero";
import { useSiteData } from "../context/SiteDataContext";

export default function ProductDetail() {
  const { getCategory, getProduct } = useSiteData();
  const { categorySlug, productSlug } = useParams();
  const category = getCategory(categorySlug);
  const product = getProduct(productSlug);
  const [activeImage, setActiveImage] = useState(0);

  if (!category || !product || product.category !== categorySlug) {
    return <Navigate to="/products" replace />;
  }

  return (
    <div className="quicktech-product-detail">
      <PageHero
        eyebrow={category.name}
        title={product.name}
        description={product.summary}
        breadcrumbs={[
          { name: "Products", link: "/products" },
          { name: category.name, link: `/products/${category.slug}` },
          { name: product.name }
        ]}
      />

      <section className="quicktech-section py-20 sm:py-28 bg-[#FFFFFF]">
        <div className="quicktech-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Gallery Column (6 cols) */}
            <div className="lg:col-span-6">
              <div className="rounded-3xl overflow-hidden border border-gray-200 shadow-lg bg-gray-50 aspect-[4/3] relative">
                <img
                  src={product.images[activeImage]}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
                <span className="absolute top-4 left-4 bg-[#111C2D]/85 backdrop-blur-md px-3.5 py-1 rounded-full text-xs font-bold text-white tracking-wide">
                  {product.type}
                </span>
              </div>

              {/* Thumbnails */}
              {product.images.length > 1 && (
                <div className="flex items-center gap-3 mt-4">
                  {product.images.map((img, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => setActiveImage(i)}
                      className={`w-20 h-16 rounded-xl overflow-hidden border-2 transition-all cursor-pointer ${
                        activeImage === i ? "border-[#F47721] scale-105" : "border-gray-200 opacity-70"
                      }`}
                    >
                      <img src={img} alt="" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}

              {/* B2B Assurance Note */}
              <div className="mt-8 p-6 rounded-2xl bg-[#F5F4F0] border border-gray-200 flex items-start gap-3.5">
                <ShieldCheck size={24} className="text-[#F47721] shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-['Manrope'] font-bold text-sm text-[#111C2D] mb-1">
                    Authentic Manufacturer Documentation
                  </h4>
                  <p className="font-['Inter'] text-xs text-[#6D7785] leading-relaxed">
                    Certificates of Analysis (COA), Technical Data Sheets (TDS), and Material Safety Data Sheets (MSDS) are provided with every commercial consignment.
                  </p>
                </div>
              </div>
            </div>

            {/* Info Column (6 cols) */}
            <div className="lg:col-span-6">
              <span className="text-xs font-['Manrope'] font-bold uppercase tracking-wider text-[#F47721] block mb-2">
                {product.grade}
              </span>
              <h1 className="font-['Manrope'] font-extrabold text-3xl sm:text-4xl text-[#111C2D] tracking-tight mb-4 leading-tight">
                {product.name}
              </h1>
              <p className="font-['Inter'] text-base font-medium text-[#174F9D] mb-4">
                {product.summary}
              </p>
              <p className="font-['Inter'] text-sm sm:text-base text-[#6D7785] leading-relaxed mb-8">
                {product.description}
              </p>

              {/* Specifications Table */}
              <div className="mb-8">
                <h3 className="font-['Manrope'] font-bold text-lg text-[#111C2D] mb-4">
                  Technical Specifications
                </h3>
                <div className="rounded-2xl border border-gray-200 overflow-hidden divide-y divide-gray-200 bg-white">
                  {product.specs.map((s, idx) => (
                    <div key={idx} className="grid grid-cols-1 sm:grid-cols-3 p-3.5 text-xs sm:text-sm">
                      <span className="font-['Manrope'] font-bold text-[#111C2D]">{s.label}</span>
                      <span className="sm:col-span-2 font-['Inter'] text-[#6D7785]">{s.value}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Recommended Applications */}
              {product.applications && product.applications.length > 0 && (
                <div className="mb-8">
                  <h3 className="font-['Manrope'] font-bold text-lg text-[#111C2D] mb-3">
                    Target Applications
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {product.applications.map((app, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-xs sm:text-sm text-[#20252D]">
                        <CheckCircle2 size={16} className="text-[#F47721] shrink-0" />
                        <span>{app}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Procurement Note */}
              <div className="p-4 rounded-xl bg-orange-50/70 border border-orange-200 text-xs text-[#7a3410] leading-relaxed mb-8">
                <strong>Commercial Notice:</strong> This specification page is for B2B product reference only. For minimum order quantities (MOQ), wholesale pricing, and delivery schedules, please contact our commercial team.
              </div>

              {/* Inquiry Action */}
              <div className="flex flex-wrap items-center gap-4">
                <Link
                  to="/contact"
                  className="quicktech-btn quicktech-btn-primary"
                  data-cursor="INQUIRE"
                >
                  <Mail size={16} />
                  <span>Request a Quotation</span>
                </Link>
                <Link
                  to="/products"
                  className="quicktech-btn quicktech-btn-outline-navy"
                >
                  <ArrowLeft size={16} />
                  <span>Back to Products</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
