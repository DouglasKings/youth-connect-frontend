/**
 * Learning Hub Page (Full-Stack Version)
 * This page now fetches live data from the backend content-service
 * and displays the language-specific audio learning capsules.
 */
import React, { useState, useEffect } from "react";
import { useTranslation } from "react-i18next"; // <-- This line will now work correctly
import { DashboardHeader } from "@/components/dashboard/DashboardHeader";
//import AudioCard from "@/components/ui/AudioCard";
import LoadingSpinner from "@/components/ui/LoadingSpinner";
import Alert from "@/components/ui/Alert";
import { getLearningModulesByLanguage } from "@/services/contentService";

const LearningHubPage = () => {
  const [modules, setModules] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const { i18n } = useTranslation();
  const currentLanguage = i18n.language;

  useEffect(() => {
    const fetchModules = async () => {
      try {
        setIsLoading(true);
        setError(null);
        const data = await getLearningModulesByLanguage(currentLanguage);
        setModules(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    };

    fetchModules();
  }, [currentLanguage]);

  const renderContent = () => {
    if (isLoading) {
      return (
        <div className="flex justify-center items-center h-64">
          <LoadingSpinner size="lg" />
        </div>
      );
    }

    if (error) {
      return (
        <Alert variant="error">
          <p className="font-bold">Failed to load content</p>
          <p>{error}</p>
        </Alert>
      );
    }

    if (modules.length === 0) {
      return (
        <p className="col-span-full text-center text-gray-500">
          No learning modules available in this language yet.
        </p>
      );
    }

    return (
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {modules.map((module) => (
          <AudioCard key={module.moduleId} module={module} />
        ))}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <DashboardHeader />
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-bold mb-2">Learning Hub</h1>
        <p className="text-gray-400 mb-8">
          Listen to lessons in your preferred language to build your skills.
        </p>
        {renderContent()}
      </div>
    </div>
  );
};

export default LearningHubPage;
