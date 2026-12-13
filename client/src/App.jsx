import { BrowserRouter, Routes, Route } from "react-router-dom";
import { SiteProvider } from "./context/SiteContext";
import { AuthProvider } from "./context/AuthContext";
import { ScrollToTop } from "./components/common/StateBlocks";
import MainLayout from "./components/layout/MainLayout";
import AdminLayout from "./components/admin/AdminLayout";

import HomePage from "./pages/HomePage";
import AboutPage from "./pages/AboutPage";
import ServicesPage from "./pages/ServicesPage";
import ServiceDetailPage from "./pages/ServiceDetailPage";
import PortfolioPage from "./pages/PortfolioPage";
import CaseStudyPage from "./pages/CaseStudyPage";
import ProcessPage from "./pages/ProcessPage";
import IndustriesPage from "./pages/IndustriesPage";
import WhyChooseUsPage from "./pages/WhyChooseUsPage";
import TestimonialsPage from "./pages/TestimonialsPage";
import PricingPage from "./pages/PricingPage";
import BlogPage from "./pages/BlogPage";
import BlogDetailPage from "./pages/BlogDetailPage";
import ContactPage from "./pages/ContactPage";
import RequestQuotePage from "./pages/RequestQuotePage";
import BookConsultationPage from "./pages/BookConsultationPage";
import PrivacyPolicyPage from "./pages/PrivacyPolicyPage";
import TermsConditionsPage from "./pages/TermsConditionsPage";
import NotFoundPage from "./pages/NotFoundPage";

import AdminLoginPage from "./pages/admin/AdminLoginPage";
import AdminDashboardPage from "./pages/admin/AdminDashboardPage";
import AdminLeadsPage from "./pages/admin/AdminLeadsPage";
import AdminSettingsPage from "./pages/admin/AdminSettingsPage";
import AdminServicesPage from "./pages/admin/AdminServicesPage";
import AdminPortfolioPage from "./pages/admin/AdminPortfolioPage";
import AdminBlogPage from "./pages/admin/AdminBlogPage";
import AdminTestimonialsPage from "./pages/admin/AdminTestimonialsPage";
import AdminPricingPage from "./pages/admin/AdminPricingPage";

export default function App() {
  return (
    <AuthProvider>
      <SiteProvider>
        <BrowserRouter>
          <ScrollToTop />
          <Routes>
            {/* Public Website (All 19 Pages) */}
            <Route element={<MainLayout />}>
              <Route path="/" element={<HomePage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/services" element={<ServicesPage />} />
              <Route path="/services/:slug" element={<ServiceDetailPage />} />
              <Route path="/portfolio" element={<PortfolioPage />} />
              <Route path="/portfolio/:slug" element={<CaseStudyPage />} />
              <Route path="/process" element={<ProcessPage />} />
              <Route path="/industries" element={<IndustriesPage />} />
              <Route path="/why-choose-us" element={<WhyChooseUsPage />} />
              <Route path="/testimonials" element={<TestimonialsPage />} />
              <Route path="/pricing" element={<PricingPage />} />
              <Route path="/blog" element={<BlogPage />} />
              <Route path="/blog/:slug" element={<BlogDetailPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/request-a-quote" element={<RequestQuotePage />} />
              <Route path="/book-consultation" element={<BookConsultationPage />} />
              <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
              <Route path="/terms-and-conditions" element={<TermsConditionsPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Route>

            {/* Admin CMS Routes */}
            <Route path="/admin/login" element={<AdminLoginPage />} />
            <Route path="/admin" element={<AdminLayout />}>
              <Route index element={<AdminDashboardPage />} />
              <Route path="leads" element={<AdminLeadsPage />} />
              <Route path="settings" element={<AdminSettingsPage />} />
              <Route path="services" element={<AdminServicesPage />} />
              <Route path="portfolio" element={<AdminPortfolioPage />} />
              <Route path="blog" element={<AdminBlogPage />} />
              <Route path="testimonials" element={<AdminTestimonialsPage />} />
              <Route path="pricing" element={<AdminPricingPage />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </SiteProvider>
    </AuthProvider>
  );
}
