import { Link } from "react-router-dom";
import { Home } from "lucide-react";

export default function NotFound() {
  return (
    <section className="quicktech-not-found py-36 sm:py-44 bg-[#F5F4F0] min-h-[70vh] flex items-center justify-center">
      <div className="quicktech-container text-center max-w-xl">
        <span className="font-['Manrope'] font-extrabold text-7xl sm:text-8xl text-[#F47721] block mb-4">
          404
        </span>
        <h1 className="font-['Manrope'] font-extrabold text-2xl sm:text-4xl text-[#111C2D] mb-4">
          Page Not Found
        </h1>
        <p className="font-['Inter'] text-sm sm:text-base text-[#6D7785] leading-relaxed mb-8">
          The corporate page or resource you requested may have been relocated, updated, or does not exist.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4">
          <Link to="/" className="quicktech-btn quicktech-btn-primary">
            <Home size={16} />
            <span>Return to Homepage</span>
          </Link>
          <Link to="/products" className="quicktech-btn quicktech-btn-outline-navy">
            <span>Browse Products</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
