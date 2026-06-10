import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';

const roleDashboard = {
  customer: '/customer/dashboard',
  technician: '/technician/dashboard',
  staff: '/staff/dashboard',
  admin: '/admin/dashboard',
};

const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const user = await login(form.email, form.password);
      navigate(roleDashboard[user.role]);
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="ds-auth-page">
      <div className="ds-auth-card">
        <div className="ds-auth-brand">
          <i className="bi bi-tools"></i>
          <h1>Dern-Support</h1>
          <p>Computer Repair &amp; Technical Support</p>
        </div>

        <h2 className="ds-auth-title">Welcome Back</h2>
        <p className="ds-auth-subtitle">Please log in to your account</p>

        {error && (
          <div className="alert alert-danger py-2 d-flex align-items-center gap-2" role="alert">
            <i className="bi bi-exclamation-circle-fill"></i>
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label fw-medium">Email address</label>
            <div className="input-group">
              <span className="input-group-text"><i className="bi bi-envelope"></i></span>
              <input
                type="email" name="email" className="form-control"
                placeholder="you@example.com" value={form.email}
                onChange={handleChange} required
              />
            </div>
          </div>

          <div className="mb-4">
            <label className="form-label fw-medium">Password</label>
            <div className="input-group">
              <span className="input-group-text"><i className="bi bi-lock"></i></span>
              <input
                type="password" name="password" className="form-control"
                placeholder="Enter your password" value={form.password}
                onChange={handleChange} required
              />
            </div>
          </div>

          <button type="submit" className="btn btn-primary w-100 ds-btn-primary" disabled={loading}>
            {loading ? (
              <><span className="spinner-border spinner-border-sm me-2"></span>Signing in...</>
            ) : (
              <><i className="bi bi-box-arrow-in-right me-2"></i>Login</>
            )}
          </button>
        </form>

        <p className="text-center mt-4 mb-0 text-muted small">
          Don&apos;t have an account?{' '}
          <Link to="/register" className="ds-link fw-medium">Register here</Link>
        </p>

        <div className="ds-demo-creds mt-4">
          <p className="small fw-medium mb-2 text-muted">Demo Credentials</p>
          <div className="row g-1 text-center small">
            {[
              { role: 'Admin', email: 'admin@dern-support.com' },
              { role: 'Staff', email: 'sarah@dern-support.com' },
              { role: 'Tech', email: 'alex@dern-support.com' },
              { role: 'Customer', email: 'john@example.com' },
            ].map(({ role, email }) => (
              <div key={role} className="col-6">
                <button
                  type="button"
                  className="btn btn-outline-secondary btn-sm w-100 py-1"
                  onClick={() => setForm({ email, password: 'password' })}
                >
                  {role}
                </button>
              </div>
            ))}
          </div>
          <p className="text-muted mt-1 text-center" style={{ fontSize: '0.7rem' }}>Password: <code>password</code></p>
        </div>
      </div>
    </div>
  );
};

export default Login;
