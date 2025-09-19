"use client";

import { useState } from "react";
import Star from "./Star";
import styles from "./StarRating.module.css";

export const StarRating = ({ maxRating = 3, messages = [] }: any) => {
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);

  const handleRating = (rating: number) => {
    setRating(rating);
  };

  return (
    <div className={styles.wrapper}>
      <div className={styles.stars}>
        {Array.from({ length: maxRating }, (_, i) => (
          <Star
            key={i}
            filled={hover ? i < hover : i < rating}
            onRate={() => handleRating(i + 1)}
            onHoverIn={() => setHover(i + 1)}
            onHoverOut={() => setHover(0)}
          />
        ))}
      </div>
      <p className={styles.ratingText}>
        {messages.length === maxRating
          ? messages[hover ? hover - 1 : rating - 1]
          : hover || rating || ""}
      </p>
    </div>
  );
};
