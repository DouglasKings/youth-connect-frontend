/**
 * Opportunities Page (Full-Stack Version)
 * This page fetches and displays live opportunity data from your backend.
 */
import React, { useState, useEffect } from "react";
import { DashboardHeader } from "@/components/dashboard/DashboardHeader";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import LoadingSpinner from "@/components/ui/LoadingSpinner";
import Alert from "@/components/ui/Alert";
import {
  Target,
  BookOpen,
  DollarSign,
  Clock,
  MapPin,
  Calendar,
} from "lucide-react";
import { getAllOpportunities } from "@/services/opportunityService";

const OpportunitiesPage = () => {
  const [opportunities, setOpportunities] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchOpportunities = async () => {
      try {
        setIsLoading(true);
        setError(null);
        const data = await getAllOpportunities();
        setOpportunities(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    };
    fetchOpportunities();
  }, []);

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  const renderContent = () => {
    if (isLoading) {
      return (
        <div className="flex justify-center py-12">
          <LoadingSpinner size="lg" />
        </div>
      );
    }

    if (error) {
      return (
        <Alert variant="error" className="my-6">
          {error}
        </Alert>
      );
    }

    if (opportunities.length === 0) {
      return (
        <div className="text-center py-12">
          <div className="mx-auto w-24 h-24 flex items-center justify-center rounded-full bg-gray-800 mb-4">
            <Target className="h-12 w-12 text-gray-400" />
          </div>
          <h3 className="text-xl font-semibold text-white mb-2">
            No Opportunities Available
          </h3>
          <p className="text-gray-400 max-w-md mx-auto">
            There are no opportunities at the moment. Please check back later
            for new grants, training, and job postings.
          </p>
        </div>
      );
    }

    return (
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {opportunities.map((opp) => (
          <Card
            key={opp.id || opp.opportunityId}
            className="bg-gray-800 border-gray-700 hover:border-uganda-yellow/30 transition-colors duration-300 h-full flex flex-col"
          >
            <CardHeader className="pb-3">
              <div className="flex justify-between items-start mb-2">
                <Badge
                  variant={
                    opp.type === "grant"
                      ? "success"
                      : opp.type === "training"
                      ? "info"
                      : "secondary"
                  }
                >
                  {opp.type?.charAt(0).toUpperCase() + opp.type?.slice(1) ||
                    "Opportunity"}
                </Badge>
                <span className="text-sm text-gray-400">
                  {formatDate(opp.deadline)}
                </span>
              </div>
              <CardTitle className="text-white text-xl">{opp.title}</CardTitle>
              <CardDescription className="text-gray-400 line-clamp-2">
                {opp.organization}
              </CardDescription>
            </CardHeader>
            <CardContent className="flex-grow">
              <p className="text-gray-300 mb-4 line-clamp-3">
                {opp.description}
              </p>

              <div className="space-y-2 mb-4">
                {opp.location && (
                  <div className="flex items-center text-sm text-gray-400">
                    <MapPin className="h-4 w-4 mr-2" />
                    <span>{opp.location}</span>
                  </div>
                )}

                {opp.duration && (
                  <div className="flex items-center text-sm text-gray-400">
                    <Clock className="h-4 w-4 mr-2" />
                    <span>{opp.duration}</span>
                  </div>
                )}

                {opp.stipend && (
                  <div className="flex items-center text-sm text-gray-400">
                    <DollarSign className="h-4 w-4 mr-2" />
                    <span>{opp.stipend}</span>
                  </div>
                )}
              </div>

              <div className="mt-auto pt-4 border-t border-gray-700">
                <Button className="w-full" variant="outline">
                  View Details
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <DashboardHeader />
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Opportunities</h1>
          <p className="text-gray-400">
            Find grants, training, and jobs to grow your venture.
          </p>
        </div>

        {renderContent()}
      </div>
    </div>
  );
};

export default OpportunitiesPage;
