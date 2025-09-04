/**
 * Recommended Mentors Component
 * Displays a list of personalized mentor recommendations.
 */
import React from 'react';
import { Link } from 'react-router-dom';
import {Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/Avatar';
import { Star } from 'lucide-react';
import { getInitials } from '@/utils/helpers';

// Mock data for mentor recommendations.
const recommendedMentors = [
  { name: 'Sarah Nakamya', title: 'Tech Entrepreneur', expertise: ['Technology', 'Fintech'], rating: 4.9, image: '/images/avatars/avatar-1.png' },
  { name: 'David Mukasa', title: 'Agriculture Expert', expertise: ['Agriculture', 'Supply Chain'], rating: 4.8, image: '/images/avatars/avatar-2.png' },
];

export function RecommendedMentors() {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="text-lg font-semibold">Recommended Mentors</CardTitle>
        <Button variant="ghost" size="sm" asChild>
          <Link to="/mentors">View All</Link>
        </Button>
      </CardHeader>
      <CardContent>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {recommendedMentors.map((mentor) => (
            <div key={mentor.name} className="border rounded-lg p-4 flex flex-col space-y-3">
              <div className="flex items-start space-x-3">
                <Avatar className="h-12 w-12">
                  <AvatarImage src={mentor.image} />
                  <AvatarFallback>{getInitials(mentor.name)}</AvatarFallback>
                </Avatar>
                <div>
                  <h4 className="font-semibold text-foreground">{mentor.name}</h4>
                  <p className="text-sm text-muted-foreground">{mentor.title}</p>
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                {mentor.expertise.map((skill) => <Badge key={skill} variant="secondary">{skill}</Badge>)}
              </div>
              <div className="flex-grow" />
              <div className="flex items-center justify-between text-sm pt-2">
                <div className="flex items-center">
                  <Star className="w-4 h-4 text-yellow-400 fill-current mr-1" />
                  <span className="font-medium">{mentor.rating}</span>
                </div>
                <Button size="sm">Connect</Button>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}