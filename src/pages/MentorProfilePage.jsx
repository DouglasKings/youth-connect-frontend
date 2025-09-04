import React from "react";
import { useParams } from "react-router-dom";
import { DashboardHeader } from "@/components/dashboard/DashboardHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/Avatar";
// Note: We are re-using the mock data here. A real app would fetch a single mentor by ID from the backend.
import { mockMentors } from "@/utils/mockData";

const MentorProfilePage = () => {
  // The useParams hook gets the dynamic part of the URL (the :mentorId)
  const { mentorId } = useParams();

  // Find the specific mentor from our mock data array based on the ID from the URL.
  const mentor = mockMentors.find((m) => m.id === parseInt(mentorId));

  // Handle case where no mentor is found for the given ID
  if (!mentor) {
    return <div>Mentor not found!</div>;
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <DashboardHeader />
      <div className="container mx-auto max-w-4xl px-4 py-8">
        <Card className="bg-gray-800 border-gray-700">
          <CardHeader>
            <div className="flex items-center space-x-4">
              <Avatar className="h-24 w-24">
                <AvatarImage src={mentor.image} />
                <AvatarFallback className="text-4xl bg-uganda-red">
                  {/* Initials */}
                </AvatarFallback>
              </Avatar>
              <div>
                <CardTitle className="text-3xl text-white">
                  {mentor.name}
                </CardTitle>
                <p className="text-gray-400 text-lg">{mentor.title}</p>
              </div>
            </div>
          </CardHeader>
          <CardContent className="pt-6">
            <h3 className="text-xl font-bold text-uganda-yellow mb-4">
              Details
            </h3>
            {/* Display the mentor's details here */}
            <p>Location: {mentor.location}</p>
            <p>Experience: {mentor.experience} years</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default MentorProfilePage;
