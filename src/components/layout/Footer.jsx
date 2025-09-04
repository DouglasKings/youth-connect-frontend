/**
 * Footer Component for Youth Connect Uganda
 *
 * A comprehensive footer with company information, navigation links, and social media.
 * Provides essential links and contact information for the platform.
 *
 * @component Footer
 * @returns {JSX.Element} The complete footer section
 */

import React from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import {
  Heart,
  MapPin,
  Phone,
  Mail,
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
} from "lucide-react";

const Footer = () => {
  // 1. Initialize the translation hook.
  const { t } = useTranslation();

  return (
    <footer className="bg-gray-800 text-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Information */}
          <div>
            <Link to="/" className="flex items-center space-x-2 mb-4">
              <Heart className="h-8 w-8 text-uganda-yellow" />
              <span className="text-xl font-bold">YouthConnect</span>
            </Link>
            <p className="text-gray-400 mb-6">{t("footer.tagline")}</p>
            <div className="space-y-3 text-gray-300">
              <p className="flex items-center">
                <MapPin size={16} className="mr-2" /> Kampala, Uganda
              </p>
              <p className="flex items-center">
                <Phone size={16} className="mr-2" /> +256 700 123 456
              </p>
              <p className="flex items-center">
                <Mail size={16} className="mr-2" />{" "}
                youthconnectuganda70@gmail.com
              </p>
            </div>
          </div>
          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">
              {t("footer.quick_links")}
            </h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-gray-400 hover:text-uganda-yellow">
                  {t("footer.home")}
                </Link>
              </li>
              <li>
                <Link
                  to="/mentors"
                  className="text-gray-400 hover:text-uganda-yellow"
                >
                  {t("footer.find_mentors")}
                </Link>
              </li>
            </ul>
          </div>
          {/* Support Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">
              {t("footer.support")}
            </h3>
            <ul className="space-y-2">
              <li>
                <Link
                  to="/help"
                  className="text-gray-400 hover:text-uganda-yellow"
                >
                  {t("footer.help_center")}
                </Link>
              </li>
              <li>
                <Link
                  to="/privacy"
                  className="text-gray-400 hover:text-uganda-yellow"
                >
                  {t("footer.privacy_policy")}
                </Link>
              </li>
            </ul>
          </div>
          {/* Stay Connected */}
          <div>
            <h3 className="text-lg font-semibold mb-4">
              {t("footer.stay_connected")}
            </h3>
            <p className="text-gray-400 mb-4">
              {t("footer.stay_connected_desc")}
            </p>
            <form>
              <div className="flex">
                <input
                  type="email"
                  placeholder={t("footer.newsletter_placeholder")}
                  className="flex-1 px-3 py-2 bg-gray-700 text-white rounded-l-md focus:outline-none"
                />
                <button className="px-4 py-2 bg-uganda-yellow text-black font-semibold rounded-r-md">
                  {t("footer.subscribe_button")}
                </button>
              </div>
            </form>
          </div>
        </div>
        <div className="border-t border-gray-700 mt-12 pt-8 text-center text-gray-500">
          <p>{t("footer.copyright")}</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
