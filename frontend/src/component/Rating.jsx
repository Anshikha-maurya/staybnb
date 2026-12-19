
import { useEffect, useState } from "react";
import ConnectApi from "../api/ConnectApi";
import "./Rating.css";

function Rating({ listingId, isLoggedIn = false }) {

  const [averageRating, setAverageRating] = useState(0);
  const [totalRatings, setTotalRatings] = useState(0);
  const [userRating, setUserRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  
  // Get average rating
  const fetchRating = async () => {
    try {
      const response = await ConnectApi.get(
        `/getAverageRating/${listingId}`
      );

      setAverageRating(response.data.averageRating);
      setTotalRatings(response.data.totalRatings);

    } catch (error) {
      console.log("Rating fetch error:", error);
    }
  };

  // Get current user's rating
  const fetchUserRating = async () => {
    try {
      const response = await ConnectApi.get(
        `/getUserRating/${listingId}`
      );

      setUserRating(response.data.rating);

    } catch (error) {
      console.log("User rating error:", error);
    }
  };

  useEffect(() => {
    if (!listingId) return;

    fetchRating();

    if (isLoggedIn) {
      fetchUserRating();
    }
  }, [listingId, isLoggedIn]);

  // Submit rating
  const handleRating = async (value) => {

    if (!isLoggedIn) {
      setMessage("Please login to rate this property.");
      return;
    }

    try {
      setLoading(true);
      setMessage("");

      const response = await ConnectApi.post(
        "/Rating",
        {
          listingId,
          rating: value,
        }
      );

      if (response.data.success) {
        setUserRating(value);
        setMessage("Thank you! Your rating has been saved.");

        await fetchRating();
      }

    } catch (error) {
      setMessage(
        error.response?.data?.message ||
        "Unable to submit rating."
      );

    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="rating-container">

      <div className="rating-header">
        <h2>Guest Reviews</h2>

        <div className="average-rating">
          <span className="star-icon">★</span>

          <span className="average-number">
            {averageRating.toFixed(1)}
          </span>

          <span className="total-rating">
            ({totalRatings} ratings)
          </span>
        </div>
      </div>

      <div className="rating-card">

        <h3>Rate this property</h3>

        <p className="rating-description">
          How was your experience?
        </p>

        <div className="rating-stars">

          {[1, 2, 3, 4, 5].map((star) => (

            <button
              type="button"
              key={star}
              className={
                star <= (hoverRating || userRating)
                  ? "star active"
                  : "star"
              }
              onClick={() => handleRating(star)}
              onMouseEnter={() => setHoverRating(star)}
              onMouseLeave={() => setHoverRating(0)}
              disabled={loading}
              aria-label={`Rate ${star} out of 5`}
            >
              ★
            </button>

          ))}

        </div>

        <p className="selected-rating">
          {userRating
            ? `Your rating: ${userRating}/5`
            : "Select your rating"}
        </p>

        <button
          className="submit-rating"
          onClick={() => handleRating(userRating)}
          disabled={!userRating || loading}
        >
          {loading ? "Submitting..." : "Submit Rating"}
        </button>

        {message && (
          <p className="rating-message">
            {message}
          </p>
        )}

      </div>

    </div>
  );
}

export default Rating;
