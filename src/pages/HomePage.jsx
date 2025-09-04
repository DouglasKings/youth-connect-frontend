/**
 * Home Page (Landing Page)
 * The main entry point for visitors to the application.
 * This component assembles all the landing page sections into a single page.
 */
import React from "react";

// Import all the section components that make up the landing page.
// We use the '@/' alias which points to the 'src' directory for cleaner paths.
import HeroSection from "@/components/sections/HeroSection";
import { FeaturesSection } from "@/components/sections/FeaturesSection"; // <-- THIS IS THE FIX. The missing import is now added.
import MentorsSection from "@/components/sections/MentorsSection";
import TestimonialsSection from "@/components/sections/TestimonialsSection";
import CTASection from "@/components/sections/CTASection";

const HomePage = () => {
  return (
    // The main container for the page. The sections will be displayed in this order.
    <div>
      <HeroSection />
      <FeaturesSection />{" "}
      {/* This line will now work correctly because it has been imported. */}
      <MentorsSection />
      <TestimonialsSection />
      <CTASection />
    </div>
  );
};

export default HomePage;
