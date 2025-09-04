/**
 * Quick Actions Component
 * Provides a card with prominent buttons for common user actions,
 * facilitating easy navigation to key platform features.
 */
import React from "react";
import { Link } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import { Plus, MessageCircle, Calendar, Search } from "lucide-react";

// Defines the actions available in the component.
const actions = [
  {
    title: "Find a Mentor",
    description: "Connect with experts",
    icon: Search,
    to: "/mentors",
    variant: "default",
  },
  {
    title: "Book a Session",
    description: "Schedule a meeting",
    icon: Calendar,
    to: "/sessions/book",
    variant: "outline",
  },
  {
    title: "Join Discussion",
    description: "Engage with the community",
    icon: MessageCircle,
    to: "/community",
    variant: "outline",
  },
];

export function QuickActions() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg font-semibold">Quick Actions</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {actions.map((action) => (
          <Button
            key={action.title}
            variant={action.variant}
            className="w-full justify-start h-auto p-4 text-left"
            asChild
          >
            <Link to={action.to}>
              <action.icon className="w-5 h-5 mr-3 flex-shrink-0" />
              <div>
                <div className="font-medium">{action.title}</div>
                <div className="text-sm text-muted-foreground">
                  {action.description}
                </div>
              </div>
            </Link>
          </Button>
        ))}
      </CardContent>
    </Card>
  );
}
