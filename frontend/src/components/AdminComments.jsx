// components/AdminComments.js
import { useState, useEffect } from "react";
import api from "../api";

export default function AdminComments({ postId }) {
  const [comments, setComments] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [edit, setEdit] = useState({});

  useEffect(() => {
    const fetchComments = async () => {
      setIsLoading(true);
      try {
        const url = postId ? `/api/comments?postId=${postId}` : "/api/comments";
        const response = await api.get(url);
        setComments(response.data);
      } catch (err) {
        console.error("Failed to fetch comments:", err);
      } finally {
        setIsLoading(false);
      }
    };
    fetchComments();
  }, [postId]);

  const handleUpdate = async (id) => {
    try {
      await api.put(`/api/comments/${id}`, edit[id]);
      const response = await api.get(
        postId ? `/api/comments?postId=${postId}` : "/api/comments"
      );
      setComments(response.data);
      setEdit({ ...edit, [id]: undefined });
    } catch (err) {
      console.error("Failed to update comment:", err);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this comment?"))
      return;

    try {
      await api.delete(`/api/comments/${id}`);
      setComments(comments.filter((comment) => comment._id !== id));
    } catch (err) {
      console.error("Failed to delete comment:", err);
    }
  };

  return (
    <div>
      <h5 className="mb-4">
        <i className="bi bi-chat-left-text me-2"></i>
        {postId ? "Post Comments" : "All Comments"}
      </h5>

      {isLoading ? (
        <div className="text-center py-4">
          <div className="spinner-border text-primary"></div>
        </div>
      ) : comments.length === 0 ? (
        <div className="alert alert-info">
          {postId ? "No comments for this post" : "No comments found"}
        </div>
      ) : (
        <div className="list-group">
          {comments.map((comment) => (
            <div key={comment._id} className="list-group-item mb-3">
              <div className="d-flex justify-content-between mb-2">
                <span className="badge bg-warning text-dark">
                  Rating: {edit[comment._id]?.rating ?? comment.rating}/5
                </span>
                <small className="text-muted">
                  {new Date(comment.createdAt).toLocaleString()}
                </small>
              </div>

              {comment.post && (
                <div className="mb-2">
                  <span className="badge bg-info">
                    Post: {comment.post.title}
                  </span>
                </div>
              )}

              <div className="mb-3">
                <label className="form-label">Comment Text</label>
                <textarea
                  className="form-control mb-2"
                  value={edit[comment._id]?.text ?? comment.text}
                  onChange={(e) =>
                    setEdit({
                      ...edit,
                      [comment._id]: {
                        ...(edit[comment._id] || comment),
                        text: e.target.value,
                      },
                    })
                  }
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Rating</label>
                <select
                  className="form-select"
                  value={edit[comment._id]?.rating ?? comment.rating}
                  onChange={(e) =>
                    setEdit({
                      ...edit,
                      [comment._id]: {
                        ...(edit[comment._id] || comment),
                        rating: parseInt(e.target.value),
                      },
                    })
                  }
                >
                  {[1, 2, 3, 4, 5].map((num) => (
                    <option key={num} value={num}>
                      {num}
                    </option>
                  ))}
                </select>
              </div>

              <div className="d-flex gap-2 justify-content-end">
                <button
                  className="btn btn-sm btn-primary"
                  onClick={() => handleUpdate(comment._id)}
                  disabled={!edit[comment._id]}
                >
                  Update
                </button>
                <button
                  className="btn btn-sm btn-danger"
                  onClick={() => handleDelete(comment._id)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
