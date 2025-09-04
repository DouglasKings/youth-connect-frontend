/**
 * i18next Configuration File
 * This file initializes the localization library for the entire application.
 * It now includes support for all four target languages: English, Luganda, Alur, and Lugbara.
 */
import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";

// 1. Import all necessary translation files.
// Each import represents the "dictionary" for a specific language.
import translationEN from "./locales/en/translation.json";
import translationLG from "./locales/lg/translation.json";
import translationLUR from "./locales/lur/translation.json"; // <-- NEW: Import Alur translations
import translationLGB from "./locales/lgb/translation.json"; // <-- NEW: Import Lugbara translations

// 2. Define the 'resources' object.
// This object maps the language codes (e.g., 'en') to their corresponding JSON data.
const resources = {
  en: {
    translation: translationEN,
  },
  lg: {
    translation: translationLG,
  },
  lur: {
    // <-- NEW: Add the Alur resource
    translation: translationLUR,
  },
  lgb: {
    // <-- NEW: Add the Lugbara resource
    translation: translationLGB,
  },
};

i18n
  // LanguageDetector will automatically find the user's browser language.
  .use(LanguageDetector)
  // initReactI18next passes the i18n instance to the rest of the React app.
  .use(initReactI18next)
  // Initialize the configuration.
  .init({
    resources, // The collection of all our translations.
    fallbackLng: "en", // If a language is missing a translation, default to English.
    interpolation: {
      escapeValue: false, // Not needed for React as it protects against XSS attacks by default.
    },
    detection: {
      // Configuration for the language detector.
      // It will check localStorage first, then the browser language.
      order: ["localStorage", "navigator"],
      caches: ["localStorage"],
    },
  });

export default i18n;
