// frontend/src/pages/JobsPage.jsx

import React from "react";
// CHANGED: Import DashboardHeader using curly braces {} for a named import.
import { DashboardHeader } from "../components/dashboard/DashboardHeader";
import { mockJobs } from "../utils/mockData";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "../components/ui/Card";
import Badge from "../components/ui/Badge";
import Button from "../components/ui/Button";
import { MapPin, Briefcase } from "lucide-react";

// ... (rest of the file remains the same)
const JobsPage = () => {
  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <DashboardHeader />
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-bold mb-2">Job Board</h1>
        <p className="text-gray-400 mb-8">
          Discover local job opportunities to start your career.
        </p>
        <div className="space-y-6">
          {mockJobs.map((job) => (
            <Card key={job.id} className="bg-gray-800 border-gray-700">
              <CardContent className="p-6 md:flex md:items-center md:justify-between">
                <div className="flex-grow">
                  <div className="flex items-center gap-4 mb-2">
                    <h2 className="text-xl font-bold text-white">
                      {job.title}
                    </h2>
                    <Badge>{job.type}</Badge>
                  </div>
                  <div className="flex items-center gap-6 text-sm text-gray-400 mb-3">
                    <div className="flex items-center gap-2">
                      <Briefcase className="w-4 h-4" /> {job.company}
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4" /> {job.location}
                    </div>
                  </div>
                  <p className="text-gray-300">{job.description}</p>
                </div>
                <div className="mt-4 md:mt-0 md:ml-6 flex-shrink-0">
                  <Button className="w-full bg-uganda-yellow text-uganda-black hover:bg-opacity-80">
                    More Info
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};
export default JobsPage;
