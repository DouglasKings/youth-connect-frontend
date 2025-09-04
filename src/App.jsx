import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./contexts/AuthContext";
import { ThemeProvider } from "./contexts/ThemeContext";
import { UserProvider } from "./contexts/UserContext";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Layout from "./components/layout/Layout";
import AuthGuard from "./components/auth/AuthGuard";

// --- CLEANED UP IMPORTS ---
// All pages are now imported once, with no duplicates.
import HomePage from "./pages/HomePage";
import LoginPage from "./pages/LoginPage";
import SignupPage from "./pages/SignupPage";
import { DashboardPage } from "./pages/DashboardPage";
import ProfilePage from "./pages/ProfilePage";
import NotFoundPage from "./pages/NotFoundPage";
import OpportunitiesPage from "./pages/OpportunitiesPage";
import MarketplacePage from "./pages/MarketplacePage";
import JobsPage from "./pages/JobsPage";
import LearningHubPage from "./pages/LearningHubPage";
import MentorsPage from "./pages/MentorsPage";
import MentorProfilePage from "./pages/MentorProfilePage";
import FeedPage from "./pages/FeedPage"; // <-- The single correct import

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <UserProvider>
          <Router>
            <ToastContainer
              position="top-right"
              theme="dark"
              autoClose={3000}
            />
            <Routes>
              {/* Public Routes */}
              <Route path="/" element={<Layout />}>
                <Route index element={<HomePage />} />
              </Route>
              <Route path="/login" element={<LoginPage />} />
              <Route path="/signup" element={<SignupPage />} />

              {/* Protected Routes */}
              <Route
                path="/dashboard"
                element={
                  <AuthGuard>
                    <DashboardPage />
                  </AuthGuard>
                }
              />
              <Route
                path="/profile"
                element={
                  <AuthGuard>
                    <ProfilePage />
                  </AuthGuard>
                }
              />
              <Route
                path="/opportunities"
                element={
                  <AuthGuard>
                    <OpportunitiesPage />
                  </AuthGuard>
                }
              />
              <Route
                path="/marketplace"
                element={
                  <AuthGuard>
                    <MarketplacePage />
                  </AuthGuard>
                }
              />
              <Route
                path="/jobs"
                element={
                  <AuthGuard>
                    <JobsPage />
                  </AuthGuard>
                }
              />
              <Route
                path="/learning-hub"
                element={
                  <AuthGuard>
                    <LearningHubPage />
                  </AuthGuard>
                }
              />
              <Route
                path="/mentors"
                element={
                  <AuthGuard>
                    <MentorsPage />
                  </AuthGuard>
                }
              />
              <Route
                path="/mentors/:mentorId"
                element={
                  <AuthGuard>
                    <MentorProfilePage />
                  </AuthGuard>
                }
              />
              <Route
                path="/feed"
                element={
                  <AuthGuard>
                    <FeedPage />
                  </AuthGuard>
                }
              />

              {/* Catch-all 404 Route */}
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </Router>
        </UserProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
