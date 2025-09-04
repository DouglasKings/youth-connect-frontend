// frontend/src/pages/MarketplacePage.jsx

import React, { useState, useMemo } from "react";
// CHANGED: Import DashboardHeader using curly braces {} for a named import.
import { DashboardHeader } from "../components/dashboard/DashboardHeader";
import { mockSkills } from "../utils/mockData";
import { Card, CardContent } from "../components/ui/Card";
import { Avatar, AvatarFallback, AvatarImage } from "../components/ui/Avatar";
import { Star, MapPin } from "lucide-react";
import { getInitials } from "../utils/helpers";
import Button from "../components/ui/Button";
import VoiceSearchInput from "../components/ui/VoiceSearchInput";

// ... (rest of the file remains the same)
const MarketplacePage = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const filteredSkills = useMemo(() => {
    if (!searchQuery) return mockSkills;
    return mockSkills.filter(
      (skill) =>
        skill.skill.toLowerCase().includes(searchQuery.toLowerCase()) ||
        skill.userName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        skill.location.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [searchQuery]);

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <DashboardHeader />
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-bold">Skills Marketplace</h1>
            <p className="text-gray-400">
              Find and hire talented young entrepreneurs.
            </p>
          </div>
          <VoiceSearchInput onSearch={setSearchQuery} />
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredSkills.length > 0 ? (
            filteredSkills.map((skill) => (
              <Card key={skill.id} className="bg-gray-800 border-gray-700 p-6">
                <CardContent className="flex flex-col h-full p-0">
                  <div className="flex items-center space-x-4 mb-4">
                    <Avatar className="h-16 w-16">
                      <AvatarImage src={skill.userAvatar} />
                      <AvatarFallback className="text-xl bg-uganda-red">
                        {getInitials(skill.userName)}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <h3 className="text-lg font-semibold text-white">
                        {skill.userName}
                      </h3>
                      <p className="text-uganda-yellow font-medium">
                        {skill.skill}
                      </p>
                    </div>
                  </div>
                  <p className="text-gray-300 flex-grow mb-4">
                    {skill.description}
                  </p>
                  <div className="flex items-center justify-between text-sm text-gray-400 mb-4">
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4" />
                      <span>{skill.location}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 text-yellow-400 fill-current" />
                      <span className="font-bold">{skill.rating}</span>
                    </div>
                  </div>
                  <Button className="w-full mt-auto bg-transparent border border-uganda-yellow text-uganda-yellow hover:bg-uganda-yellow hover:text-black">
                    Contact
                  </Button>
                </CardContent>
              </Card>
            ))
          ) : (
            <p className="col-span-full text-center text-gray-400">
              No skills found for "{searchQuery}"
            </p>
          )}
        </div>
      </div>
    </div>
  );
};
export default MarketplacePage;
