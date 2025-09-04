/**
 * Hero Section Component
 *
 * The main "above the fold" content for the landing page.
 * Enhanced version with compelling headline, trust indicators, and interactive elements.
 * Designed specifically for Ugandan youth mentorship platform.
 *
 * @component HeroSection
 * @returns {JSX.Element} The complete hero section with headline, CTA, and visual elements
 */

import React from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Play, Heart, ArrowRight } from "lucide-react";

const HeroSection = () => {
  // Get the translation function 't' from the hook
  const { t } = useTranslation();

  return (
    <section className="relative bg-gray-900 text-white min-h-screen flex items-center overflow-hidden">
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 z-10">
        <div className="lg:grid lg:grid-cols-2 lg:gap-16 items-center">
          {/* Text Content Area */}
          <div className="mb-12 lg:mb-0 text-center lg:text-left">
            {/* Main Headline - uses translated content */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight mb-6">
              {t("hero.title", "Empowering Uganda's Young Entrepreneurs")}
            </h1>

            {/* Supporting Copy - uses translated content */}
            <p className="text-xl text-gray-400 mb-8 leading-relaxed max-w-xl mx-auto lg:mx-0">
              {t(
                "hero.subtitle",
                "Connect with mentors, discover funding, and build your future."
              )}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Link
                to="/signup"
                className="inline-flex items-center justify-center px-8 py-3 bg-uganda-yellow text-black rounded-lg font-bold hover:bg-opacity-80 transform hover:scale-105 transition-all duration-200 shadow-lg"
              >
                {t("hero.cta_button", "Start Your Journey")}
                <ArrowRight className="h-5 w-5 ml-2" />
              </Link>
              <button className="inline-flex items-center justify-center px-8 py-3 border-2 border-gray-600 text-white rounded-lg font-semibold hover:bg-gray-800 hover:border-gray-500 transition-all duration-200">
                <Play className="h-5 w-5 mr-2" />
                Watch Demo
              </button>
            </div>
          </div>

          {/* Visual Content Area */}
          <div className="relative hidden lg:block">
            <div className="relative mx-auto w-full max-w-lg">
              {/* Main Visual Element */}
              <div className="aspect-square bg-gradient-to-br from-gray-700 via-gray-800 to-black rounded-3xl shadow-2xl flex items-center justify-center text-white relative overflow-hidden border-2 border-gray-700">
                <div className="text-center relative z-10">
                  <Heart className="h-16 w-16 mx-auto mb-4 text-uganda-yellow" />
                  <p className="text-lg font-medium">Youth Mentorship</p>
                  <p className="text-sm opacity-80">Platform</p>
                </div>
              </div>

              {/* Floating Success Card */}
              <div
                className="absolute -top-8 -right-8 bg-gray-800 border border-gray-700 rounded-xl shadow-lg p-4 max-w-xs animate-bounce"
                style={{ animationDuration: "4s" }}
              >
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-green-900/50 rounded-full flex items-center justify-center">
                    <Heart className="h-5 w-5 text-green-400" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-white">
                      Success Stories
                    </p>
                    <p className="text-xs text-gray-400">+120 this month</p>
                  </div>
                </div>
              </div>

              {/* Floating Mentors Card */}
              <div
                className="absolute -bottom-8 -left-8 bg-gray-800 border border-gray-700 rounded-xl shadow-lg p-4 max-w-xs animate-pulse"
                style={{ animationDuration: "3s" }}
              >
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-blue-900/50 rounded-full flex items-center justify-center">
                    <Heart className="h-5 w-5 text-blue-400" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-white">
                      New Mentors
                    </p>
                    <p className="text-xs text-gray-400">+25 this week</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
