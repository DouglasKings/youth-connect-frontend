import React from "react";
import { useTranslation } from "react-i18next";
import { Card, CardContent } from "@/components/ui/Card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/Avatar";
import { Quote } from "lucide-react";
import { getInitials } from "@/utils/helpers";
// --- THIS IS THE FIX ---
// Import the newly created mockTestimonials array from its central location.
import { mockTestimonials } from "@/utils/mockData";

const TestimonialsSection = () => {
  const { t } = useTranslation();

  return (
    <section id="testimonials" className="py-24 bg-gray-900">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-white">
            {t("testimonials.title")}
          </h2>
          <p className="text-lg text-gray-400">{t("testimonials.subtitle")}</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {mockTestimonials.map((testimonial) => (
            <Card
              key={testimonial.id}
              className="bg-gray-800 border border-gray-700 text-white p-6 h-full flex flex-col"
            >
              <Quote className="w-10 h-10 text-uganda-yellow/30 mb-4" />
              <CardContent className="flex-grow p-0">
                <p className="text-gray-300 italic mb-6">
                  "{testimonial.quote}"
                </p>
              </CardContent>
              <div className="flex items-center space-x-4 mt-auto pt-6 border-t border-gray-700">
                <Avatar className="h-12 w-12">
                  <AvatarImage src={testimonial.image} />
                  <AvatarFallback className="bg-uganda-red">
                    {getInitials(testimonial.name)}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-semibold text-white">{testimonial.name}</p>
                  <p className="text-sm text-gray-400">{testimonial.title}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
