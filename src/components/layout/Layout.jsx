/**
 * Layout Component for Youth Connect Uganda
 *
 * Main layout wrapper that provides consistent structure across the application.
 * Includes header, main content area with outlet for nested routes, and footer.
 *
 * @component Layout
 * @returns {JSX.Element} The complete layout structure with header, outlet, and footer
 */

import React from "react";
import { Outlet } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";

const Layout = () => {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      {/* Header - Fixed at top */}
      <Header />

      {/* Main Content Area */}
      <main className="flex-1">
        {/* 
          Outlet renders the matched child route component
          This is where page-specific content will be displayed
        */}
        <Outlet />
      </main>

      {/* Footer - At bottom */}
      <Footer />
    </div>
  );
};

export default Layout;
