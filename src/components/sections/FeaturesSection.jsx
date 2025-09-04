/**
 * Features Section Component
 * Highlights the key features and benefits of the platform.
 * This version is corrected to fix import errors and match the dark theme.
 */
import React from "react";
// --- FIX #1: Correctly import 'Card' as a named export inside the curly braces {} ---
// --- FIX #2: Use the '@/' path alias for consistency ---
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/Card";
import {
  Users,
  Target,
  BookOpen,
  MessageCircle,
  Calendar,
  TrendingUp,
} from "lucide-react";

const features = [
  {
    icon: Users,
    title: "Expert Mentorship",
    description:
      "Connect with successful entrepreneurs and industry experts for personalized guidance.",
  },
  {
    icon: Target,
    title: "Opportunity Discovery",
    description:
      "Access curated funding opportunities, grants, and competitions.",
  },
  {
    icon: BookOpen,
    title: "Learning Resources",
    description:
      "A comprehensive library of courses and workshops to build your skills.",
  },
  {
    icon: MessageCircle,
    title: "Community Network",
    description:
      "Collaborate with like-minded young entrepreneurs across Uganda.",
  },
  {
    icon: Calendar,
    title: "Events & Workshops",
    description:
      "Participate in networking events, pitch competitions, and skill-building workshops.",
  },
  {
    icon: TrendingUp,
    title: "Progress Tracking",
    description:
      "Monitor your growth with personalized dashboards and milestone tracking.",
  },
];

export function FeaturesSection() {
  return (
    // --- REFINEMENT: Updated styling for the dark theme ---
    <section id="features" className="py-24 bg-gray-900 text-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Everything You Need to Succeed
          </h2>
          <p className="text-lg text-gray-400">
            Our platform provides the tools, connections, and resources to turn
            ideas into thriving businesses.
          </p>
        </div>
        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature) => (
            // --- REFINEMENT: Card styling for dark theme ---
            <Card
              key={feature.title}
              className="bg-gray-800 border border-gray-700 hover:border-uganda-yellow transition-all duration-300 transform hover:-translate-y-1"
            >
              <CardHeader>
                <div className="w-12 h-12 bg-uganda-yellow/10 rounded-lg flex items-center justify-center mb-4">
                  <feature.icon className="w-6 h-6 text-uganda-yellow" />
                </div>
                <CardTitle className="text-white">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-gray-400">
                  {feature.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
