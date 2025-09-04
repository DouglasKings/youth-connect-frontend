/**
 * Recent Activity Component
 * Displays a feed of the user's recent notifications and interactions.
 */
import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/Avatar";
import { MessageCircle, Calendar, Target, Users } from "lucide-react";

// Mock data for recent activities. Create a /public/images/avatars/ folder for these images.
const activities = [
  {
    type: "message",
    title: "New message from Sarah Nakamya",
    time: "2h ago",
    icon: MessageCircle,
    avatar: "/images/avatars/avatar-1.png",
  },
  {
    type: "session",
    title: "Mentorship session completed",
    time: "1d ago",
    icon: Calendar,
    avatar: "/images/avatars/avatar-2.png",
  },
  {
    type: "opportunity",
    title: "New funding opportunity",
    time: "2d ago",
    icon: Target,
  },
  {
    type: "network",
    title: "Connection accepted",
    time: "3d ago",
    icon: Users,
    avatar: "/images/avatars/avatar-3.png",
  },
];

export function RecentActivity() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg font-semibold">Recent Activity</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {activities.map((activity, index) => (
          <div key={index} className="flex items-center space-x-4">
            <Avatar className="h-9 w-9">
              <AvatarImage src={activity.avatar} />
              <AvatarFallback>
                <activity.icon className="w-5 h-5 text-muted-foreground" />
              </AvatarFallback>
            </Avatar>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-foreground truncate">
                {activity.title}
              </p>
            </div>
            <p className="text-xs text-muted-foreground">{activity.time}</p>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
