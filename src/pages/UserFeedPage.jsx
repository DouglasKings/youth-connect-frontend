/**
 * User Feed Page
 * This page serves as the main dashboard for authenticated users, showing a personalized
 * content feed of opportunities, events, and other updates.
 */
import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { toggleLike, toggleSave } from '../services/feedService'; // Removed unused 'getFeed'
import {Card, CardContent } from '../components/ui/Card';
import Button from '../components/ui/Button';
import LoadingSpinner from '../components/ui/LoadingSpinner';
import Alert from '../components/ui/Alert';
import FeedItem from '../components/dashboard/FeedItem'; // Import the separated component

const UserFeedPage = () => {
  const { user } = useAuth();
  const [feedItems, setFeedItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // useEffect to fetch the feed data when the component mounts.
  useEffect(() => {
    const fetchFeedData = async () => {
      setLoading(true);
      try {
        // MOCK DATA: This simulates a successful API response.
        // Replace this with a real API call when your backend is ready.
        // For example: const data = await getFeed();
        const mockData = [
          { id: '1', title: 'New Funding Opportunity!', author: 'Innovation Hub', description: 'Apply for the new youth tech fund.', likes: 12, liked: false, saved: true },
          { id: '2', title: 'Upcoming Workshop: Digital Marketing', author: 'Startup Uganda', description: 'Join us next week for a hands-on workshop.', likes: 25, liked: true, saved: false },
        ];
        setFeedItems(mockData);
      } catch (err) {
        // The caught error is now used, fixing the ESLint warning.
        console.error("Failed to fetch feed:", err);
        setError('Failed to load feed. Please try again later.');
      } finally {
        setLoading(false);
      }
    };
    fetchFeedData();
  }, []); // Empty dependency array ensures this effect runs only once on mount.

  // --- Interaction Handlers ---

  const handleLike = async (itemId) => {
    // Optimistic UI update for a responsive user experience.
    setFeedItems(prevItems =>
      prevItems.map(item =>
        item.id === itemId
          ? { ...item, liked: !item.liked, likes: item.liked ? item.likes - 1 : item.likes + 1 }
          : item
      )
    );
    try {
      await toggleLike(itemId); // API call in the background.
    } catch (err) {
      // The caught error is now used.
      console.error("Failed to toggle like:", err);
      setError("Failed to update like status. Please try again.");
      // In a real app, you might revert the optimistic UI update here.
    }
  };

  const handleSave = async (itemId) => {
    // Optimistic UI update.
    setFeedItems(prevItems =>
      prevItems.map(item => (item.id === itemId ? { ...item, saved: !item.saved } : item))
    );
    try {
      await toggleSave(itemId); // API call in the background.
    } catch (err) {
      // The caught error is now used.
      console.error("Failed to save item:", err);
      setError("Failed to save item. Please try again.");
    }
  };

  return (
    <div className="container mx-auto max-w-4xl px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground">
          Welcome back, {user?.firstName || 'Entrepreneur'}! 👋
        </h1>
        <p className="text-muted-foreground">Here's what's new in your network.</p>
      </div>

      {error && <Alert variant="error" className="mb-6">{error}</Alert>}

      {loading ? (
        <div className="flex justify-center py-12"><LoadingSpinner size="lg" /></div>
      ) : feedItems.length === 0 ? (
        <Card className="text-center py-12">
          <CardContent>
            <h3 className="text-lg font-medium text-foreground">Your feed is empty</h3>
            <p className="text-muted-foreground mt-2">Start exploring to see updates here.</p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-6">
          {feedItems.map((item) => (
            <FeedItem key={item.id} item={item} onLike={handleLike} onSave={handleSave} />
          ))}
        </div>
      )}
    </div>
  );
};

export default UserFeedPage;