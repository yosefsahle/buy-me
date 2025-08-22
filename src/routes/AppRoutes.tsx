// src/routes/AppRoutes.tsx
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

// Pages
import Home from "../pages/Home";
import Login from "../pages/Login";
import Register from "../pages/Register";

// User Dashboard Pages
import UserDashboard from "../pages/dashboard/UserDashboard";
import UserProfile from "../pages/dashboard/user/Profile";
import UserCV from "../pages/dashboard/user/CV";
import UserJobs from "../pages/dashboard/user/Jobs";
import UserApplications from "../pages/dashboard/user/Applications";
import UserBoost from "../pages/dashboard/user/Boost";
import UserSettings from "../pages/dashboard/user/Settings";

// Company Dashboard Pages
import CompanyDashboard from "../pages/dashboard/CompanyDashboard";
import CompanyProfile from "../pages/dashboard/company/Profile";
import CompanyJobs from "../pages/dashboard/company/Jobs";
import CompanyApplicants from "../pages/dashboard/company/Applicants";
import CompanyAds from "../pages/dashboard/company/Ads";
import CompanySettings from "../pages/dashboard/company/Settings";

// Admin Dashboard Pages
import AdminDashboard from "../pages/dashboard/AdminDashboard";
import AdminUsers from "../pages/dashboard/admin/Users";
import AdminCompanies from "../pages/dashboard/admin/Companies";
import AdminJobs from "../pages/dashboard/admin/Jobs";
import AdminAds from "../pages/dashboard/admin/Ads";
import AdminReports from "../pages/dashboard/admin/Reports";
import type { JSX } from "react";

// ProtectedRoute component (simplified)
const ProtectedRoute = ({ children, isAuthenticated }: { children: JSX.Element, isAuthenticated: boolean }) => {
  return isAuthenticated ? children : <Navigate to="/login" />;
};

const AppRoutes = () => {
  const isAuthenticated = true; // Replace with auth state
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* User Dashboard */}
        <Route path="/dashboard/user" element={
          <ProtectedRoute isAuthenticated={isAuthenticated}>
            <UserDashboard />
          </ProtectedRoute>
        }>
          <Route path="profile" element={<UserProfile />} />
          <Route path="cv" element={<UserCV />} />
          <Route path="jobs" element={<UserJobs />} />
          <Route path="applications" element={<UserApplications />} />
          <Route path="boost" element={<UserBoost />} />
          <Route path="settings" element={<UserSettings />} />
        </Route>

        {/* Company Dashboard */}
        <Route path="/dashboard/company" element={
          <ProtectedRoute isAuthenticated={isAuthenticated}>
            <CompanyDashboard />
          </ProtectedRoute>
        }>
          <Route path="profile" element={<CompanyProfile />} />
          <Route path="jobs" element={<CompanyJobs />} />
          <Route path="applicants" element={<CompanyApplicants />} />
          <Route path="ads" element={<CompanyAds />} />
          <Route path="settings" element={<CompanySettings />} />
        </Route>

        {/* Admin Dashboard */}
        <Route path="/admin" element={
          <ProtectedRoute isAuthenticated={isAuthenticated}>
            <AdminDashboard />
          </ProtectedRoute>
        }>
          <Route path="users" element={<AdminUsers />} />
          <Route path="companies" element={<AdminCompanies />} />
          <Route path="jobs" element={<AdminJobs />} />
          <Route path="ads" element={<AdminAds />} />
          <Route path="reports" element={<AdminReports />} />
        </Route>

        {/* Catch-all */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </BrowserRouter>
  );
};

export default AppRoutes;
