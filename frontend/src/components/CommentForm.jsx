// components/CommentForm.js
import { useState } from "react";

export default function CommentForm({ onAddComment }) {
  const [text, setText] = useState("");
  const [rating, setRating] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!text.trim()) {
      setError("Comment text is required");
      return;
    }

    setIsSubmitting(true);
    setError("");

    try {
      const comment = { text, rating };
      await onAddComment(comment);
      setText("");
      setRating(1);
    } catch (err) {
      setError(
        "Failed to submit comment" + (err.response?.data?.message || "")
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="card shadow-sm mt-4">
      <div className="card-header bg-light">
        <h5 className="mb-0">Leave a Comment</h5>
      </div>
      <div className="card-body">
        {error && <div className="alert alert-danger">{error}</div>}
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label htmlFor="commentText" className="form-label">
              Your Comment
            </label>
            <textarea
              id="commentText"
              className="form-control"
              rows="3"
              value={text}
              onChange={(e) => setText(e.target.value)}
              required
            />
          </div>
          <div className="mb-3">
            <label htmlFor="commentRating" className="form-label">
              Rating (1-5)
            </label>
            <select
              id="commentRating"
              className="form-select"
              value={rating}
              onChange={(e) => setRating(parseInt(e.target.value))}
            >
              {[1, 2, 3, 4, 5].map((num) => (
                <option key={num} value={num}>
                  {num}
                </option>
              ))}
            </select>
          </div>
          <button
            type="submit"
            className="btn btn-primary"
            disabled={isSubmitting}
          >
            {isSubmitting ? "Submitting..." : "Submit Comment"}
          </button>
        </form>
      </div>
    </div>
  );
}
