
import { useState, useEffect } from "react";

function Reviews() {
  const [name, setName] = useState("");
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [reviews, setReviews] = useState([]);

  useEffect(() => {
    const savedReviews =
      JSON.parse(localStorage.getItem("reviews")) || [];

    setReviews(savedReviews);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();

    const newReview = {
      id: Date.now(),
      name: name,
      rating: Number(rating),
      comment: comment,
      date: new Date().toLocaleDateString()
    };

    const updatedReviews = [newReview, ...reviews];

    setReviews(updatedReviews);

    localStorage.setItem(
      "reviews",
      JSON.stringify(updatedReviews)
    );

    setName("");
    setRating(5);
    setComment("");

    alert("Review submitted successfully!");
  };

  const deleteReview = (id) => {
    const updatedReviews = reviews.filter(
      (review) => review.id !== id
    );

    setReviews(updatedReviews);

    localStorage.setItem(
      "reviews",
      JSON.stringify(updatedReviews)
    );
  };

  return (
    <div style={{ padding: "30px", maxWidth: "700px", margin: "auto" }}>

      <h1>Customer Reviews</h1>
      <p>Share your food ordering experience</p>

      <form
        onSubmit={handleSubmit}
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "15px",
          marginTop: "20px",
          padding: "20px",
          border: "1px solid #ddd",
          borderRadius: "10px"
        }}
      >
        <input
          type="text"
          placeholder="Enter your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          style={{ padding: "12px" }}
        />

        <label>Select Rating</label>

        <select
          value={rating}
          onChange={(e) => setRating(e.target.value)}
          style={{ padding: "12px" }}
        >
          <option value="5">⭐⭐⭐⭐⭐ Excellent</option>
          <option value="4">⭐⭐⭐⭐ Very Good</option>
          <option value="3">⭐⭐⭐ Good</option>
          <option value="2">⭐⭐ Average</option>
          <option value="1">⭐ Poor</option>
        </select>

        <textarea
          placeholder="Write your review..."
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          required
          rows="4"
          style={{ padding: "12px" }}
        />

        <button
          type="submit"
          style={{
            padding: "12px",
            background: "#ff5722",
            color: "white",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer"
          }}
        >
          Submit Review
        </button>
      </form>

      <h2 style={{ marginTop: "30px" }}>
        All Reviews ({reviews.length})
      </h2>

      {reviews.length === 0 && (
        <p>No reviews yet. Be the first to review!</p>
      )}

      {reviews.map((review) => (
        <div
          key={review.id}
          style={{
            border: "1px solid #ddd",
            padding: "20px",
            borderRadius: "10px",
            marginBottom: "15px"
          }}
        >
          <h3>{review.name}</h3>

          <p>{"⭐".repeat(review.rating)}</p>

          <p>{review.comment}</p>

          <small>{review.date}</small>

          <br />

          <button
            onClick={() => deleteReview(review.id)}
            style={{
              marginTop: "10px",
              background: "red",
              color: "white",
              border: "none",
              padding: "8px",
              borderRadius: "5px",
              cursor: "pointer"
            }}
          >
            Delete Review
          </button>
        </div>
      ))}
    </div>
  );
}

export default Reviews;
