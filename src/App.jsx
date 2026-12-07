import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { LandoraProvider } from './context/LandoraContext';
import ScrollToTop from './components/ScrollToTop';
import ToastContainer from './components/ToastContainer';

import PublicLayout from './layouts/PublicLayout';
import HomePage from './pages/HomePage';
import PlotsPage from './pages/PlotsPage';
import PlotDetailsPage from './pages/PlotDetailsPage';
import ProjectsPage from './pages/ProjectsPage';
import ProjectDetailsPage from './pages/ProjectDetailsPage';
import PlotLayoutPage from './pages/PlotLayoutPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import PrivacyPage from './pages/PrivacyPage';
import TermsPage from './pages/TermsPage';
import NotFoundPage from './pages/NotFoundPage';

import AdminLayout from './layouts/AdminLayout';
import DashboardOverview from './admin/DashboardOverview';
import PlotManagement from './admin/PlotManagement';
import ProjectManagement from './admin/ProjectManagement';
import EnquiryCRM from './admin/EnquiryCRM';
import UserManagement from './admin/UserManagement';
import AdminSettings from './admin/AdminSettings';
import RoleGuard from './admin/RoleGuard';

export default function App() {
  return (
    <LandoraProvider>
      <BrowserRouter>
        <ScrollToTop />
        <Routes>
          {/* Public Website Routes */}
          <Route element={<PublicLayout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/plots" element={<PlotsPage />} />
            <Route path="/plots/:id" element={<PlotDetailsPage />} />
            <Route path="/projects" element={<ProjectsPage />} />
            <Route path="/projects/:id" element={<ProjectDetailsPage />} />
            <Route path="/plot-layout" element={<PlotLayoutPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/privacy" element={<PrivacyPage />} />
            <Route path="/terms" element={<TermsPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>

          {/* Admin Dashboard Routes */}
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<DashboardOverview />} />
            <Route path="plots" element={<PlotManagement />} />
            <Route path="projects" element={<ProjectManagement />} />
            <Route path="enquiries" element={<EnquiryCRM />} />
            <Route
              path="users"
              element={
                <RoleGuard allowedRoles={['Super Admin']}>
                  <UserManagement />
                </RoleGuard>
              }
            />
            <Route
              path="settings"
              element={
                <RoleGuard allowedRoles={['Super Admin']}>
                  <AdminSettings />
                </RoleGuard>
              }
            />
          </Route>
        </Routes>
        <ToastContainer />
      </BrowserRouter>
    </LandoraProvider>
  );
}
