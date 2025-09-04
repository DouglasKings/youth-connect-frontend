import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/Avatar";
import { Star, MapPin, Clock } from "lucide-react";
import { getInitials } from "@/utils/helpers";
import { getAllMentors } from "@/services/mentorService";
import LoadingSpinner from "@/components/ui/LoadingSpinner";
import Alert from "@/components/ui/Alert";

/**
 * A reusable sub-component to display a single mentor card.
 * This keeps the main component cleaner.
 */
const MentorCard = ({ mentor, t }) => {
  return (
    <Card
      key={mentor.user.id}
      className="bg-gray-700/50 border border-gray-600 text-white flex flex-col"
    >
      <CardHeader>
        <div className="flex items-center space-x-4">
          <Avatar className="h-16 w-16">
            <AvatarImage src={mentor.profilePicture} alt={mentor.firstName} />
            {/* --- THIS IS THE FIX --- */}
            {/* The 'getInitials' function is now being used here. */}
            <AvatarFallback className="text-xl bg-uganda-red">
              {getInitials(`${mentor.firstName} ${mentor.lastName}`)}
            </AvatarFallback>
          </Avatar>
          <div>
            <CardTitle className="text-white">{`${mentor.firstName} ${mentor.lastName}`}</CardTitle>
            <CardDescription className="text-gray-400">
              {mentor.areaOfExpertise.split(",")[0]}
            </CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent className="flex-grow flex flex-col space-y-4">
        <div className="flex justify-between text-sm text-gray-300">
          <span className="flex items-center gap-2">
            <MapPin size={16} />
            {mentor.location || "Kampala"}
          </span>
          <span className="flex items-center gap-2">
            <Clock size={16} />
            {mentor.experienceYears}+ {t("mentors.experience")}
          </span>
        </div>
        <div>
          <h4 className="text-sm font-semibold mb-2 text-gray-400">
            {t("mentors.specializes_in")}
          </h4>
          <div className="flex flex-wrap gap-2">
            {mentor.areaOfExpertise.split(",").map((skill) => (
              <Badge key={skill.trim()} variant="secondary">
                {skill.trim()}
              </Badge>
            ))}
          </div>
        </div>
        <div className="flex-grow" />
        <div className="flex justify-between items-center pt-4 border-t border-gray-600">
          <div className="flex items-center gap-2 text-sm">
            <Star size={16} className="text-uganda-yellow fill-current" />
            <span className="font-bold">4.9</span> {/* Placeholder rating */}
            <span className="text-gray-400">
              (28 {t("mentors.reviews")})
            </span>{" "}
            {/* Placeholder reviews */}
          </div>
          <Link to={`/mentors/${mentor.user.id}`}>
            <Button>{t("mentors.view_profile")}</Button>
          </Link>
        </div>
      </CardContent>
    </Card>
  );
};

const MentorsSection = () => {
  const { t } = useTranslation();
  const [mentors, setMentors] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchMentors = async () => {
      try {
        setIsLoading(true);
        setError(null);
        const data = await getAllMentors();
        setMentors(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    };
    fetchMentors();
  }, []);

  const renderContent = () => {
    if (isLoading)
      return (
        <div className="flex justify-center py-12">
          <LoadingSpinner size="lg" />
        </div>
      );
    if (error) return <Alert variant="error">{error}</Alert>;
    if (mentors.length === 0)
      return (
        <p className="text-center text-gray-400">
          No mentors are available at this time.
        </p>
      );

    return (
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {mentors.map((mentor) => (
          <MentorCard key={mentor.user.id} mentor={mentor} t={t} />
        ))}
      </div>
    );
  };

  return (
    <section id="mentors" className="py-24 bg-gray-800">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-white">
            {t("mentors.title")}
          </h2>
          <p className="text-lg text-gray-400">{t("mentors.subtitle")}</p>
        </div>
        {renderContent()}
        <div className="text-center mt-16">
          <Link to="/mentors">
            <Button variant="outline" size="lg">
              {t("mentors.browse_button")}
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default MentorsSection;
