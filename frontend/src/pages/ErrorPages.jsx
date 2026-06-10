import { Link } from 'react-router-dom';

export const Unauthorized = () => (
  <div className="d-flex flex-column align-items-center justify-content-center min-vh-100 text-center p-4">
    <i className="bi bi-shield-exclamation text-danger" style={{ fontSize: '4rem' }}></i>
    <h2 className="fw-bold mt-3">Access Denied</h2>
    <p className="text-muted">You don&apos;t have permission to view this page.</p>
    <Link to="/" className="btn btn-primary ds-btn-primary">Go Home</Link>
  </div>
);

export const NotFound = () => (
  <div className="d-flex flex-column align-items-center justify-content-center min-vh-100 text-center p-4">
    <i className="bi bi-exclamation-triangle text-warning" style={{ fontSize: '4rem' }}></i>
    <h2 className="fw-bold mt-3">404 — Page Not Found</h2>
    <p className="text-muted">The page you&apos;re looking for doesn&apos;t exist.</p>
    <Link to="/" className="btn btn-primary ds-btn-primary">Go Home</Link>
  </div>
);
