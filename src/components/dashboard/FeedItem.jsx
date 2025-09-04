/**
 * FeedItem Component
 * Renders a single item within the user's feed on the dashboard.
 * It's a presentational component that receives its data and interaction handlers via props.
 */
import React from "react";
import PropTypes from "prop-types";
import { Card, CardContent } from "../ui/Card";
import Button from "../ui/Button";

const FeedItem = ({ item, onLike, onSave }) => {
  // A simple check to ensure the item object exists before rendering.
  if (!item) {
    return null;
  }

  return (
    <Card>
      <CardContent className="p-6">
        <h3 className="text-lg font-semibold text-foreground">{item.title}</h3>
        <p className="text-sm text-muted-foreground mb-4">
          Posted by {item.author}
        </p>
        <p className="text-foreground mb-4">{item.description}</p>
        <div className="flex items-center justify-between">
          {/* Interaction buttons (Like, Save) */}
          <div className="flex items-center space-x-4">
            <button
              onClick={() => onLike(item.id)}
              className={`font-semibold transition-colors ${
                item.liked
                  ? "text-destructive"
                  : "text-muted-foreground hover:text-destructive"
              }`}
            >
              Like ({item.likes})
            </button>
            <button
              onClick={() => onSave(item.id)}
              className={`font-semibold transition-colors ${
                item.saved
                  ? "text-primary"
                  : "text-muted-foreground hover:text-primary"
              }`}
            >
              {item.saved ? "Saved" : "Save"}
            </button>
          </div>
          {/* Action button */}
          <Button variant="outline" size="sm">
            Learn More
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

// PropTypes for type-checking in development, ensuring the component receives the correct data structure.
FeedItem.propTypes = {
  item: PropTypes.shape({
    id: PropTypes.string.isRequired,
    title: PropTypes.string.isRequired,
    author: PropTypes.string,
    description: PropTypes.string,
    likes: PropTypes.number,
    liked: PropTypes.bool,
    saved: PropTypes.bool,
  }).isRequired,
  onLike: PropTypes.func.isRequired,
  onSave: PropTypes.func.isRequired,
};

export default FeedItem;
