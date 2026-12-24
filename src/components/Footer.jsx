import { Link } from "react-router-dom";
import { MapPin, Phone, Mail, Clock, ArrowUpRight, ShieldCheck } from "lucide-react";
import logo from "../assets/logo.png";
import { useSiteData } from "../context/SiteDataContext";
import { photo } from "../utils/img";

export default function Footer() {
  const { companyInfo, branding } = useSiteData();
  const logoSrc = branding?.frontendLogo ? photo(branding.frontendLogo) : logo;
  return (
    <footer className="quicktech-footer bg-[#111C2D] text-white pt-16 sm:pt-20 pb-8 border-t border-white/10">
      <div className="quicktech-container">
        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12 pb-16 border-b border-white/10">
          {/* Col 1: Brand & Overview (4 cols) */}
          <div className="lg:col-span-4">
            <Link
              to="/"
              className="inline-block mb-6 group bg-white px-4 py-3 sm:px-5 sm:py-3.5 rounded-2xl shadow-lg border border-white/30 transition-all duration-300 hover:scale-105"
            >
              <img
                src={logoSrc}
                alt={companyInfo?.name || "F&M Associates"}
                className="h-12 sm:h-14 lg:h-16 w-auto object-contain"
              />
            </Link>
            <h3 className="font-['Manrope'] font-bold text-lg text-white mb-3">
              F&amp;M ASSOCIATES
            </h3>
            <p className="font-['Inter'] text-sm text-[#F5F4F0]/75 leading-relaxed mb-6 max-w-sm">
              Importer &amp; supplier of specialized industrial, construction, and engineering solutions. Building connections across global manufacturers and local industries.
            </p>
            <div className="flex items-center gap-2 text-xs font-['Manrope'] font-semibold text-[#F47721] bg-white/5 py-2 px-3 rounded-lg border border-white/10 max-w-fit">
              <ShieldCheck size={16} />
              <span>Verified B2B Industrial Partner</span>
            </div>
          </div>

          {/* Col 2: Business Divisions (3 cols) */}
          <div className="lg:col-span-3">
            <h4 className="font-['Manrope'] font-bold text-sm uppercase tracking-wider text-white mb-5 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#F47721]" />
              Business Divisions
            </h4>
            <ul className="flex flex-col gap-3 font-['Inter'] text-sm text-[#F5F4F0]/70">
              <li>
                <Link
                  to="/divisions/construction-chemicals"
                  className="hover:text-[#F47721] transition-colors flex items-center justify-between group"
                >
                  <span>Construction Chemicals</span>
                  <ArrowUpRight size={14} className="opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                </Link>
              </li>
              <li>
                <Link
                  to="/divisions/pigments-coatings"
                  className="hover:text-[#F47721] transition-colors flex items-center justify-between group"
                >
                  <span>Pigments &amp; Coatings</span>
                  <ArrowUpRight size={14} className="opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                </Link>
              </li>
              <li>
                <Link
                  to="/divisions/automobile-engineering"
                  className="hover:text-[#F47721] transition-colors flex items-center justify-between group"
                >
                  <span>Automobile Engineering</span>
                  <ArrowUpRight size={14} className="opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                </Link>
              </li>
              <li>
                <Link
                  to="/products"
                  className="hover:text-[#F47721] transition-colors flex items-center justify-between group"
                >
                  <span>All Products Catalog</span>
                  <ArrowUpRight size={14} className="opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                </Link>
              </li>
              <li>
                <Link
                  to="/projects"
                  className="hover:text-[#F47721] transition-colors flex items-center justify-between group"
                >
                  <span>Featured Projects</span>
                  <ArrowUpRight size={14} className="opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Quick Navigation (2 cols) */}
          <div className="lg:col-span-2">
            <h4 className="font-['Manrope'] font-bold text-sm uppercase tracking-wider text-white mb-5 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#174F9D]" />
              Navigation
            </h4>
            <ul className="flex flex-col gap-2.5 font-['Inter'] text-sm text-[#F5F4F0]/70">
              <li>
                <Link to="/about" className="hover:text-[#F47721] transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-[#F47721] transition-colors">
                  Our Services
                </Link>
              </li>
              <li>
                <Link to="/team" className="hover:text-[#F47721] transition-colors">
                  Our Team
                </Link>
              </li>
              <li>
                <Link to="/partners" className="hover:text-[#F47721] transition-colors">
                  Partners &amp; Clients
                </Link>
              </li>
              <li>
                <Link to="/gallery" className="hover:text-[#F47721] transition-colors">
                  Gallery
                </Link>
              </li>
              <li>
                <Link to="/news-events" className="hover:text-[#F47721] transition-colors">
                  News &amp; Blog
                </Link>
              </li>
              <li>
                <Link to="/sister-concerns" className="hover:text-[#F47721] transition-colors">
                  Sister Concerns
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#F47721] transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Corporate Office & Contact (3 cols) */}
          <div className="lg:col-span-3">
            <h4 className="font-['Manrope'] font-bold text-sm uppercase tracking-wider text-white mb-5 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#E63C42]" />
              Corporate Office
            </h4>
            <ul className="flex flex-col gap-3.5 font-['Inter'] text-sm text-[#F5F4F0]/80">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-[#F47721] shrink-0 mt-0.5" />
                <span>
                  {companyInfo.address} <br />
                  <span className="text-xs text-[#F5F4F0]/60">{companyInfo.room}</span>
                </span>
              </li>
              {companyInfo.phones.map((phone) => (
                <li key={phone} className="flex items-center gap-3">
                  <Phone size={16} className="text-[#F47721] shrink-0" />
                  <a
                    href={`tel:${phone.replace(/[^\d+]/g, "")}`}
                    className="hover:text-[#F47721] transition-colors"
                  >
                    {phone}
                  </a>
                </li>
              ))}
              <li className="flex items-center gap-3">
                <Mail size={16} className="text-[#F47721] shrink-0" />
                <a
                  href={`mailto:${companyInfo.email}`}
                  className="hover:text-[#F47721] transition-colors break-all"
                >
                  {companyInfo.email}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Clock size={16} className="text-[#F47721] shrink-0" />
                <span className="text-xs text-[#F5F4F0]/70">{companyInfo.businessHours}</span>
              </li>
            </ul>

            {/* Map Preview */}
            <div className="mt-5 rounded-xl overflow-hidden border border-white/15 h-28">
              <iframe
                title="F&M Associates Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3652.8015355621783!2d90.41755947437429!3d23.718780339991294!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3755b9355c796d0f%3A0xc0d81853116e05eb!2sParamount%20Concord!5e0!3m2!1sen!2sbd!4v1789307988301!5m2!1sen!2sbd"
                className="w-full h-full border-0 filter grayscale contrast-125"
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
              />
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 font-['Inter'] text-xs text-[#F5F4F0]/60">
          <p>
            &copy; {new Date().getFullYear()} F&amp;M Associates. All rights reserved.
          </p>
          <p className="flex items-center gap-1.5">
            <span>Corporate Redesign &amp; Development by</span>
            <a
              href="https://www.quicktech-ltd.com/"
              target="_blank"
              rel="noreferrer"
              className="text-white hover:text-[#F47721] font-semibold transition-colors underline"
            >
              Quicktech IT
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
