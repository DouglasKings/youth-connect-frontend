/**
 * Upcoming Events Component
 * Displays a list of upcoming events and workshops relevant to the user.
 */
import React from "react";
import { Link } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import { Calendar, MapPin, Clock } from "lucide-react";

// Mock data for upcoming events.
const events = [
  {
    title: "Startup Pitch Competition",
    date: "Aug 30, 2025",
    location: "Innovation Hub, Kampala",
    type: "Competition",
    status: "registered",
  },
  {
    title: "Digital Marketing Workshop",
    date: "Sep 05, 2025",
    location: "Virtual Event",
    type: "Workshop",
    status: "available",
  },
];

export function UpcomingEvents() {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="text-lg font-semibold">Upcoming Events</CardTitle>
        <Button variant="ghost" size="sm" asChild>
          <Link to="/events">View All</Link>
        </Button>
      </CardHeader>
      <CardContent className="space-y-4">
        {events.map((event) => (
          <div key={event.title} className="border rounded-lg p-4 space-y-3">
            <div className="flex items-start justify-between">
              <h4 className="font-semibold text-foreground">{event.title}</h4>
              <Badge variant="outline">{event.type}</Badge>
            </div>
            <div className="space-y-1 text-sm text-muted-foreground">
              <div className="flex items-center">
                <Calendar className="w-4 h-4 mr-2" />
                {event.date}
              </div>
              <div className="flex items-center">
                <MapPin className="w-4 h-4 mr-2" />
                {event.location}
              </div>
            </div>
            <div className="flex justify-end">
              <Button
                size="sm"
                variant={event.status === "registered" ? "outline" : "default"}
              >
                {event.status === "registered" ? "View Details" : "Register"}
              </Button>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
