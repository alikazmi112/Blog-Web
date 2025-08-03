import { useEffect, useState } from "react";
import api from "../api";

export default function CommentList({ postId }) {
  const [comments, setComments] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!postId) {
      setIsLoading(false);
      return;
    }
    const fetchComments = async () => {
      try {
        const response = await api.get(`/api/comments?postId=${postId}`);
        setComments(response.data);
      } finally {
        setIsLoading(false);
      }
    };
    fetchComments();
  }, [postId]);

  if (isLoading) {
    return (
      <div className="text-center py-3">
        <div className="spinner-border spinner-border-sm text-primary"></div>
      </div>
    );
  }

  return (
    <div className="mt-4">
      <h5 className="mb-3 border-bottom pb-2">
        <i className="bi bi-chat-square-text me-2"></i>
        Comments ({comments.length})
      </h5>

      {comments.length === 0 ? (
        <div className="alert alert-info">
          No comments yet. Be the first to comment!
        </div>
      ) : (
        <div className="list-group">
          {comments.map((comment) => (
            <div key={comment._id} className="list-group-item mb-2 rounded">
              <div className="d-flex justify-content-between mb-2">
                <span className="badge bg-warning text-dark">
                  {comment.rating} <i className="bi bi-star-fill"></i>
                </span>
                <small className="text-muted">
                  {new Date(comment.createdAt).toLocaleString()}
                </small>
              </div>
              <p className="mb-0">{comment.text}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
