import React from "react";
import "./index.scss";

const StarRating = ({ rating }) => {
  const totalStars = 5; // Total stars (out of 5)

  return (
    <div className="star-rating">
      {[...Array(totalStars)].map((_, index) => (
        <span key={index} className={index < rating ? "star filled" : "star"}>
          ★
        </span>
      ))}
    </div>
  );
};

export default StarRating;
