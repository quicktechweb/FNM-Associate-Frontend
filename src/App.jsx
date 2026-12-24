import { lazy, Suspense } from "react";
import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Preloader from "./components/Preloader";
import SmoothScroll from "./components/SmoothScroll";
import ScrollToTop from "./components/ScrollToTop";
import CursorFollower from "./components/CursorFollower";
import ScrollReveal from "./components/ScrollReveal";
import FloatingActions from "./components/FloatingActions";

import Home from "./pages/Home";
import About from "./pages/About";
import Divisions from "./pages/Divisions";
import DivisionDetail from "./pages/DivisionDetail";
import Services from "./pages/Services";
import Products from "./pages/Products";
import ProductCategory from "./pages/ProductCategory";
import ProductDetail from "./pages/ProductDetail";
import Projects from "./pages/Projects";
import Team from "./pages/Team";
import Partners from "./pages/Partners";
import Gallery from "./pages/Gallery";
import Contact from "./pages/Contact";
import SisterConcerns from "./pages/SisterConcerns";
import NewsEvents from "./pages/NewsEvents";
import NewsEventDetail from "./pages/NewsEventDetail";
import NotFound from "./pages/NotFound";
import { useAuth } from "./admin/AuthContext";

const AdminLogin = lazy(() => import("./admin/pages/AdminLogin"));
const AdminLayout = lazy(() => import("./admin/components/AdminLayout"));
const AdminDashboard = lazy(() => import("./admin/pages/AdminDashboard"));
const ResourceManager = lazy(() => import("./admin/pages/ResourceManager"));
const InquiriesPage = lazy(() => import("./admin/pages/InquiriesPage"));
const SettingsPage = lazy(() => import("./admin/pages/SettingsPage"));

function ProtectedAdmin({ children }) {
  const { admin, loading } = useAuth();
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F9FAFB] text-sm text-gray-500">
        Verifying admin session...
      </div>
    );
  }
  if (!admin) return <Navigate to="/admin/login" replace />;
  return children;
}

export default function App() {
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith("/admin");

  if (isAdminRoute) {
    return (
      <Suspense
        fallback={
          <div className="min-h-screen flex items-center justify-center bg-[#F9FAFB] text-sm text-gray-500">
            Loading Admin Panel...
          </div>
        }
      >
        <Routes>
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route
            path="/admin"
            element={
              <ProtectedAdmin>
                <AdminLayout />
              </ProtectedAdmin>
            }
          >
            <Route index element={<AdminDashboard />} />
            <Route path="inquiries" element={<InquiriesPage />} />
            <Route path="products" element={<ResourceManager resourceKey="products" />} />
            <Route path="categories" element={<ResourceManager resourceKey="categories" />} />
            <Route path="projects" element={<ResourceManager resourceKey="projects" />} />
            <Route path="services" element={<ResourceManager resourceKey="services" />} />
            <Route path="news-events" element={<ResourceManager resourceKey="news-events" />} />
            <Route path="team" element={<ResourceManager resourceKey="team" />} />
            <Route path="partners" element={<ResourceManager resourceKey="partners" />} />
            <Route path="sister-concerns" element={<ResourceManager resourceKey="sister-concerns" />} />
            <Route path="gallery" element={<ResourceManager resourceKey="gallery" />} />
            <Route path="settings" element={<SettingsPage />} />
          </Route>
        </Routes>
      </Suspense>
    );
  }

  return (
    <div className="quicktech-app flex min-h-screen flex-col bg-white text-[#20252D]">
      <Preloader />
      <SmoothScroll />
      <ScrollToTop />
      <CursorFollower />
      <ScrollReveal />
      <FloatingActions />
      <Navbar />

      <main className="quicktech-main flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/divisions" element={<Divisions />} />
          <Route path="/divisions/:divisionSlug" element={<DivisionDetail />} />
          <Route path="/services" element={<Services />} />
          <Route path="/products" element={<Products />} />
          <Route path="/products/:categorySlug" element={<ProductCategory />} />
          <Route path="/products/:categorySlug/:productSlug" element={<ProductDetail />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/team" element={<Team />} />
          <Route path="/partners" element={<Partners />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/sister-concerns" element={<SisterConcerns />} />
          <Route path="/news-events" element={<NewsEvents />} />
          <Route path="/news-events/:slug" element={<NewsEventDetail />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      <Footer />
    </div>
  );
}
