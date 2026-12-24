import { Link, useParams, Navigate } from "react-router-dom";
import { ChevronRight } from "lucide-react";
import PageHero from "../components/PageHero";
import { useSiteData } from "../context/SiteDataContext";

export default function ProductCategory() {
  const { getCategory, getProductsByCategory } = useSiteData();
  const { categorySlug } = useParams();
  const category = getCategory(categorySlug);
  const categoryProducts = getProductsByCategory(categorySlug);

  if (!category) return <Navigate to="/products" replace />;

  return (
    <div className="quicktech-product-category">
      <PageHero
        eyebrow={category.divisionName}
        title={category.name}
        description={category.summary}
        breadcrumbs={[
          { name: "Products", link: "/products" },
          { name: category.name }
        ]}
        image={category.image}
      />

      <section className="quicktech-section py-20 sm:py-28 bg-[#FFFFFF]">
        <div className="quicktech-container">
          <div className="flex items-center justify-between mb-10 pb-4 border-b border-gray-200">
            <div>
              <h2 className="font-['Manrope'] font-bold text-2xl text-[#111C2D]">
                Products in {category.name}
              </h2>
              <p className="font-['Inter'] text-xs text-[#6D7785] mt-1">
                Showing {categoryProducts.length} certified products
              </p>
            </div>
            <Link
              to="/products"
              className="text-xs font-bold text-[#174F9D] hover:text-[#F47721] flex items-center gap-1"
            >
              <span>Back to All Products</span>
              <ChevronRight size={14} />
            </Link>
          </div>

          {categoryProducts.length === 0 ? (
            <div className="py-16 text-center">
              <p className="text-base text-[#6D7785] mb-6">
                No products are currently listed under this category. Please contact our team for availability and custom sourcing.
              </p>
              <Link to="/contact" className="quicktech-btn quicktech-btn-primary">
                Contact Sales Team
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {categoryProducts.map((prod) => (
                <div
                  key={prod.slug}
                  className="group rounded-3xl overflow-hidden bg-white border border-gray-200 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
                >
                  <div>
                    <div className="aspect-[16/11] overflow-hidden bg-gray-100 relative">
                      <img
                        src={prod.images[0]}
                        alt={prod.name}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        loading="lazy"
                      />
                      <div className="absolute top-3 left-3 bg-[#111C2D]/85 backdrop-blur-md px-3 py-1 rounded-full text-[11px] font-semibold text-white">
                        {prod.type}
                      </div>
                    </div>

                    <div className="p-6">
                      <span className="text-[11px] font-['Manrope'] font-bold uppercase tracking-wider text-[#F47721] block mb-1">
                        {prod.grade}
                      </span>
                      <h3 className="font-['Manrope'] font-bold text-lg text-[#111C2D] mb-2 group-hover:text-[#174F9D] transition-colors leading-snug">
                        {prod.name}
                      </h3>
                      <p className="font-['Inter'] text-xs sm:text-sm text-[#6D7785] leading-relaxed line-clamp-3 mb-4">
                        {prod.summary}
                      </p>
                    </div>
                  </div>

                  <div className="p-6 pt-0">
                    <Link
                      to={`/products/${category.slug}/${prod.slug}`}
                      className="w-full py-3 rounded-2xl bg-[#F5F4F0] hover:bg-[#111C2D] text-[#111C2D] hover:text-white font-['Manrope'] text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-all duration-200"
                    >
                      <span>View Specifications</span>
                      <ChevronRight size={15} />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
