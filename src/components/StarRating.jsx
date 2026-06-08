import React from "react";
import { Star } from "lucide-react";

const StarRating = ({ rating, reviews }) => (
  <div className="flex items-center space-x-1">
    <div className="flex space-x-1">
      {[...Array(5)].map((_, i) => (
        <Star
          key={i}
          className={`w-4 h-4 ${
            i < Math.floor(rating)
              ? "fill-yellow-400 text-yellow-400"
              : "text-gray-300"
          }`}
        />
      ))}
    </div>
    <span className="text-sm font-medium">{rating}</span>
    <span className="text-sm text-gray-500">({reviews} reviews)</span>
  </div>
);

export default StarRating;
