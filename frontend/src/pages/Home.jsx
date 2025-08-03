import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api";
import CommentList from "../components/CommentList";
import CommentForm from "../components/CommentForm";

export default function Home() {
  const [posts, setPosts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const response = await api.get("/api/posts");
        setPosts(response.data);
      } catch (err) {
        setError("Failed to load posts. Please try again later.");
        console.error("Error fetching posts:", err);
      } finally {
        setIsLoading(false);
      }
    };
    fetchPosts();
  }, []);

  return (
    <div className="container py-5">
      <header className="text-center mb-5">
        <h1 className="display-4 fw-bold mb-3 text-dark">
          <span className="text-primary">Latest</span> Blog Posts
        </h1>
        <p className="lead text-secondary">
          Discover insightful articles and join the conversation
        </p>
        <div
          className="divider bg-primary mx-auto"
          style={{ height: "3px", width: "100px" }}
        ></div>
      </header>

      {isLoading ? (
        <div className="text-center py-5">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      ) : error ? (
        <div className="alert alert-danger alert-dismissible fade show">
          {error}
          <button
            type="button"
            className="btn-close"
            onClick={() => setError(null)}
          ></button>
        </div>
      ) : posts.length === 0 ? (
        <div className="text-center py-5">
          <div className="card shadow-sm">
            <div className="card-body py-5">
              <i className="bi bi-info-circle fs-1 text-primary mb-3"></i>
              <h5>No posts available</h5>
              <p className="text-muted">Be the first to create a post!</p>
            </div>
          </div>
        </div>
      ) : (
        <div className="row g-4">
          {posts.map((post) => (
            <div className="col-md-6 col-lg-4" key={post._id}>
              <div className="card h-100 shadow-sm border-0">
                <div
                  className="card-img-top bg-light d-flex align-items-center justify-content-center"
                  style={{ height: "200px" }}
                >
                  {post.image ? (
                    <img
                      src={post.image ? `http://localhost:5000${post.image}` : ""}
                      alt={post.title}
                      className="img-fluid h-100 w-100 object-fit-cover"
                    />
                  ) : (
                    <i className="bi bi-image text-muted fs-1"></i>
                  )}
                </div>
                <div className="card-body">
                  <div className="d-flex justify-content-between mb-2">
                    <small className="text-muted">
                      <i className="bi bi-calendar me-1"></i>
                      {new Date(post.createdAt).toLocaleDateString()}
                    </small>
                    <span className="badge bg-primary">
                      {post.category || "General"}
                    </span>
                  </div>
                  <h5 className="card-title">{post.title}</h5>
                  <p className="card-text text-muted">
                    {post.content.length > 100
                      ? `${post.content.substring(0, 100)}...`
                      : post.content}
                  </p>
                </div>
                <div className="card-footer bg-white border-top-0">
                  <Link to={`/posts/${post._id}`} className="btn btn-sm btn-outline-primary w-100">
                    Read More <i className="bi bi-arrow-right"></i>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
