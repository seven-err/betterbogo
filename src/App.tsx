import { NuqsAdapter } from 'nuqs/adapters/react';
import { HelmetProvider } from 'react-helmet-async';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Home from './pages/Home';
import CityData from './pages/CityData';
import News from './pages/News';
import Contact from './pages/Contact';
import ScrollToTop from './components/ui/ScrollToTop';
import ChatbotLauncher from './components/layout/ChatbotLauncher';
import Services from './pages/Services';
import Charter from './pages/Charter';
import Document from './pages/Document';
import Government from './pages/Government';
import Search from './pages/Search';
import ExecutiveDepartmentView from './components/government/ExecutiveDepartmentView';
import LegislativeDepartmentView from './components/government/LegislativeDepartmentView';
import DepartmentHeadsView from './components/government/DepartmentHeadsView';
import BarangaysView from './components/government/BarangaysView';
import LegislationView from './components/government/LegislationView';
import FacilitiesView from './components/government/FacilitiesView';
import TransparencyHubView from './components/government/TransparencyHubView';
import GovernmentActivitySection from './components/home/GovernmentActivitySection';
import { isMeilisearchEnabled } from './lib/meilisearch';
import { BrowserRouter as Router, Navigate, Routes, Route } from 'react-router';

function App() {
  return (
    <HelmetProvider>
      <Router>
        <NuqsAdapter>
          <div className="min-h-screen flex flex-col">
            <Navbar />
            <ScrollToTop />
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/city-data" element={<CityData />} />
              <Route path="/news" element={<News />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/services/charter" element={<Charter />} />
              <Route path="/services/:category" element={<Services />} />
              <Route path="/services" element={<Services />} />
              <Route
                path="/services/:category/:documentSlug"
                element={<Document categoryType="service" />}
              />
              <Route
                path="/government/transparency-documents"
                element={<TransparencyHubView />}
              />
              <Route
                path="/government/reports-and-statistics"
                element={<Navigate to="/city-data" replace />}
              />
              <Route
                path="/government/public-consultations"
                element={<Navigate to="/government" replace />}
              />
              <Route path="/government/:category" element={<Government />} />
              <Route path="/government" element={<Government />} />
              <Route
                path="/government/departments"
                element={<GovernmentActivitySection mode="departments" />}
              />
              <Route
                path="/government/departments/executive"
                element={<ExecutiveDepartmentView />}
              />
              <Route
                path="/government/departments/legislative"
                element={<LegislativeDepartmentView />}
              />
              <Route
                path="/government/departments/department-heads"
                element={<DepartmentHeadsView />}
              />
              <Route
                path="/government/departments/barangays"
                element={<BarangaysView />}
              />
              <Route
                path="/government/facilities"
                element={<FacilitiesView key="facilities-all" />}
              />
              <Route
                path="/government/facilities/education"
                element={
                  <FacilitiesView
                    key="facilities-education"
                    activeCategory="education"
                  />
                }
              />
              <Route
                path="/government/facilities/health"
                element={
                  <FacilitiesView
                    key="facilities-health"
                    activeCategory="health"
                  />
                }
              />
              <Route
                path="/government/facilities/social-welfare"
                element={
                  <FacilitiesView
                    key="facilities-social-welfare"
                    activeCategory="social-welfare"
                  />
                }
              />
              <Route
                path="/government/facilities/protective-services"
                element={
                  <FacilitiesView
                    key="facilities-protective-services"
                    activeCategory="protective-services"
                  />
                }
              />
              <Route
                path="/government/facilities/sports-and-recreation"
                element={
                  <FacilitiesView
                    key="facilities-sports"
                    activeCategory="sports-and-recreation"
                  />
                }
              />
              <Route
                path="/government/guides-and-regulations"
                element={
                  <LegislationView
                    key="overview"
                    kind="ordinances"
                    isOverview
                  />
                }
              />
              <Route
                path="/government/guides-and-regulations/ordinances"
                element={<LegislationView key="ordinances" kind="ordinances" />}
              />
              <Route
                path="/government/guides-and-regulations/resolutions"
                element={
                  <LegislationView key="resolutions" kind="resolutions" />
                }
              />
              <Route
                path="/government/:category/:documentSlug"
                element={<Document categoryType="government" />}
              />
              {isMeilisearchEnabled && (
                <Route path="/search" element={<Search />} />
              )}
              <Route path="/:lang/:documentSlug" element={<Document />} />
              <Route path="/:documentSlug" element={<Document />} />
            </Routes>
            <Footer />
            <ChatbotLauncher />
          </div>
        </NuqsAdapter>
      </Router>
    </HelmetProvider>
  );
}

export default App;
