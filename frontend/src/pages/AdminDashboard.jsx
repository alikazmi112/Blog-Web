import Navbar from "../components/Navbar";
import AdminPosts from "../components/AdminPosts";
import AdminComments from "../components/AdminComments";
import { useState } from "react";

export default function AdminDashboard() {
  const [activePostId, setActivePostId] = useState(null);

  return (
    <div className="container-fluid px-0">
      <div className="container py-4">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h2 className="mb-0">
            <i className="bi bi-speedometer2 me-2"></i>
            Dashboard
          </h2>
          <div className="badge bg-primary rounded-pill">
            {activePostId ? "Editing Post" : "Manage Content"}
          </div>
        </div>

        <div className="row g-4">
          <div className="col-lg-6">
            <div className="card shadow-sm h-100">
              <div className="card-header bg-white border-bottom">
                <h5 className="mb-0">
                  <i className="bi bi-file-earmark-text me-2"></i>
                  Posts Management
                </h5>
              </div>
              <div className="card-body">
                <AdminPosts setActivePostId={setActivePostId} />
              </div>
            </div>
          </div>

          <div className="col-lg-6">
            <div className="card shadow-sm h-100">
              <div className="card-header bg-white border-bottom">
                <h5 className="mb-0">
                  <i className="bi bi-chat-left-text me-2"></i>
                  Comments Management
                </h5>
              </div>
              <div className="card-body">
                {activePostId ? (
                  <AdminComments postId={activePostId} />
                ) : (
                  <div className="text-center py-5 text-muted">
                    <i className="bi bi-arrow-left-circle fs-1 d-block mb-3"></i>
                    Select a post to view and manage comments
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
