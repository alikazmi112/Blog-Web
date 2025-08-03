import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../api";
import CommentList from "../components/CommentList";
import CommentForm from "../components/CommentForm";

export default function PostDetail() {
  const { id } = useParams();
  const [post, setPost] = useState(null);
  const [comments, setComments] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchAll = async () => {
      try {
        const resPost = await api.get(`/api/posts/${id}`);
        setPost(resPost.data);
        const resComments = await api.get(`/api/comments?postId=${id}`);
        setComments(resComments.data);
      } catch {
        setError("Failed to load post or comments.");
      } finally {
        setIsLoading(false);
      }
    };
    fetchAll();
  }, [id]);

  const handleAddComment = async (comment) => {
    try {
      await api.post(`/api/comments`, { ...comment, postId: id });
      const res = await api.get(`/api/comments?postId=${id}`);
      setComments(res.data);
    } catch {
      setError("Failed to add comment.");
    }
  };

  if (isLoading) return <div className="text-center py-5">Loading...</div>;
  if (error) return <div className="alert alert-danger">{error}</div>;
  if (!post) return <div className="alert alert-info">Post not found.</div>;

  return (
    <div className="container py-5">
      <div className="card mb-4">
        <div className="card-img-top bg-light d-flex align-items-center justify-content-center" style={{ height: "300px" }}>
          {post.image ? (
            <img src={`http://localhost:5000${post.image}`} alt={post.title} className="img-fluid h-100 w-100 object-fit-cover" />
          ) : (
            <i className="bi bi-image text-muted fs-1"></i>
          )}
        </div>
        <div className="card-body">
          <h2 className="card-title">{post.title}</h2>
          <p className="card-text text-muted">{post.content}</p>
        </div>
      </div>
      <div className="card">
        <div className="card-header bg-primary text-white">Comments</div>
        <div className="card-body">
          <CommentForm onAddComment={handleAddComment} />
          <CommentList comments={comments} />
        </div>
      </div>
    </div>
  );
}
