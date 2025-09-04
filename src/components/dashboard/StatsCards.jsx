/**
 * Stats Cards Component
 * Displays key metrics and statistics for the user's dashboard in a grid layout.
 */
import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { TrendingUp, Users, Calendar, Target } from "lucide-react";

// Mock data for the statistics. This would typically come from an API call.
const stats = [
  {
    title: "Mentor Sessions",
    value: "12",
    change: "+2 this month",
    icon: Users,
  },
  {
    title: "Opportunities Applied",
    value: "8",
    change: "+3 this week",
    icon: Target,
  },
  {
    title: "Events Attended",
    value: "5",
    change: "+1 this month",
    icon: Calendar,
  },
  { title: "Network Growth", value: "24%", change: "+12%", icon: TrendingUp },
];

export function StatsCards() {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat) => (
        <Card key={stat.title}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              {stat.title}
            </CardTitle>
            <stat.icon className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">
              {stat.value}
            </div>
            <p className="text-xs text-primary mt-1">{stat.change}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
