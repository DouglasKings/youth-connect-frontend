import React from "react";
import { useAuth } from "@/hooks/useAuth";
import { DashboardHeader } from "@/components/dashboard/DashboardHeader";
import { StatsCards } from "@/components/dashboard/StatsCards";
import { QuickActions } from "@/components/dashboard/QuickActions";
import { RecentActivity } from "@/components/dashboard/RecentActivity";
import { UpcomingEvents } from "@/components/dashboard/UpcomingEvents";
import { RecommendedMentors } from "@/components/dashboard/RecommendedMentors";

// The component function itself does not change.
const DashboardPage = () => {
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <DashboardHeader />
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white">
            Welcome back, {user?.firstName || "Entrepreneur"}! 👋
          </h1>
          <p className="text-gray-400">
            Here's what's happening with your entrepreneurial journey today.
          </p>
        </div>
        <div className="space-y-8">
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <StatsCards />
            </div>
            <div>
              <QuickActions />
            </div>
          </div>
          <div className="grid lg:grid-cols-2 gap-8">
            <RecentActivity />
            <UpcomingEvents />
          </div>
          <RecommendedMentors />
        </div>
      </main>
    </div>
  );
};

export { DashboardPage };
