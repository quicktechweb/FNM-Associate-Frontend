import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { publicApi } from "../api/client";
import { photo } from "../utils/img";
import {
  companyInfo as fallbackCompanyInfo,
  commitments as fallbackCommitments,
  processStages as fallbackProcessStages,
  teamMembers as fallbackTeamMembers,
  achievements as fallbackAchievements,
  galleryImages as fallbackGalleryImages,
} from "../data/company";
import { contactDetails as fallbackContactDetails } from "../data/contact";
import { customers as fallbackCustomers } from "../data/customers";
import { sisterConcerns as fallbackSisterConcerns } from "../data/sisterConcerns";
import { newsEvents as fallbackNewsEvents } from "../data/newsEvents";
import { categories as fallbackCategories, products as fallbackProducts } from "../data/products";
import { projects as fallbackProjects } from "../data/projects";
import { services as fallbackServices } from "../data/services";

const defaultHeroSlides = [
  {
    id: 1,
    image: "/assets/hero/hero-construction-chemicals.png",
    fallback: "/Asset/hero/Construction Chemicals at Work.png",
    number: "01",
    divisionTitle: "Construction Chemicals",
    divisionSubtitle: "Admixtures, Grouts & Waterproofing",
    eyebrow: "CONSTRUCTION CHEMICALS",
    headline: "Building Connections. Delivering Quality.",
    description: "Reliable construction chemical sourcing and supply solutions supporting modern infrastructure and commercial requirements across Bangladesh.",
    primaryCtaText: "Explore Construction Chemicals",
    primaryCtaLink: "/divisions/construction-chemicals",
    secondaryCtaText: "Contact Our Team",
    secondaryCtaLink: "/contact",
    stats: "120+ Infrastructure Projects"
  },
  {
    id: 2,
    image: "/assets/hero/hero-pigments-coatings.png",
    fallback: "/Asset/hero/Vibrant Paints and Pigments Studio Banner.png",
    number: "02",
    divisionTitle: "Pigments & Coatings",
    divisionSubtitle: "Industrial Oxides & Surface Finishes",
    eyebrow: "PIGMENTS & COATINGS",
    headline: "Color. Quality. Industrial Possibilities.",
    description: "Connecting manufacturing plants with certified synthetic iron oxides, masterbatches, and anticorrosive protective coating systems.",
    primaryCtaText: "Explore Pigments & Coatings",
    primaryCtaLink: "/divisions/pigments-coatings",
    secondaryCtaText: "Contact Our Team",
    secondaryCtaLink: "/contact",
    stats: "ASTM & ISO Certified"
  },
  {
    id: 3,
    image: "/assets/hero/hero-automobile-engineering.png",
    fallback: "/Asset/hero/Automotive Engineering in Blue and Steel.png",
    number: "03",
    divisionTitle: "Automobile Engineering",
    divisionSubtitle: "Gearboxes, Motors & Bearings",
    eyebrow: "AUTOMOBILE ENGINEERING",
    headline: "Engineering Solutions for Industry.",
    description: "Dependable sourcing and supply solutions for heavy-duty industrial helical gearboxes, premium efficiency motors, and precision roller bearings.",
    primaryCtaText: "Explore Engineering",
    primaryCtaLink: "/divisions/automobile-engineering",
    secondaryCtaText: "Contact Our Team",
    secondaryCtaLink: "/contact",
    stats: "High-Torque Drives"
  }
];

const SiteDataContext = createContext(null);

