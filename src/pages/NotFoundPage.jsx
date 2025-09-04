/**
 * Not Found Page (404)
 * This page is displayed whenever a user tries to access a route that does not exist.
 */
import React from 'react';
import { Link } from 'react-router-dom';
import Button from '@/components/ui/Button';
import { SearchX } from 'lucide-react';

const NotFoundPage = () => {
  return (
    <div className="min-h-screen bg-background flex flex-col justify-center items-center text-center py-12 px-4">
      <div className="mb-8">
        <div className="mx-auto h-24 w-24 bg-muted rounded-full flex items-center justify-center">
          <SearchX className="h-12 w-12 text-muted-foreground" />
        </div>
      </div>
      <h1 className="text-6xl font-bold text-destructive mb-4">404</h1>
      <h2 className="text-2xl font-semibold text-foreground mb-4">Page Not Found</h2>
      <p className="text-muted-foreground mb-8 max-w-md">
        Sorry, the page you are looking for does not exist or has been moved.
      </p>
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <Button size="lg" asChild>
          <Link to="/dashboard">Go to Dashboard</Link>
        </Button>
        <Button variant="outline" size="lg" asChild>
          <Link to="/">Back to Home</Link>
        </Button>
      </div>
    </div>
  );
};

export default NotFoundPage;