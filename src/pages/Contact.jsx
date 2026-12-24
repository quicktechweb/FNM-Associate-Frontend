import { useState } from "react";
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2 } from "lucide-react";
import PageHero from "../components/PageHero";
import { useSiteData } from "../context/SiteDataContext";
import { publicApi } from "../api/client";

export default function Contact() {
  const { companyInfo } = useSiteData();
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    division: "Construction Chemicals",
    message: ""
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    setSubmitting(true);
    setSubmitError("");
    try {
      await publicApi.submitInquiry(formData);
      setIsSubmitted(true);
    } catch (err) {
      setSubmitError(err.message || "Failed to send inquiry. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="quicktech-contact-page">
      <PageHero
        eyebrow="Commercial Contact"
        title="Direct B2B Inquiries &amp; Consultations."
        description="Connect directly with our commercial desk in Dhaka for product availability, consignment pricing, specification assistance, and supplier coordination."
        breadcrumbs={[{ name: "Contact Us" }]}
      />

      <section className="quicktech-section py-20 sm:py-28 bg-[#FFFFFF]">
        <div className="quicktech-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left Column: Corporate Information & Office Details (5 cols) */}
            <div className="lg:col-span-5" data-reveal>
              <div className="mb-8">
                <span className="quicktech-eyebrow mb-2">Corporate Office</span>
                <h2 className="font-['Manrope'] font-extrabold text-2xl sm:text-3xl text-[#111C2D] mb-4">
                  Visit or Call Our Team in Dhaka.
                </h2>
                <p className="font-['Inter'] text-sm sm:text-base text-[#6D7785] leading-relaxed">
                  Our central office handles all administrative affairs, import documentation, L/C processing, and client meetings.
                </p>
              </div>

              <div className="flex flex-col gap-5 mb-8">
                {/* Address Card */}
                <div className="p-6 rounded-2xl bg-[#F5F4F0] border border-gray-200">
                  <div className="flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-white text-[#F47721] flex items-center justify-center shrink-0 shadow-xs border border-gray-100">
                      <MapPin size={20} />
                    </div>
                    <div>
                      <h4 className="font-['Manrope'] font-bold text-sm text-[#111C2D] mb-1">
                        Corporate Headquarters
                      </h4>
                      <p className="font-['Inter'] text-xs sm:text-sm text-[#20252D] leading-relaxed">
                        {companyInfo.address}
                      </p>
                      <p className="font-['Inter'] text-xs text-[#F47721] font-semibold mt-1">
                        {companyInfo.room}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Direct Telephones */}
                <div className="p-6 rounded-2xl bg-[#F5F4F0] border border-gray-200">
                  <div className="flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-white text-[#174F9D] flex items-center justify-center shrink-0 shadow-xs border border-gray-100">
                      <Phone size={20} />
                    </div>
                    <div>
                      <h4 className="font-['Manrope'] font-bold text-sm text-[#111C2D] mb-1">
                        Direct Lines
                      </h4>
                      <div className="flex flex-col gap-1 font-['Inter'] text-xs sm:text-sm text-[#20252D]">
                        {companyInfo.phones.map((phone) => (
                          <a
                            key={phone}
                            href={`tel:${phone.replace(/[^\d+]/g, "")}`}
                            className="hover:text-[#F47721] transition-colors"
                          >
                            {phone}
                          </a>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Email Address */}
                <div className="p-6 rounded-2xl bg-[#F5F4F0] border border-gray-200">
                  <div className="flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-white text-[#E63C42] flex items-center justify-center shrink-0 shadow-xs border border-gray-100">
                      <Mail size={20} />
                    </div>
                    <div>
                      <h4 className="font-['Manrope'] font-bold text-sm text-[#111C2D] mb-1">
                        Official Email
                      </h4>
                      <a
                        href={`mailto:${companyInfo.email}`}
                        className="font-['Inter'] text-xs sm:text-sm text-[#20252D] hover:text-[#F47721] transition-colors break-all"
                      >
                        {companyInfo.email}
                      </a>
                    </div>
                  </div>
                </div>

                {/* Business Hours */}
                <div className="p-6 rounded-2xl bg-[#F5F4F0] border border-gray-200">
                  <div className="flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-white text-[#6D7785] flex items-center justify-center shrink-0 shadow-xs border border-gray-100">
                      <Clock size={20} />
                    </div>
                    <div>
                      <h4 className="font-['Manrope'] font-bold text-sm text-[#111C2D] mb-1">
                        Operating Schedule
                      </h4>
                      <p className="font-['Inter'] text-xs sm:text-sm text-[#20252D]">
                        Sunday – Thursday: 9:00 AM – 6:00 PM
                      </p>
                      <p className="font-['Inter'] text-xs text-[#6D7785] mt-0.5">
                        Friday &amp; Saturday: Closed
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Inquiry Form (7 cols) */}
            <div className="lg:col-span-7" data-reveal>
              <div className="p-8 sm:p-12 rounded-3xl bg-white border border-gray-200 shadow-xl">
                <span className="quicktech-eyebrow mb-2">Electronic Inquiry</span>
                <h3 className="font-['Manrope'] font-extrabold text-2xl text-[#111C2D] mb-2">
                  Request a Quotation or Consultation.
                </h3>
                <p className="font-['Inter'] text-xs sm:text-sm text-[#6D7785] leading-relaxed mb-8">
                  Complete the inquiry form below. Our commercial sales representatives review all inquiries within 24 business hours.
                </p>

                {isSubmitted ? (
                  <div className="p-8 rounded-2xl bg-green-50 border border-green-200 text-center">
                    <CheckCircle2 size={48} className="text-green-600 mx-auto mb-4" />
                    <h4 className="font-['Manrope'] font-bold text-xl text-[#111C2D] mb-2">
                      Inquiry Received Successfully
                    </h4>
                    <p className="font-['Inter'] text-sm text-[#6D7785] leading-relaxed mb-6">
                      Thank you, <strong>{formData.name}</strong>. Your message regarding <em>{formData.division}</em> has been registered with our Dhaka desk. We will reach you via {formData.email || formData.phone}.
                    </p>
                    <button
                      type="button"
                      onClick={() => setIsSubmitted(false)}
                      className="quicktech-btn quicktech-btn-primary"
                    >
                      Send Another Inquiry
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label className="font-['Manrope'] font-bold text-xs text-[#111C2D] uppercase tracking-wider block mb-2">
                          Your Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          placeholder="e.g. S. M. Faruq"
                          className="w-full px-4 py-3 rounded-xl border border-gray-300 text-sm font-['Inter'] text-[#20252D] focus:outline-[#174F9D] bg-[#F5F4F0]/50"
                        />
                      </div>

                      <div>
                        <label className="font-['Manrope'] font-bold text-xs text-[#111C2D] uppercase tracking-wider block mb-2">
                          Company / Organization
                        </label>
                        <input
                          type="text"
                          value={formData.company}
                          onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                          placeholder="e.g. Acme Infra Ltd."
                          className="w-full px-4 py-3 rounded-xl border border-gray-300 text-sm font-['Inter'] text-[#20252D] focus:outline-[#174F9D] bg-[#F5F4F0]/50"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label className="font-['Manrope'] font-bold text-xs text-[#111C2D] uppercase tracking-wider block mb-2">
                          Email Address *
                        </label>
                        <input
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          placeholder="name@company.com"
                          className="w-full px-4 py-3 rounded-xl border border-gray-300 text-sm font-['Inter'] text-[#20252D] focus:outline-[#174F9D] bg-[#F5F4F0]/50"
                        />
                      </div>

                      <div>
                        <label className="font-['Manrope'] font-bold text-xs text-[#111C2D] uppercase tracking-wider block mb-2">
                          Telephone / Mobile *
                        </label>
                        <input
                          type="tel"
                          required
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          placeholder="+880 1700 000000"
                          className="w-full px-4 py-3 rounded-xl border border-gray-300 text-sm font-['Inter'] text-[#20252D] focus:outline-[#174F9D] bg-[#F5F4F0]/50"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="font-['Manrope'] font-bold text-xs text-[#111C2D] uppercase tracking-wider block mb-2">
                        Area of Interest / Division
                      </label>
                      <select
                        value={formData.division}
                        onChange={(e) => setFormData({ ...formData, division: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border border-gray-300 text-sm font-['Inter'] text-[#20252D] focus:outline-[#174F9D] bg-[#F5F4F0]/50 cursor-pointer"
                      >
                        <option value="Construction Chemicals">01. Construction Chemicals (Admixtures, Grouts, Waterproofing)</option>
                        <option value="Pigments & Coatings">02. Pigments &amp; Coatings (Iron Oxides, Surface Finishes)</option>
                        <option value="Automobile Engineering">03. Automobile Engineering (Gearboxes, Motors, Bearings)</option>
                        <option value="Custom Sourcing / Other">04. Custom Sourcing / Framework Inquiries</option>
                      </select>
                    </div>

                    <div>
                      <label className="font-['Manrope'] font-bold text-xs text-[#111C2D] uppercase tracking-wider block mb-2">
                        Message &amp; Requirements *
                      </label>
                      <textarea
                        required
                        rows={4}
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        placeholder="Please describe your required product specifications, estimated quantity, project location, or questions..."
                        className="w-full px-4 py-3 rounded-xl border border-gray-300 text-sm font-['Inter'] text-[#20252D] focus:outline-[#174F9D] bg-[#F5F4F0]/50"
                      />
                    </div>

                    <div className="pt-2">
                      <button
                        type="submit"
                        className="quicktech-btn quicktech-btn-primary w-full sm:w-auto"
                        data-cursor="SUBMIT"
                      >
                        <Send size={16} />
                        <span>Submit Business Inquiry</span>
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="w-full h-96 border-t border-gray-200 bg-gray-100 relative">
        <iframe
          title="F&M Associates Head Office Map"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3652.8015355621783!2d90.41755947437429!3d23.718780339991294!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3755b9355c796d0f%3A0xc0d81853116e05eb!2sParamount%20Concord!5e0!3m2!1sen!2sbd!4v1789307988301!5m2!1sen!2sbd"
          className="w-full h-full border-0"
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
        />
      </section>
    </div>
  );
}