export function SiteDataProvider({ children }) {
  const [data, setData] = useState({
    branding: {
      siteTitle: "F&M Associates | Industrial, Construction & Engineering Solutions",
      adminTitle: "F&M ASSOCIATES",
      frontendLogo: "",
      adminLogo: "",
      favicon: "",
    },
    companyInfo: fallbackCompanyInfo,
    contactDetails: fallbackContactDetails,
    commitments: fallbackCommitments,
    processStages: fallbackProcessStages,
    achievements: fallbackAchievements,
    aboutPage: {
      headline: "Founded on Sourcing Integrity & Supply Reliability.",
      highlights: [
        "DGDP & PWD Enlisted Supplier",
        "ASTM & EN Compliance Testing",
        "Strategic Dhaka Warehousing",
        "Dedicated B2B Framework Contracts",
      ],
      vision:
        "To be Bangladesh's most dependable and reputable B2B import partner for specialized construction chemicals, surface coatings, and mechanical power transmission assemblies—setting benchmarks for product authenticity, prompt delivery, and commercial transparency.",
      mission:
        "To deliver sustainable value to our industrial clients by connecting them with leading global producers, ensuring rigorous batch verification, maintaining uninterrupted supply chains, and fostering ethical, long-term commercial relationships.",
    },
    heroSlides: defaultHeroSlides,
    categories: fallbackCategories,
    products: fallbackProducts,
    projects: fallbackProjects,
    services: fallbackServices,
    newsEvents: fallbackNewsEvents,
    teamMembers: fallbackTeamMembers,
    partners: fallbackCustomers,
    sisterConcerns: fallbackSisterConcerns,
    galleryImages: fallbackGalleryImages,
  });
  const [loading, setLoading] = useState(true);

  const refresh = useCallback(async () => {
    try {
      const res = await publicApi.getBootstrap();
      setData((prev) => ({
        branding: res.branding || prev.branding,
        companyInfo: res.companyInfo || prev.companyInfo,
        contactDetails: res.contactDetails || prev.contactDetails,
        commitments: res.commitments?.length ? res.commitments : prev.commitments,
        processStages: res.processStages?.length ? res.processStages : prev.processStages,
        achievements: res.achievements?.length ? res.achievements : prev.achievements,
        aboutPage: res.aboutPage || prev.aboutPage,
        heroSlides: res.heroSlides?.length ? res.heroSlides : prev.heroSlides,
        categories: res.categories || prev.categories,
        products: res.products || prev.products,
        projects: res.projects || prev.projects,
        services: res.services || prev.services,
        newsEvents: res.newsEvents || prev.newsEvents,
        teamMembers: res.teamMembers || prev.teamMembers,
        partners: res.partners || prev.partners,
        sisterConcerns: res.sisterConcerns || prev.sisterConcerns,
        galleryImages: res.galleryImages || prev.galleryImages,
      }));
    } catch (err) {
      console.warn("Using fallback site data:", err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  useEffect(() => {
    if (data.branding?.siteTitle) {
      document.title = data.branding.siteTitle;
    }
    if (data.branding?.favicon) {
      let link = document.querySelector("link[rel~='icon']");
      if (!link) {
        link = document.createElement("link");
        link.rel = "icon";
        document.head.appendChild(link);
      }
      link.href = photo(data.branding.favicon);
    }
  }, [data.branding?.siteTitle, data.branding?.favicon]);

  const getProduct = useCallback(
    (slug) => data.products.find((p) => p.slug === slug),
    [data.products]
  );
  const getCategory = useCallback(
    (slug) => data.categories.find((c) => c.slug === slug),
    [data.categories]
  );
  const getProductsByCategory = useCallback(
    (slug) => data.products.filter((p) => p.category === slug),
    [data.products]
  );
  const getProductsByDivision = useCallback(
    (division) => data.products.filter((p) => p.division === division),
    [data.products]
  );
  const getProject = useCallback(
    (slug) => data.projects.find((p) => p.slug === slug),
    [data.projects]
  );
  const getService = useCallback(
    (slug) => data.services.find((s) => s.slug === slug),
    [data.services]
  );

  return (
    <SiteDataContext.Provider
      value={{
        ...data,
        loading,
        refresh,
        getProduct,
        getCategory,
        getProductsByCategory,
        getProductsByDivision,
        getProject,
        getService,
      }}
    >
      {children}
    </SiteDataContext.Provider>
  );
}

export function useSiteData() {
  const ctx = useContext(SiteDataContext);
  if (!ctx) throw new Error("useSiteData must be used inside SiteDataProvider");
  return ctx;
}
