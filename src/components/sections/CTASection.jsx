import React from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Users, Award, TrendingUp, Heart, ArrowRight } from "lucide-react";
import Button from "@/components/ui/Button";

const CTASection = () => {
  const { t } = useTranslation();
  const stats = [
    { label: "Youth Connected", value: "2,500+", icon: Users },
    { label: "Active Mentors", value: "150+", icon: Award },
    { label: "Success Stories", value: "1,200+", icon: TrendingUp },
    { label: "Funding Facilitated", value: "$500K+", icon: Heart },
  ];

  return (
    <section className="bg-gradient-to-r from-yellow-400 via-yellow-500 to-orange-500 text-black py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-4xl mx-auto mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold mb-6 leading-tight">
            {t("cta.title")}
          </h2>
          <p className="text-xl text-gray-800 max-w-3xl mx-auto leading-relaxed">
            {t("cta.subtitle")}
          </p>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-black/10 rounded-full mb-4">
                <stat.icon className="h-8 w-8" />
              </div>
              <div className="text-3xl font-bold mb-2">{stat.value}</div>
              <div className="text-gray-900">{stat.label}</div>
            </div>
          ))}
        </div>
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Link to="/signup">
            <Button
              size="lg"
              className="bg-black text-white hover:bg-gray-800 w-full sm:w-auto"
            >
              {t("cta.journey_button")} <ArrowRight className="ml-2" />
            </Button>
          </Link>
          <Link to="/login">
            <Button
              size="lg"
              variant="outline"
              className="w-full sm:w-auto border-black text-black hover:bg-black hover:text-white"
            >
              {t("cta.account_button")}
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};
export default CTASection;
