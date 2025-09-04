/**
 * Mentors Page
 * This page is dedicated to showcasing all available mentors.
 * It reuses the MentorsSection component for a consistent look and feel.
 */
import React from "react";
import MentorsSection from "@/components/sections/MentorsSection";
import { DashboardHeader } from "@/components/dashboard/DashboardHeader"; // Assuming a logged-in view

const MentorsPage = () => {
  return (
    // We use a dark theme consistent with the rest of the app
    <div className="min-h-screen bg-gray-900">
      {/* We can use the DashboardHeader for logged-in users, or a public Header */}
      <DashboardHeader />
      <div className="container mx-auto py-12">
        {/* We simply render the detailed section component you already built */}
        <MentorsSection />
      </div>
    </div>
  );
};

export default MentorsPage;
