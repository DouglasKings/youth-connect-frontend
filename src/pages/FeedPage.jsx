import React, { useState, useEffect } from "react";
import { DashboardHeader } from "@/components/dashboard/DashboardHeader";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/Card";
import { Avatar, AvatarFallback } from "@/components/ui/Avatar";
import LoadingSpinner from "@/components/ui/LoadingSpinner";
import Alert from "@/components/ui/Alert";
import { getAllPosts } from "@/services/feedService"; // Use the real API call
import { getInitials } from "@/utils/helpers";

const FeedPage = () => {
  const [posts, setPosts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        setIsLoading(true);
        setError(null);
        const data = await getAllPosts();
        setPosts(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    };
    fetchPosts();
  }, []);

  const renderContent = () => {
    if (isLoading)
      return (
        <div className="flex justify-center py-12">
          <LoadingSpinner size="lg" />
        </div>
      );
    if (error) return <Alert variant="error">{error}</Alert>;
    if (posts.length === 0)
      return (
        <p className="text-center text-gray-500">
          The community feed is empty. Be the first to post!
        </p>
      );

    return (
      <div className="space-y-6">
        {posts.map((post) => (
          <Card key={post.postId} className="bg-gray-800 border-gray-700">
            <CardHeader>
              <div className="flex items-center space-x-3">
                <Avatar>
                  <AvatarFallback>
                    {getInitials(`User ${post.authorId}`)}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <CardTitle className="text-white">{post.title}</CardTitle>
                  <CardDescription className="text-gray-400">
                    Posted by User {post.authorId}
                  </CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-gray-300">{post.content}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <DashboardHeader />
      <div className="container mx-auto max-w-3xl px-4 py-8">
        <h1 className="text-3xl font-bold mb-6">Community Feed</h1>
        {/* A button to create a new post would go here */}
        {renderContent()}
      </div>
    </div>
  );
};

export default FeedPage;
