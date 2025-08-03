import { useState } from "react";
import api from "../api";
import { Link, useNavigate } from "react-router-dom";

export default function AdminRegister() {
  const [form, setForm] = useState({ username: "", password: "" });
  const [message, setMessage] = useState({ text: "", type: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setMessage({ text: "", type: "" });

    try {
      const response = await api.post("/api/admin/register", form);
      setMessage({
        text: response.data.message || "Registration successful!",
        type: "success",
      });
      setForm({ username: "", password: "" });
      setTimeout(() => navigate("/admin"), 1500);
    } catch (err) {
      setMessage({
        text: err.response?.data?.message || "Registration failed",
        type: "danger",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="d-flex align-items-center justify-content-center min-vh-100 bg-light">
      <div
        className="card shadow-lg border-0"
        style={{ width: "100%", maxWidth: "400px" }}
      >
        <div className="card-header bg-primary text-white">
          <h4 className="mb-0 text-center">Admin Registration</h4>
        </div>
        <div className="card-body p-4">
          {message.text && (
            <div className={`alert alert-${message.type}`}>{message.text}</div>
          )}
          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label htmlFor="username" className="form-label">
                Username
              </label>
              <input
                id="username"
                type="text"
                className="form-control"
                value={form.username}
                onChange={(e) => setForm({ ...form, username: e.target.value })}
                required
              />
            </div>
            <div className="mb-4">
              <label htmlFor="password" className="form-label">
                Password
              </label>
              <input
                id="password"
                type="password"
                className="form-control"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                required
              />
            </div>
            <button
              type="submit"
              className="btn btn-primary w-100"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Registering..." : "Register"}
            </button>
          </form>
        </div>
        <div className="card-footer text-center bg-light">
          <small className="text-muted">
            Already have an account?{" "}
            <Link to="/admin" className="text-decoration-none">
              Login here
            </Link>
          </small>
        </div>
      </div>
    </div>
  );
}
