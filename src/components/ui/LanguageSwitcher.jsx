import React from "react";
import { useTranslation } from "react-i18next";
import { Globe } from "lucide-react";

const languages = [
  { code: "en", name: "EN" },
  { code: "lg", name: "LG" },
  { code: "lur", name: "Alur" },
  { code: "lgb", name: "Lugbara" },
];

const LanguageSwitcher = () => {
  const { i18n } = useTranslation();
  const changeLanguage = (languageCode) => i18n.changeLanguage(languageCode);

  return (
    <div className="flex items-center space-x-2 bg-gray-700/50 rounded-full p-1">
      <Globe className="w-5 h-5 text-gray-400 mx-1" />
      {languages.map((lang) => (
        <button
          key={lang.code}
          onClick={() => changeLanguage(lang.code)}
          // --- THIS IS THE FIX ---
          // Use an exact match (===) to highlight only the currently selected language.
          className={`text-xs font-bold px-3 py-1 rounded-full transition-colors duration-200 ${
            i18n.language === lang.code
              ? "bg-uganda-yellow text-black"
              : "text-gray-300 hover:bg-gray-600"
          }`}
        >
          {lang.name}
        </button>
      ))}
    </div>
  );
};

export default LanguageSwitcher;
