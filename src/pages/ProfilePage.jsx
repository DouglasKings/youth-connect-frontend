/**
 * User Profile Page
 *
 * This component displays the authenticated user's profile information and
 * allows them to toggle an "edit mode" to update their details. It combines
 * robust form state management with the application's dark theme for a seamless user experience.
 */
import React, { useState, useEffect } from "react";
import { useAuth } from "@/hooks/useAuth"; // In a real app, this might be useUser for a more detailed profile
import { DashboardHeader } from "@/components/dashboard/DashboardHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import Input from "@/components/ui/Input"; // Assuming you have a custom, styled Input component
import Button from "@/components/ui/Button"; // Assuming you have a custom, styled Button component
import { getInitials } from "@/utils/helpers";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/Avatar";
import { toast } from "react-toastify";
import LoadingSpinner from "@/components/ui/LoadingSpinner";

const ProfilePage = () => {
  // Get the core user object from the authentication context.
  const { user } = useAuth();

  // State to control if the user is in "view" or "edit" mode.
  const [isEditing, setIsEditing] = useState(false);
  // State to manage the loading spinner during form submission.
  const [isLoading, setIsLoading] = useState(false);

  // State to hold the form data while editing.
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    profession: "",
    bio: "",
  });

  // This 'useEffect' hook pre-fills the form with the user's data when the component loads
  // or when the user object changes.
  useEffect(() => {
    if (user) {
      setFormData({
        firstName: user.firstName || "",
        lastName: user.lastName || "",
        profession: user.profession || "Tech Entrepreneur", // Using mock data as a placeholder
        bio:
          user.bio ||
          "Passionate about creating innovative solutions for Uganda.", // Placeholder
      });
    }
  }, [user]);

  // A generic handler to update the formData state as the user types in any input.
  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Handles the form submission when the user clicks "Save Changes".
  const handleProfileUpdate = async (e) => {
    e.preventDefault(); // Prevent the browser from reloading the page
    setIsLoading(true);
    console.log("Saving profile data:", formData);

    try {
      // In a real application, you would make an API call to the backend here.
      // For the hackathon, we simulate a successful API call.
      // Example: await updateUserProfile(formData);
      await new Promise((resolve) => setTimeout(resolve, 1000)); // Simulate network delay

      toast.success("Profile updated successfully!");
      setIsEditing(false); // Switch back to view mode on success
    } catch (error) {
      toast.error("Failed to update profile. Please try again.");
      console.error("Profile update failed:", error);
    } finally {
      setIsLoading(false); // Stop the loading spinner
    }
  };

  // If the user is not yet loaded, show a full-page spinner.
  if (!user) {
    return (
      <div className="flex justify-center items-center h-screen bg-gray-900">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <DashboardHeader />
      <div className="container mx-auto max-w-4xl px-4 py-8">
        <Card className="bg-gray-800 border-gray-700">
          <CardHeader>
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center space-x-4">
                <Avatar className="h-20 w-20">
                  <AvatarImage src={user.profileImageUrl} />
                  <AvatarFallback className="text-3xl bg-uganda-red">
                    {getInitials(`${formData.firstName} ${formData.lastName}`)}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <CardTitle className="text-2xl text-white">
                    {formData.firstName} {formData.lastName}
                  </CardTitle>
                  <p className="text-gray-400">{user.email}</p>
                </div>
              </div>
              {/* Only show the "Edit Profile" button when in view mode */}
              {!isEditing && (
                <Button onClick={() => setIsEditing(true)}>Edit Profile</Button>
              )}
            </div>
          </CardHeader>
          <CardContent className="pt-6">
            {/* Conditionally render either the static view or the editable form based on the 'isEditing' state */}
            {isEditing ? (
              // --- THE EDIT FORM ---
              <form onSubmit={handleProfileUpdate} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Input
                    label="First Name"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleInputChange}
                    className="bg-gray-700 border-gray-600"
                  />
                  <Input
                    label="Last Name"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleInputChange}
                    className="bg-gray-700 border-gray-600"
                  />
                </div>
                <Input
                  label="Profession"
                  name="profession"
                  value={formData.profession}
                  onChange={handleInputChange}
                  className="bg-gray-700 border-gray-600"
                />
                <div>
                  <label
                    htmlFor="bio"
                    className="block text-sm font-medium text-gray-300 mb-1"
                  >
                    Bio
                  </label>
                  <textarea
                    id="bio"
                    name="bio"
                    rows="4"
                    className="w-full px-3 py-2 bg-gray-700 border border-gray-600 text-white rounded-md focus:outline-none focus:ring-2 focus:ring-uganda-yellow"
                    value={formData.bio}
                    onChange={handleInputChange}
                    placeholder="Tell us about yourself..."
                  />
                </div>
                <div className="flex gap-4 pt-4">
                  <Button type="submit" disabled={isLoading}>
                    {isLoading ? (
                      <LoadingSpinner size="sm" className="mr-2" />
                    ) : null}
                    Save Changes
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setIsEditing(false)}
                  >
                    Cancel
                  </Button>
                </div>
              </form>
            ) : (
              // --- THE VIEW MODE ---
              <div className="space-y-6">
                <div>
                  <h4 className="font-semibold text-gray-400">Profession</h4>
                  <p className="text-white text-lg">{formData.profession}</p>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-400">Bio</h4>
                  <p className="text-gray-300 leading-relaxed">
                    {formData.bio}
                  </p>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default ProfilePage;
