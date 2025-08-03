export default function Footer() {
  return (
    <footer className="bg-dark text-light pt-5 pb-4 mt-5">
      <div className="container">
        <div className="row gy-4">
          <div className="col-md-6">
            <h5 className="text-uppercase fw-bold mb-3">BlogSphere</h5>
            <p className="text-light">
              Discover fresh content, engage with community discussions, and
              stay informed with BlogSphere — your source of insightful blogs.
            </p>
          </div>

          <div className="col-md-3">
            <h5 className="text-uppercase fw-semibold mb-3">Quick Links</h5>
            <ul className="list-unstyled">
              <li className="mb-2">
                <a href="/" className="text-decoration-none text-light">
                  <i className="bi bi-house-door me-2"></i>Home
                </a>
              </li>
              <li>
                <a href="/admin" className="text-decoration-none text-light">
                  <i className="bi bi-shield-lock me-2"></i>Admin
                </a>
              </li>
            </ul>
          </div>

          <div className="col-md-3">
            <h5 className="text-uppercase fw-semibold mb-3">Contact Us</h5>
            <ul className="list-unstyled">
              <li className="mb-2">
                <i className="bi bi-envelope me-2"></i>
                contact@blogsphere.com
              </li>
              <li>
                <i className="bi bi-telephone me-2"></i>
                (123) 456-7890
              </li>
            </ul>
          </div>
        </div>

        <hr className="my-4 border-secondary" />

        <div className="text-center text-light small">
          &copy; {new Date().getFullYear()} <strong>BlogSphere</strong>. All
          rights reserved.
        </div>
      </div>
    </footer>
  );
}
